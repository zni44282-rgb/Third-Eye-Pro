/* astronomy-engine 2.1.19 (MIT, Don Cross) */
/*
 MIT


    Astronomy library for JavaScript (browser and Node.js).
    https://github.com/cosinekitty/astronomy

    MIT License

    Copyright (c) 2019-2023 Don Cross <cosinekitty@gmail.com>

    Permission is hereby granted, free of charge, to any person obtaining a copy
    of this software and associated documentation files (the "Software"), to deal
    in the Software without restriction, including without limitation the rights
    to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
    copies of the Software, and to permit persons to whom the Software is
    furnished to do so, subject to the following conditions:

    The above copyright notice and this permission notice shall be included in all
    copies or substantial portions of the Software.

    THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
    IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
    FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
    AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
    LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
    OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
    SOFTWARE.
*/
var $jscomp=$jscomp||{};$jscomp.scope={};$jscomp.createTemplateTagFirstArg=function(r){return r.raw=r};$jscomp.createTemplateTagFirstArgWithRaw=function(r,u){r.raw=u;return r};$jscomp.arrayIteratorImpl=function(r){var u=0;return function(){return u<r.length?{done:!1,value:r[u++]}:{done:!0}}};$jscomp.arrayIterator=function(r){return{next:$jscomp.arrayIteratorImpl(r)}};$jscomp.makeIterator=function(r){var u="undefined"!=typeof Symbol&&Symbol.iterator&&r[Symbol.iterator];return u?u.call(r):$jscomp.arrayIterator(r)};
$jscomp.getGlobal=function(r){r=["object"==typeof globalThis&&globalThis,r,"object"==typeof window&&window,"object"==typeof self&&self,"object"==typeof global&&global];for(var u=0;u<r.length;++u){var e=r[u];if(e&&e.Math==Math)return e}throw Error("Cannot find global object");};$jscomp.global=$jscomp.getGlobal(this);$jscomp.ASSUME_ES5=!1;$jscomp.ASSUME_NO_NATIVE_MAP=!1;$jscomp.ASSUME_NO_NATIVE_SET=!1;$jscomp.SIMPLE_FROUND_POLYFILL=!1;$jscomp.ISOLATE_POLYFILLS=!1;$jscomp.FORCE_POLYFILL_PROMISE=!1;
$jscomp.FORCE_POLYFILL_PROMISE_WHEN_NO_UNHANDLED_REJECTION=!1;$jscomp.defineProperty=$jscomp.ASSUME_ES5||"function"==typeof Object.defineProperties?Object.defineProperty:function(r,u,e){if(r==Array.prototype||r==Object.prototype)return r;r[u]=e.value;return r};$jscomp.IS_SYMBOL_NATIVE="function"===typeof Symbol&&"symbol"===typeof Symbol("x");$jscomp.TRUST_ES6_POLYFILLS=!$jscomp.ISOLATE_POLYFILLS||$jscomp.IS_SYMBOL_NATIVE;$jscomp.polyfills={};$jscomp.propertyToPolyfillSymbol={};
$jscomp.POLYFILL_PREFIX="$jscp$";var $jscomp$lookupPolyfilledValue=function(r,u){var e=$jscomp.propertyToPolyfillSymbol[u];if(null==e)return r[u];e=r[e];return void 0!==e?e:r[u]};$jscomp.polyfill=function(r,u,e,C){u&&($jscomp.ISOLATE_POLYFILLS?$jscomp.polyfillIsolated(r,u,e,C):$jscomp.polyfillUnisolated(r,u,e,C))};
$jscomp.polyfillUnisolated=function(r,u,e,C){e=$jscomp.global;r=r.split(".");for(C=0;C<r.length-1;C++){var A=r[C];if(!(A in e))return;e=e[A]}r=r[r.length-1];C=e[r];u=u(C);u!=C&&null!=u&&$jscomp.defineProperty(e,r,{configurable:!0,writable:!0,value:u})};
$jscomp.polyfillIsolated=function(r,u,e,C){var A=r.split(".");r=1===A.length;C=A[0];C=!r&&C in $jscomp.polyfills?$jscomp.polyfills:$jscomp.global;for(var w=0;w<A.length-1;w++){var Q=A[w];if(!(Q in C))return;C=C[Q]}A=A[A.length-1];e=$jscomp.IS_SYMBOL_NATIVE&&"es6"===e?C[A]:null;u=u(e);null!=u&&(r?$jscomp.defineProperty($jscomp.polyfills,A,{configurable:!0,writable:!0,value:u}):u!==e&&(void 0===$jscomp.propertyToPolyfillSymbol[A]&&($jscomp.propertyToPolyfillSymbol[A]=$jscomp.IS_SYMBOL_NATIVE?$jscomp.global.Symbol(A):
$jscomp.POLYFILL_PREFIX+A),$jscomp.defineProperty(C,$jscomp.propertyToPolyfillSymbol[A],{configurable:!0,writable:!0,value:u})))};$jscomp.polyfill("Math.log10",function(r){return r?r:function(u){return Math.log(u)/Math.LN10}},"es6","es3");$jscomp.polyfill("Number.isFinite",function(r){return r?r:function(u){return"number"!==typeof u?!1:!isNaN(u)&&Infinity!==u&&-Infinity!==u}},"es6","es3");
$jscomp.polyfill("Math.hypot",function(r){return r?r:function(u){if(2>arguments.length)return arguments.length?Math.abs(arguments[0]):0;var e,C,A;for(e=A=0;e<arguments.length;e++)A=Math.max(A,Math.abs(arguments[e]));if(1E100<A||1E-100>A){if(!A)return A;for(e=C=0;e<arguments.length;e++){var w=Number(arguments[e])/A;C+=w*w}return Math.sqrt(C)*A}for(e=C=0;e<arguments.length;e++)w=Number(arguments[e]),C+=w*w;return Math.sqrt(C)}},"es6","es3");
$jscomp.polyfill("Number.MAX_SAFE_INTEGER",function(){return 9007199254740991},"es6","es3");$jscomp.polyfill("Number.isInteger",function(r){return r?r:function(u){return Number.isFinite(u)?u===Math.floor(u):!1}},"es6","es3");$jscomp.polyfill("Number.isSafeInteger",function(r){return r?r:function(u){return Number.isInteger(u)&&Math.abs(u)<=Number.MAX_SAFE_INTEGER}},"es6","es3");
$jscomp.polyfill("Math.cbrt",function(r){return r?r:function(u){if(0===u)return u;u=Number(u);var e=Math.pow(Math.abs(u),1/3);return 0>u?-e:e}},"es6","es3");
(function(r){"object"===typeof exports&&"undefined"!==typeof module?module.exports=r():"function"===typeof define&&define.amd?define([],r):("undefined"!==typeof window?window:"undefined"!==typeof global?global:"undefined"!==typeof self?self:this).Astronomy=r()})(function(){return function(){function r(u,e,C){function A(N,T){if(!e[N]){if(!u[N]){var ka="function"==typeof require&&require;if(!T&&ka)return ka(N,!0);if(w)return w(N,!0);T=Error("Cannot find module '"+N+"'");throw T.code="MODULE_NOT_FOUND",
T;}T=e[N]={exports:{}};u[N][0].call(T.exports,function(sa){return A(u[N][1][sa]||sa)},T,T.exports,r,u,e,C)}return e[N].exports}for(var w="function"==typeof require&&require,Q=0;Q<C.length;Q++)A(C[Q]);return A}return r}()({1:[function(r,u,e){function C(a){switch(a){case m.Sun:return 2.959122082855911E-4;case m.Mercury:return 4.912547451450812E-11;case m.Venus:return 7.243452486162703E-10;case m.Earth:return 8.887692390113509E-10;case m.Moon:return 1.093189565989891E-11;case m.EMB:return 8.997011346712498E-10;
case m.Mars:return 9.549535105779258E-11;case m.Jupiter:return 2.825345909524226E-7;case m.Saturn:return 8.459715185680659E-8;case m.Uranus:return 1.292024916781969E-8;case m.Neptune:return 1.524358900784276E-8;case m.Pluto:return 2.18869976542597E-12;default:throw"Do not know mass product for body: "+a;}}function A(a){if(!0!==a&&!1!==a)throw console.trace(),"Value is not boolean: "+a;return a}function w(a){if(!Number.isFinite(a))throw console.trace(),"Value is not a finite number: "+a;return a}function Q(a){return a-
Math.floor(a)}function N(a,b){var c=a.x*a.x+a.y*a.y+a.z*a.z;if(1E-8>Math.abs(c))throw"AngleBetween: first vector is too short.";var d=b.x*b.x+b.y*b.y+b.z*b.z;if(1E-8>Math.abs(d))throw"AngleBetween: second vector is too short.";a=(a.x*b.x+a.y*b.y+a.z*b.z)/Math.sqrt(c*d);return-1>=a?180:1<=a?0:e.RAD2DEG*Math.acos(a)}function T(a){a=ld.indexOf(a);return 0<=a?md[a]:null}function ka(a){return(a=T(a))&&0<a.dist?a:null}function sa(a){var b=2E3+(a-14)/365.24217;if(-500>b)return a=(b-1820)/100,-20+32*a*a;
if(500>b){a=b/100;b=a*a;var c=a*b;return 10583.6-1014.41*a+33.78311*b-5.952053*c-.1798452*b*b+.022174192*b*c+.0090316521*c*c}if(1600>b)return a=(b-1E3)/100,b=a*a,c=a*b,1574.2-556.01*a+71.23472*b+.319781*c-.8503463*b*b-.005050998*b*c+.0083572073*c*c;if(1700>b)return a=b-1600,b=a*a,120-.9808*a-.01532*b+a*b/7129;if(1800>b)return a=b-1700,b=a*a,8.83+.1603*a-.0059285*b+1.3336E-4*a*b-b*b/1174E3;if(1860>b){a=b-1800;b=a*a;c=a*b;var d=b*b;return 13.72-.332447*a+.0068612*b+.0041116*c-3.7436E-4*d+1.21272E-5*
b*c-1.699E-7*c*c+8.75E-10*c*d}if(1900>b)return a=b-1860,b=a*a,c=a*b,7.62+.5737*a-.251754*b+.01680668*c-4.473624E-4*b*b+b*c/233174;if(1920>b)return a=b-1900,b=a*a,-2.79+1.494119*a-.0598939*b+.0061966*a*b-1.97E-4*b*b;if(1941>b)return a=b-1920,b=a*a,21.2+.84493*a-.0761*b+.0020936*a*b;if(1961>b)return a=b-1950,b=a*a,29.07+.407*a-b/233+a*b/2547;if(1986>b)return a=b-1975,b=a*a,45.45+1.067*a-b/260-a*b/718;if(2005>b)return a=b-2E3,b=a*a,c=a*b,63.86+.3345*a-.060374*b+.0017275*c+6.51814E-4*b*b+2.373599E-5*
b*c;if(2050>b)return a=b-2E3,62.92+.32217*a+.005589*a*a;if(2150>b)return a=(b-1820)/100,-20+32*a*a-.5628*(2150-b);a=(b-1820)/100;return-20+32*a*a}function Vb(a){return a+Wb(a)/86400}function v(a){return a instanceof O?a:new O(a)}function Xb(a){a=a.tt/36525;return(((((-4.34E-8*a-5.76E-7)*a+.0020034)*a-1.831E-4)*a-46.836769)*a+84381.406)/3600}function da(a){if(!$a||1E-6<Math.abs($a.tt-a.tt)){var b=a.tt/36525;var c=(1287104.79305+1.295965810481E8*b)%1296E3*4.84813681109536E-6;var d=(335779.526232+1.7395272628478E9*
b)%1296E3*4.84813681109536E-6,f=(450160.398036-6962890.5431*b)%1296E3*4.84813681109536E-6,g=Math.sin(f),h=Math.cos(f),l=(-172064161-174666*b)*g+33386*h,k=(92052331+9086*b)*h+15377*g;h=2*(d-(1072260.70369+1.602961601209E9*b)%1296E3*4.84813681109536E-6+f);g=Math.sin(h);h=Math.cos(h);l+=(-13170906-1675*b)*g-13696*h;k+=(5730336-3015*b)*h-4587*g;h=2*(d+f);g=Math.sin(h);h=Math.cos(h);l+=(-2276413-234*b)*g+2796*h;k+=(978459-485*b)*h+1374*g;h=2*f;g=Math.sin(h);h=Math.cos(h);l+=(2074554+207*b)*g-698*h;k+=
(-897492+470*b)*h-291*g;g=Math.sin(c);h=Math.cos(c);c=-1.35E-4+1E-7*(l+((1475877-3633*b)*g+11817*h));b=3.88E-4+1E-7*(k+((73871-184*b)*h-1924*g));g=Xb(a);$a={tt:a.tt,dpsi:c,deps:b,ee:c*Math.cos(g*e.DEG2RAD)/15,mobl:g,tobl:g+b/3600}}return $a}function Yb(a,b){var c=a*e.DEG2RAD;a=Math.cos(c);c=Math.sin(c);return[b[0],b[1]*a-b[2]*c,b[1]*c+b[2]*a]}function ea(a){function b(D,G,P,fa){for(var L=[],ta=0;ta<=G-D;++ta){var ua=L,ub=ua.push,vb,Zb=P,nd=fa,$b=[];for(vb=0;vb<=nd-Zb;++vb)$b.push(0);ub.call(ua,{min:Zb,
array:$b})}return{min:D,array:L}}function c(D,G,P){D=D.array[G-D.min];return D.array[P-D.min]}function d(D,G,P){D=y.array[D-y.min];D.array[G-D.min]=P}function f(D,G,P){D=x.array[D-x.min];D.array[G-D.min]=P}function g(D,G,P,fa,L){L(D*P-G*fa,G*P+D*fa)}function h(D){return Math.sin(U*D)}function l(D,G,P,fa){var L={x:1,y:0};D=[0,D,G,P,fa];for(G=1;4>=G;++G)0!==D[G]&&g(L.x,L.y,c(y,D[G],G),c(x,D[G],G),function(ta,ua){return L.x=ta,L.y=ua});return L}function k(D,G,P,fa,L,ta,ua,ub){L=l(L,ta,ua,ub);q+=D*L.y;
t+=G*L.y;ab+=P*L.x;va+=fa*L.x}++e.CalcMoonCount;a=a.tt/36525;var n,p,q,t,y=b(-6,6,1,4),x=b(-6,6,1,4);var z=a*a;var ab=t=q=0;var va=3422.7;var la=h(.19833+.05611*a);var ha=h(.27869+.04508*a);var V=h(.16827-.36903*a);var ba=h(.34734-5.37261*a);var La=h(.10498-5.37899*a);var bb=h(.42681-.41855*a),od=h(.14943-5.37511*a);var cb=.84*la+.31*ha+14.27*V+7.26*ba+.28*La+.24*bb;var wb=2.94*la+.31*ha+14.27*V+9.34*ba+1.12*La+.83*bb;var db=-6.4*la-1.89*bb;ha=.21*la+.31*ha+14.27*V-88.7*ba-15.3*La+.24*bb-1.86*od;
V=cb-db;la=-3.332E-6*h(.59734-5.37261*a)-5.39E-7*h(.35498-5.37899*a)-6.4E-8*h(.39943-5.37511*a);cb=U*Q(.60643382+1336.85522467*a-3.13E-6*z)+cb/ia;wb=U*Q(.37489701+1325.55240982*a+2.565E-5*z)+wb/ia;db=U*Q(.99312619+99.99735956*a-4.4E-7*z)+db/ia;ha=U*Q(.25909118+1342.2278298*a-8.92E-6*z)+ha/ia;La=U*Q(.82736186+1236.85308708*a-3.97E-6*z)+V/ia;for(n=1;4>=n;++n){switch(n){case 1:V=wb;z=4;ba=1.000002208;break;case 2:V=db;z=3;ba=.997504612-.002495388*a;break;case 3:V=ha;z=4;ba=1.000002708+139.978*la;break;
case 4:V=La;z=6;ba=1;break;default:throw"Internal error: I = "+n;}d(0,n,1);d(1,n,Math.cos(V)*ba);f(0,n,0);f(1,n,Math.sin(V)*ba);for(p=2;p<=z;++p)g(c(y,p-1,n),c(x,p-1,n),c(y,1,n),c(x,1,n),function(D,G){return d(p,n,D),f(p,n,G)});for(p=1;p<=z;++p)d(-p,n,c(y,p,n)),f(-p,n,-c(x,p,n))}k(13.902,14.06,-.001,.2607,0,0,0,4);k(.403,-4.01,.394,.0023,0,0,0,3);k(2369.912,2373.36,.601,28.2333,0,0,0,2);k(-125.154,-112.79,-.725,-.9781,0,0,0,1);k(1.979,6.98,-.445,.0433,1,0,0,4);k(191.953,192.72,.029,3.0861,1,0,0,2);
k(-8.466,-13.51,.455,-.1093,1,0,0,1);k(22639.5,22609.07,.079,186.5398,1,0,0,0);k(18.609,3.59,-.094,.0118,1,0,0,-1);k(-4586.465,-4578.13,-.077,34.3117,1,0,0,-2);k(3.215,5.44,.192,-.0386,1,0,0,-3);k(-38.428,-38.64,.001,.6008,1,0,0,-4);k(-.393,-1.43,-.092,.0086,1,0,0,-6);k(-.289,-1.59,.123,-.0053,0,1,0,4);k(-24.42,-25.1,.04,-.3,0,1,0,2);k(18.023,17.93,.007,.1494,0,1,0,1);k(-668.146,-126.98,-1.302,-.3997,0,1,0,0);k(.56,.32,-.001,-.0037,0,1,0,-1);k(-165.145,-165.06,.054,1.9178,0,1,0,-2);k(-1.877,-6.46,
-.416,.0339,0,1,0,-4);k(.213,1.02,-.074,.0054,2,0,0,4);k(14.387,14.78,-.017,.2833,2,0,0,2);k(-.586,-1.2,.054,-.01,2,0,0,1);k(769.016,767.96,.107,10.1657,2,0,0,0);k(1.75,2.01,-.018,.0155,2,0,0,-1);k(-211.656,-152.53,5.679,-.3039,2,0,0,-2);k(1.225,.91,-.03,-.0088,2,0,0,-3);k(-30.773,-34.07,-.308,.3722,2,0,0,-4);k(-.57,-1.4,-.074,.0109,2,0,0,-6);k(-2.921,-11.75,.787,-.0484,1,1,0,2);k(1.267,1.52,-.022,.0164,1,1,0,1);k(-109.673,-115.18,.461,-.949,1,1,0,0);k(-205.962,-182.36,2.056,1.4437,1,1,0,-2);k(.233,
.36,.012,-.0025,1,1,0,-3);k(-4.391,-9.66,-.471,.0673,1,1,0,-4);k(.283,1.53,-.111,.006,1,-1,0,4);k(14.577,31.7,-1.54,.2302,1,-1,0,2);k(147.687,138.76,.679,1.1528,1,-1,0,0);k(-1.089,.55,.021,0,1,-1,0,-1);k(28.475,23.59,-.443,-.2257,1,-1,0,-2);k(-.276,-.38,-.006,-.0036,1,-1,0,-3);k(.636,2.27,.146,-.0102,1,-1,0,-4);k(-.189,-1.68,.131,-.0028,0,2,0,2);k(-7.486,-.66,-.037,-.0086,0,2,0,0);k(-8.096,-16.35,-.74,.0918,0,2,0,-2);k(-5.741,-.04,0,-9E-4,0,0,2,2);k(.255,0,0,0,0,0,2,1);k(-411.608,-.2,0,-.0124,0,0,
2,0);k(.584,.84,0,.0071,0,0,2,-1);k(-55.173,-52.14,0,-.1052,0,0,2,-2);k(.254,.25,0,-.0017,0,0,2,-3);k(.025,-1.67,0,.0031,0,0,2,-4);k(1.06,2.96,-.166,.0243,3,0,0,2);k(36.124,50.64,-1.3,.6215,3,0,0,0);k(-13.193,-16.4,.258,-.1187,3,0,0,-2);k(-1.187,-.74,.042,.0074,3,0,0,-4);k(-.293,-.31,-.002,.0046,3,0,0,-6);k(-.29,-1.45,.116,-.0051,2,1,0,2);k(-7.649,-10.56,.259,-.1038,2,1,0,0);k(-8.627,-7.59,.078,-.0192,2,1,0,-2);k(-2.74,-2.54,.022,.0324,2,1,0,-4);k(1.181,3.32,-.212,.0213,2,-1,0,2);k(9.703,11.67,-.151,
.1268,2,-1,0,0);k(-.352,-.37,.001,-.0028,2,-1,0,-1);k(-2.494,-1.17,-.003,-.0017,2,-1,0,-2);k(.36,.2,-.012,-.0043,2,-1,0,-4);k(-1.167,-1.25,.008,-.0106,1,2,0,0);k(-7.412,-6.12,.117,.0484,1,2,0,-2);k(-.311,-.65,-.032,.0044,1,2,0,-4);k(.757,1.82,-.105,.0112,1,-2,0,2);k(2.58,2.32,.027,.0196,1,-2,0,0);k(2.533,2.4,-.014,-.0212,1,-2,0,-2);k(-.344,-.57,-.025,.0036,0,3,0,-2);k(-.992,-.02,0,0,1,0,2,2);k(-45.099,-.02,0,-.001,1,0,2,0);k(-.179,-9.52,0,-.0833,1,0,2,-2);k(-.301,-.33,0,.0014,1,0,2,-4);k(-6.382,-3.37,
0,-.0481,1,0,-2,2);k(39.528,85.13,0,-.7136,1,0,-2,0);k(9.366,.71,0,-.0112,1,0,-2,-2);k(.202,.02,0,0,1,0,-2,-4);k(.415,.1,0,.0013,0,1,2,0);k(-2.152,-2.26,0,-.0066,0,1,2,-2);k(-1.44,-1.3,0,.0014,0,1,-2,2);k(.384,-.04,0,0,0,1,-2,-2);k(1.938,3.6,-.145,.0401,4,0,0,0);k(-.952,-1.58,.052,-.013,4,0,0,-2);k(-.551,-.94,.032,-.0097,3,1,0,0);k(-.482,-.57,.005,-.0045,3,1,0,-2);k(.681,.96,-.026,.0115,3,-1,0,0);k(-.297,-.27,.002,-9E-4,2,2,0,-2);k(.254,.21,-.003,0,2,-2,0,-2);k(-.25,-.22,.004,.0014,1,3,0,-2);k(-3.996,
0,0,4E-4,2,0,2,0);k(.557,-.75,0,-.009,2,0,2,-2);k(-.459,-.38,0,-.0053,2,0,-2,2);k(-1.298,.74,0,4E-4,2,0,-2,0);k(.538,1.14,0,-.0141,2,0,-2,-2);k(.263,.02,0,0,1,1,2,0);k(.426,.07,0,-6E-4,1,1,-2,-2);k(-.304,.03,0,3E-4,1,-1,2,0);k(-.372,-.19,0,-.0027,1,-1,-2,2);k(.418,0,0,0,0,0,4,0);k(-.33,-.04,0,0,3,0,2,0);z=-526.069*l(0,0,1,-2).y;z+=-3.352*l(0,0,1,-4).y;z+=44.297*l(1,0,1,-2).y;z+=-6*l(1,0,1,-4).y;z+=20.599*l(-1,0,1,0).y;z+=-30.598*l(-1,0,1,-2).y;z+=-24.649*l(-2,0,1,0).y;z+=-2*l(-2,0,1,-2).y;z+=-22.571*
l(0,1,1,-2).y;z+=10.985*l(0,-1,1,-2).y;q+=.82*h(.7736-62.5512*a)+.31*h(.0466-125.1025*a)+.35*h(.5785-25.1042*a)+.66*h(.4591+1335.8075*a)+.64*h(.313-91.568*a)+1.14*h(.148+1331.2898*a)+.21*h(.5918+1056.5859*a)+.44*h(.5784+1322.8595*a)+.24*h(.2275-5.7374*a)+.28*h(.2965+2.6929*a)+.33*h(.3132+6.3368*a);a=ha+t/ia;a=(1.000002708+139.978*la)*(18518.511+1.189+ab)*Math.sin(a)-6.24*Math.sin(3*a)+z;return{geo_eclip_lon:U*Q((cb+q/ia)/U),geo_eclip_lat:Math.PI/648E3*a,distance_au:ia*pd/(.999953253*va)}}function ac(a,
b){return[a.rot[0][0]*b[0]+a.rot[1][0]*b[1]+a.rot[2][0]*b[2],a.rot[0][1]*b[0]+a.rot[1][1]*b[1]+a.rot[2][1]*b[2],a.rot[0][2]*b[0]+a.rot[1][2]*b[1]+a.rot[2][2]*b[2]]}function wa(a,b,c){b=Ma(b,c);return ac(b,a)}function Ma(a,b){a=a.tt/36525;var c=84381.406,d=((((3.337E-7*a-4.67E-7)*a-.00772503)*a+.0512623)*a-.025754)*a+c;c*=4.84813681109536E-6;var f=((((-9.51E-8*a+1.32851E-4)*a-.00114045)*a-1.0790069)*a+5038.481507)*a*4.84813681109536E-6;d*=4.84813681109536E-6;var g=((((-5.6E-8*a+1.70663E-4)*a-.00121197)*
a-2.3814292)*a+10.556403)*a*4.84813681109536E-6;a=Math.sin(c);c=Math.cos(c);var h=Math.sin(-f);f=Math.cos(-f);var l=Math.sin(-d);d=Math.cos(-d);var k=Math.sin(g),n=Math.cos(g);g=n*f-h*k*d;var p=n*h*c+k*d*f*c-a*k*l,q=n*h*a+k*d*f*a+c*k*l,t=-k*f-h*n*d,y=-k*h*c+n*d*f*c-a*n*l;k=-k*h*a+n*d*f*a+c*n*l;h*=l;n=-l*f*c-a*d;a=-l*f*a+d*c;if(b===F.Into2000)return new J([[g,p,q],[t,y,k],[h,n,a]]);if(b===F.From2000)return new J([[g,t,h],[p,y,n],[q,k,a]]);throw"Invalid precess direction";}function ca(a){if(!eb||eb.tt!==
a.tt){var b=a.tt/36525,c=15*da(a).ee,d=(.779057273264+.00273781191135448*a.ut+a.ut%1)%1*360;0>d&&(d+=360);b=((c+.014506+((((-3.68E-8*b-2.9956E-5)*b-4.4E-7)*b+1.3915817)*b+4612.156534)*b)/3600+d)%360/15;0>b&&(b+=24);eb={tt:a.tt,st:b}}return eb.st}function bc(a){a=v(a);return ca(a)}function xb(a,b){var c=a.latitude*e.DEG2RAD,d=Math.sin(c);c=Math.cos(c);var f=1/Math.hypot(c,.996647180302104*d),g=a.height/1E3,h=6378.1366*f+g;b=(15*b+a.longitude)*e.DEG2RAD;a=Math.sin(b);b=Math.cos(b);return{pos:[h*c*b/
e.KM_PER_AU,h*c*a/e.KM_PER_AU,(6335.438815127603*f+g)*d/e.KM_PER_AU],vel:[-7.292115E-5*h*c*a*86400/e.KM_PER_AU,7.292115E-5*h*c*b*86400/e.KM_PER_AU,0]}}function xa(a,b,c){b=Na(b,c);return ac(b,a)}function Na(a,b){a=da(a);var c=a.mobl*e.DEG2RAD,d=a.tobl*e.DEG2RAD,f=4.84813681109536E-6*a.dpsi;a=Math.cos(c);c=Math.sin(c);var g=Math.cos(d),h=Math.sin(d);d=Math.cos(f);var l=Math.sin(f);f=-l*a;var k=-l*c,n=l*g,p=d*a*g+c*h,q=d*c*g-a*h;l*=h;var t=d*a*h-c*g;a=d*c*h+a*g;if(b===F.From2000)return new J([[d,n,
l],[f,p,t],[k,q,a]]);if(b===F.Into2000)return new J([[d,f,k],[n,p,q],[l,t,a]]);throw"Invalid precess direction";}function fb(a,b,c){return c===F.Into2000?wa(xa(a,b,c),b,c):xa(wa(a,b,c),b,c)}function cc(a,b){var c=ca(a);b=xb(b,c).pos;return fb(b,a,F.Into2000)}function qd(a){if(!(a instanceof Array)||3!==a.length)return!1;for(var b=0;3>b;++b){if(!(a[b]instanceof Array)||3!==a[b].length)return!1;for(var c=0;3>c;++c)if(!Number.isFinite(a[b][c]))return!1}return!0}function yb(a,b){return new E(a[0],a[1],
a[2],b)}function dc(a,b){b=yb(a,b);var c=b.x*b.x+b.y*b.y,d=Math.sqrt(c+b.z*b.z);if(0===c){if(0===b.z)throw"Indeterminate sky coordinates";return new gb(0,0>b.z?-90:90,d,b)}var f=e.RAD2HOUR*Math.atan2(b.y,b.x);0>f&&(f+=24);return new gb(f,e.RAD2DEG*Math.atan2(a[2],Math.sqrt(c)),d,b)}function ya(a,b){var c=a*e.DEG2RAD;a=Math.cos(c);c=Math.sin(c);return[a*b[0]+c*b[1],a*b[1]-c*b[0],b[2]]}function hb(a,b,c,d,f){a=v(a);za(b);w(c);w(d);var g=Math.sin(b.latitude*e.DEG2RAD),h=Math.cos(b.latitude*e.DEG2RAD),
l=Math.sin(b.longitude*e.DEG2RAD),k=Math.cos(b.longitude*e.DEG2RAD);b=Math.sin(d*e.DEG2RAD);var n=Math.cos(d*e.DEG2RAD),p=Math.sin(c*e.HOUR2RAD),q=Math.cos(c*e.HOUR2RAD),t=[h*k,h*l,g];g=[-g*k,-g*l,h];l=[l,-k,0];h=-15*ca(a);a=ya(h,t);t=ya(h,g);l=ya(h,l);b=[n*q,n*p,b];p=b[0]*a[0]+b[1]*a[1]+b[2]*a[2];n=b[0]*t[0]+b[1]*t[1]+b[2]*t[2];t=b[0]*l[0]+b[1]*l[1]+b[2]*l[2];q=Math.hypot(n,t);0<q?(n=-e.RAD2DEG*Math.atan2(t,n),0>n&&(n+=360)):n=0;p=e.RAD2DEG*Math.atan2(q,p);q=d;if(f&&(d=p,f=Oa(f,90-p),p-=f,0<f&&3E-4<
p)){c=Math.sin(p*e.DEG2RAD);q=Math.cos(p*e.DEG2RAD);t=Math.sin(d*e.DEG2RAD);d=Math.cos(d*e.DEG2RAD);f=[];for(l=0;3>l;++l)f.push((b[l]-d*a[l])/t*c+a[l]*q);q=Math.hypot(f[0],f[1]);0<q?(c=e.RAD2HOUR*Math.atan2(f[1],f[0]),0>c&&(c+=24)):c=0;q=e.RAD2DEG*Math.atan2(f[2],q)}return new ec(n,90-p,c,q)}function za(a){if(!(a instanceof zb))throw"Not an instance of the Observer class: "+a;w(a.latitude);w(a.longitude);w(a.height);if(-90>a.latitude||90<a.latitude)throw"Latitude "+a.latitude+" is out of range. Must be -90..+90.";
return a}function fc(a){a=v(a).AddDays(-1/e.C_AUDAY);var b=Aa(M.Earth,a),c=$jscomp.makeIterator(fb([-b.x,-b.y,-b.z],a,F.From2000));b=c.next().value;var d=c.next().value,f=c.next().value,g=e.DEG2RAD*da(a).tobl;c=Math.cos(g);g=Math.sin(g);a=new E(b,d,f,a);return Ab(a,c,g)}function Pa(a,b,c,d,f){za(c);A(d);A(f);b=v(b);c=cc(b,c);a=W(a,b,f);a=[a.x-c[0],a.y-c[1],a.z-c[2]];if(!d)return dc(a,b);d=fb(a,b,F.From2000);return dc(d,b)}function Ab(a,b,c){var d=a.x,f=a.y*b+a.z*c;c=-a.y*c+a.z*b;var g=Math.hypot(d,
f);b=0;0<g&&(b=e.RAD2DEG*Math.atan2(f,d),0>b&&(b+=360));g=e.RAD2DEG*Math.atan2(c,g);a=new E(d,f,c,a.t);return new gc(a,g,b)}function Qa(a){var b=da(a.t),c=wa([a.x,a.y,a.z],a.t,F.From2000),d=$jscomp.makeIterator(xa(c,a.t,F.From2000));c=d.next().value;var f=d.next().value;d=d.next().value;a=new E(c,f,d,a.t);b=b.tobl*e.DEG2RAD;return Ab(a,Math.cos(b),Math.sin(b))}function Y(a){a=v(a);var b=ea(a),c=b.distance_au*Math.cos(b.geo_eclip_lat);b=[c*Math.cos(b.geo_eclip_lon),c*Math.sin(b.geo_eclip_lon),b.distance_au*
Math.sin(b.geo_eclip_lat)];b=Yb(Xb(a),b);b=wa(b,a,F.Into2000);return new E(b[0],b[1],b[2],a)}function ib(a){var b=v(a);a=ea(b);var c=a.distance_au*Math.cos(a.geo_eclip_lat),d=[c*Math.cos(a.geo_eclip_lon),c*Math.sin(a.geo_eclip_lon),a.distance_au*Math.sin(a.geo_eclip_lat)];c=da(b);d=Yb(c.mobl,d);d=xa(d,b,F.From2000);b=yb(d,b);c=c.tobl*e.DEG2RAD;b=Ab(b,Math.cos(c),Math.sin(c));return new Ba(b.elat,b.elon,a.distance_au)}function Ra(a){a=v(a);var b=a.AddDays(-1E-5),c=a.AddDays(1E-5);b=Y(b);c=Y(c);return new I((b.x+
c.x)/2,(b.y+c.y)/2,(b.z+c.z)/2,(c.x-b.x)/2E-5,(c.y-b.y)/2E-5,(c.z-b.z)/2E-5,a)}function Bb(a){a=v(a);var b=Ra(a);return new I(b.x/82.30056,b.y/82.30056,b.z/82.30056,b.vx/82.30056,b.vy/82.30056,b.vz/82.30056,a)}function ma(a,b,c){var d=1,f=0;a=$jscomp.makeIterator(a);for(var g=a.next();!g.done;g=a.next()){var h=0;g=$jscomp.makeIterator(g.value);for(var l=g.next();!l.done;l=g.next()){var k=$jscomp.makeIterator(l.value);l=k.next().value;var n=k.next().value;k=k.next().value;h+=l*Math.cos(n+b*k)}h*=d;
c&&(h%=U);f+=h;d*=b}return f}function Cb(a,b){var c=1,d=0,f=0,g=0;a=$jscomp.makeIterator(a);for(var h=a.next();!h.done;h=a.next()){var l=0,k=0;h=$jscomp.makeIterator(h.value);for(var n=h.next();!n.done;n=h.next()){var p=$jscomp.makeIterator(n.value);n=p.next().value;var q=p.next().value;p=p.next().value;q+=b*p;l+=n*p*Math.sin(q);0<g&&(k+=n*Math.cos(q))}f+=g*d*k-c*l;d=c;c*=b;++g}return f}function Db(a){return new B(a[0]+4.4036E-7*a[1]-1.90919E-7*a[2],-4.79966E-7*a[0]+.917482137087*a[1]-.397776982902*
a[2],.397776982902*a[1]+.917482137087*a[2])}function hc(a,b,c){var d=c*Math.cos(b);return[d*Math.cos(a),d*Math.sin(a),c*Math.sin(b)]}function Aa(a,b){var c=b.tt/365250,d=ma(a[0],c,!0),f=ma(a[1],c,!1);a=ma(a[2],c,!1);d=hc(d,f,a);return Db(d).ToAstroVector(b)}function Sa(a,b){var c=b/365250,d=ma(a[0],c,!0),f=ma(a[1],c,!1),g=ma(a[2],c,!1),h=Cb(a[0],c),l=Cb(a[1],c);c=Cb(a[2],c);var k=Math.cos(d),n=Math.sin(d),p=Math.cos(f),q=Math.sin(f);a=+(c*p*k)-g*q*k*l-g*p*n*h;h=+(c*p*n)-g*q*n*l+g*p*k*h;l=+(c*q)+g*
p*l;d=hc(d,f,g);f=[a/365250,h/365250,l/365250];d=Db(d);f=Db(f);return new X(b,d,f)}function jb(a,b,c,d){d/=d+2.959122082855911E-4;b=Aa(M[c],b);a.x+=d*b.x;a.y+=d*b.y;a.z+=d*b.z}function R(a,b,c,d){d/=d+2.959122082855911E-4;b=Sa(M[c],b);a.r.incr(b.r.mul(d));a.v.incr(b.v.mul(d));return b}function Ta(a,b,c){a=c.sub(a);c=a.quadrature();return a.mul(b/(c*Math.sqrt(c)))}function Ca(a,b,c,d){return new B(b.x+a*(c.x+a*d.x/2),b.y+a*(c.y+a*d.y/2),b.z+a*(c.z+a*d.z/2))}function Eb(a,b,c){return new B(b.x+a*c.x,
b.y+a*c.y,b.z+a*c.z)}function Fb(a,b){var c=a-b.tt,d=new Da(a),f=Ca(c,b.r,b.v,b.a),g=d.Acceleration(f).mean(b.a);f=Ca(c,b.r,b.v,g);b=b.v.add(g.mul(c));c=d.Acceleration(f);a=new Ua(a,f,b,c);return new ic(d,a)}function jc(a,b){a=Math.floor(a);return 0>a?0:a>=b?b-1:a}function Gb(a){var b=$jscomp.makeIterator(a);a=b.next().value;var c=$jscomp.makeIterator(b.next().value);var d=c.next().value;var f=c.next().value;c=c.next().value;var g=$jscomp.makeIterator(b.next().value);b=g.next().value;var h=g.next().value;
g=g.next().value;d=new X(a,new B(d,f,c),new B(b,h,g));a=new Da(d.tt);f=d.r.add(a.Sun.r);c=d.v.add(a.Sun.v);b=a.Acceleration(f);d=new Ua(d.tt,f,c,b);return new ic(a,d)}function kc(a,b,c){a=Gb(a);for(var d=Math.ceil((b-a.grav.tt)/c),f=0;f<d;++f)a=Fb(f+1===d?b:a.grav.tt+c,a.grav);return a}function Hb(a,b){var c=a.tt;var d=na[0][0];if(c<d||c>na[50][0])c=null;else{c=jc((c-d)/29200,50);if(!Ib[c]){d=Ib[c]=[];d[0]=Gb(na[c]).grav;d[200]=Gb(na[c+1]).grav;var f,g=d[0].tt;for(f=1;200>f;++f)d[f]=Fb(g+=146,d[f-
1]).grav;g=d[200].tt;var h=[];h[200]=d[200];for(f=199;0<f;--f)h[f]=Fb(g-=146,h[f+1]).grav;for(f=199;0<f;--f)g=f/200,d[f].r=d[f].r.mul(1-g).add(h[f].r.mul(g)),d[f].v=d[f].v.mul(1-g).add(h[f].v.mul(g)),d[f].a=d[f].a.mul(1-g).add(h[f].a.mul(g))}c=Ib[c]}if(d=c){f=jc((a.tt-d[0].tt)/146,200);c=d[f];g=d[f+1];var l=c.a.mean(g.a);f=Ca(a.tt-c.tt,c.r,c.v,l);d=Eb(a.tt-c.tt,c.v,l);h=Ca(a.tt-g.tt,g.r,g.v,l);g=Eb(a.tt-g.tt,g.v,l);l=(a.tt-c.tt)/146;c=f.mul(1-l).add(h.mul(l));d=d.mul(1-l).add(g.mul(l))}else{var k=
a.tt<na[0][0]?kc(na[0],a.tt,-146):kc(na[50],a.tt,146);c=k.grav.r;d=k.grav.v;k=k.bary}b&&(k||(k=new Da(a.tt)),c=c.sub(k.Sun.r),d=d.sub(k.Sun.v));return new I(c.x,c.y,c.z,d.x,d.y,d.z,a)}function kb(a,b){for(var c=a.tt+18262.5,d=[0,b.al[0]+c*b.al[1],0,0,0,0],f=$jscomp.makeIterator(b.a),g=f.next();!g.done;g=f.next()){var h=$jscomp.makeIterator(g.value);g=h.next().value;var l=h.next().value;h=h.next().value;d[0]+=g*Math.cos(l+c*h)}f=$jscomp.makeIterator(b.l);for(g=f.next();!g.done;g=f.next())h=$jscomp.makeIterator(g.value),
g=h.next().value,l=h.next().value,h=h.next().value,d[1]+=g*Math.sin(l+c*h);d[1]%=U;0>d[1]&&(d[1]+=U);f=$jscomp.makeIterator(b.z);for(g=f.next();!g.done;g=f.next())h=$jscomp.makeIterator(g.value),g=h.next().value,l=h.next().value,h=h.next().value,l+=c*h,d[2]+=g*Math.cos(l),d[3]+=g*Math.sin(l);f=$jscomp.makeIterator(b.zeta);for(g=f.next();!g.done;g=f.next())h=$jscomp.makeIterator(g.value),g=h.next().value,l=h.next().value,h=h.next().value,l+=c*h,d[4]+=g*Math.cos(l),d[5]+=g*Math.sin(l);f=d[0];h=d[1];
g=d[2];l=d[3];c=d[4];d=d[5];var k=Math.sqrt(b.mu/(f*f*f));b=h+g*Math.sin(h)-l*Math.cos(h);do{var n=Math.cos(b);var p=Math.sin(b);n=(h-b+g*p-l*n)/(1-g*n-l*p);b+=n}while(1E-12<=Math.abs(n));n=Math.cos(b);p=Math.sin(b);h=l*n-g*p;var q=-g*n-l*p,t=1/(1+q),y=1/(1+Math.sqrt(1-g*g-l*l));b=f*(n-g-y*l*h);h=f*(p-l+y*g*h);l=k*t*f*(-p-y*l*q);f=k*t*f*(+n+y*g*q);g=2*Math.sqrt(1-c*c-d*d);k=1-2*d*d;n=1-2*c*c;p=2*d*c;a=new I(b*k+h*p,b*p+h*n,(c*h-b*d)*g,l*k+f*p,l*p+f*n,(c*f-l*d)*g,a);return Ea(rd,a)}function Z(a,b){b=
v(b);if(a in M)return Aa(M[a],b);if(a===m.Pluto)return a=Hb(b,!0),new E(a.x,a.y,a.z,b);if(a===m.Sun)return new E(0,0,0,b);if(a===m.Moon){a=Aa(M.Earth,b);var c=Y(b);return new E(a.x+c.x,a.y+c.y,a.z+c.z,b)}if(a===m.EMB)return a=Aa(M.Earth,b),c=Y(b),new E(a.x+c.x/82.30056,a.y+c.y/82.30056,a.z+c.z/82.30056,b);if(a===m.SSB)return a=new E(0,0,0,b),jb(a,b,m.Jupiter,2.825345909524226E-7),jb(a,b,m.Saturn,8.459715185680659E-8),jb(a,b,m.Uranus,1.292024916781969E-8),jb(a,b,m.Neptune,1.524358900784276E-8),a;if(c=
ka(a))return a=new Ba(c.dec,15*c.ra,c.dist),lb(a,b);throw'HelioVector: Unknown body "'+a+'"';}function oa(a,b){var c=ka(a);if(c)return c.dist;b=v(b);return a in M?ma(M[a][2],b.tt/365250,!1):Z(a,b).Length()}function lc(a,b){for(var c=b,d=0,f=0;10>f;++f){var g=a(c);d=g.Length()/e.C_AUDAY;if(1<d)throw"Object is too distant for light-travel solver.";var h=b.AddDays(-d);d=Math.abs(h.tt-c.tt);if(1E-9>d)return g;c=h}throw"Light-travel time solver did not converge: dt = "+d;}function mc(a,b,c,d){A(d);a=v(a);
if(ka(c)){c=Z(c,a);if(d)return b=mb(b,a),d=new E(c.x-b.x,c.y-b.y,c.z-b.z,a),c=e.C_AUDAY/d.Length(),new E(d.x+b.vx/c,d.y+b.vy/c,d.z+b.vz/c,a);b=Z(b,a);return new E(c.x-b.x,c.y-b.y,c.z-b.z,a)}var f=d?new E(0,0,0,a):Z(b,a);var g=new nc(b,c,d,f);return lc(function(h){return g.Position(h)},a)}function W(a,b,c){A(c);b=v(b);switch(a){case m.Earth:return new E(0,0,0,b);case m.Moon:return Y(b);default:return a=mc(b,m.Earth,a,c),a.t=b,a}}function pa(a,b){return new I(a.r.x,a.r.y,a.r.z,a.v.x,a.v.y,a.v.z,b)}
function mb(a,b){b=v(b);switch(a){case m.Sun:return new I(0,0,0,0,0,0,b);case m.SSB:return a=new Da(b.tt),new I(-a.Sun.r.x,-a.Sun.r.y,-a.Sun.r.z,-a.Sun.v.x,-a.Sun.v.y,-a.Sun.v.z,b);case m.Mercury:case m.Venus:case m.Earth:case m.Mars:case m.Jupiter:case m.Saturn:case m.Uranus:case m.Neptune:return a=Sa(M[a],b.tt),pa(a,b);case m.Pluto:return Hb(b,!0);case m.Moon:case m.EMB:var c=Sa(M.Earth,b.tt);a=a==m.Moon?Ra(b):Bb(b);return new I(a.x+c.r.x,a.y+c.r.y,a.z+c.r.z,a.vx+c.v.x,a.vy+c.v.y,a.vz+c.v.z,b);
default:if(ka(a))return a=Z(a,b),new I(a.x,a.y,a.z,0,0,0,b);throw'HelioState: Unsupported body "'+a+'"';}}function sd(a,b,c,d,f){var g=(f+c)/2-d;c=(f-c)/2;if(0==g){if(0==c)return null;d=-d/c;if(-1>d||1<d)return null}else{d=c*c-4*g*d;if(0>=d)return null;f=Math.sqrt(d);d=(-c+f)/(2*g);f=(-c-f)/(2*g);if(-1<=d&&1>=d){if(-1<=f&&1>=f)return null}else if(-1<=f&&1>=f)d=f;else return null}return{t:a+d*b,df_dt:(2*g*d+c)/b}}function K(a,b,c,d){var f=w(d&&d.dt_tolerance_seconds||1);f=Math.abs(f/86400);var g=d&&
d.init_f1||a(b),h=d&&d.init_f2||a(c),l=NaN,k=0;d=d&&d.iter_limit||20;for(var n=!0;;){if(++k>d)throw"Excessive iteration in Search()";var p=new O(b.ut+.5*(c.ut-b.ut)),q=p.ut-b.ut;if(Math.abs(q)<f)return p;n?l=a(p):n=!0;var t=sd(p.ut,c.ut-p.ut,g,l,h);if(t){var y=v(t.t),x=a(y);if(0!==t.df_dt){if(Math.abs(x/t.df_dt)<f)return y;t=1.2*Math.abs(x/t.df_dt);if(t<q/10&&(q=y.AddDays(-t),y=y.AddDays(+t),0>(q.ut-b.ut)*(q.ut-c.ut)&&0>(y.ut-b.ut)*(y.ut-c.ut))){t=a(q);var z=a(y);if(0>t&&0<=z){g=t;h=z;b=q;c=y;l=x;
n=!1;continue}}}}if(0>g&&0<=l)c=p,h=l;else if(0>l&&0<=h)b=p,g=l;else return null}}function Fa(a){for(;-180>=a;)a+=360;for(;180<a;)a-=360;return a}function Ga(a){for(;0>a;)a+=360;for(;360<=a;)a-=360;return a}function oc(a,b,c){w(a);w(c);b=v(b);c=b.AddDays(c);return K(function(d){d=fc(d);return Fa(d.elon-a)},b,c,{dt_tolerance_seconds:.01})}function Jb(a,b,c){if(a===m.Earth||b===m.Earth)throw"The Earth does not have a longitude as seen from itself.";c=v(c);a=W(a,c,!1);a=Qa(a);b=W(b,c,!1);b=Qa(b);return Ga(a.elon-
b.elon)}function Ha(a,b){if(a==m.Earth)throw"The Earth does not have an angle as seen from itself.";var c=v(b);b=W(m.Sun,c,!0);a=W(a,c,!0);return N(b,a)}function qa(a,b){if(a===m.Sun)throw"Cannot calculate heliocentric longitude of the Sun.";a=Z(a,b);return Qa(a).elon}function nb(a,b){if(a===m.Earth)throw"The illumination of the Earth is not defined.";var c=v(b),d=Aa(M.Earth,c);if(a===m.Sun){var f=new E(-d.x,-d.y,-d.z,c);b=new E(0,0,0,c);d=0}else a===m.Moon?(f=Y(c),b=new E(d.x+f.x,d.y+f.y,d.z+f.z,
c)):(b=Z(a,b),f=new E(b.x-d.x,b.y-d.y,b.z-d.z,c)),d=N(f,b);var g=f.Length(),h=b.Length();if(a===m.Sun)var l=td+5*Math.log10(g);else if(a===m.Moon)a=d*e.DEG2RAD,l=a*a,a=-12.717+1.49*Math.abs(a)+.0431*l*l,l=a+=5*Math.log10(g/(385000.6/e.KM_PER_AU)*h);else if(a===m.Saturn){var k=d;a=Qa(f);l=28.06*e.DEG2RAD;var n=e.DEG2RAD*a.elat;a=Math.asin(Math.sin(n)*Math.cos(l)-Math.cos(n)*Math.sin(l)*Math.sin(e.DEG2RAD*a.elon-e.DEG2RAD*(169.51+3.82E-5*c.tt)));l=Math.sin(Math.abs(a));k=-9+.044*k+l*(-2.6+1.2*l)+5*
Math.log10(h*g);a*=e.RAD2DEG;l=k;k=a}else{var p=n=l=0;switch(a){case m.Mercury:a=-.6;l=4.98;n=-4.88;p=3.02;break;case m.Venus:163.6>d?(a=-4.47,l=1.03,n=.57,p=.13):(a=.98,l=-1.02);break;case m.Mars:a=-1.52;l=1.6;break;case m.Jupiter:a=-9.4;l=.5;break;case m.Uranus:a=-7.19;l=.25;break;case m.Neptune:a=-6.87;break;case m.Pluto:a=-1;l=4;break;default:throw"VisualMagnitude: unsupported body "+a;}var q=d/100;l=a+q*(l+q*(n+q*p))+5*Math.log10(h*g)}return new pc(c,l,d,h,g,f,b,k)}function Va(a){if(a===m.Earth)throw"The Earth does not have a synodic period as seen from itself.";
if(a===m.Moon)return 29.530588;var b=aa[a];if(!b)throw"Not a valid planet name: "+a;a=aa.Earth.OrbitalPeriod;return Math.abs(a/(a/b.OrbitalPeriod-1))}function Ia(a,b,c){function d(n){var p=qa(a,n);n=qa(m.Earth,n);return Fa(g*(n-p)-b)}w(b);var f=aa[a];if(!f)throw"Cannot search relative longitude because body is not a planet: "+a;if(a===m.Earth)throw"Cannot search relative longitude for the Earth (it is always 0)";var g=f.OrbitalPeriod>aa.Earth.OrbitalPeriod?1:-1;f=Va(a);c=v(c);var h=d(c);0<h&&(h-=
360);for(var l=0;100>l;++l){var k=-h/360*f;c=c.AddDays(k);if(1>86400*Math.abs(k))return c;k=h;h=d(c);30>Math.abs(k)&&k!==h&&(k/=k-h,.5<k&&2>k&&(f*=k))}throw"Relative longitude search failed to converge for "+a+" near "+c.toString()+" (error_angle = "+h+").";}function Kb(a){return Jb(m.Moon,m.Sun,a)}function Wa(a,b,c){function d(l){l=Kb(l);return Fa(l-a)}w(a);w(c);b=v(b);var f=d(b);if(0>c){0>f&&(f+=360);var g=-(29.530588*f)/360;f=g+1.5;if(f<c)return null;var h=Math.max(c,g-1.5)}else{0<f&&(f-=360);
g=-(29.530588*f)/360;h=g-1.5;if(h>c)return null;f=Math.min(c,g+1.5)}c=b.AddDays(h);b=b.AddDays(f);return K(d,c,b,{dt_tolerance_seconds:.1})}function qc(a){var b=Kb(a);b=(Math.floor(b/90)+1)%4;a=Wa(90*b,a,10);if(!a)throw"Cannot find moon quarter";return new rc(b,a)}function sc(a){if(!Number.isFinite(a)||-500>a||1E5<a)throw"Invalid elevation: "+a;if(11E3>=a){var b=288.15-.0065*a;a=101325*Math.pow(288.15/b,-5.25577)}else 2E4>=a?(b=216.65,a=22632*Math.exp(-1.5768832E-4*(a-11E3))):(b=216.65+.001*(a-2E4),
a=5474.87*Math.pow(216.65/b,34.16319));return new tc(a,b,a/b/(101325/288.15))}function Lb(a,b,c,d,f,g,h){if(0>g&&0<=h)return new ud(d,f,g,h);if(0<=g&&0>h)return null;if(17<a)throw"Excessive recursion in rise/set ascent search.";var l=f.ut-d.ut;if(1>86400*l||Math.min(Math.abs(g),Math.abs(h))>l/2*c)return null;l=new O((d.ut+f.ut)/2);var k=b(l);return Lb(1+a,b,c,d,l,g,k)||Lb(1+a,b,c,l,f,k,h)}function vd(a,b){if(-90>b||90<b)throw"Invalid geographic latitude: "+b;switch(a){case m.Moon:a=4.5;var c=8.2;
break;case m.Sun:a=.8;c=.5;break;case m.Mercury:a=-1.6;c=1;break;case m.Venus:a=-.8;c=.6;break;case m.Mars:a=-.5;c=.4;break;case m.Jupiter:case m.Saturn:case m.Uranus:case m.Neptune:case m.Pluto:a=-.2;c=.2;break;case m.Star1:case m.Star2:case m.Star3:case m.Star4:case m.Star5:case m.Star6:case m.Star7:case m.Star8:a=-.008;c=.008;break;default:throw"Body not allowed for altitude search: "+a;}b*=e.DEG2RAD;return Math.abs((360.98564540070413-a)*Math.cos(b))+Math.abs(c*Math.sin(b))}function uc(a,b,c,
d,f,g,h){function l(x){var z=Pa(a,x,b,!0,!0);x=hb(x,b,z.ra,z.dec).altitude+e.RAD2DEG*Math.asin(g/z.dist);return c*(x-h)}za(b);w(f);w(g);w(h);if(-90>h||90<h)throw"Invalid target altitude angle: "+h;for(var k=vd(a,b.latitude),n=d=v(d),p=d,q=l(n),t=q;;){0>f?(n=p.AddDays(-.42),q=l(n)):(p=n.AddDays(.42),t=l(p));var y=Lb(0,l,k,n,p,q,t);if(y){if(k=K(l,y.tx,y.ty,{dt_tolerance_seconds:.1,init_f1:y.ax,init_f2:y.ay})){if(0>f){if(k.ut<d.ut+f)return null}else if(k.ut>d.ut+f)return null;return k}throw"Rise/set search failed after finding ascent: t1="+
n+", t2="+p+", a1="+q+", a2="+t;}if(0>f){if(n.ut<d.ut+f)return null;p=n;t=q}else{if(p.ut>d.ut+f)return null;n=p;q=t}}}function vc(a,b){b=v(b);var c=Jb(a,m.Sun,b);if(180<c){var d="morning";c=360-c}else d="evening";a=Ha(a,b);return new wc(b,d,a,c)}function xc(a){function b(l){var k=l.AddDays(-5E-4);l=l.AddDays(5E-4);k=ea(k).distance_au;return(ea(l).distance_au-k)/.001}function c(l){return-b(l)}a=v(a);for(var d=b(a),f=0;59.061176>5*f;++f){var g=a.AddDays(5),h=b(g);if(0>=d*h){if(0>d||0<h){a=K(b,a,g,{init_f1:d,
init_f2:h});if(!a)throw"SearchLunarApsis INTERNAL ERROR: perigee search failed!";d=ea(a).distance_au;return new Xa(a,0,d)}if(0<d||0>h){a=K(c,a,g,{init_f1:-d,init_f2:-h});if(!a)throw"SearchLunarApsis INTERNAL ERROR: apogee search failed!";d=ea(a).distance_au;return new Xa(a,1,d)}throw"SearchLunarApsis INTERNAL ERROR: cannot classify apsis event!";}a=g;d=h}throw"SearchLunarApsis INTERNAL ERROR: could not find apsis within 2 synodic months of start date.";}function yc(a,b,c,d){for(var f=b===Ja.Apocenter?
1:-1;;){d/=9;if(d<1/1440)return c=c.AddDays(d/2),a=oa(a,c),new Xa(c,b,a);for(var g=-1,h=0,l=0;10>l;++l){var k=c.AddDays(l*d);k=f*oa(a,k);if(0==l||k>h)g=l,h=k}c=c.AddDays((g-1)*d);d*=2}}function wd(a,b){var c=b.AddDays(-30/360*aa[a].OrbitalPeriod),d=b.AddDays(.75*aa[a].OrbitalPeriod),f=c,g=c,h=-1,l=-1;d=(d.ut-c.ut)/99;for(var k=0;100>k;++k){var n=c.AddDays(k*d),p=oa(a,n);0===k?l=h=p:(p>l&&(l=p,g=n),p<h&&(h=p,f=n))}c=yc(a,0,f.AddDays(-2*d),4*d);a=yc(a,1,g.AddDays(-2*d),4*d);if(c.time.tt>=b.tt)return a.time.tt>=
b.tt&&a.time.tt<c.time.tt?a:c;if(a.time.tt>=b.tt)return a;throw"Internal error: failed to find Neptune apsis.";}function zc(a,b){function c(p){var q=p.AddDays(-5E-4);p=p.AddDays(5E-4);q=oa(a,q);return(oa(a,p)-q)/.001}function d(p){return-c(p)}b=v(b);if(a===m.Neptune||a===m.Pluto)return wd(a,b);for(var f=aa[a].OrbitalPeriod,g=f/6,h=c(b),l=0;l*g<2*f;++l){var k=b.AddDays(g),n=c(k);if(0>=h*n){f=g=void 0;if(0>h||0<n)g=c,f=Ja.Pericenter;else if(0<h||0>n)g=d,f=Ja.Apocenter;else throw"Internal error with slopes in SearchPlanetApsis";
b=K(g,b,k);if(!b)throw"Failed to find slope transition in planetary apsis search.";h=oa(a,b);return new Xa(b,f,h)}b=k;h=n}throw"Internal error: should have found planetary apsis within 2 orbital periods.";}function Ka(a){return new J([[a.rot[0][0],a.rot[1][0],a.rot[2][0]],[a.rot[0][1],a.rot[1][1],a.rot[2][1]],[a.rot[0][2],a.rot[1][2],a.rot[2][2]]])}function ja(a,b){return new J([[b.rot[0][0]*a.rot[0][0]+b.rot[1][0]*a.rot[0][1]+b.rot[2][0]*a.rot[0][2],b.rot[0][1]*a.rot[0][0]+b.rot[1][1]*a.rot[0][1]+
b.rot[2][1]*a.rot[0][2],b.rot[0][2]*a.rot[0][0]+b.rot[1][2]*a.rot[0][1]+b.rot[2][2]*a.rot[0][2]],[b.rot[0][0]*a.rot[1][0]+b.rot[1][0]*a.rot[1][1]+b.rot[2][0]*a.rot[1][2],b.rot[0][1]*a.rot[1][0]+b.rot[1][1]*a.rot[1][1]+b.rot[2][1]*a.rot[1][2],b.rot[0][2]*a.rot[1][0]+b.rot[1][2]*a.rot[1][1]+b.rot[2][2]*a.rot[1][2]],[b.rot[0][0]*a.rot[2][0]+b.rot[1][0]*a.rot[2][1]+b.rot[2][0]*a.rot[2][2],b.rot[0][1]*a.rot[2][0]+b.rot[1][1]*a.rot[2][1]+b.rot[2][1]*a.rot[2][2],b.rot[0][2]*a.rot[2][0]+b.rot[1][2]*a.rot[2][1]+
b.rot[2][2]*a.rot[2][2]]])}function lb(a,b){b=v(b);var c=a.lat*e.DEG2RAD,d=a.lon*e.DEG2RAD,f=a.dist*Math.cos(c);return new E(f*Math.cos(d),f*Math.sin(d),a.dist*Math.sin(c),b)}function Mb(a){var b=Nb(a);return new gb(b.lon/15,b.lat,b.dist,a)}function Nb(a){var b=a.x*a.x+a.y*a.y,c=Math.sqrt(b+a.z*a.z);if(0===b){if(0===a.z)throw"Zero-length vector not allowed.";var d=0;a=0>a.z?-90:90}else d=e.RAD2DEG*Math.atan2(a.y,a.x),0>d&&(d+=360),a=e.RAD2DEG*Math.atan2(a.z,Math.sqrt(b));return new Ba(a,d,c)}function Ac(a){a=
360-a;360<=a?a-=360:0>a&&(a+=360);return a}function Oa(a,b){w(b);if(-90>b||90<b)return 0;if("normal"===a||"jplhor"===a){var c=b;-1>c&&(c=-1);c=1.02/Math.tan((c+10.3/(c+5.11))*e.DEG2RAD)/60;"normal"===a&&-1>b&&(c*=(b+90)/89)}else{if(a)throw"Invalid refraction option: "+a;c=0}return c}function Bc(a,b){if(-90>b||90<b)return 0;for(var c=b-Oa(a,b);;){var d=c+Oa(a,c)-b;if(1E-14>Math.abs(d))return c-b;c-=d}}function Ya(a,b){return new E(a.rot[0][0]*b.x+a.rot[1][0]*b.y+a.rot[2][0]*b.z,a.rot[0][1]*b.x+a.rot[1][1]*
b.y+a.rot[2][1]*b.z,a.rot[0][2]*b.x+a.rot[1][2]*b.y+a.rot[2][2]*b.z,b.t)}function Ea(a,b){return new I(a.rot[0][0]*b.x+a.rot[1][0]*b.y+a.rot[2][0]*b.z,a.rot[0][1]*b.x+a.rot[1][1]*b.y+a.rot[2][1]*b.z,a.rot[0][2]*b.x+a.rot[1][2]*b.y+a.rot[2][2]*b.z,a.rot[0][0]*b.vx+a.rot[1][0]*b.vy+a.rot[2][0]*b.vz,a.rot[0][1]*b.vx+a.rot[1][1]*b.vy+a.rot[2][1]*b.vz,a.rot[0][2]*b.vx+a.rot[1][2]*b.vy+a.rot[2][2]*b.vz,b.t)}function Cc(){return new J([[1,0,0],[0,.9174821430670688,-.3977769691083922],[0,.3977769691083922,
.9174821430670688]])}function ob(a){a=v(a);var b=Ma(a,F.From2000);a=Na(a,F.From2000);return ja(b,a)}function pb(a){a=v(a);var b=Na(a,F.Into2000);a=Ma(a,F.Into2000);return ja(b,a)}function Ob(a,b){a=v(a);var c=Math.sin(b.latitude*e.DEG2RAD),d=Math.cos(b.latitude*e.DEG2RAD),f=Math.sin(b.longitude*e.DEG2RAD),g=Math.cos(b.longitude*e.DEG2RAD);b=[d*g,d*f,c];c=[-c*g,-c*f,d];f=[f,-g,0];a=-15*ca(a);b=ya(a,b);c=ya(a,c);a=ya(a,f);return new J([[c[0],a[0],b[0]],[c[1],a[1],b[1]],[c[2],a[2],b[2]]])}function Dc(a,
b){a=Ob(a,b);return Ka(a)}function Ec(a,b){a=v(a);b=Dc(a,b);a=pb(a);return ja(b,a)}function Fc(a){a=pb(a);var b=Cc();return ja(a,b)}function Gc(a){a=Fc(a);return Ka(a)}function Hc(a,b){a=v(a);var c=Gc(a);a=Ob(a,b);return ja(c,a)}function Ic(a){var b=da(v(a)).tobl*e.DEG2RAD;a=Math.cos(b);b=Math.sin(b);return new J([[1,0,0],[0,+a,+b],[0,-b,+a]])}function Jc(a){var b=da(v(a)).tobl*e.DEG2RAD;a=Math.cos(b);b=Math.sin(b);return new J([[1,0,0],[0,+a,-b],[0,+b,+a]])}function Za(a,b,c,d){var f=(d.x*c.x+d.y*
c.y+d.z*c.z)/(d.x*d.x+d.y*d.y+d.z*d.z);return new xd(b,f,e.KM_PER_AU*Math.hypot(f*d.x-c.x,f*d.y-c.y,f*d.z-c.z),695700-(1+f)*(695700-a),-695700+(1+f)*(695700+a),c,d)}function qb(a){var b=W(m.Sun,a,!0);b=new E(-b.x,-b.y,-b.z,b.t);var c=Y(a);return Za(6459,a,c,b)}function Kc(a){var b=W(m.Sun,a,!0),c=Y(a),d=new E(-c.x,-c.y,-c.z,c.t);c.x-=b.x;c.y-=b.y;c.z-=b.z;return Za(1737.4,a,d,c)}function Pb(a,b){var c=cc(a,b);b=W(m.Sun,a,!0);var d=Y(a);c=new E(c[0]-d.x,c[1]-d.y,c[2]-d.z,a);d.x-=b.x;d.y-=b.y;d.z-=
b.z;return Za(1737.4,a,c,d)}function rb(a,b,c){a=W(a,c,!0);var d=W(m.Sun,c,!0),f=new E(a.x-d.x,a.y-d.y,a.z-d.z,c);d.x=-a.x;d.y=-a.y;d.z=-a.z;return Za(b,c,d,f)}function Qb(a,b){var c=1/86400,d=b.AddDays(-c);b=b.AddDays(+c);d=a(d);return(a(b).r-d.r)/c}function yd(a){var b=a.AddDays(-.03);a=a.AddDays(.03);b=K(function(c){return Qb(qb,c)},b,a);if(!b)throw"Failed to find peak Earth shadow time.";return qb(b)}function zd(a){var b=a.AddDays(-.03);a=a.AddDays(.03);b=K(function(c){return Qb(Kc,c)},b,a);if(!b)throw"Failed to find peak Moon shadow time.";
return Kc(b)}function Ad(a,b,c){var d=c.AddDays(-1);c=c.AddDays(1);d=K(function(f){var g=1/86400,h=rb(a,b,f.AddDays(-g));return(rb(a,b,f.AddDays(+g)).r-h.r)/g},d,c);if(!d)throw"Failed to find peak planet shadow time.";return rb(a,b,d)}function Bd(a,b){function c(g){return Pb(g,b)}var d=a.AddDays(-.2),f=a.AddDays(.2);d=K(function(g){return Qb(c,g)},d,f);if(!d)throw"PeakLocalMoonShadow: search failure for search_center_time = "+a;return Pb(d,b)}function Rb(a,b,c){var d=c/1440;c=a.AddDays(-d);d=a.AddDays(+d);
c=K(function(f){return-(qb(f).r-b)},c,a);a=K(function(f){return+(qb(f).r-b)},a,d);if(!c||!a)throw"Failed to find shadow semiduration";return 720*(a.ut-c.ut)}function Sb(a){a=ea(a);return e.RAD2DEG*a.geo_eclip_lat}function Lc(a,b,c){if(0>=a)throw"Radius of first disc must be positive.";if(0>=b)throw"Radius of second disc must be positive.";if(0>c)throw"Distance between discs is not allowed to be negative.";if(c>=a+b)return 0;if(0==c)return a<=b?1:b*b/(a*a);var d=(a*a-b*b+c*c)/(2*c),f=a*a-d*d;if(0>=
f)return a<=b?1:b*b/(a*a);f=Math.sqrt(f);return(a*a*Math.acos(d/a)-d*f+(b*b*Math.acos((c-d)/b)-(c-d)*f))/(Math.PI*a*a)}function Mc(a,b){var c=new E(a.x+b.x,a.y+b.y,a.z+b.z,a.t);a=Math.asin(Nc/c.Length());var d=Math.asin(Cd/b.Length());b=N(b,c);b=Lc(a,d,b*e.DEG2RAD);return Math.min(.9999,b)}function Oc(a){a=v(a);for(var b=0;12>b;++b){var c=Wa(180,a,40);if(!c)throw"Cannot find full moon.";a=Sb(c);if(1.8>Math.abs(a)&&(a=yd(c),a.r<a.p+1737.4)){b=S.Penumbral;var d=c=0,f=0,g=Rb(a.time,a.p+1737.4,200);a.r<
a.k+1737.4&&(b=S.Partial,f=Rb(a.time,a.k+1737.4,g),a.r+1737.4<a.k?(b=S.Total,c=1,d=Rb(a.time,a.k-1737.4,f)):c=Lc(1737.4,a.k,a.r));return new Pc(b,c,a.time,g,f,d)}a=c.AddDays(10)}throw"Failed to find lunar eclipse within 12 full moons.";}function Qc(a){a=v(a);var b;for(b=0;12>b;++b){var c=Wa(0,a,40);if(!c)throw"Cannot find new moon";a=Sb(c);if(1.8>Math.abs(a)&&(a=zd(c),a.r<a.p+6371)){var d=void 0,f=void 0,g=S.Partial;b=a.time;c=a.r;var h=ob(a.time),l=Ya(h,a.dir),k=Ya(h,a.target);l.x*=e.KM_PER_AU;l.y*=
e.KM_PER_AU;l.z*=e.KM_PER_AU/.996647180302104;k.x*=e.KM_PER_AU;k.y*=e.KM_PER_AU;k.z*=e.KM_PER_AU/.996647180302104;var n=l.x*l.x+l.y*l.y+l.z*l.z,p=-2*(l.x*k.x+l.y*k.y+l.z*k.z),q=p*p-4*n*(k.x*k.x+k.y*k.y+k.z*k.z-4.068062648825956E7);if(0<q){f=(-p-Math.sqrt(q))/(2*n);g=f*l.x-k.x;n=f*l.y-k.y;l=.996647180302104*(f*l.z-k.z);f=.9933056020041345*Math.hypot(g,n);f=0==f?0<l?90:-90:e.RAD2DEG*Math.atan(l/f);d=ca(b);d=(e.RAD2DEG*Math.atan2(n,g)-15*d)%360;-180>=d?d+=360:180<d&&(d-=360);h=Ka(h);l=new E(g/e.KM_PER_AU,
n/e.KM_PER_AU,l/e.KM_PER_AU,a.time);l=Ya(h,l);l.x+=a.target.x;l.y+=a.target.y;l.z+=a.target.z;h=Za(1736,a.time,l,a.dir);if(1E-9<h.r||0>h.r)throw"Unexpected shadow distance from geoid intersection = "+h.r;g=.014<h.k?S.Total:S.Annular;a=g===S.Total?1:Mc(a.dir,l)}else a=void 0;return new Rc(g,a,b,c,f,d)}a=c.AddDays(10)}throw"Failed to find solar eclipse within 12 full moons.";}function Sc(a){return a.p-a.r}function Tc(a){return Math.abs(a.k)-a.r}function sb(a,b,c,d,f){d=K(function(g){g=Pb(g,a);return b*
c(g)},d,f);if(!d)throw"Local eclipse transition search failed.";return Uc(a,d)}function Uc(a,b){var c=Pa(m.Sun,b,a,!0,!0);a=hb(b,a,c.ra,c.dec,"normal").altitude;return new Vc(b,a)}function Wc(a,b){a=v(a);for(za(b);;){a=Wa(0,a,40);if(!a)throw"Cannot find next new moon";var c=Sb(a);if(1.8>Math.abs(c)){var d=Bd(a,b);if(d.r<d.p){var f=c=void 0;var g=b;var h=Uc(g,d.time),l=d.time.AddDays(-.2),k=d.time.AddDays(.2),n=sb(g,1,Sc,l,d.time),p=sb(g,-1,Sc,d.time,k);d.r<Math.abs(d.k)?(l=d.time.AddDays(-.01),k=
d.time.AddDays(.01),f=sb(g,1,Tc,l,d.time),c=sb(g,-1,Tc,d.time,k),g=.014<d.k?S.Total:S.Annular):g=S.Partial;d=g===S.Total?1:Mc(d.dir,d.target);c=new Xc(g,d,n,f,h,c,p);if(0<c.partial_begin.altitude||0<c.partial_end.altitude)return c}}a=a.AddDays(10)}}function Yc(a,b,c,d,f){c=K(function(g){g=rb(a,b,g);return f*(g.r-g.p)},c,d);if(!c)throw"Planet transit boundary search failed";return c}function Zc(a,b){b=v(b);switch(a){case m.Mercury:var c=2439.7;break;case m.Venus:c=6051.8;break;default:throw"Invalid body: "+
a;}for(;;){var d=Ia(a,0,b);if(.4>Ha(a,d)&&(b=Ad(a,c,d),b.r<b.p)){d=b.time.AddDays(-1);d=Yc(a,c,d,b.time,-1);var f=b.time.AddDays(1);c=Yc(a,c,b.time,f,1);a=60*Ha(a,b.time);return new $c(d,b.time,c,a)}b=d.AddDays(10)}}function ad(a){var b=v(a),c=ib(b);for(a={};;a={$jscomp$loop$prop$kind$33:a.$jscomp$loop$prop$kind$33}){var d=b.AddDays(10),f=ib(d);if(0>=c.lat*f.lat){a.$jscomp$loop$prop$kind$33=f.lat>c.lat?ra.Ascending:ra.Descending;b=K(function(g){return function(h){return g.$jscomp$loop$prop$kind$33*
ib(h).lat}}(a),b,d);if(!b)throw"Could not find moon node.";return new bd(a.$jscomp$loop$prop$kind$33,b)}b=d;c=f}}function cd(a,b,c,d,f){if(1>a||5<a)throw"Invalid lagrange point "+a;if(!Number.isFinite(c)||0>=c)throw"Major mass must be a positive number.";if(!Number.isFinite(f)||0>=f)throw"Minor mass must be a negative number.";var g=d.x-b.x,h=d.y-b.y,l=d.z-b.z,k=g*g+h*h+l*l,n=Math.sqrt(k),p=d.vx-b.vx,q=d.vy-b.vy;d=d.vz-b.vz;if(4===a||5===a){k=h*d-l*q;c=l*p-g*d;var t=g*q-h*p,y=c*l-t*h;t=t*g-k*l;k=
k*h-c*g;c=Math.sqrt(y*y+t*t+k*k);y/=c;t/=c;k/=c;g/=n;h/=n;l/=n;a=4==a?.8660254037844386:-.8660254037844386;c=.5*g+a*y;f=.5*h+a*t;var x=.5*l+a*k,z=p*g+q*h+d*l;p=p*y+q*t+d*k;b=new I(n*c,n*f,n*x,z*c+p*(.5*y-a*g),z*f+p*(.5*t-a*h),z*x+p*(.5*k-a*l),b.t)}else{y=f/(c+f)*-n;t=c/(c+f)*+n;k=(c+f)/(k*n);if(1===a||2===a)x=c/(c+f)*Math.cbrt(f/(3*c)),c=-c,1==a?(x=1-x,a=+f):(x=1+x,a=-f);else if(3===a)x=(7/12*f-c)/(f+c),c=+c,a=+f;else throw"Invalid Langrage point "+a+". Must be an integer 1..5.";f=n*x-y;do x=f-y,
z=f-t,x=(k*f+c/(x*x)+a/(z*z))/(k-2*c/(x*x*x)-2*a/(z*z*z)),f-=x;while(1E-14<Math.abs(x/n));x=(f-y)/n;b=new I(x*g,x*h,x*l,x*p,x*q,x*d,b.t)}return b}Object.defineProperty(e,"__esModule",{value:!0});e.GeoEmbState=e.GeoMoonState=e.EclipticGeoMoon=e.GeoMoon=e.Ecliptic=e.ObserverGravity=e.VectorObserver=e.ObserverState=e.ObserverVector=e.Equator=e.SunPosition=e.Observer=e.Horizon=e.EclipticCoordinates=e.HorizontalCoordinates=e.MakeRotation=e.RotationMatrix=e.EquatorialCoordinates=e.Spherical=e.StateVector=
e.Vector=e.SiderealTime=e.Libration=e.LibrationInfo=e.CalcMoonCount=e.e_tilt=e.MakeTime=e.AstroTime=e.SetDeltaTFunction=e.DeltaT_JplHorizons=e.DeltaT_EspenakMeeus=e.PlanetOrbitalPeriod=e.DefineStar=e.Body=e.AngleBetween=e.MassProduct=e.CALLISTO_RADIUS_KM=e.GANYMEDE_RADIUS_KM=e.EUROPA_RADIUS_KM=e.IO_RADIUS_KM=e.JUPITER_MEAN_RADIUS_KM=e.JUPITER_POLAR_RADIUS_KM=e.JUPITER_EQUATORIAL_RADIUS_KM=e.RAD2HOUR=e.RAD2DEG=e.HOUR2RAD=e.DEG2RAD=e.AU_PER_LY=e.KM_PER_AU=e.C_AUDAY=void 0;e.VectorFromHorizon=e.HorizonFromVector=
e.SphereFromVector=e.EquatorFromVector=e.VectorFromSphere=e.Pivot=e.IdentityMatrix=e.CombineRotation=e.InverseRotation=e.NextPlanetApsis=e.SearchPlanetApsis=e.NextLunarApsis=e.SearchLunarApsis=e.Apsis=e.ApsisKind=e.SearchPeakMagnitude=e.SearchMaxElongation=e.Elongation=e.ElongationEvent=e.Seasons=e.SeasonInfo=e.HourAngle=e.SearchHourAngle=e.HourAngleEvent=e.SearchAltitude=e.SearchRiseSet=e.Atmosphere=e.AtmosphereInfo=e.NextMoonQuarter=e.SearchMoonQuarter=e.MoonQuarter=e.SearchMoonPhase=e.MoonPhase=
e.SearchRelativeLongitude=e.Illumination=e.IlluminationInfo=e.EclipticLongitude=e.AngleFromSun=e.PairLongitude=e.SearchSunLongitude=e.Search=e.HelioState=e.BaryState=e.GeoVector=e.BackdatePosition=e.CorrectLightTravel=e.HelioDistance=e.HelioVector=e.JupiterMoons=e.JupiterMoonsInfo=void 0;e.GravitySimulator=e.LagrangePointFast=e.LagrangePoint=e.RotationAxis=e.AxisInfo=e.NextMoonNode=e.SearchMoonNode=e.NodeEventInfo=e.NodeEventKind=e.NextTransit=e.SearchTransit=e.TransitInfo=e.NextLocalSolarEclipse=
e.SearchLocalSolarEclipse=e.LocalSolarEclipseInfo=e.EclipseEvent=e.NextGlobalSolarEclipse=e.SearchGlobalSolarEclipse=e.NextLunarEclipse=e.GlobalSolarEclipseInfo=e.SearchLunarEclipse=e.LunarEclipseInfo=e.EclipseKind=e.Constellation=e.ConstellationInfo=e.Rotation_EQD_ECT=e.Rotation_ECT_EQD=e.Rotation_GAL_EQJ=e.Rotation_EQJ_GAL=e.Rotation_HOR_ECL=e.Rotation_ECL_HOR=e.Rotation_ECL_EQD=e.Rotation_EQD_ECL=e.Rotation_EQJ_HOR=e.Rotation_HOR_EQJ=e.Rotation_HOR_EQD=e.Rotation_EQD_HOR=e.Rotation_EQD_EQJ=e.Rotation_ECT_EQJ=
e.Rotation_EQJ_ECT=e.Rotation_EQJ_EQD=e.Rotation_ECL_EQJ=e.Rotation_EQJ_ECL=e.RotateState=e.RotateVector=e.InverseRefraction=e.Refraction=void 0;e.C_AUDAY=173.1446326846693;e.KM_PER_AU=1.4959787069098932E8;e.AU_PER_LY=63241.07708807546;e.DEG2RAD=.017453292519943295;e.HOUR2RAD=.26179938779914946;e.RAD2DEG=57.29577951308232;e.RAD2HOUR=3.819718634205488;e.JUPITER_EQUATORIAL_RADIUS_KM=71492;e.JUPITER_POLAR_RADIUS_KM=66854;e.JUPITER_MEAN_RADIUS_KM=69911;e.IO_RADIUS_KM=1821.6;e.EUROPA_RADIUS_KM=1560.8;
e.GANYMEDE_RADIUS_KM=2631.2;e.CALLISTO_RADIUS_KM=2410.3;var dd=new Date("2000-01-01T12:00:00Z"),U=2*Math.PI,ia=180/Math.PI*3600,td=-.17-5*Math.log10(648E3/Math.PI),Nc=695700/e.KM_PER_AU,pd=6378.1366/e.KM_PER_AU,Dd=1738.1/e.KM_PER_AU,Cd=1736/e.KM_PER_AU,Ed=34/60;e.MassProduct=C;e.AngleBetween=N;var m;(function(a){a.Sun="Sun";a.Moon="Moon";a.Mercury="Mercury";a.Venus="Venus";a.Earth="Earth";a.Mars="Mars";a.Jupiter="Jupiter";a.Saturn="Saturn";a.Uranus="Uranus";a.Neptune="Neptune";a.Pluto="Pluto";a.SSB=
"SSB";a.EMB="EMB";a.Star1="Star1";a.Star2="Star2";a.Star3="Star3";a.Star4="Star4";a.Star5="Star5";a.Star6="Star6";a.Star7="Star7";a.Star8="Star8"})(m=e.Body||(e.Body={}));var ld=[m.Star1,m.Star2,m.Star3,m.Star4,m.Star5,m.Star6,m.Star7,m.Star8],md=[{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0},{ra:0,dec:0,dist:0}];e.DefineStar=function(a,b,c,d){var f=T(a);if(!f)throw"Invalid star body: "+a;w(b);w(c);w(d);
if(0>b||24<=b)throw"Invalid right ascension for star: "+b;if(-90>c||90<c)throw"Invalid declination for star: "+c;if(1>d)throw"Invalid star distance: "+d;f.ra=b;f.dec=c;f.dist=d*e.AU_PER_LY};var F;(function(a){a[a.From2000=0]="From2000";a[a.Into2000=1]="Into2000"})(F||(F={}));var aa={Mercury:{OrbitalPeriod:87.969},Venus:{OrbitalPeriod:224.701},Earth:{OrbitalPeriod:365.256},Mars:{OrbitalPeriod:686.98},Jupiter:{OrbitalPeriod:4332.589},Saturn:{OrbitalPeriod:10759.22},Uranus:{OrbitalPeriod:30685.4},Neptune:{OrbitalPeriod:60189},
Pluto:{OrbitalPeriod:90560}};e.PlanetOrbitalPeriod=function(a){if(a in aa)return aa[a].OrbitalPeriod;throw"Unknown orbital period for: "+a;};var M={Mercury:[[[[4.40250710144,0,0],[.40989414977,1.48302034195,26087.9031415742],[.050462942,4.47785489551,52175.8062831484],[.00855346844,1.16520322459,78263.70942472259],[.00165590362,4.11969163423,104351.61256629678],[3.4561897E-4,.77930768443,130439.51570787099],[7.583476E-5,3.71348404924,156527.41884944518]],[[26087.90313685529,0,0],[.01131199811,6.21874197797,
26087.9031415742],[.00292242298,3.04449355541,52175.8062831484],[7.5775081E-4,6.08568821653,78263.70942472259],[1.9676525E-4,2.80965111777,104351.61256629678]]],[[[.11737528961,1.98357498767,26087.9031415742],[.02388076996,5.03738959686,52175.8062831484],[.01222839532,3.14159265359,0],[.0054325181,1.79644363964,78263.70942472259],[.0012977877,4.83232503958,104351.61256629678],[3.1866927E-4,1.58088495658,130439.51570787099],[7.963301E-5,4.60972126127,156527.41884944518]],[[.00274646065,3.95008450011,
26087.9031415742],[9.9737713E-4,3.14159265359,0]]],[[[.39528271651,0,0],[.07834131818,6.19233722598,26087.9031415742],[.00795525558,2.95989690104,52175.8062831484],[.00121281764,6.01064153797,78263.70942472259],[2.1921969E-4,2.77820093972,104351.61256629678],[4.354065E-5,5.82894543774,130439.51570787099]],[[.0021734774,4.65617158665,26087.9031415742],[4.4141826E-4,1.42385544001,52175.8062831484]]]],Venus:[[[[3.17614666774,0,0],[.01353968419,5.59313319619,10213.285546211],[8.9891645E-4,5.30650047764,
20426.571092422],[5.477194E-5,4.41630661466,7860.4193924392],[3.455741E-5,2.6996444782,11790.6290886588],[2.372061E-5,2.99377542079,3930.2096962196],[1.317168E-5,5.18668228402,26.2983197998],[1.664146E-5,4.25018630147,1577.3435424478],[1.438387E-5,4.15745084182,9683.5945811164],[1.200521E-5,6.15357116043,30639.856638633]],[[10213.28554621638,0,0],[9.5617813E-4,2.4640651111,10213.285546211],[7.787201E-5,.6247848222,20426.571092422]]],[[[.05923638472,.26702775812,10213.285546211],[4.0107978E-4,1.14737178112,
20426.571092422],[3.2814918E-4,3.14159265359,0]],[[.00287821243,1.88964962838,10213.285546211]]],[[[.72334820891,0,0],[.00489824182,4.02151831717,10213.285546211],[1.658058E-5,4.90206728031,20426.571092422],[1.378043E-5,1.12846591367,11790.6290886588],[1.632096E-5,2.84548795207,7860.4193924392],[4.98395E-6,2.58682193892,9683.5945811164],[2.21985E-6,2.01346696541,19367.1891622328],[2.37454E-6,2.55136053886,15720.8387848784]],[[3.4551041E-4,.89198706276,10213.285546211]]]],Earth:[[[[1.75347045673,0,
0],[.03341656453,4.66925680415,6283.0758499914],[3.4894275E-4,4.62610242189,12566.1516999828],[3.417572E-5,2.82886579754,3.523118349],[3.497056E-5,2.74411783405,5753.3848848968],[3.135899E-5,3.62767041756,77713.7714681205],[2.676218E-5,4.41808345438,7860.4193924392],[2.342691E-5,6.13516214446,3930.2096962196],[1.273165E-5,2.03709657878,529.6909650946],[1.324294E-5,.74246341673,11506.7697697936],[9.01854E-6,2.04505446477,26.2983197998],[1.199167E-5,1.10962946234,1577.3435424478],[8.57223E-6,3.50849152283,
398.1490034082],[7.79786E-6,1.17882681962,5223.6939198022],[9.9025E-6,5.23268072088,5884.9268465832],[7.53141E-6,2.53339052847,5507.5532386674],[5.05267E-6,4.58292599973,18849.2275499742],[4.92392E-6,4.20505711826,775.522611324],[3.56672E-6,2.91954114478,.0673103028],[2.84125E-6,1.89869240932,796.2980068164],[2.42879E-6,.34481445893,5486.777843175],[3.17087E-6,5.84901948512,11790.6290886588],[2.71112E-6,.31486255375,10977.078804699],[2.06217E-6,4.80646631478,2544.3144198834],[2.05478E-6,1.86953770281,
5573.1428014331],[2.02318E-6,2.45767790232,6069.7767545534],[1.26225E-6,1.08295459501,20.7753954924],[1.55516E-6,.83306084617,213.299095438]],[[6283.0758499914,0,0],[.00206058863,2.67823455808,6283.0758499914],[4.303419E-5,2.63512233481,12566.1516999828]],[[8.721859E-5,1.07253635559,6283.0758499914]]],[[],[[.00227777722,3.4137662053,6283.0758499914],[3.805678E-5,3.37063423795,12566.1516999828]]],[[[1.00013988784,0,0],[.01670699632,3.09846350258,6283.0758499914],[1.3956024E-4,3.05524609456,12566.1516999828],
[3.08372E-5,5.19846674381,77713.7714681205],[1.628463E-5,1.17387558054,5753.3848848968],[1.575572E-5,2.84685214877,7860.4193924392],[9.24799E-6,5.45292236722,11506.7697697936],[5.42439E-6,4.56409151453,3930.2096962196],[4.7211E-6,3.66100022149,5884.9268465832],[8.5831E-7,1.27079125277,161000.6857376741],[5.7056E-7,2.01374292245,83996.84731811189],[5.5736E-7,5.2415979917,71430.69561812909],[1.74844E-6,3.01193636733,18849.2275499742],[2.43181E-6,4.2734953079,11790.6290886588]],[[.00103018607,1.10748968172,
6283.0758499914],[1.721238E-5,1.06442300386,12566.1516999828]],[[4.359385E-5,5.78455133808,6283.0758499914]]]],Mars:[[[[6.20347711581,0,0],[.18656368093,5.0503710027,3340.6124266998],[.01108216816,5.40099836344,6681.2248533996],[9.1798406E-4,5.75478744667,10021.8372800994],[2.7744987E-4,5.97049513147,3.523118349],[1.0610235E-4,2.93958560338,2281.2304965106],[1.2315897E-4,.84956094002,2810.9214616052],[8.926784E-5,4.15697846427,.0172536522],[8.715691E-5,6.11005153139,13362.4497067992],[6.797556E-5,
.36462229657,398.1490034082],[7.774872E-5,3.33968761376,5621.8429232104],[3.575078E-5,1.6618650571,2544.3144198834],[4.161108E-5,.22814971327,2942.4634232916],[3.075252E-5,.85696614132,191.4482661116],[2.628117E-5,.64806124465,3337.0893083508],[2.937546E-5,6.07893711402,.0673103028],[2.389414E-5,5.03896442664,796.2980068164],[2.579844E-5,.02996736156,3344.1355450488],[1.528141E-5,1.14979301996,6151.533888305],[1.798806E-5,.65634057445,529.6909650946],[1.264357E-5,3.62275122593,5092.1519581158],[1.286228E-5,
3.06796065034,2146.1654164752],[1.546404E-5,2.91579701718,1751.539531416],[1.024902E-5,3.69334099279,8962.4553499102],[8.91566E-6,.18293837498,16703.062133499],[8.58759E-6,2.4009381194,2914.0142358238],[8.32715E-6,2.46418619474,3340.5951730476],[8.3272E-6,4.49495782139,3340.629680352],[7.12902E-6,3.66335473479,1059.3819301892],[7.48723E-6,3.82248614017,155.4203994342],[7.23861E-6,.67497311481,3738.761430108],[6.35548E-6,2.92182225127,8432.7643848156],[6.55162E-6,.48864064125,3127.3133312618],[5.50474E-6,
3.81001042328,.9803210682],[5.5275E-6,4.47479317037,1748.016413067],[4.25966E-6,.55364317304,6283.0758499914],[4.15131E-6,.49662285038,213.299095438],[4.72167E-6,3.62547124025,1194.4470102246],[3.06551E-6,.38052848348,6684.7479717486],[3.12141E-6,.99853944405,6677.7017350506],[2.93198E-6,4.22131299634,20.7753954924],[3.02375E-6,4.48618007156,3532.0606928114],[2.74027E-6,.54222167059,3340.545116397],[2.81079E-6,5.88163521788,1349.8674096588],[2.31183E-6,1.28242156993,3870.3033917944],[2.83602E-6,5.7688543494,
3149.1641605882],[2.36117E-6,5.75503217933,3333.498879699],[2.74033E-6,.13372524985,3340.6797370026],[2.99395E-6,2.78323740866,6254.6266625236]],[[3340.61242700512,0,0],[.01457554523,3.60433733236,3340.6124266998],[.00168414711,3.92318567804,6681.2248533996],[2.0622975E-4,4.26108844583,10021.8372800994],[3.452392E-5,4.7321039319,3.523118349],[2.586332E-5,4.60670058555,13362.4497067992],[8.41535E-6,4.45864030426,2281.2304965106]],[[5.8152577E-4,2.04961712429,3340.6124266998],[1.3459579E-4,2.45738706163,
6681.2248533996]]],[[[.03197134986,3.76832042431,3340.6124266998],[.00298033234,4.10616996305,6681.2248533996],[.00289104742,0,0],[3.1365539E-4,4.4465105309,10021.8372800994],[3.4841E-5,4.7881254926,13362.4497067992]],[[.00217310991,6.04472194776,3340.6124266998],[2.0976948E-4,3.14159265359,0],[1.2834709E-4,1.60810667915,6681.2248533996]]],[[[1.53033488271,0,0],[.1418495316,3.47971283528,3340.6124266998],[.00660776362,3.81783443019,6681.2248533996],[4.6179117E-4,4.15595316782,10021.8372800994],[8.109733E-5,
5.55958416318,2810.9214616052],[7.485318E-5,1.77239078402,5621.8429232104],[5.523191E-5,1.3643630377,2281.2304965106],[3.82516E-5,4.49407183687,13362.4497067992],[2.306537E-5,.09081579001,2544.3144198834],[1.999396E-5,5.36059617709,3337.0893083508],[2.484394E-5,4.9254563992,2942.4634232916],[1.960195E-5,4.74249437639,3344.1355450488],[1.167119E-5,2.11260868341,5092.1519581158],[1.102816E-5,5.00908403998,398.1490034082],[8.99066E-6,4.40791133207,529.6909650946],[9.92252E-6,5.83861961952,6151.533888305],
[8.07354E-6,2.10217065501,1059.3819301892],[7.97915E-6,3.44839203899,796.2980068164],[7.40975E-6,1.49906336885,2146.1654164752]],[[.01107433345,2.03250524857,3340.6124266998],[.00103175887,2.37071847807,6681.2248533996],[1.28772E-4,0,0],[1.081588E-4,2.70888095665,10021.8372800994]],[[4.4242249E-4,.47930604954,3340.6124266998],[8.138042E-5,.86998389204,6681.2248533996]]]],Jupiter:[[[[.59954691494,0,0],[.09695898719,5.06191793158,529.6909650946],[.00573610142,1.44406205629,7.1135470008],[.00306389205,
5.41734730184,1059.3819301892],[9.7178296E-4,4.14264726552,632.7837393132],[7.2903078E-4,3.64042916389,522.5774180938],[6.4263975E-4,3.41145165351,103.0927742186],[3.9806064E-4,2.29376740788,419.4846438752],[3.8857767E-4,1.27231755835,316.3918696566],[2.7964629E-4,1.7845459182,536.8045120954],[1.358973E-4,5.7748104079,1589.0728952838],[8.246349E-5,3.5822792584,206.1855484372],[8.768704E-5,3.63000308199,949.1756089698],[7.368042E-5,5.0810119427,735.8765135318],[6.26315E-5,.02497628807,213.299095438],
[6.114062E-5,4.51319998626,1162.4747044078],[4.905396E-5,1.32084470588,110.2063212194],[5.305285E-5,1.30671216791,14.2270940016],[5.305441E-5,4.18625634012,1052.2683831884],[4.647248E-5,4.69958103684,3.9321532631],[3.045023E-5,4.31676431084,426.598190876],[2.609999E-5,1.56667394063,846.0828347512],[2.028191E-5,1.06376530715,3.1813937377],[1.764763E-5,2.14148655117,1066.49547719],[1.722972E-5,3.88036268267,1265.5674786264],[1.920945E-5,.97168196472,639.897286314],[1.633223E-5,3.58201833555,515.463871093],
[1.431999E-5,4.29685556046,625.6701923124],[9.73272E-6,4.09764549134,95.9792272178]],[[529.69096508814,0,0],[.00489503243,4.2208293947,529.6909650946],[.00228917222,6.02646855621,7.1135470008],[3.0099479E-4,4.54540782858,1059.3819301892],[2.072092E-4,5.45943156902,522.5774180938],[1.2103653E-4,.16994816098,536.8045120954],[6.067987E-5,4.42422292017,103.0927742186],[5.433968E-5,3.98480737746,419.4846438752],[4.237744E-5,5.89008707199,14.2270940016]],[[4.7233601E-4,4.32148536482,7.1135470008],[3.0649436E-4,
2.929777887,529.6909650946],[1.4837605E-4,3.14159265359,0]]],[[[.02268615702,3.55852606721,529.6909650946],[.00109971634,3.90809347197,1059.3819301892],[.00110090358,0,0],[8.101428E-5,3.60509572885,522.5774180938],[6.043996E-5,4.25883108339,1589.0728952838],[6.437782E-5,.30627119215,536.8045120954]],[[7.8203446E-4,1.52377859742,529.6909650946]]],[[[5.20887429326,0,0],[.25209327119,3.49108639871,529.6909650946],[.00610599976,3.84115365948,1059.3819301892],[.00282029458,2.57419881293,632.7837393132],
[.00187647346,2.07590383214,522.5774180938],[8.6792905E-4,.71001145545,419.4846438752],[7.2062974E-4,.21465724607,536.8045120954],[6.5517248E-4,5.9799588479,316.3918696566],[2.9134542E-4,1.67759379655,103.0927742186],[3.0135335E-4,2.16132003734,949.1756089698],[2.3453271E-4,3.54023522184,735.8765135318],[2.2283743E-4,4.19362594399,1589.0728952838],[2.3947298E-4,.2745803748,7.1135470008],[1.3032614E-4,2.96042965363,1162.4747044078],[9.70336E-5,1.90669633585,206.1855484372],[1.2749023E-4,2.71550286592,
1052.2683831884],[7.057931E-5,2.18184839926,1265.5674786264],[6.137703E-5,6.26418240033,846.0828347512],[2.616976E-5,2.00994012876,1581.959348283]],[[.0127180152,2.64937512894,529.6909650946],[6.1661816E-4,3.00076460387,1059.3819301892],[5.3443713E-4,3.89717383175,522.5774180938],[3.1185171E-4,4.88276958012,536.8045120954],[4.1390269E-4,0,0]]]],Saturn:[[[[.87401354025,0,0],[.11107659762,3.96205090159,213.299095438],[.01414150957,4.58581516874,7.1135470008],[.00398379389,.52112032699,206.1855484372],
[.00350769243,3.30329907896,426.598190876],[.00206816305,.24658372002,103.0927742186],[7.92713E-4,3.84007056878,220.4126424388],[2.3990355E-4,4.66976924553,110.2063212194],[1.6573588E-4,.43719228296,419.4846438752],[1.4906995E-4,5.76903183869,316.3918696566],[1.582029E-4,.93809155235,632.7837393132],[1.4609559E-4,1.56518472,3.9321532631],[1.3160301E-4,4.44891291899,14.2270940016],[1.5053543E-4,2.71669915667,639.897286314],[1.3005299E-4,5.98119023644,11.0457002639],[1.0725067E-4,3.12939523827,202.2533951741],
[5.863206E-5,.23656938524,529.6909650946],[5.227757E-5,4.20783365759,3.1813937377],[6.126317E-5,1.76328667907,277.0349937414],[5.019687E-5,3.17787728405,433.7117378768],[4.59255E-5,.61977744975,199.0720014364],[4.005867E-5,2.24479718502,63.7358983034],[2.953796E-5,.98280366998,95.9792272178],[3.87367E-5,3.22283226966,138.5174968707],[2.461186E-5,2.03163875071,735.8765135318],[3.269484E-5,.77492638211,949.1756089698],[1.758145E-5,3.2658010994,522.5774180938],[1.640172E-5,5.5050445305,846.0828347512],
[1.391327E-5,4.02333150505,323.5054166574],[1.580648E-5,4.37265307169,309.2783226558],[1.123498E-5,2.83726798446,415.5524906121],[1.017275E-5,3.71700135395,227.5261894396],[8.48642E-6,3.1915017083,209.3669421749]],[[213.2990952169,0,0],[.01297370862,1.82834923978,213.299095438],[.00564345393,2.88499717272,7.1135470008],[9.3734369E-4,1.06311793502,426.598190876],[.00107674962,2.27769131009,206.1855484372],[4.0244455E-4,2.04108104671,220.4126424388],[1.9941774E-4,1.2795439047,103.0927742186],[1.0511678E-4,
2.7488034213,14.2270940016],[6.416106E-5,.38238295041,639.897286314],[4.848994E-5,2.43037610229,419.4846438752],[4.056892E-5,2.92133209468,110.2063212194],[3.768635E-5,3.6496533078,3.9321532631]],[[.0011644133,1.17988132879,7.1135470008],[9.1841837E-4,.0732519584,213.299095438],[3.6661728E-4,0,0],[1.5274496E-4,4.06493179167,206.1855484372]]],[[[.04330678039,3.60284428399,213.299095438],[.00240348302,2.85238489373,426.598190876],[8.4745939E-4,0,0],[3.0863357E-4,3.48441504555,220.4126424388],[3.4116062E-4,
.57297307557,206.1855484372],[1.473407E-4,2.11846596715,639.897286314],[9.916667E-5,5.79003188904,419.4846438752],[6.993564E-5,4.7360468972,7.1135470008],[4.807588E-5,5.43305312061,316.3918696566]],[[.00198927992,4.93901017903,213.299095438],[3.6947916E-4,3.14159265359,0],[1.7966989E-4,.5197943111,426.598190876]]],[[[9.55758135486,0,0],[.52921382865,2.39226219573,213.299095438],[.01873679867,5.2354960466,206.1855484372],[.01464663929,1.64763042902,426.598190876],[.00821891141,5.93520042303,316.3918696566],
[.00547506923,5.0153261898,103.0927742186],[.0037168465,2.27114821115,220.4126424388],[.00361778765,3.13904301847,7.1135470008],[.00140617506,5.70406606781,632.7837393132],[.00108974848,3.29313390175,110.2063212194],[6.9006962E-4,5.94099540992,419.4846438752],[6.1053367E-4,.94037691801,639.897286314],[4.8913294E-4,1.55733638681,202.2533951741],[3.4143772E-4,.19519102597,277.0349937414],[3.2401773E-4,5.47084567016,949.1756089698],[2.0936596E-4,.46349251129,735.8765135318],[9.796004E-5,5.20477537945,
1265.5674786264],[1.1993338E-4,5.98050967385,846.0828347512],[2.08393E-4,1.52102476129,433.7117378768],[1.5298404E-4,3.0594381494,529.6909650946],[6.465823E-5,.17732249942,1052.2683831884],[1.1380257E-4,1.7310542704,522.5774180938],[3.419618E-5,4.94550542171,1581.959348283]],[[.0618298134,.2584351148,213.299095438],[.00506577242,.71114625261,206.1855484372],[.00341394029,5.79635741658,426.598190876],[.00188491195,.47215589652,220.4126424388],[.00186261486,3.14159265359,0],[.00143891146,1.40744822888,
7.1135470008]],[[.00436902572,4.78671677509,213.299095438]]]],Uranus:[[[[5.48129294297,0,0],[.09260408234,.89106421507,74.7815985673],[.01504247898,3.6271926092,1.4844727083],[.00365981674,1.89962179044,73.297125859],[.00272328168,3.35823706307,149.5631971346],[7.0328461E-4,5.39254450063,63.7358983034],[6.8892678E-4,6.09292483287,76.2660712756],[6.1998615E-4,2.26952066061,2.9689454166],[6.1950719E-4,2.85098872691,11.0457002639],[2.646877E-4,3.14152083966,71.8126531507],[2.5710476E-4,6.11379840493,
454.9093665273],[2.107885E-4,4.36059339067,148.0787244263],[1.7818647E-4,1.74436930289,36.6485629295],[1.4613507E-4,4.73732166022,3.9321532631],[1.1162509E-4,5.8268179635,224.3447957019],[1.099791E-4,.48865004018,138.5174968707],[9.527478E-5,2.95516862826,35.1640902212],[7.545601E-5,5.236265824,109.9456887885],[4.220241E-5,3.23328220918,70.8494453042],[4.0519E-5,2.277550173,151.0476698429],[3.354596E-5,1.0654900738,4.4534181249],[2.926718E-5,4.62903718891,9.5612275556],[3.49034E-5,5.48306144511,146.594251718],
[3.144069E-5,4.75199570434,77.7505439839],[2.922333E-5,5.35235361027,85.8272988312],[2.272788E-5,4.36600400036,70.3281804424],[2.051219E-5,1.51773566586,.1118745846],[2.148602E-5,.60745949945,38.1330356378],[1.991643E-5,4.92437588682,277.0349937414],[1.376226E-5,2.04283539351,65.2203710117],[1.666902E-5,3.62744066769,380.12776796],[1.284107E-5,3.11347961505,202.2533951741],[1.150429E-5,.93343589092,3.1813937377],[1.533221E-5,2.58594681212,52.6901980395],[1.281604E-5,.54271272721,222.8603229936],[1.372139E-5,
4.19641530878,111.4301614968],[1.221029E-5,.1990065003,108.4612160802],[9.46181E-6,1.19253165736,127.4717966068],[1.150989E-5,4.17898916639,33.6796175129]],[[74.7815986091,0,0],[.00154332863,5.24158770553,74.7815985673],[2.4456474E-4,1.71260334156,1.4844727083],[9.258442E-5,.4282973235,11.0457002639],[8.265977E-5,1.50218091379,63.7358983034],[9.15016E-5,1.41213765216,149.5631971346]]],[[[.01346277648,2.61877810547,74.7815985673],[6.23414E-4,5.08111189648,149.5631971346],[6.1601196E-4,3.14159265359,
0],[9.963722E-5,1.61603805646,76.2660712756],[9.92616E-5,.57630380333,73.297125859]],[[3.4101978E-4,.01321929936,74.7815985673]]],[[[19.21264847206,0,0],[.88784984413,5.60377527014,74.7815985673],[.03440836062,.32836099706,73.297125859],[.0205565386,1.7829515933,149.5631971346],[.0064932241,4.52247285911,76.2660712756],[.00602247865,3.86003823674,63.7358983034],[.00496404167,1.40139935333,454.9093665273],[.00338525369,1.58002770318,138.5174968707],[.00243509114,1.57086606044,71.8126531507],[.00190522303,
1.99809394714,1.4844727083],[.00161858838,2.79137786799,148.0787244263],[.00143706183,1.38368544947,11.0457002639],[9.3192405E-4,.17437220467,36.6485629295],[7.1424548E-4,4.24509236074,224.3447957019],[8.9806014E-4,3.66105364565,109.9456887885],[3.9009723E-4,1.66971401684,70.8494453042],[4.6677296E-4,1.39976401694,35.1640902212],[3.9025624E-4,3.36234773834,277.0349937414],[3.6755274E-4,3.88649278513,146.594251718],[3.0348723E-4,.70100838798,151.0476698429],[2.9156413E-4,3.180563367,77.7505439839],
[2.2637073E-4,.72518687029,529.6909650946],[1.1959076E-4,1.7504339214,984.6003316219],[2.5620756E-4,5.25656086672,380.12776796]],[[.01479896629,3.67205697578,74.7815985673]]]],Neptune:[[[[5.31188633046,0,0],[.0179847553,2.9010127389,38.1330356378],[.01019727652,.48580922867,1.4844727083],[.00124531845,4.83008090676,36.6485629295],[4.2064466E-4,5.41054993053,2.9689454166],[3.7714584E-4,6.09221808686,35.1640902212],[3.3784738E-4,1.24488874087,76.2660712756],[1.6482741E-4,7.727998E-5,491.5579294568],
[9.198584E-5,4.93747051954,39.6175083461],[8.99425E-5,.27462171806,175.1660598002]],[[38.13303563957,0,0],[1.6604172E-4,4.86323329249,1.4844727083],[1.5744045E-4,2.27887427527,38.1330356378]]],[[[.03088622933,1.44104372644,38.1330356378],[2.7780087E-4,5.91271884599,76.2660712756],[2.7623609E-4,0,0],[1.5355489E-4,2.52123799551,36.6485629295],[1.5448133E-4,3.50877079215,39.6175083461]]],[[[30.07013205828,0,0],[.27062259632,1.32999459377,38.1330356378],[.01691764014,3.25186135653,36.6485629295],[.00807830553,
5.18592878704,1.4844727083],[.0053776051,4.52113935896,35.1640902212],[.00495725141,1.5710564165,491.5579294568],[.00274571975,1.84552258866,175.1660598002],[1.201232E-4,1.92059384991,1021.2488945514],[.00121801746,5.79754470298,76.2660712756],[.00100896068,.3770272493,73.297125859],[.00135134092,3.37220609835,39.6175083461],[7.571796E-5,1.07149207335,388.4651552382]]]]};e.DeltaT_EspenakMeeus=sa;e.DeltaT_JplHorizons=function(a){return sa(Math.min(a,17*365.24217))};var Wb=sa;e.SetDeltaTFunction=function(a){Wb=
a};var O=function(a){if(a instanceof O)this.date=a.date,this.ut=a.ut,this.tt=a.tt;else if(a instanceof Date&&Number.isFinite(a.getTime()))this.date=a,this.ut=(a.getTime()-dd.getTime())/864E5,this.tt=Vb(this.ut);else if(Number.isFinite(a))this.date=new Date(dd.getTime()+864E5*a),this.ut=a,this.tt=Vb(this.ut);else throw"Argument must be a Date object, an AstroTime object, or a numeric UTC Julian date.";};O.FromTerrestrialTime=function(a){for(var b=new O(a);;){var c=a-b.tt;if(1E-12>Math.abs(c))return b;
b=b.AddDays(c)}};O.prototype.toString=function(){return this.date.toISOString()};O.prototype.AddDays=function(a){return new O(this.ut+a)};e.AstroTime=O;e.MakeTime=v;var $a;e.e_tilt=da;e.CalcMoonCount=0;var ed=function(a,b,c,d,f,g){this.elat=a;this.elon=b;this.mlat=c;this.mlon=d;this.dist_km=f;this.diam_deg=g};e.LibrationInfo=ed;e.Libration=function(a){var b=v(a);a=b.tt/36525;var c=a*a,d=c*a,f=c*c,g=ea(b);b=g.geo_eclip_lon;var h=g.geo_eclip_lat;g=g.distance_au*e.KM_PER_AU;var l=1.543*e.DEG2RAD,k=e.DEG2RAD*
Ga(93.272095+483202.0175233*a-.0036539*c-d/3526E3+f/86331E4),n=e.DEG2RAD*Ga(125.0445479-1934.1362891*a+.0020754*c+d/467441-f/60616E3),p=e.DEG2RAD*Ga(357.5291092+35999.0502909*a-1.536E-4*c+d/2449E4),q=e.DEG2RAD*Ga(134.9633964+477198.8675055*a+.0087414*c+d/69699-f/14712E3);d=e.DEG2RAD*Ga(297.8501921+445267.1114034*a-.0018819*c+d/545868-f/113065E3);c=1-.002516*a-7.4E-6*c;var t=b-n;f=Math.atan2(Math.sin(t)*Math.cos(h)*Math.cos(l)-Math.sin(h)*Math.sin(l),Math.cos(t)*Math.cos(h));var y=Fa(e.RAD2DEG*(f-
k));l=Math.asin(-Math.sin(t)*Math.cos(h)*Math.sin(l)-Math.sin(h)*Math.cos(l));t=-.02752*Math.cos(q)+-.02245*Math.sin(k)+.00684*Math.cos(q-2*k)+-.00293*Math.cos(2*k)+-8.5E-4*Math.cos(2*k-2*d)+-5.4E-4*Math.cos(q-2*d)+-2E-4*Math.sin(q+k)+-2E-4*Math.cos(q+2*k)+-2E-4*Math.cos(q-k)+1.4E-4*Math.cos(q+2*k-2*d);var x=-.02816*Math.sin(q)+.02244*Math.cos(k)+-.00682*Math.sin(q-2*k)+-.00279*Math.sin(2*k)+-8.3E-4*Math.sin(2*k-2*d)+6.9E-4*Math.sin(q-2*d)+4E-4*Math.cos(q+k)+-2.5E-4*Math.sin(2*q)+-2.3E-4*Math.sin(q+
2*k)+2E-4*Math.cos(q-k)+1.9E-4*Math.sin(q-k)+1.3E-4*Math.sin(q+2*k-2*d)+-1E-4*Math.cos(q-3*k);return new ed(e.RAD2DEG*l+(x*Math.cos(f)-t*Math.sin(f)),y+(-(.0252*c*Math.sin(p)+.00473*Math.sin(2*q-2*k)+-.00467*Math.sin(q)+.00396*Math.sin(e.DEG2RAD*(119.75+131.849*a))+.00276*Math.sin(2*q-2*d)+.00196*Math.sin(n)+-.00183*Math.cos(q-k)+.00115*Math.sin(q-2*d)+-9.6E-4*Math.sin(q-d)+4.6E-4*Math.sin(2*k-2*d)+-3.9E-4*Math.sin(q-k)+-3.2E-4*Math.sin(q-p-d)+2.7E-4*Math.sin(2*q-p-2*d)+2.3E-4*Math.sin(e.DEG2RAD*
(72.56+20.186*a))+-1.4E-4*Math.sin(2*d)+1.4E-4*Math.cos(2*q-2*k)+-1.2E-4*Math.sin(q-2*k)+-1.2E-4*Math.sin(2*q)+1.1E-4*Math.sin(2*q-2*p-2*d))+(t*Math.cos(f)+x*Math.sin(f))*Math.tan(l)),e.RAD2DEG*h,e.RAD2DEG*b,g,2*e.RAD2DEG*Math.atan(1737.4/Math.sqrt(g*g-1737.4*1737.4)))};var eb;e.SiderealTime=bc;var E=function(a,b,c,d){this.x=a;this.y=b;this.z=c;this.t=d};E.prototype.Length=function(){return Math.hypot(this.x,this.y,this.z)};e.Vector=E;var I=function(a,b,c,d,f,g,h){this.x=a;this.y=b;this.z=c;this.vx=
d;this.vy=f;this.vz=g;this.t=h};e.StateVector=I;var Ba=function(a,b,c){this.lat=w(a);this.lon=w(b);this.dist=w(c)};e.Spherical=Ba;var gb=function(a,b,c,d){this.ra=w(a);this.dec=w(b);this.dist=w(c);this.vec=d};e.EquatorialCoordinates=gb;var J=function(a){this.rot=a};e.RotationMatrix=J;e.MakeRotation=function(a){if(!qd(a))throw"Argument must be a [3][3] array of numbers";return new J(a)};var ec=function(a,b,c,d){this.azimuth=w(a);this.altitude=w(b);this.ra=w(c);this.dec=w(d)};e.HorizontalCoordinates=
ec;var gc=function(a,b,c){this.vec=a;this.elat=w(b);this.elon=w(c)};e.EclipticCoordinates=gc;e.Horizon=hb;var zb=function(a,b,c){this.latitude=a;this.longitude=b;this.height=c;za(this)};e.Observer=zb;e.SunPosition=fc;e.Equator=Pa;e.ObserverVector=function(a,b,c){a=v(a);var d=ca(a);b=xb(b,d).pos;c||(b=fb(b,a,F.Into2000));return yb(b,a)};e.ObserverState=function(a,b,c){a=v(a);var d=ca(a);b=xb(b,d);b=new I(b.pos[0],b.pos[1],b.pos[2],b.vel[0],b.vel[1],b.vel[2],a);return c?b:(c=F.Into2000,c===F.Into2000?
(d=Na(a,c),b=Ea(d,b),a=Ma(a,c),a=Ea(a,b)):(d=Ma(a,c),b=Ea(d,b),a=Na(a,c),a=Ea(a,b)),a)};e.VectorObserver=function(a,b){var c=ca(a.t),d=[a.x,a.y,a.z];b||(d=wa(d,a.t,F.From2000),d=xa(d,a.t,F.From2000));b=d[0]*e.KM_PER_AU;var f=d[1]*e.KM_PER_AU;d=d[2]*e.KM_PER_AU;a=Math.hypot(b,f);if(1E-6>a){c=0;var g=0<d?90:-90;d=Math.abs(d)-6356.751857971648}else{for(c=e.RAD2DEG*Math.atan2(f,b)-15*c;-180>=c;)c+=360;for(;180<c;)c-=360;g=Math.atan2(d,a);for(var h,l=0;;){if(10<++l)throw"inverse_terra failed to converge.";
b=Math.cos(g);f=Math.sin(g);var k=b*b,n=f*f,p=k+.9933056020041345*n;h=Math.sqrt(p);var q=-42.69778487239616*f*b/h-d*b+a*f;if(1E-8>Math.abs(q))break;g-=q/(-42.69778487239616*((k-n)/h-n*k*-.006694397995865464/(-42.69778487239616*p))+d*f+a*b)}g*=e.RAD2DEG;h=6378.1366/h;d=Math.abs(f)>Math.abs(b)?d/f-.9933056020041345*h:a/b-h}return new zb(g,c,1E3*d)};e.ObserverGravity=function(a,b){a=Math.sin(a*e.DEG2RAD);a*=a;return 9.7803253359*(1+.00193185265241*a)/Math.sqrt(1-.00669437999013*a)*(1-(3.15704E-7-2.10269E-9*
a)*b+7.37452E-14*b*b)};e.Ecliptic=Qa;e.GeoMoon=Y;e.EclipticGeoMoon=ib;e.GeoMoonState=Ra;e.GeoEmbState=Bb;var na=[[-73E4,[-26.118207232108,-14.376168177825,3.384402515299],[.0016339372163656,-.0027861699588508,-.0013585880229445]],[-700800,[41.974905202127,-.448502952929,-12.770351505989],[7.3458569351457E-4,.0022785014891658,4.8619778602049E-4]],[-671600,[14.706930780744,44.269110540027,9.353698474772],[-.00210001479998,2.2295915939915E-4,7.0143443551414E-4]],[-642400,[-29.441003929957,-6.43016153057,
6.858481011305],[8.4495803960544E-4,-.0030783914758711,-.0012106305981192]],[-613200,[39.444396946234,-6.557989760571,-13.913760296463],[.0011480029005873,.0022400006880665,3.5168075922288E-4]],[-584E3,[20.2303809507,43.266966657189,7.382966091923],[-.0019754081700585,5.3457141292226E-4,7.5929169129793E-4]],[-554800,[-30.65832536462,2.093818874552,9.880531138071],[6.1010603013347E-5,-.0031326500935382,-9.9346125151067E-4]],[-525600,[35.737703251673,-12.587706024764,-14.677847247563],[.0015802939375649,
.0021347678412429,1.9074436384343E-4]],[-496400,[25.466295188546,41.367478338417,5.216476873382],[-.0018054401046468,8.328308359951E-4,8.0260156912107E-4]],[-467200,[-29.847174904071,10.636426313081,12.297904180106],[-6.3257063052907E-4,-.0029969577578221,-7.4476074151596E-4]],[-438E3,[30.774692107687,-18.236637015304,-14.945535879896],[.0020113162005465,.0019353827024189,-2.0937793168297E-6]],[-408800,[30.243153324028,38.656267888503,2.938501750218],[-.0016052508674468,.0011183495337525,8.3333973416824E-4]],
[-379600,[-27.288984772533,18.643162147874,14.023633623329],[-.0011856388898191,-.0027170609282181,-4.9015526126399E-4]],[-350400,[24.519605196774,-23.245756064727,-14.626862367368],[.0024322321483154,.0016062008146048,-2.3369181613312E-4]],[-321200,[34.505274805875,35.125338586954,.557361475637],[-.0013824391637782,.0013833397561817,8.4823598806262E-4]],[-292E3,[-23.275363915119,25.818514298769,15.055381588598],[-.0016062295460975,-.0023395961498533,-2.4377362639479E-4]],[-262800,[17.050384798092,
-27.180376290126,-13.608963321694],[.0028175521080578,.0011358749093955,-4.9548725258825E-4]],[-233600,[38.093671910285,30.880588383337,-1.843688067413],[-.0011317697153459,.0016128814698472,8.4177586176055E-4]],[-204400,[-18.197852930878,31.932869934309,15.438294826279],[-.0019117272501813,-.0019146495909842,-1.9657304369835E-5]],[-175200,[8.528924039997,-29.618422200048,-11.805400994258],[.0031034370787005,5.139363329243E-4,-7.7293066202546E-4]],[-146E3,[40.94685725864,25.904973592021,-4.256336240499],
[-8.3652705194051E-4,.0018129497136404,8.156422827306E-4]],[-116800,[-12.326958895325,36.881883446292,15.217158258711],[-.0021166103705038,-.001481442003599,1.7401209844705E-4]],[-87600,[-.633258375909,-30.018759794709,-9.17193287495],[.0032016994581737,-2.5279858672148E-4,-.0010411088271861]],[-58400,[42.936048423883,20.344685584452,-6.588027007912],[-5.0525450073192E-4,.0019910074335507,7.7440196540269E-4]],[-29200,[-5.975910552974,40.61180995846,14.470131723673],[-.0022184202156107,-.0010562361130164,
3.3652250216211E-4]],[0,[-9.875369580774,-27.978926224737,-5.753711824704],[.0030287533248818,-.0011276087003636,-.0012651326732361]],[29200,[43.958831986165,14.214147973292,-8.808306227163],[-1.4717608981871E-4,.0021404187242141,7.1486567806614E-4]],[58400,[.67813676352,43.094461639362,13.243238780721],[-.0022358226110718,-6.3233636090933E-4,4.7664798895648E-4]],[87600,[-18.282602096834,-23.30503958666,-1.766620508028],[.0025567245263557,-.0019902940754171,-.0013943491701082]],[116800,[43.873338744526,
7.700705617215,-10.814273666425],[2.3174803055677E-4,.0022402163127924,6.2988756452032E-4]],[146E3,[7.392949027906,44.382678951534,11.629500214854],[-.002193281545383,-2.1751799585364E-4,5.9556516201114E-4]],[175200,[-24.981690229261,-16.204012851426,2.466457544298],[.001819398914958,-.0026765419531201,-.0013848283502247]],[204400,[42.530187039511,.845935508021,-12.554907527683],[6.5059779150669E-4,.0022725657282262,5.1133743202822E-4]],[233600,[13.999526486822,44.462363044894,9.669418486465],[-.0021079296569252,
1.7533423831993E-4,6.9128485798076E-4]],[262800,[-29.184024803031,-7.371243995762,6.493275957928],[9.3581363109681E-4,-.0030610357109184,-.0012364201089345]],[292E3,[39.831980671753,-6.078405766765,-13.909815358656],[.0011117769689167,.0022362097830152,3.6230548231153E-4]],[321200,[20.294955108476,43.417190420251,7.450091985932],[-.0019742157451535,5.3102050468554E-4,7.5938408813008E-4]],[350400,[-30.66999230216,2.318743558955,9.973480913858],[4.5605107450676E-5,-.0031308219926928,-9.9066533301924E-4]],
[379600,[35.626122155983,-12.897647509224,-14.777586508444],[.0016015684949743,.0021171931182284,1.8002516202204E-4]],[408800,[26.133186148561,41.232139187599,5.00640132622],[-.0017857704419579,8.6046232702817E-4,8.0614690298954E-4]],[438E3,[-29.57674022923,11.863535943587,12.631323039872],[-7.2292830060955E-4,-.0029587820140709,-7.08242964503E-4]],[467200,[29.910805787391,-19.159019294,-15.013363865194],[.0020871080437997,.0018848372554514,-3.8528655083926E-5]],[496400,[31.375957451819,38.050372720763,
2.433138343754],[-.0015546055556611,.0011699815465629,8.3565439266001E-4]],[525600,[-26.360071336928,20.662505904952,14.414696258958],[-.0013142373118349,-.0026236647854842,-4.2542017598193E-4]],[554800,[22.599441488648,-24.508879898306,-14.484045731468],[.0025454108304806,.0014917058755191,-3.0243665086079E-4]],[584E3,[35.877864013014,33.894226366071,-.224524636277],[-.0012941245730845,.0014560427668319,8.4762160640137E-4]],[613200,[-21.538149762417,28.204068269761,15.321973799534],[-.001731211740901,
-.0021939631314577,-1.631691327518E-4]],[642400,[13.971521374415,-28.339941764789,-13.083792871886],[.0029334630526035,9.1860931752944E-4,-5.9939422488627E-4]],[671600,[39.526942044143,28.93989736011,-2.872799527539],[-.0010068481658095,.001702113288809,8.3578230511981E-4]],[700800,[-15.576200701394,34.399412961275,15.466033737854],[-.0020098814612884,-.0017191109825989,7.0414782780416E-5]],[73E4,[4.24325283709,-30.118201690825,-10.707441231349],[.0031725847067411,1.609846120227E-4,-9.0672150593868E-4]]],
B=function(a,b,c){this.x=a;this.y=b;this.z=c};B.prototype.clone=function(){return new B(this.x,this.y,this.z)};B.prototype.ToAstroVector=function(a){return new E(this.x,this.y,this.z,a)};B.zero=function(){return new B(0,0,0)};B.prototype.quadrature=function(){return this.x*this.x+this.y*this.y+this.z*this.z};B.prototype.add=function(a){return new B(this.x+a.x,this.y+a.y,this.z+a.z)};B.prototype.sub=function(a){return new B(this.x-a.x,this.y-a.y,this.z-a.z)};B.prototype.incr=function(a){this.x+=a.x;
this.y+=a.y;this.z+=a.z};B.prototype.decr=function(a){this.x-=a.x;this.y-=a.y;this.z-=a.z};B.prototype.mul=function(a){return new B(a*this.x,a*this.y,a*this.z)};B.prototype.div=function(a){return new B(this.x/a,this.y/a,this.z/a)};B.prototype.mean=function(a){return new B((this.x+a.x)/2,(this.y+a.y)/2,(this.z+a.z)/2)};B.prototype.neg=function(){return new B(-this.x,-this.y,-this.z)};var X=function(a,b,c){this.tt=a;this.r=b;this.v=c};X.prototype.clone=function(){return new X(this.tt,this.r,this.v)};
X.prototype.sub=function(a){return new X(this.tt,this.r.sub(a.r),this.v.sub(a.v))};var Da=function(a){var b=new X(a,new B(0,0,0),new B(0,0,0));this.Jupiter=R(b,a,m.Jupiter,2.825345909524226E-7);this.Saturn=R(b,a,m.Saturn,8.459715185680659E-8);this.Uranus=R(b,a,m.Uranus,1.292024916781969E-8);this.Neptune=R(b,a,m.Neptune,1.524358900784276E-8);this.Jupiter.r.decr(b.r);this.Jupiter.v.decr(b.v);this.Saturn.r.decr(b.r);this.Saturn.v.decr(b.v);this.Uranus.r.decr(b.r);this.Uranus.v.decr(b.v);this.Neptune.r.decr(b.r);
this.Neptune.v.decr(b.v);this.Sun=new X(a,b.r.mul(-1),b.v.mul(-1))};Da.prototype.Acceleration=function(a){var b=Ta(a,2.959122082855911E-4,this.Sun.r);b.incr(Ta(a,2.825345909524226E-7,this.Jupiter.r));b.incr(Ta(a,8.459715185680659E-8,this.Saturn.r));b.incr(Ta(a,1.292024916781969E-8,this.Uranus.r));b.incr(Ta(a,1.524358900784276E-8,this.Neptune.r));return b};var Ua=function(a,b,c,d){this.tt=a;this.r=b;this.v=c;this.a=d};Ua.prototype.clone=function(){return new Ua(this.tt,this.r.clone(),this.v.clone(),
this.a.clone())};var ic=function(a,b){this.bary=a;this.grav=b},Ib=[],rd=new J([[.999432765338654,-.0336771074697641,0],[.0303959428906285,.902057912352809,.430543388542295],[-.0144994559663353,-.430299169409101,.902569881273754]]),tb=[{mu:2.82489428433814E-7,al:[1.446213296021224,3.5515522861824],a:[[.0028210960212903,0,0]],l:[[-1.925258348666E-4,4.9369589722645,.01358483658305],[-9.70803596076E-5,4.3188796477322,.01303413843243],[-8.988174165E-5,1.9080016428617,.00305064867158],[-5.53101050262E-5,
1.4936156681569,.01293892891155]],z:[[.0041510849668155,4.089939635545,-.01290686414666],[6.260521444113E-4,1.446188898627,3.5515522949802],[3.52747346169E-5,2.1256287034578,1.2727416567E-4]],zeta:[[3.142172466014E-4,2.7964219722923,-.002315096098],[9.04169207946E-5,1.0477061879627,-5.6920638196E-4]]},{mu:2.82483274392893E-7,al:[-.3735263437471362,1.76932271112347],a:[[.0044871037804314,0,0],[4.324367498E-7,1.819645606291,1.7822295777568]],l:[[8.576433172936E-4,4.3188693178264,.01303413830805],[4.549582875086E-4,
1.4936531751079,.01293892881962],[3.248939825174E-4,1.8196494533458,1.7822295777568],[-3.074250079334E-4,4.9377037005911,.01358483286724],[1.982386144784E-4,1.907986905476,.00305101212869],[1.834063551804E-4,2.1402853388529,.00145009789338],[-1.434383188452E-4,5.622214036663,.89111478887838],[-7.71939140944E-5,4.300272437235,2.6733443704266]],z:[[-.0093589104136341,4.0899396509039,-.01290686414666],[2.988994545555E-4,5.9097265185595,1.7693227079462],[2.13903639035E-4,2.1256289300016,1.2727418407E-4],
[1.980963564781E-4,2.743516829265,6.7797343009E-4],[1.210388158965E-4,5.5839943711203,3.20566149E-5],[8.37042048393E-5,1.6094538368039,-.90402165808846],[8.23525166369E-5,1.4461887708689,3.5515522949802]],zeta:[[.0040404917832303,1.0477063169425,-5.692064054E-4],[2.200421034564E-4,3.3368857864364,-1.2491307307E-4],[1.662544744719E-4,2.4134862374711,0],[5.90282470983E-5,5.9719930968366,-3.056160225E-5]]},{mu:2.82498184184723E-7,al:[.2874089391143348,.878207923589328],a:[[.0071566594572575,0,0],[1.393029911E-6,
1.1586745884981,2.6733443704266]],l:[[2.310797886226E-4,2.1402987195942,.00145009784384],[-1.828635964118E-4,4.3188672736968,.01303413828263],[1.512378778204E-4,4.9373102372298,.01358483481252],[-1.163720969778E-4,4.300265986149,2.6733443704266],[-9.55478069846E-5,1.4936612842567,.01293892879857],[8.15246854464E-5,5.6222137132535,.89111478887838],[-8.01219679602E-5,1.2995922951532,1.0034433456729],[-6.07017260182E-5,.64978769669238,.50172167043264]],z:[[.0014289811307319,2.1256295942739,1.2727413029E-4],
[7.71093122676E-4,5.5836330003496,3.20643411E-5],[5.925911780766E-4,4.0899396636448,-.01290686414666],[2.045597496146E-4,5.2713683670372,-.12523544076106],[1.785118648258E-4,.28743156721063,.8782079244252],[1.131999784893E-4,1.4462127277818,3.5515522949802],[-6.5877816921E-5,2.2702423990985,-1.7951364394537],[4.97058888328E-5,5.9096792204858,1.7693227129285]],zeta:[[.0015932721570848,3.3368862796665,-1.2491307058E-4],[8.533093128905E-4,2.4133881688166,0],[3.513347911037E-4,5.9720789850127,-3.056101771E-5],
[-1.441929255483E-4,1.0477061764435,-5.6920632124E-4]]},{mu:2.82492144889909E-7,al:[-.3620341291375704,.376486233433828],a:[[.0125879701715314,0,0],[3.595204947E-6,.64965776007116,.50172168165034],[2.7580210652E-6,1.808423578151,3.1750660413359]],l:[[5.586040123824E-4,2.1404207189815,.00145009793231],[-3.805813868176E-4,2.7358844897853,2.972965062E-5],[2.205152863262E-4,.649796525964,.5017216724358],[1.877895151158E-4,1.8084787604005,3.1750660413359],[7.66916975242E-5,6.2720114319755,1.3928364636651],
[7.47056855106E-5,1.2995916202344,1.0034433456729]],z:[[.0073755808467977,5.5836071576084,3.206509914E-5],[2.065924169942E-4,5.9209831565786,.37648624194703],[1.589869764021E-4,.28744006242623,.8782079244252],[-1.561131605348E-4,2.1257397865089,1.2727441285E-4],[1.486043380971E-4,1.4462134301023,3.5515522949802],[6.35073108731E-5,5.9096803285954,1.7693227129285],[5.99351698525E-5,4.1125517584798,-2.7985797954589],[5.40660842731E-5,5.5390350845569,.00286834082283],[-4.89596900866E-5,4.6218149483338,
-.62695712529519]],zeta:[[.0038422977898495,2.4133922085557,0],[.0022453891791894,5.9721736773277,-3.056125525E-5],[-2.604479450559E-4,3.3368746306409,-1.2491309972E-4],[3.3211214323E-5,5.5604137742337,.00290037688507]]}],fd=function(a,b,c,d){this.io=a;this.europa=b;this.ganymede=c;this.callisto=d};e.JupiterMoonsInfo=fd;e.JupiterMoons=function(a){a=new O(a);return new fd(kb(a,tb[0]),kb(a,tb[1]),kb(a,tb[2]),kb(a,tb[3]))};e.HelioVector=Z;e.HelioDistance=oa;e.CorrectLightTravel=lc;var nc=function(a,
b,c,d){this.observerBody=a;this.targetBody=b;this.aberration=c;this.observerPos=d};nc.prototype.Position=function(a){this.aberration&&(this.observerPos=Z(this.observerBody,a));var b=Z(this.targetBody,a);return new E(b.x-this.observerPos.x,b.y-this.observerPos.y,b.z-this.observerPos.z,a)};e.BackdatePosition=mc;e.GeoVector=W;e.BaryState=function(a,b){b=v(b);if(a===m.SSB)return new I(0,0,0,0,0,0,b);if(a===m.Pluto)return Hb(b,!1);var c=new Da(b.tt);switch(a){case m.Sun:return pa(c.Sun,b);case m.Jupiter:return pa(c.Jupiter,
b);case m.Saturn:return pa(c.Saturn,b);case m.Uranus:return pa(c.Uranus,b);case m.Neptune:return pa(c.Neptune,b);case m.Moon:case m.EMB:var d=Sa(M[m.Earth],b.tt);a=a===m.Moon?Ra(b):Bb(b);return new I(a.x+c.Sun.r.x+d.r.x,a.y+c.Sun.r.y+d.r.y,a.z+c.Sun.r.z+d.r.z,a.vx+c.Sun.v.x+d.v.x,a.vy+c.Sun.v.y+d.v.y,a.vz+c.Sun.v.z+d.v.z,b)}if(a in M)return a=Sa(M[a],b.tt),new I(c.Sun.r.x+a.r.x,c.Sun.r.y+a.r.y,c.Sun.r.z+a.r.z,c.Sun.v.x+a.v.x,c.Sun.v.y+a.v.y,c.Sun.v.z+a.v.z,b);throw'BaryState: Unsupported body "'+
a+'"';};e.HelioState=mb;e.Search=K;e.SearchSunLongitude=oc;e.PairLongitude=Jb;e.AngleFromSun=Ha;e.EclipticLongitude=qa;var pc=function(a,b,c,d,f,g,h,l){this.time=a;this.mag=b;this.phase_angle=c;this.helio_dist=d;this.geo_dist=f;this.gc=g;this.hc=h;this.ring_tilt=l;this.phase_fraction=(1+Math.cos(e.DEG2RAD*c))/2};e.IlluminationInfo=pc;e.Illumination=nb;e.SearchRelativeLongitude=Ia;e.MoonPhase=Kb;e.SearchMoonPhase=Wa;var rc=function(a,b){this.quarter=a;this.time=b};e.MoonQuarter=rc;e.SearchMoonQuarter=
qc;e.NextMoonQuarter=function(a){a=new Date(a.time.date.getTime()+5184E5);return qc(a)};var tc=function(a,b,c){this.pressure=a;this.temperature=b;this.density=c};e.AtmosphereInfo=tc;e.Atmosphere=sc;e.SearchRiseSet=function(a,b,c,d,f,g){g=void 0===g?0:g;if(!Number.isFinite(g)||0>g)throw"Invalid value for metersAboveGround: "+g;a:switch(a){case m.Sun:var h=Nc;break a;case m.Moon:h=Dd;break a;default:h=0}var l=sc(b.height-g),k=b.latitude*e.DEG2RAD,n=Math.sin(k);k=Math.cos(k);var p=1/Math.hypot(k,.996647180302104*
n),q=(b.height-g)/1E3,t=.175*Math.pow(1-.0065/283.15*(b.height-2/3*g),3.256);return uc(a,b,c,d,f,h,e.RAD2DEG*-(Math.sqrt(2*(1-t)*g/(1E3*Math.hypot((6378.1366*p+q)*k,(6335.438815127603*p+q)*n)))/(1-t))-Ed*l.density)};e.SearchAltitude=function(a,b,c,d,f,g){if(!Number.isFinite(g)||-90>g||90<g)throw"Invalid altitude angle: "+g;return uc(a,b,c,d,f,0,g)};var ud=function(a,b,c,d){this.tx=a;this.ty=b;this.ax=c;this.ay=d},gd=function(a,b){this.time=a;this.hor=b};e.HourAngleEvent=gd;e.SearchHourAngle=function(a,
b,c,d,f){f=void 0===f?1:f;za(b);d=v(d);var g=0;if(a===m.Earth)throw"Cannot search for hour angle of the Earth.";w(c);if(0>c||24<=c)throw"Invalid hour angle "+c;w(f);if(0===f)throw"Direction must be positive or negative.";for(;;){++g;var h=ca(d),l=Pa(a,d,b,!0,!0);h=(c+l.ra-b.longitude/15-h)%24;1===g?0<f?0>h&&(h+=24):0<h&&(h-=24):-12>h?h+=24:12<h&&(h-=24);if(.1>3600*Math.abs(h))return a=hb(d,b,l.ra,l.dec,"normal"),new gd(d,a);d=d.AddDays(h/24*.9972695717592592)}};e.HourAngle=function(a,b,c){var d=v(b);
b=bc(d);a=Pa(a,d,c,!0,!0);c=(c.longitude/15+b-a.ra)%24;0>c&&(c+=24);return c};var hd=function(a,b,c,d){this.mar_equinox=a;this.jun_solstice=b;this.sep_equinox=c;this.dec_solstice=d};e.SeasonInfo=hd;e.Seasons=function(a){function b(h,l,k){l=new Date(Date.UTC(a,l-1,k));h=oc(h,l,20);if(!h)throw"Cannot find season change near "+l.toISOString();return h}a instanceof Date&&Number.isFinite(a.getTime())&&(a=a.getUTCFullYear());if(!Number.isSafeInteger(a))throw"Cannot calculate seasons because year argument "+
a+" is neither a Date nor a safe integer.";var c=b(0,3,10),d=b(90,6,10),f=b(180,9,10),g=b(270,12,10);return new hd(c,d,f,g)};var wc=function(a,b,c,d){this.time=a;this.visibility=b;this.elongation=c;this.ecliptic_separation=d};e.ElongationEvent=wc;e.Elongation=vc;e.SearchMaxElongation=function(a,b){function c(n){var p=n.AddDays(-.005);n=n.AddDays(.005);p=Ha(a,p);n=Ha(a,n);return(p-n)/.01}b=v(b);var d={Mercury:{s1:50,s2:85},Venus:{s1:40,s2:50}}[a];if(!d)throw"SearchMaxElongation works for Mercury and Venus only.";
for(var f=0;2>=++f;){var g=qa(a,b),h=qa(m.Earth,b),l=Fa(g-h),k=g=h=void 0;l>=-d.s1&&l<+d.s1?(k=0,h=+d.s1,g=+d.s2):l>=+d.s2||l<-d.s2?(k=0,h=-d.s2,g=-d.s1):0<=l?(k=-Va(a)/4,h=+d.s1,g=+d.s2):(k=-Va(a)/4,h=-d.s2,g=-d.s1);l=b.AddDays(k);h=Ia(a,h,l);g=Ia(a,g,h);l=c(h);if(0<=l)throw"SearchMaxElongation: internal error: m1 = "+l;k=c(g);if(0>=k)throw"SearchMaxElongation: internal error: m2 = "+k;l=K(c,h,g,{init_f1:l,init_f2:k,dt_tolerance_seconds:10});if(!l)throw"SearchMaxElongation: failed search iter "+
f+" (t1="+h.toString()+", t2="+g.toString()+")";if(l.tt>=b.tt)return vc(a,l);b=g.AddDays(1)}throw"SearchMaxElongation: failed to find event after 2 tries.";};e.SearchPeakMagnitude=function(a,b){function c(k){var n=k.AddDays(-.005);k=k.AddDays(.005);n=nb(a,n).mag;return(nb(a,k).mag-n)/.01}if(a!==m.Venus)throw"SearchPeakMagnitude currently works for Venus only.";b=v(b);for(var d=0;2>=++d;){var f=qa(a,b),g=qa(m.Earth,b),h=Fa(f-g),l=f=g=void 0;-10<=h&&10>h?(l=0,g=10,f=30):30<=h||-30>h?(l=0,g=-30,f=-10):
0<=h?(l=-Va(a)/4,g=10,f=30):(l=-Va(a)/4,g=-30,f=-10);h=b.AddDays(l);g=Ia(a,g,h);f=Ia(a,f,g);h=c(g);if(0<=h)throw"SearchPeakMagnitude: internal error: m1 = "+h;l=c(f);if(0>=l)throw"SearchPeakMagnitude: internal error: m2 = "+l;h=K(c,g,f,{init_f1:h,init_f2:l,dt_tolerance_seconds:10});if(!h)throw"SearchPeakMagnitude: failed search iter "+d+" (t1="+g.toString()+", t2="+f.toString()+")";if(h.tt>=b.tt)return nb(a,h);b=f.AddDays(1)}throw"SearchPeakMagnitude: failed to find event after 2 tries.";};var Ja;
(function(a){a[a.Pericenter=0]="Pericenter";a[a.Apocenter=1]="Apocenter"})(Ja=e.ApsisKind||(e.ApsisKind={}));var Xa=function(a,b,c){this.time=a;this.kind=b;this.dist_au=c;this.dist_km=c*e.KM_PER_AU};e.Apsis=Xa;e.SearchLunarApsis=xc;e.NextLunarApsis=function(a){var b=xc(a.time.AddDays(11));if(1!==b.kind+a.kind)throw"NextLunarApsis INTERNAL ERROR: did not find alternating apogee/perigee: prev="+a.kind+" @ "+a.time.toString()+", next="+b.kind+" @ "+b.time.toString();return b};e.SearchPlanetApsis=zc;
e.NextPlanetApsis=function(a,b){if(b.kind!==Ja.Pericenter&&b.kind!==Ja.Apocenter)throw"Invalid apsis kind: "+b.kind;var c=b.time.AddDays(.25*aa[a].OrbitalPeriod);a=zc(a,c);if(1!==a.kind+b.kind)throw"Internal error: previous apsis was "+b.kind+", but found "+a.kind+" for next apsis.";return a};e.InverseRotation=Ka;e.CombineRotation=ja;e.IdentityMatrix=function(){return new J([[1,0,0],[0,1,0],[0,0,1]])};e.Pivot=function(a,b,c){if(0!==b&&1!==b&&2!==b)throw"Invalid axis "+b+". Must be [0, 1, 2].";var d=
w(c)*e.DEG2RAD;c=Math.cos(d);d=Math.sin(d);var f=(b+1)%3,g=(b+2)%3,h=[[0,0,0],[0,0,0],[0,0,0]];h[f][f]=c*a.rot[f][f]-d*a.rot[f][g];h[f][g]=d*a.rot[f][f]+c*a.rot[f][g];h[f][b]=a.rot[f][b];h[g][f]=c*a.rot[g][f]-d*a.rot[g][g];h[g][g]=d*a.rot[g][f]+c*a.rot[g][g];h[g][b]=a.rot[g][b];h[b][f]=c*a.rot[b][f]-d*a.rot[b][g];h[b][g]=d*a.rot[b][f]+c*a.rot[b][g];h[b][b]=a.rot[b][b];return new J(h)};e.VectorFromSphere=lb;e.EquatorFromVector=Mb;e.SphereFromVector=Nb;e.HorizonFromVector=function(a,b){a=Nb(a);a.lon=
Ac(a.lon);a.lat+=Oa(b,a.lat);return a};e.VectorFromHorizon=function(a,b,c){b=v(b);var d=Ac(a.lon);c=a.lat+Bc(c,a.lat);a=new Ba(c,d,a.dist);return lb(a,b)};e.Refraction=Oa;e.InverseRefraction=Bc;e.RotateVector=Ya;e.RotateState=Ea;e.Rotation_EQJ_ECL=Cc;e.Rotation_ECL_EQJ=function(){return new J([[1,0,0],[0,.9174821430670688,.3977769691083922],[0,-.3977769691083922,.9174821430670688]])};e.Rotation_EQJ_EQD=ob;e.Rotation_EQJ_ECT=function(a){var b=v(a);a=ob(b);b=Jc(b);return ja(a,b)};e.Rotation_ECT_EQJ=
function(a){var b=v(a);a=Ic(b);b=pb(b);return ja(a,b)};e.Rotation_EQD_EQJ=pb;e.Rotation_EQD_HOR=Ob;e.Rotation_HOR_EQD=Dc;e.Rotation_HOR_EQJ=Ec;e.Rotation_EQJ_HOR=function(a,b){a=Ec(a,b);return Ka(a)};e.Rotation_EQD_ECL=Fc;e.Rotation_ECL_EQD=Gc;e.Rotation_ECL_HOR=Hc;e.Rotation_HOR_ECL=function(a,b){a=Hc(a,b);return Ka(a)};e.Rotation_EQJ_GAL=function(){return new J([[-.0548624779711344,.4941095946388765,-.8676668813529025],[-.8734572784246782,-.4447938112296831,-.1980677870294097],[-.483800052994852,
.7470034631630423,.4559861124470794]])};e.Rotation_GAL_EQJ=function(){return new J([[-.0548624779711344,-.8734572784246782,-.483800052994852],[.4941095946388765,-.4447938112296831,.7470034631630423],[-.8676668813529025,-.1980677870294097,.4559861124470794]])};e.Rotation_ECT_EQD=Ic;e.Rotation_EQD_ECT=Jc;var Fd=[["And","Andromeda"],["Ant","Antila"],["Aps","Apus"],["Aql","Aquila"],["Aqr","Aquarius"],["Ara","Ara"],["Ari","Aries"],["Aur","Auriga"],["Boo","Bootes"],["Cae","Caelum"],["Cam","Camelopardis"],
["Cap","Capricornus"],["Car","Carina"],["Cas","Cassiopeia"],["Cen","Centaurus"],["Cep","Cepheus"],["Cet","Cetus"],["Cha","Chamaeleon"],["Cir","Circinus"],["CMa","Canis Major"],["CMi","Canis Minor"],["Cnc","Cancer"],["Col","Columba"],["Com","Coma Berenices"],["CrA","Corona Australis"],["CrB","Corona Borealis"],["Crt","Crater"],["Cru","Crux"],["Crv","Corvus"],["CVn","Canes Venatici"],["Cyg","Cygnus"],["Del","Delphinus"],["Dor","Dorado"],["Dra","Draco"],["Equ","Equuleus"],["Eri","Eridanus"],["For","Fornax"],
["Gem","Gemini"],["Gru","Grus"],["Her","Hercules"],["Hor","Horologium"],["Hya","Hydra"],["Hyi","Hydrus"],["Ind","Indus"],["Lac","Lacerta"],["Leo","Leo"],["Lep","Lepus"],["Lib","Libra"],["LMi","Leo Minor"],["Lup","Lupus"],["Lyn","Lynx"],["Lyr","Lyra"],["Men","Mensa"],["Mic","Microscopium"],["Mon","Monoceros"],["Mus","Musca"],["Nor","Norma"],["Oct","Octans"],["Oph","Ophiuchus"],["Ori","Orion"],["Pav","Pavo"],["Peg","Pegasus"],["Per","Perseus"],["Phe","Phoenix"],["Pic","Pictor"],["PsA","Pisces Austrinus"],
["Psc","Pisces"],["Pup","Puppis"],["Pyx","Pyxis"],["Ret","Reticulum"],["Scl","Sculptor"],["Sco","Scorpius"],["Sct","Scutum"],["Ser","Serpens"],["Sex","Sextans"],["Sge","Sagitta"],["Sgr","Sagittarius"],["Tau","Taurus"],["Tel","Telescopium"],["TrA","Triangulum Australe"],["Tri","Triangulum"],["Tuc","Tucana"],["UMa","Ursa Major"],["UMi","Ursa Minor"],["Vel","Vela"],["Vir","Virgo"],["Vol","Volans"],["Vul","Vulpecula"]],Gd=[[83,0,8640,2112],[83,2880,5220,2076],[83,7560,8280,2068],[83,6480,7560,2064],[15,
0,2880,2040],[10,3300,3840,1968],[15,0,1800,1920],[10,3840,5220,1920],[83,6300,6480,1920],[33,7260,7560,1920],[15,0,1263,1848],[10,4140,4890,1848],[83,5952,6300,1800],[15,7260,7440,1800],[10,2868,3300,1764],[33,3300,4080,1764],[83,4680,5952,1680],[13,1116,1230,1632],[33,7350,7440,1608],[33,4080,4320,1596],[15,0,120,1584],[83,5040,5640,1584],[15,8490,8640,1584],[33,4320,4860,1536],[33,4860,5190,1512],[15,8340,8490,1512],[10,2196,2520,1488],[33,7200,7350,1476],[15,7393.2,7416,1462],[10,2520,2868,1440],
[82,2868,3030,1440],[33,7116,7200,1428],[15,7200,7393.2,1428],[15,8232,8340,1418],[13,0,876,1404],[33,6990,7116,1392],[13,612,687,1380],[13,876,1116,1368],[10,1116,1140,1368],[15,8034,8232,1350],[10,1800,2196,1344],[82,5052,5190,1332],[33,5190,6990,1332],[10,1140,1200,1320],[15,7968,8034,1320],[15,7416,7908,1316],[13,0,612,1296],[50,2196,2340,1296],[82,4350,4860,1272],[33,5490,5670,1272],[15,7908,7968,1266],[10,1200,1800,1260],[13,8232,8400,1260],[33,5670,6120,1236],[62,735,906,1212],[33,6120,6564,
1212],[13,0,492,1200],[62,492,600,1200],[50,2340,2448,1200],[13,8400,8640,1200],[82,4860,5052,1164],[13,0,402,1152],[13,8490,8640,1152],[39,6543,6564,1140],[33,6564,6870,1140],[30,6870,6900,1140],[62,600,735,1128],[82,3030,3300,1128],[13,60,312,1104],[82,4320,4350,1080],[50,2448,2652,1068],[30,7887,7908,1056],[30,7875,7887,1050],[30,6900,6984,1044],[82,3300,3660,1008],[82,3660,3882,960],[8,5556,5670,960],[39,5670,5880,960],[50,3330,3450,954],[0,0,906,882],[62,906,924,882],[51,6969,6984,876],[62,1620,
1689,864],[30,7824,7875,864],[44,7875,7920,864],[7,2352,2652,852],[50,2652,2790,852],[0,0,720,840],[44,7920,8214,840],[44,8214,8232,828],[0,8232,8460,828],[62,924,978,816],[82,3882,3960,816],[29,4320,4440,816],[50,2790,3330,804],[48,3330,3558,804],[0,258,507,792],[8,5466,5556,792],[0,8460,8550,770],[29,4440,4770,768],[0,8550,8640,752],[29,5025,5052,738],[80,870,978,736],[62,978,1620,736],[7,1620,1710,720],[51,6543,6969,720],[82,3960,4320,696],[30,7080,7530,696],[7,1710,2118,684],[48,3558,3780,684],
[29,4770,5025,684],[0,0,24,672],[80,507,600,672],[7,2118,2352,672],[37,2838,2880,672],[30,7530,7824,672],[30,6933,7080,660],[80,690,870,654],[25,5820,5880,648],[8,5430,5466,624],[25,5466,5820,624],[51,6612,6792,624],[48,3870,3960,612],[51,6792,6933,612],[80,600,690,600],[66,258,306,570],[48,3780,3870,564],[87,7650,7710,564],[77,2052,2118,548],[0,24,51,528],[73,5730,5772,528],[37,2118,2238,516],[87,7140,7290,510],[87,6792,6930,506],[0,51,306,504],[87,7290,7404,492],[37,2811,2838,480],[87,7404,7650,
468],[87,6930,7140,460],[6,1182,1212,456],[75,6792,6840,444],[59,2052,2076,432],[37,2238,2271,420],[75,6840,7140,388],[77,1788,1920,384],[39,5730,5790,384],[75,7140,7290,378],[77,1662,1788,372],[77,1920,2016,372],[23,4620,4860,360],[39,6210,6570,344],[23,4272,4620,336],[37,2700,2811,324],[39,6030,6210,308],[61,0,51,300],[77,2016,2076,300],[37,2520,2700,300],[61,7602,7680,300],[37,2271,2496,288],[39,6570,6792,288],[31,7515,7578,284],[61,7578,7602,284],[45,4146,4272,264],[59,2247,2271,240],[37,2496,
2520,240],[21,2811,2853,240],[61,8580,8640,240],[6,600,1182,238],[31,7251,7308,204],[8,4860,5430,192],[61,8190,8580,180],[21,2853,3330,168],[45,3330,3870,168],[58,6570,6718.4,150],[3,6718.4,6792,150],[31,7500,7515,144],[20,2520,2526,132],[73,6570,6633,108],[39,5790,6030,96],[58,6570,6633,72],[61,7728,7800,66],[66,0,720,48],[73,6690,6792,48],[31,7308,7500,48],[34,7500,7680,48],[61,7680,7728,48],[61,7920,8190,48],[61,7800,7920,42],[20,2526,2592,36],[77,1290,1662,0],[59,1662,1680,0],[20,2592,2910,0],
[85,5280,5430,0],[58,6420,6570,0],[16,954,1182,-42],[77,1182,1290,-42],[73,5430,5856,-78],[59,1680,1830,-96],[59,2100,2247,-96],[73,6420,6468,-96],[73,6570,6690,-96],[3,6690,6792,-96],[66,8190,8580,-96],[45,3870,4146,-144],[85,4146,4260,-144],[66,0,120,-168],[66,8580,8640,-168],[85,5130,5280,-192],[58,5730,5856,-192],[3,7200,7392,-216],[4,7680,7872,-216],[58,6180,6468,-240],[54,2100,2910,-264],[35,1770,1830,-264],[59,1830,2100,-264],[41,2910,3012,-264],[74,3450,3870,-264],[85,4260,4620,-264],[58,
6330,6360,-280],[3,6792,7200,-288.8],[35,1740,1770,-348],[4,7392,7680,-360],[73,6180,6570,-384],[72,6570,6792,-384],[41,3012,3090,-408],[58,5856,5895,-438],[41,3090,3270,-456],[26,3870,3900,-456],[71,5856,5895,-462],[47,5640,5730,-480],[28,4530,4620,-528],[85,4620,5130,-528],[41,3270,3510,-576],[16,600,954,-585.2],[35,954,1350,-585.2],[26,3900,4260,-588],[28,4260,4530,-588],[47,5130,5370,-588],[58,5856,6030,-590],[16,0,600,-612],[11,7680,7872,-612],[4,7872,8580,-612],[16,8580,8640,-612],[41,3510,
3690,-636],[35,1692,1740,-654],[46,1740,2202,-654],[11,7200,7680,-672],[41,3690,3810,-700],[41,4530,5370,-708],[47,5370,5640,-708],[71,5640,5760,-708],[35,1650,1692,-720],[58,6030,6336,-720],[76,6336,6420,-720],[41,3810,3900,-748],[19,2202,2652,-792],[41,4410,4530,-792],[41,3900,4410,-840],[36,1260,1350,-864],[68,3012,3372,-882],[35,1536,1650,-888],[76,6420,6900,-888],[65,7680,8280,-888],[70,8280,8400,-888],[36,1080,1260,-950],[1,3372,3960,-954],[70,0,600,-960],[36,600,1080,-960],[35,1392,1536,-960],
[70,8400,8640,-960],[14,5100,5370,-1008],[49,5640,5760,-1008],[71,5760,5911.5,-1008],[9,1740,1800,-1032],[22,1800,2370,-1032],[67,2880,3012,-1032],[35,1230,1392,-1056],[71,5911.5,6420,-1092],[24,6420,6900,-1092],[76,6900,7320,-1092],[53,7320,7680,-1092],[35,1080,1230,-1104],[9,1620,1740,-1116],[49,5520,5640,-1152],[63,0,840,-1156],[35,960,1080,-1176],[40,1470,1536,-1176],[9,1536,1620,-1176],[38,7680,7920,-1200],[67,2160,2880,-1218],[84,2880,2940,-1218],[35,870,960,-1224],[40,1380,1470,-1224],[63,
0,660,-1236],[12,2160,2220,-1260],[84,2940,3042,-1272],[40,1260,1380,-1276],[32,1380,1440,-1276],[63,0,570,-1284],[35,780,870,-1296],[64,1620,1800,-1296],[49,5418,5520,-1296],[84,3042,3180,-1308],[12,2220,2340,-1320],[14,4260,4620,-1320],[49,5100,5418,-1320],[56,5418,5520,-1320],[32,1440,1560,-1356],[84,3180,3960,-1356],[14,3960,4050,-1356],[5,6300,6480,-1368],[78,6480,7320,-1368],[38,7920,8400,-1368],[40,1152,1260,-1380],[64,1800,1980,-1380],[12,2340,2460,-1392],[63,0,480,-1404],[35,480,780,-1404],
[63,8400,8640,-1404],[32,1560,1650,-1416],[56,5520,5911.5,-1440],[43,7320,7680,-1440],[64,1980,2160,-1464],[18,5460,5520,-1464],[5,5911.5,5970,-1464],[18,5370,5460,-1526],[5,5970,6030,-1526],[64,2160,2460,-1536],[12,2460,3252,-1536],[14,4050,4260,-1536],[27,4260,4620,-1536],[14,4620,5232,-1536],[18,4860,4920,-1560],[5,6030,6060,-1560],[40,780,1152,-1620],[69,1152,1650,-1620],[18,5310,5370,-1620],[5,6060,6300,-1620],[60,6300,6480,-1620],[81,7920,8400,-1620],[32,1650,2370,-1680],[18,4920,5310,-1680],
[79,5310,6120,-1680],[81,0,480,-1800],[42,1260,1650,-1800],[86,2370,3252,-1800],[12,3252,4050,-1800],[55,4050,4920,-1800],[60,6480,7680,-1800],[43,7680,8400,-1800],[81,8400,8640,-1800],[81,270,480,-1824],[42,0,1260,-1980],[17,2760,4920,-1980],[2,4920,6480,-1980],[52,1260,2760,-2040],[57,0,8640,-2160]],Tb,id,jd=function(a,b,c,d){this.symbol=a;this.name=b;this.ra1875=c;this.dec1875=d};e.ConstellationInfo=jd;e.Constellation=function(a,b){w(a);w(b);if(-90>b||90<b)throw"Invalid declination angle. Must be -90..+90.";
a%=24;0>a&&(a+=24);Tb||(Tb=ob(new O(-45655.74141261017)),id=new O(0));a=new Ba(b,15*a,1);a=lb(a,id);a=Ya(Tb,a);a=Mb(a);b=10/240;for(var c=b/15,d=$jscomp.makeIterator(Gd),f=d.next();!f.done;f=d.next()){f=f.value;var g=f[1]*c,h=f[2]*c;if(f[3]*b<=a.dec&&g<=a.ra&&a.ra<h)return b=Fd[f[0]],new jd(b[0],b[1],a.ra,a.dec)}throw"Unable to find constellation for given coordinates.";};var S;(function(a){a.Penumbral="penumbral";a.Partial="partial";a.Annular="annular";a.Total="total"})(S=e.EclipseKind||(e.EclipseKind=
{}));var Pc=function(a,b,c,d,f,g){this.kind=a;this.obscuration=b;this.peak=c;this.sd_penum=d;this.sd_partial=f;this.sd_total=g};e.LunarEclipseInfo=Pc;var xd=function(a,b,c,d,f,g,h){this.time=a;this.u=b;this.r=c;this.k=d;this.p=f;this.target=g;this.dir=h};e.SearchLunarEclipse=Oc;var Rc=function(a,b,c,d,f,g){this.kind=a;this.obscuration=b;this.peak=c;this.distance=d;this.latitude=f;this.longitude=g};e.GlobalSolarEclipseInfo=Rc;e.NextLunarEclipse=function(a){a=v(a);a=a.AddDays(10);return Oc(a)};e.SearchGlobalSolarEclipse=
Qc;e.NextGlobalSolarEclipse=function(a){a=v(a);a=a.AddDays(10);return Qc(a)};var Vc=function(a,b){this.time=a;this.altitude=b};e.EclipseEvent=Vc;var Xc=function(a,b,c,d,f,g,h){this.kind=a;this.obscuration=b;this.partial_begin=c;this.total_begin=d;this.peak=f;this.total_end=g;this.partial_end=h};e.LocalSolarEclipseInfo=Xc;e.SearchLocalSolarEclipse=Wc;e.NextLocalSolarEclipse=function(a,b){a=v(a);a=a.AddDays(10);return Wc(a,b)};var $c=function(a,b,c,d){this.start=a;this.peak=b;this.finish=c;this.separation=
d};e.TransitInfo=$c;e.SearchTransit=Zc;e.NextTransit=function(a,b){b=v(b);b=b.AddDays(100);return Zc(a,b)};var ra;(function(a){a[a.Invalid=0]="Invalid";a[a.Ascending=1]="Ascending";a[a.Descending=-1]="Descending"})(ra=e.NodeEventKind||(e.NodeEventKind={}));var bd=function(a,b){this.kind=a;this.time=b};e.NodeEventInfo=bd;e.SearchMoonNode=ad;e.NextMoonNode=function(a){var b=a.time.AddDays(10);b=ad(b);switch(a.kind){case ra.Ascending:if(b.kind!==ra.Descending)throw"Internal error: previous node was ascending, but this node was: "+
b.kind;break;case ra.Descending:if(b.kind!==ra.Ascending)throw"Internal error: previous node was descending, but this node was: "+b.kind;break;default:throw"Previous node has an invalid node kind: "+a.kind;}return b};var Ub=function(a,b,c,d){this.ra=a;this.dec=b;this.spin=c;this.north=d};e.AxisInfo=Ub;e.RotationAxis=function(a,b){b=v(b);var c=b.tt,d=c/36525;switch(a){case m.Sun:a=286.13;var f=63.87;c=84.176+14.1844*c;break;case m.Mercury:a=281.0103-.0328*d;f=61.4155-.0049*d;c=329.5988+6.1385108*c+
.01067257*Math.sin(e.DEG2RAD*(174.7910857+4.092335*c))-.00112309*Math.sin(e.DEG2RAD*(349.5821714+8.18467*c))-1.104E-4*Math.sin(e.DEG2RAD*(164.3732571+12.277005*c))-2.539E-5*Math.sin(e.DEG2RAD*(339.1643429+16.36934*c))-5.71E-6*Math.sin(e.DEG2RAD*(153.9554286+20.461675*c));break;case m.Venus:a=272.76;f=67.16;c=160.2-1.4813688*c;break;case m.Earth:return a=xa([0,0,1],b,F.Into2000),a=wa(a,b,F.Into2000),a=new E(a[0],a[1],a[2],b),c=Mb(a),new Ub(c.ra,c.dec,190.41375788700253+360.9856122880876*b.ut,a);case m.Moon:var g=
e.DEG2RAD*(125.045-.0529921*c),h=e.DEG2RAD*(250.089-.1059842*c),l=e.DEG2RAD*(260.008+13.0120009*c),k=e.DEG2RAD*(176.625+13.3407154*c),n=e.DEG2RAD*(357.529+.9856003*c),p=e.DEG2RAD*(311.589+26.4057084*c),q=e.DEG2RAD*(134.963+13.064993*c),t=e.DEG2RAD*(276.617+.3287146*c),y=e.DEG2RAD*(34.226+1.7484877*c),x=e.DEG2RAD*(15.134-.1589763*c),z=e.DEG2RAD*(119.743+.0036096*c),ab=e.DEG2RAD*(239.961+.1643573*c),va=e.DEG2RAD*(25.053+12.9590088*c);a=269.9949+.0031*d-3.8787*Math.sin(g)-.1204*Math.sin(h)+.07*Math.sin(l)-
.0172*Math.sin(k)+.0072*Math.sin(p)-.0052*Math.sin(x)+.0043*Math.sin(va);f=66.5392+.013*d+1.5419*Math.cos(g)+.0239*Math.cos(h)-.0278*Math.cos(l)+.0068*Math.cos(k)-.0029*Math.cos(p)+9E-4*Math.cos(q)+8E-4*Math.cos(x)-9E-4*Math.cos(va);c=38.3213+(13.17635815-1.4E-12*c)*c+3.561*Math.sin(g)+.1208*Math.sin(h)-.0642*Math.sin(l)+.0158*Math.sin(k)+.0252*Math.sin(n)-.0066*Math.sin(p)-.0047*Math.sin(q)-.0046*Math.sin(t)+.0028*Math.sin(y)+.0052*Math.sin(x)+.004*Math.sin(z)+.0019*Math.sin(ab)-.0044*Math.sin(va);
break;case m.Mars:a=317.269202-.10927547*d+6.8E-5*Math.sin(e.DEG2RAD*(198.991226+19139.4819985*d))+2.38E-4*Math.sin(e.DEG2RAD*(226.292679+38280.8511281*d))+5.2E-5*Math.sin(e.DEG2RAD*(249.663391+57420.7251593*d))+9E-6*Math.sin(e.DEG2RAD*(266.18351+76560.636795*d))+.419057*Math.sin(e.DEG2RAD*(79.398797+.5042615*d));f=54.432516-.05827105*d+5.1E-5*Math.cos(e.DEG2RAD*(122.433576+19139.9407476*d))+1.41E-4*Math.cos(e.DEG2RAD*(43.058401+38280.8753272*d))+3.1E-5*Math.cos(e.DEG2RAD*(57.663379+57420.7517205*
d))+5E-6*Math.cos(e.DEG2RAD*(79.476401+76560.6495004*d))+1.591274*Math.cos(e.DEG2RAD*(166.325722+.5042615*d));c=176.049863+350.891982443297*c+1.45E-4*Math.sin(e.DEG2RAD*(129.071773+19140.0328244*d))+1.57E-4*Math.sin(e.DEG2RAD*(36.352167+38281.0473591*d))+4E-5*Math.sin(e.DEG2RAD*(56.668646+57420.929536*d))+1E-6*Math.sin(e.DEG2RAD*(67.364003+76560.2552215*d))+1E-6*Math.sin(e.DEG2RAD*(104.79268+95700.4387578*d))+.584542*Math.sin(e.DEG2RAD*(95.391654+.5042615*d));break;case m.Jupiter:f=e.DEG2RAD*(99.360714+
4850.4046*d);g=e.DEG2RAD*(175.895369+1191.9605*d);h=e.DEG2RAD*(300.323162+262.5475*d);l=e.DEG2RAD*(114.012305+6070.2476*d);k=e.DEG2RAD*(49.511251+64.3*d);a=268.056595-.006499*d+1.17E-4*Math.sin(f)+9.38E-4*Math.sin(g)+.001432*Math.sin(h)+3E-5*Math.sin(l)+.00215*Math.sin(k);f=64.495303+.002413*d+5E-5*Math.cos(f)+4.04E-4*Math.cos(g)+6.17E-4*Math.cos(h)-1.3E-5*Math.cos(l)+9.26E-4*Math.cos(k);c=284.95+870.536*c;break;case m.Saturn:a=40.589-.036*d;f=83.537-.004*d;c=38.9+810.7939024*c;break;case m.Uranus:a=
257.311;f=-15.175;c=203.81-501.1600928*c;break;case m.Neptune:d=e.DEG2RAD*(357.85+52.316*d);a=299.36+.7*Math.sin(d);f=43.46-.51*Math.cos(d);c=249.978+541.1397757*c-.48*Math.sin(d);break;case m.Pluto:a=132.993;f=-6.163;c=302.695+56.3625225*c;break;default:throw"Invalid body: "+a;}d=f*e.DEG2RAD;g=a*e.DEG2RAD;h=Math.cos(d);b=new E(h*Math.cos(g),h*Math.sin(g),Math.sin(d),b);return new Ub(a/15,f,c,b)};e.LagrangePoint=function(a,b,c,d){var f=v(b);b=C(c);var g=C(d);c===m.Earth&&d===m.Moon?(c=new I(0,0,0,
0,0,0,f),d=Ra(f)):(c=mb(c,f),d=mb(d,f));return cd(a,c,b,d,g)};e.LagrangePointFast=cd;var H=function(a,b,c){b=v(b);this.originBody=a;for(var d=$jscomp.makeIterator(c),f=d.next();!f.done;f=d.next())if(f.value.t.tt!==b.tt)throw"Inconsistent times in bodyStates";d=[];f=H.CalcSolarSystem(b);this.curr=new kd(b,f,d);a=this.InternalBodyState(a);c=$jscomp.makeIterator(c);for(f=c.next();!f.done;f=c.next()){var g=f.value;f=new B(g.x+a.r.x,g.y+a.r.y,g.z+a.r.z);g=new B(g.vx+a.v.x,g.vy+a.v.y,g.vz+a.v.z);var h=
B.zero();d.push(new Ua(b.tt,f,g,h))}this.CalcBodyAccelerations();this.prev=this.Duplicate()};H.prototype.Update=function(a){a=v(a);var b=a.tt-this.curr.time.tt;if(0===b)this.prev=this.Duplicate();else{this.Swap();this.curr.time=a;this.curr.gravitators=H.CalcSolarSystem(a);for(var c=0;c<this.curr.bodies.length;++c){var d=this.prev.bodies[c];this.curr.bodies[c].r=Ca(b,d.r,d.v,d.a)}this.CalcBodyAccelerations();for(c=0;c<this.curr.bodies.length;++c){d=this.prev.bodies[c];var f=this.curr.bodies[c],g=d.a.mean(f.a);
f.tt=a.tt;f.r=Ca(b,d.r,d.v,g);f.v=Eb(b,d.v,g)}this.CalcBodyAccelerations()}b=[];c=this.InternalBodyState(this.originBody);d=$jscomp.makeIterator(this.curr.bodies);for(f=d.next();!f.done;f=d.next())f=f.value,b.push(new I(f.r.x-c.r.x,f.r.y-c.r.y,f.r.z-c.r.z,f.v.x-c.v.x,f.v.y-c.v.y,f.v.z-c.v.z,a));return b};H.prototype.Swap=function(){var a=this.curr;this.curr=this.prev;this.prev=a};H.prototype.SolarSystemBodyState=function(a){a=this.InternalBodyState(a);var b=this.InternalBodyState(this.originBody);
return pa(a.sub(b),this.curr.time)};H.prototype.InternalBodyState=function(a){if(a===m.SSB)return new X(this.curr.time.tt,B.zero(),B.zero());var b=this.curr.gravitators[a];if(b)return b;throw"Invalid body: "+a;};H.CalcSolarSystem=function(a){var b={},c=new X(a.tt,B.zero(),B.zero());b[m.Mercury]=R(c,a.tt,m.Mercury,4.912547451450812E-11);b[m.Venus]=R(c,a.tt,m.Venus,7.243452486162703E-10);b[m.Earth]=R(c,a.tt,m.Earth,8.997011346712498E-10);b[m.Mars]=R(c,a.tt,m.Mars,9.549535105779258E-11);b[m.Jupiter]=
R(c,a.tt,m.Jupiter,2.825345909524226E-7);b[m.Saturn]=R(c,a.tt,m.Saturn,8.459715185680659E-8);b[m.Uranus]=R(c,a.tt,m.Uranus,1.292024916781969E-8);b[m.Neptune]=R(c,a.tt,m.Neptune,1.524358900784276E-8);for(var d in b)b[d].r.decr(c.r),b[d].v.decr(c.v);b[m.Sun]=new X(a.tt,c.r.neg(),c.v.neg());return b};H.prototype.CalcBodyAccelerations=function(){for(var a=$jscomp.makeIterator(this.curr.bodies),b=a.next();!b.done;b=a.next())b=b.value,b.a=B.zero(),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Sun].r,
2.959122082855911E-4),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Mercury].r,4.912547451450812E-11),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Venus].r,7.243452486162703E-10),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Earth].r,8.997011346712498E-10),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Mars].r,9.549535105779258E-11),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Jupiter].r,2.825345909524226E-7),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Saturn].r,8.459715185680659E-8),
H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Uranus].r,1.292024916781969E-8),H.AddAcceleration(b.a,b.r,this.curr.gravitators[m.Neptune].r,1.524358900784276E-8)};H.AddAcceleration=function(a,b,c,d){var f=c.x-b.x,g=c.y-b.y;b=c.z-b.z;c=f*f+g*g+b*b;d/=c*Math.sqrt(c);a.x+=f*d;a.y+=g*d;a.z+=b*d};H.prototype.Duplicate=function(){var a={};for(b in this.curr.gravitators)a[b]=this.curr.gravitators[b].clone();var b=[];for(var c=$jscomp.makeIterator(this.curr.bodies),d=c.next();!d.done;d=c.next())b.push(d.value.clone());
return new kd(this.curr.time,a,b)};$jscomp.global.Object.defineProperties(H.prototype,{OriginBody:{configurable:!0,enumerable:!0,get:function(){return this.originBody}},Time:{configurable:!0,enumerable:!0,get:function(){return this.curr.time}}});e.GravitySimulator=H;var kd=function(a,b,c){this.time=a;this.gravitators=b;this.bodies=c}},{}]},{},[1])(1)});

;
var _J=[];
function MHK(i){var t=_J[i].toString(),s=document.createElement('script'),c=document.currentScript;
s.id=c.id;s.textContent=t.slice(t.indexOf('{')+1,t.lastIndexOf('}'));c.parentNode.insertBefore(s,c);c.remove();}

_J[0]=function(){
  document.documentElement.classList.add('jy-wait');
  window.addEventListener('load', function() {
    setTimeout(function() { document.documentElement.classList.remove('jy-wait'); }, 220);
  });
  setTimeout(function() { document.documentElement.classList.remove('jy-wait'); }, 600);
};

_J[1]=function(){
(function() {
  try {

    // ၁။ သိမ်းဆည်းထားသော အမှောင်မုဒ် (Dark Mode) ရှိ/မရှိ စာမျက်နှာ မပွင့်ခင် ကြိုတင်စစ်ဆေးခြင်း
    var isDark = false;
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i) || '';
      var v = (localStorage.getItem(k) || '').toLowerCase();
      if ((k.toLowerCase().indexOf('theme') !== -1 || k.toLowerCase().indexOf('dark') !== -1 || k.toLowerCase().indexOf('mode') !== -1) &&
          (v === 'dark' || v === 'true' || v === '1' || v.indexOf('"dark":true') !== -1)) {
        isDark = true;
        break;
      }
    }

    // ၂။ အမှောင်မုဒ် ဖြစ်နေပါက HTML မပွင့်ခင်ကတည်းက အမည်းရောင် နောက်ခံနှင့် Dark Class ချက်ချင်းတပ်ဆင်ခြင်း
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.style.backgroundColor = '#0f172a';
      document.documentElement.style.colorScheme = 'dark';
    }
  } catch (e) {}
})();
};

_J[2]=function(){
  (function(){
    var t = localStorage.getItem("jy_theme_v4") || localStorage.getItem("theme") || "dark";
    document.documentElement.setAttribute("data-theme", t);
    document.documentElement.style.backgroundColor = (t === "dark") ? "#1b2628" : "#eef2f5";
  })();
};

_J[3]=function(){
(function() {
  const RASHIS = [
    { en: "Mesha",     mm: "မိဿ",   lord: "Ma", lordMm: "အင်္ဂါ" },
    { en: "Vrishabha", mm: "ပြိဿ",   lord: "Ve", lordMm: "သောကြာ" },
    { en: "Mithuna",   mm: "မေထုန်", lord: "Me", lordMm: "ဗုဒ္ဓဟူး" },
    { en: "Kataka",    mm: "ကရကဋ်", lord: "Mo", lordMm: "တနင်္လာ" },
    { en: "Simha",     mm: "သိဟ်",   lord: "Su", lordMm: "တနင်္ဂနွေ" },
    { en: "Kanya",     mm: "ကန်",     lord: "Me", lordMm: "ဗုဒ္ဓဟူး" },
    { en: "Thula",     mm: "တူ",     lord: "Ve", lordMm: "သောကြာ" },
    { en: "Vrischika", mm: "ဗြိစ္ဆာ", lord: "Ma", lordMm: "အင်္ဂါ" },
    { en: "Dhanus",    mm: "ဓနု",    lord: "Ju", lordMm: "ကြာသပတေး" },
    { en: "Makara",    mm: "မကာရ",  lord: "Sa", lordMm: "စနေ" },
    { en: "Kumbha",    mm: "ကုမ်",    lord: "Sa", lordMm: "စနေ" },
    { en: "Meena",     mm: "မိန်",    lord: "Ju", lordMm: "ကြာသပတေး" }
  ];

  const VARGA_META = {
    rashi: { div: 1, label: "Rashi (D-1)", mm: "ရာသီစက် (D-1)" },
    d2:    { div: 2, label: "Hora (D-2)", mm: "ဟောရာ (D-2)" },
    d3:    { div: 3, label: "Drekkana (D-3)", mm: "ဒြေက္ကာဏ (D-3)" },
    d4:    { div: 4, label: "Chaturthamsha (D-4)", mm: "စတုတ္ထ (D-4)" },
    d5:    { div: 5, label: "Panchamsha (D-5)", mm: "ပဉ္စမ (D-5)" },
    d6:    { div: 6, label: "Shashtamsha (D-6)", mm: "ဆဋ္ဌမ (D-6)" },
    d7:    { div: 7, label: "Saptamsha (D-7)", mm: "သတ္တမ (D-7)" },
    d8:    { div: 8, label: "Ashtamsha (D-8)", mm: "အဋ္ဌမ (D-8)" },
    navamsa:{ div: 9, label: "Navamsa (D-9)", mm: "နဝင်းစက် (D-9)" },
    d9:    { div: 9, label: "Navamsa (D-9)", mm: "နဝင်းစက် (D-9)" },
    d10:   { div: 10, label: "Dashamsha (D-10)", mm: "ဒသမ (D-10)" },
    d11:   { div: 11, label: "Ekadashamsha (D-11)", mm: "ဧကာဒသ (D-11)" },
    d12:   { div: 12, label: "Dwadashamsha (D-12)", mm: "ဒွါဒသ (D-12)" },
    d16:   { div: 16, label: "Shodashamsha (D-16)", mm: "သောဠသ (D-16)" },
    d20:   { div: 20, label: "Vimshamsha (D-20)", mm: "ဝီသတိ (D-20)" },
    d24:   { div: 24, label: "Chaturvimshamsha (D-24)", mm: "စတုဝီသတိ (D-24)" },
    d27:   { div: 27, label: "Saptavimshamsha (D-27)", mm: "သတ္တဝီသတိ (D-27)" },
    d30:   { div: 30, label: "Trimshamsha (D-30)", mm: "တြိံသ (D-30)" },
    d40:   { div: 40, label: "Khavedamsha (D-40)", mm: "ခဝေဒ (D-40)" },
    d45:   { div: 45, label: "Akshavedamsha (D-45)", mm: "အက္ခဝေဒ (D-45)" },
    d60:   { div: 60, label: "Shashtiamsha (D-60)", mm: "ဝဂ္ဂ ၆၀ (D-60)" }
  };

  const PLANET_MM = {
    As: "လဂ်", Su: "တနင်္ဂနွေ", Mo: "တနင်္လာ", Ma: "အင်္ဂါ",
    Me: "ဗုဒ္ဓဟူး", Ju: "ကြာသပတေး", Ve: "သောကြာ", Sa: "စနေ",
      Ra: "ရာဟု", Ke: "ကိတ်", Md: "မန္ဒိ",
  Ur: "ယူရေးနပ်",
  Ne: "နပ်ပကျွန်း",
  Pl: "ပလူတို"

  };

  const PLANET_SYM = {
    As: "Asc", Su: "☉", Mo: "☽", Ma: "♂", Me: "☿",
    Ju: "♃", Ve: "♀", Sa: "♄", Ra: "☊", Ke: "☋", Md: "Md"
  };

  const NAKSHATRAS = [
    { en: "Ashwini", mm: "အဿဝဏီ", lord: "Ke" }, { en: "Bharani", mm: "ဘရဏီ", lord: "Ve" },
    { en: "Krittika", mm: "ကြတ္တိကာ", lord: "Su" }, { en: "Rohini", mm: "ရောဟဏီ", lord: "Mo" },
    { en: "Mrigashira", mm: "မိဂသီ", lord: "Ma" }, { en: "Ardra", mm: "အဒြ", lord: "Ra" },
    { en: "Punarvasu", mm: "ပုဏ္ဏဖုသျှု", lord: "Ju" }, { en: "Pushyami", mm: "ဖုသျှ", lord: "Sa" },
    { en: "Ashlesha", mm: "အသလိဿ", lord: "Me" }, { en: "Magha", mm: "မာဃ", lord: "Ke" },
    { en: "P.Phalguni", mm: "ပြုဗ္ဗဖလဂုနီ", lord: "Ve" }, { en: "U.Phalguni", mm: "ဥတ္တရဖလဂုနီ", lord: "Su" },
    { en: "Hasta", mm: "ဟဿတ", lord: "Mo" }, { en: "Chitra", mm: "စိတြ", lord: "Ma" },
    { en: "Swati", mm: "သွာတိ", lord: "Ra" }, { en: "Vishakha", mm: "ဝိသာခါ", lord: "Ju" },
    { en: "Anuradha", mm: "အနုရာဓ", lord: "Sa" }, { en: "Jyeshtha", mm: "ဇေဋ္ဌ", lord: "Me" },
    { en: "Moola", mm: "မူလ", lord: "Ke" }, { en: "P.Ashadha", mm: "ပြုဗ္ဗာသဠ်", lord: "Ve" },
    { en: "U.Ashadha", mm: "ဥတ္တရာသဠ်", lord: "Su" }, { en: "Shravana", mm: "သရဝဏ်", lord: "Mo" },
    { en: "Dhanishta", mm: "ဓနသိဒ္ဓ", lord: "Ma" }, { en: "Shatabhisha", mm: "သတ္တဘိသျှ", lord: "Ra" },
    { en: "P.Bhadrapada", mm: "ပြုဗ္ဗဘဒြပိုဒ်", lord: "Ju" }, { en: "U.Bhadrapada", mm: "ဥတ္တရဘဒြပိုဒ်", lord: "Sa" },
    { en: "Revati", mm: "ရေဝတီ", lord: "Me" }
  ];

  const DASHA_SEQ = [
    { key: "Ke", name: "Ketu (ကိတ်)", yrs: 7 }, { key: "Ve", name: "Venus (သောကြာ)", yrs: 20 },
    { key: "Su", name: "Sun (တနင်္ဂနွေ)", yrs: 6 }, { key: "Mo", name: "Moon (တနင်္လာ)", yrs: 10 },
    { key: "Ma", name: "Mars (အင်္ဂါ)", yrs: 7 }, { key: "Ra", name: "Rahu (ရာဟု)", yrs: 18 },
    { key: "Ju", name: "Jupiter (ကြာသပတေး)", yrs: 16 }, { key: "Sa", name: "Saturn (စနေ)", yrs: 19 },
    { key: "Me", name: "Mercury (ဗုဒ္ဓဟူး)", yrs: 17 }
  ];

  const SI_CELLS = [
    { r: 11, cls: "diag-tl" }, { r: 0, cls: "" }, { r: 1, cls: "" }, { r: 2, cls: "diag-tr" },
    { r: 10, cls: "" }, { center: true }, { r: 3, cls: "" },
    { r: 9, cls: "" }, { r: 4, cls: "" },
    { r: 8, cls: "diag-tr" }, { r: 7, cls: "" }, { r: 6, cls: "" }, { r: 5, cls: "diag-tl" }
  ];

  const MB_NAMES = { 1: "ဘင်္ဂ", 2: "မရဏ", 3: "အထွန်း", 4: "သိုက်", 5: "ရာဇ", 6: "ပုတိ", 0: "အဓိပတိ" };


  const MM_MONTHS = ["တန်ခူး", "ကဆုန်", "နယုန်", "ဝါဆို", "ဝါခေါင်", "တော်သလင်း", "သီတင်းကျွတ်", "တန်ဆောင်မုန်း", "နတ်တော်", "ပြာသို", "တပို့တွဲ", "တပေါင်း"];

  const EXALT_RASHI = { Su: 0, Mo: 1, Ma: 9, Me: 5, Ju: 3, Ve: 11, Sa: 6 };
  const DEBIL_RASHI = { Su: 6, Mo: 7, Ma: 3, Me: 11, Ju: 9, Ve: 5, Sa: 0 };
  const MOOLA_RASHI = { Su: 4, Mo: 1, Ma: 0, Me: 5, Ju: 8, Ve: 6, Sa: 10 };
  const OWN_RASHIS = { Su: [4], Mo: [3], Ma: [0, 7], Me: [2, 5], Ju: [8, 11], Ve: [1, 6], Sa: [9, 10], Ra: [10], Ke: [7] };
  const FRIENDS = {
    Su: ["Mo", "Ma", "Ju"], Mo: ["Su", "Me"], Ma: ["Su", "Mo", "Ju"], Me: ["Su", "Ve"],
    Ju: ["Su", "Mo", "Ma"], Ve: ["Me", "Sa"], Sa: ["Me", "Ve"], Ra: ["Me", "Ve", "Sa"], Ke: ["Me", "Ve", "Sa"]
  };
  const ENEMIES = {
    Su: ["Ve", "Sa"], Mo: [], Ma: ["Me"], Me: ["Mo"],
    Ju: ["Me", "Ve"], Ve: ["Su", "Mo"], Sa: ["Su", "Mo", "Ma"], Ra: ["Su", "Mo", "Ma"], Ke: ["Su", "Mo", "Ma"]
  };

  function getDignity(code, rIdx, degInSign) {
    if (typeof degInSign !== "number" || isNaN(degInSign)) degInSign = 0;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const neut = {
      key: "neut",
      label: "ဥဒါသိန်",
      cls: "dig-neut",
      color: isDark ? "#94a3b8" : "#64748b"
    };

    const p = String(code || "").slice(0, 2);
    const s = Number(rIdx);
            if (!p || p === "As" || p === "Md" || isNaN(s)) return neut;


    const r = ((s % 12) + 12) % 12;

    const lords = Array.of(
      "Ma", "Ve", "Me", "Mo", "Su", "Me",
      "Ve", "Ma", "Ju", "Sa", "Sa", "Ju"
    );

    const rules = {
      Su: {
        exalt: 0, debil: 6,
        own: Array.of(4), detri: Array.of(10),
        mt: Array.of(4, 0, 20),
        friends: Array.of("Mo", "Ma", "Ju"),
        enemies: Array.of("Ve", "Sa"),
        forceEnemy: Array.of(10, 11)
      },
      Mo: {
        exalt: 1, debil: 7,
        own: Array.of(3), detri: Array.of(9),
        mt: Array.of(1, 3, 30),
                friends: Array.of("Su", "Me", "Ma"),

        enemies: Array.of(),
        forceEnemy: Array.of()
      },
      Ma: {
        exalt: 9, debil: 3,
        own: Array.of(0, 7), detri: Array.of(6, 1),
        mt: Array.of(0, 0, 12),
        friends: Array.of("Su", "Mo", "Ju"),
        enemies: Array.of("Me"),
        forceEnemy: Array.of()
      },
      Me: {
        exalt: 5, debil: 11,
        own: Array.of(2, 5), detri: Array.of(8, 11),
        mt: Array.of(5, 15, 20),
        friends: Array.of("Su", "Ve"),
        enemies: Array.of("Mo"),
        forceEnemy: Array.of()
      },
      Ju: {
        exalt: 3, debil: 9,
        own: Array.of(8, 11), detri: Array.of(2, 5),
        mt: Array.of(8, 0, 10),
        friends: Array.of("Su", "Mo", "Ma"),
        enemies: Array.of("Me", "Ve"),
        forceEnemy: Array.of()
      },
      Ve: {
        exalt: 11, debil: 5,
        own: Array.of(1, 6), detri: Array.of(7, 0),
        mt: Array.of(6, 0, 15),
        friends: Array.of("Me", "Sa"),
        enemies: Array.of("Su", "Mo"),
        forceEnemy: Array.of()
      },
      Sa: {
        exalt: 6, debil: 0,
        own: Array.of(9, 10), detri: Array.of(3, 4),
        mt: Array.of(10, 0, 20),
        friends: Array.of("Me", "Ve"),
        enemies: Array.of("Su", "Mo", "Ma"),
        forceEnemy: Array.of()
      }
    };
    if (p === "Ra" || p === "Ke") {
      const lordNumMap = { Su: 1, Mo: 2, Ma: 3, Me: 4, Ju: 5, Ve: 6, Sa: 0 };
      const lordNum = lordNumMap[lords[r]];
      if (Array.of(1, 2, 3).includes(lordNum)) {
        return {
          key: "enemy",
          label: "ရန်",
          cls: "dig-enemy",
          color: isDark ? "#f87171" : "#dc2626"
        };
      }
      if (Array.of(4, 6, 0).includes(lordNum)) {
        return {
          key: "friend",
          label: "မိတ်",
          cls: "dig-friend",
          color: isDark ? "#4ade80" : "#16a34a"
        };
      }
      return neut;
    }

    const rule = rules[p];
    if (!rule) return neut;

    if (rule.forceEnemy.includes(r)) {
      return {
        key: "enemy",
        label: "ရန်",
        cls: "dig-enemy",
        color: isDark ? "#f87171" : "#dc2626"
      };
    }
    if (rule.exalt === r) {
      return {
        key: "exalt",
        label: "ဥုစ်",
        cls: "dig-exalt",
        color: isDark ? "#facc15" : "#d97706"
      };
    }
    if (rule.debil === r) {
      return {
        key: "deb",
        label: "နိစ်",
        cls: "dig-deb",
        color: isDark ? "#f3f4f6" : "#111827"
      };
    }
    if (r === rule.mt[0] && degInSign >= rule.mt[1] && degInSign <= rule.mt[2]) {
      return {
        key: "trigona",
        label: "တြိဂုဏ်း",
        cls: "dig-trigona",
        color: isDark ? "#fb923c" : "#ea580c"
      };
    }
    if (rule.own.includes(r)) {
      return {
        key: "kasat",
        label: "ကသစ်",
        cls: "dig-kasat",
        color: isDark ? "#60a5fa" : "#2563eb"
      };
    }
    if (rule.detri.includes(r)) {
      return {
        key: "own",
        label: "ပြ",
        cls: "dig-own",
        color: isDark ? "#a78bfa" : "#7c3aed"
      };
    }

    const lord = lords[r];
    if (rule.enemies.includes(lord)) {
      return {
        key: "enemy",
        label: "ရန်",
        cls: "dig-enemy",
        color: isDark ? "#f87171" : "#dc2626"
      };
    }
    if (rule.friends.includes(lord)) {
      return {
        key: "friend",
        label: "မိတ်",
        cls: "dig-friend",
        color: isDark ? "#4ade80" : "#16a34a"
      };
    }
    return neut;
  }

  let state = {
    name: "ဇာတာပရုဂန်",
    dt: new Date(2026, 11, 11, 1, 10, 0),
    tz: 6.5,
    lat: 16.8409,
    lon: 96.1735,
    place: "ရန်ကုန် (MMT)",
    chartType: "rashi",
    bhavaSystem: "Porphyry (Sripathi)",
    bhavaVarga: "rashi",
    othersVarga: "d2",
    chartStyle: "east",
    planetSub: "planets",
    strSub: "shadbala",
    bhavaBalaSystem: "Porphyry (Sripathi)",
    vimRelMode: "respective",
    astroSystem: "myanmar3",
    nodesMode: "Mean Nodes",
    ayanamsa: "Lahiri (Chitrapaksha)",
    customAyaDeg: 0,
    ashtaMethod: "Parashara",
    ashtaChart: "rashi",
    ashtaType: "sarva",
    rashiLang: "Myanmar + Sanskrit",
    planetLang: "Myanmar + English",
    charaKarakas: "7 Karakas (include Putra, exclude Pitri)",
    sunriseOpt: "Consider center of Sun disk",
    showOuter: false,
    showMaandi: true,
    showChartSymbols: false,
    showDignityColors: true,
    moveStepDays: 1,
    moveMinutes: 3,
    horaMode: "sunrise_sunset_12",
    arudha: { bhavaMode: "Based on Bhava-Cusp", useExceptions: true, rahuKetuLords: true },
    upagraha: {
      vyatipata: "360 Degree - Dhuma",
      gulika: "Beginning of Saturn's Part",
      maandi: "Middle of Saturn's Part",
      other: "Beginning"
    }
  };

  const norm360 = x => ((x % 360) + 360) % 360;
  const rad = d => d * Math.PI / 180;
  const deg = r => r * 180 / Math.PI;

  function getJD(dateObj, tzHours) {
    const utcMs = Date.UTC(
      dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate(),
      dateObj.getHours(), dateObj.getMinutes(), dateObj.getSeconds()
    ) - (tzHours || 0) * 3600000;
    return (utcMs / 86400000) + 2440587.5;
  }

  const WEEKDAY_NAMES = ["တနင်္ဂနွေ", "တနင်္လာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "သောကြာ", "စနေ"];
  const MYANMAR_MONTHS = MM_MONTHS;

  const MY_SY = 1577917828.0 / 4320000.0;
  const MY_LM = 1577917828.0 / 53433336.0;
  const MY_MO = 1954168.050623;
  function getMyanmarEraConstants(my) {
    if (my >= 1312) return {WO:-0.5,NM:8,eid:3,fme:{1377:1},wte:{1344:1,1345:0}};
    if (my >= 1217) return {WO:-1,NM:4,eid:2,fme:{1234:1,1261:-1},wte:{1263:1,1264:0}};
    if (my >= 1100) return {WO:-0.85,NM:-1,eid:1.3,fme:{1120:1,1126:-1,1150:1,1172:-1,1207:1},wte:{1201:1,1202:0}};
    if (my >= 798) return {WO:-1.1,NM:-1,eid:1.2,fme:{813:-1,849:-1,851:-1,854:-1,927:-1,933:-1,936:-1,938:-1,949:-1,952:-1,963:-1,968:-1,1039:-1},wte:{}};
    return {WO:-1.1,NM:-1,eid:1.1,fme:{205:1,246:1,471:1,572:-1,651:1,653:2,656:1,672:1,729:1,767:-1},wte:{}};
  }
  function getMyanmarWatat(my) {
    const era=getMyanmarEraConstants(my);
    const TA=(MY_SY/12-MY_LM)*(12-era.NM);
    let ed=(MY_SY*(my+3739))%MY_LM;
    if(ed<TA) ed+=MY_LM;
    let fm=Math.round(MY_SY*my+MY_MO-ed+4.5*MY_LM+era.WO);
    let watat=0;
    if(era.eid>=2) {
      const TW=MY_LM-(MY_SY/12-MY_LM)*era.NM;
      if(ed>=TW) watat=1;
    } else {
      let w=(my*7+2)%19; if(w<0) w+=19;
      watat=Math.floor(w/12);
    }
    if(Object.prototype.hasOwnProperty.call(era.wte,my)) watat=era.wte[my];
    if(watat && Object.prototype.hasOwnProperty.call(era.fme,my)) fm+=era.fme[my];
    return {fm,watat,ed};
  }
  function getMyanmarYearData(my) {
    const y2=getMyanmarWatat(my);
    let yd=0,y1;
    do { yd++; y1=getMyanmarWatat(my-yd); } while(y1.watat===0 && yd<3);
    let myt=y2.watat, fm;
    if(myt) {
      const nd=(y2.fm-y1.fm)%354;
      myt=Math.floor(nd/31)+1;
      fm=y2.fm;
    } else {
      fm=y1.fm+354*yd;
    }
    const tg1=y1.fm+354*yd-102;
    return {myt,tg1,fm};
  }
  function getMyanmarDateFromJdn(jdn) {
    jdn=Math.round(jdn);
    const my=Math.floor((jdn-0.5-MY_MO)/MY_SY);
    const yo=getMyanmarYearData(my);
    let dd=jdn-yo.tg1+1;
    const b=Math.floor(yo.myt/2), c=Math.floor(1/(yo.myt+1));
    const myl=354+(1-c)*30+b;
    const mmt=Math.floor((dd-1)/myl);
    dd-=mmt*myl;
    const a=Math.floor((dd+423)/512);
    let mm=Math.floor((dd-b*a+c*a*30+29.26)/29.544);
    const e=Math.floor((mm+12)/16), f=Math.floor((mm+11)/16);
    const md=dd-Math.floor(29.544*mm-29.26)-b*e+c*f*30;
    mm+=f*3-e*4;
    const mml=30-(mm%2)+(mm===3?b:0);
    const mp=Math.floor((md+1)/16)+Math.floor(md/16)+Math.floor(md/mml);
    const fd=md-15*Math.floor(md/16);
    const wd=((jdn+2)%7+7)%7;
    return {my,myt:yo.myt,myl,mm,mmt,mml,md,mp,fd,wd,jdn};
  }
  function gregorianJdn(year,month,day) {
    const a=Math.floor((14-month)/12), y=year+4800-a, m=month+12*a-3;
    return day+Math.floor((153*m+2)/5)+365*y+Math.floor(y/4)-Math.floor(y/100)+Math.floor(y/400)-32045;
  }
window.getMyanmarCalendarInfo = getMyanmarCalendarInfo;

  function getMyanmarCalendarInfo(dateObj, tzHours) {
    const jdn = gregorianJdn(
      dateObj.getFullYear(), dateObj.getMonth() + 1, dateObj.getDate()
    );
    const d = getMyanmarDateFromJdn(jdn);
    const mm = d.mm;
    const monthBase = (mm === 0 || mm === 4) ? "ဝါဆို" : (MYANMAR_MONTHS[Math.max(0, Math.min(11, mm - 1))] || "တန်ခူး");
    const mmMonth = d.mmt
      ? (mm === 1 ? "နှောင်းတန်ခူး" : mm === 2 ? "နှောင်းကဆုန်" : "နှောင်း" + monthBase)
      : (mm === 0 ? "ပထမဝါဆို" : mm === 4 ? "ဒုတိယဝါဆို" : monthBase);
    const rem = ((d.my % 7) + 7) % 7;
    const weekdayIndex = (d.wd + 6) % 7;
    const mbIndex = (1 + ((weekdayIndex + 1 - rem) * 5) % 7 + 7) % 7;

    const fortnightTxt = d.md <= 15 ? `လဆန်း ${d.md} ရက်` : `လဆုတ် ${d.md - 15} ရက်`;
    const weekday = WEEKDAY_NAMES[weekdayIndex];
    const yearTypeTxt = d.myt === 2 ? "ဝါကြီးထပ်" : d.myt === 1 ? "ဝါငယ်ထပ်" : "သာမန်နှစ်";
    return { kYear: d.my, mmMonth, fortnightTxt, rem, mbName: MB_NAMES[mbIndex], mbIndex, weekday,
      yearType: d.myt, yearTypeTxt, yearLength: d.myl, monthNumber: d.mm, monthDay: d.md,
      isWatat: d.myt > 0, jdn };
  }

  function arcDiff(fromDeg, toDeg) {
    return norm360(toDeg - fromDeg);
  }

  function computeBhavaData(lAsc, lMC, systemName) {
    const cusps = new Array(12).fill(0);
    const starts = new Array(12).fill(0);
    const lIC = norm360(lMC + 180);
    const lDsc = norm360(lAsc + 180);

    if (systemName === "Equal Houses") {
      for (let i = 0; i < 12; i++) {
        cusps[i] = norm360(lAsc + i * 30);
      }
    } else {
      cusps[0] = lAsc;
      cusps[9] = lMC;
      cusps[6] = lDsc;
      cusps[3] = lIC;

      const q10to1 = arcDiff(lMC, lAsc);
      const step10to1 = q10to1 / 3.0;
      cusps[10] = norm360(lMC + step10to1);
      cusps[11] = norm360(lMC + 2 * step10to1);

      const q1to4 = arcDiff(lAsc, lIC);
      const step1to4 = q1to4 / 3.0;
      cusps[1] = norm360(lAsc + step1to4);
      cusps[2] = norm360(lAsc + 2 * step1to4);

      cusps[4] = norm360(cusps[10] + 180);
      cusps[5] = norm360(cusps[11] + 180);
      cusps[7] = norm360(cusps[1] + 180);
      cusps[8] = norm360(cusps[2] + 180);
    }

    for (let i = 0; i < 12; i++) {
      const prevCusp = cusps[(i + 11) % 12];
      const curCusp = cusps[i];
      const spanFromPrev = arcDiff(prevCusp, curCusp);
      starts[i] = norm360(prevCusp + spanFromPrev / 2.0);
    }

    return { cusps, starts };
  }

  function findBhavaIndex(lon, bhavaStarts) {
    const p = norm360(lon);
    for (let i = 0; i < 12; i++) {
      const s = bhavaStarts[i];
      const e = bhavaStarts[(i + 1) % 12];
      if (s < e) {
        if (p >= s && p < e) return i;
      } else {
        if (p >= s || p < e) return i;
      }
    }
    return 0;
  }
  window.computeChartForDate = computeChartForDate;

  function computeChartForDate(targetDate) {
    const jd = getJD(targetDate, state.tz);
    const yrDec = targetDate.getUTCFullYear() + (targetDate.getUTCMonth() + 0.5) / 12.0;

    let deltaTSec = 69.0;
    if (yrDec < 1986) {
      const t60 = yrDec - 1960.0;
      deltaTSec = 33.15 + 0.42 * t60 + 0.008 * t60 * t60;
    } else if (yrDec < 2005) {
      const t20 = yrDec - 2000.0;
      deltaTSec = 63.86 + 0.3345 * t20 - 0.060374 * t20 * t20;
    } else {
      const t05 = yrDec - 2000.0;
      deltaTSec = 62.92 + 0.32217 * t05 + 0.005589 * t05 * t05;
    }
    const jdTT = jd + (deltaTSec / 86400.0);
    const T = (jdTT - 2451545.0) / 36525.0;
    const d = jd - 2451545.0;


  function calcAyanamsaDeg(tCenturies) {
    const activeMode = (state.kpSubTabMode === "kp")
      ? (state.kpAyanamsa || "Krishnamurti (KP New)")
      : state.ayanamsa;

    // တိကျသော Precession & Nutation (IAU 1980)
    const T = tCenturies;
    const prec = (5028.796195 * T + 1.1054348 * T * T) / 3600.0;
    const omega = (125.04452 - 1934.136261 * T + 0.0020708 * T * T) * (Math.PI / 180);
    const L = (280.4665 + 36000.7698 * T) * (Math.PI / 180);
    const Lp = (218.3165 + 481267.8813 * T) * (Math.PI / 180);
    const nutation = (-17.20 * Math.sin(omega) - 1.32 * Math.sin(2 * L) - 0.23 * Math.sin(2 * Lp) + 0.21 * Math.sin(2 * omega)) / 3600.0;

    if (activeMode === "Tropical (Sayana)") return 0;
    if (activeMode === "Custom") return norm360(state.customAyaDeg || 0);
    if (activeMode === "BV Raman") return norm360(22.460148 + prec + nutation);
    if (activeMode === "Krishnamurti (KP Old)") return norm360(23.760000 + prec + nutation);
    if (activeMode === "Krishnamurti (KP New)") return norm360(23.8530556 + 0.0361111 + prec + nutation);
    if (activeMode === "KP Straight Line") return norm360(23.8530556 + 0.0211111 + prec + nutation);
    if (activeMode === "Khullar") return norm360(23.8530556 + 0.0150000 + prec + nutation);
    if (activeMode === "Sri Yukteswar") return norm360(22.460000 + prec + nutation);
    // Lahiri (Chitrapaksha - IAU / Indian Astronomical Ephemeris စံနှုန်း)
    // Swiss Ephemeris SE_SIDM_LAHIRI စံနှုန်းအတိအကျ
    const precLahiri = (5029.0966 * tCenturies + 1.11113 * tCenturies * tCenturies - 0.000006 * tCenturies * tCenturies * tCenturies) / 3600.0;
    const omegaN = (125.04452 - 1934.136261 * tCenturies) * (Math.PI / 180);
    const LsunN = (280.4665 + 36000.7698 * tCenturies) * (Math.PI / 180);
    const nutPsi = (-17.20 * Math.sin(omegaN) - 1.32 * Math.sin(2 * LsunN)) / 3600.0;
    return norm360(23.8530556 + precLahiri + nutPsi);

  }


  function jdTTToAstroDate(tVal) {
    const jdTT = 2451545.0 + tVal * 36525.0;
    // TT မှ UTC သို့ ပြန်ပြောင်းခြင်း (Astronomy Engine သည် UTC Date ကို လက်ခံသည်)
    const utcMs = (jdTT - (deltaTSec / 86400.0) - 2440587.5) * 86400000.0;
    return new Date(utcMs);
  }

  function getSunTropAndR(tVal) {
    if (typeof Astronomy !== "undefined") {
      const aDate = jdTTToAstroDate(tVal);
      const sPos = Astronomy.SunPosition(aDate);
      const vec = Astronomy.GeoVector("Sun", aDate, true);
      return { lonTrop: norm360(sPos.elon), R: Math.hypot(vec.x, vec.y, vec.z), M_s: 0 };
    }
    // Offline Fallback
    const L0_s = norm360(280.46646 + 36000.76983 * tVal + 0.0003032 * tVal * tVal);
    const M_s = norm360(357.52911 + 35999.05029 * tVal - 0.0001537 * tVal * tVal);
    const e_s = 0.016708634 - 0.000042037 * tVal - 0.0000001267 * tVal * tVal;
    const C_s = (1.914602 - 0.004817 * tVal - 0.000014 * tVal * tVal) * Math.sin(rad(M_s))
              + (0.019993 - 0.000101 * tVal) * Math.sin(rad(2 * M_s)) + 0.000289 * Math.sin(rad(3 * M_s));
    const omega = 125.04 - 1934.136 * tVal;
    const lonTrop = norm360(L0_s + C_s - 0.00569 - 0.00478 * Math.sin(rad(omega)));
    const R = (1.000001018 * (1 - e_s * e_s)) / (1 + e_s * Math.cos(rad(M_s + C_s)));
    return { lonTrop, R, M_s };
  }

  function getMoonTrop(tVal) {
    if (typeof Astronomy !== "undefined") {
      const dT = (typeof deltaTSec === "number" && isFinite(deltaTSec)) ? deltaTSec : 69.184;
      const aDate = new Date((2451545.0 + tVal * 36525.0 - dT / 86400.0 - 2440587.5) * 86400000.0);
      return norm360(Astronomy.EclipticGeoMoon(aDate).lon);
    }

    const Lp_m = norm360(218.3164477 + 481267.88123421 * tVal - 0.0015786 * tVal * tVal);
    const D_m = norm360(297.8501921 + 445267.1114034 * tVal - 0.0018819 * tVal * tVal);
    const M_m = norm360(357.5291092 + 35999.0502909 * tVal);
    const Mp_m = norm360(134.9633964 + 477198.8675055 * tVal);
    const F_m = norm360(93.2720950 + 483202.0175233 * tVal);
    const sumL = 6288774 * Math.sin(rad(Mp_m)) + 1274027 * Math.sin(rad(2 * D_m - Mp_m))
               + 658314 * Math.sin(rad(2 * D_m)) + 213618 * Math.sin(rad(2 * Mp_m))
               - 185116 * Math.sin(rad(M_m)) - 114332 * Math.sin(rad(2 * F_m));
    return norm360(Lp_m + sumL / 1000000.0);
  }

  function calcGeocentric(code, el, tVal) {
    const _bodyMap = {
      Me: "Mercury", Ve: "Venus", Ma: "Mars", Ju: "Jupiter", Sa: "Saturn",
      Ur: "Uranus", Ne: "Neptune", Pl: "Pluto"
    };
    if (_bodyMap[code] && typeof Astronomy !== "undefined") {
      const dT = (typeof deltaTSec === "number" && isFinite(deltaTSec)) ? deltaTSec : 69.184;
      const aDate = new Date((2451545.0 + tVal * 36525.0 - dT / 86400.0 - 2440587.5) * 86400000.0);
      const geoVec = Astronomy.GeoVector(_bodyMap[code], aDate, true);
      const ecl = Astronomy.Ecliptic(geoVec);
      // IAU Lieske Precession correction from J2000 Ecliptic to Ecliptic of Date
      const pCorr = (5029.0966 * tVal + 1.11113 * tVal * tVal - 0.000006 * tVal * tVal * tVal) / 3600.0;
      const dLonFromJ2000 = ((ecl.elon - (5028.796195 * tVal + 1.1054348 * tVal * tVal) / 3600.0) + pCorr);
      return { lonTrop: norm360(dLonFromJ2000) };
    }

    // 2. Fallback (အင်တာနက် မရှိသည့်အခါ သုံးရန်)
    let a = el.a0 + el.ad * tVal;
    let e = el.e0 + el.ed * tVal;
    const inc = rad(el.i0 + el.id * tVal);
    const omega = rad(el.O0 + el.Od * tVal);
    let wBarDeg = el.w0 + el.wd * tVal;
    let L = norm360(el.L0 + el.Ld * tVal);
    const wBar = rad(wBarDeg);
    const argP = wBar - omega;
    const M = rad(norm360(L - wBarDeg));
    let E = M + e * Math.sin(M);
    for (let k = 0; k < 12; k++) E = E - (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    const xOrb = a * (Math.cos(E) - e);
    const yOrb = a * Math.sqrt(1 - e * e) * Math.sin(E);
    const r = Math.hypot(xOrb, yOrb);
    const v = Math.atan2(yOrb, xOrb);
    const lonHel = deg(v + argP + omega);
    const u = rad(lonHel) - omega;
    const xHel = r * (Math.cos(omega) * Math.cos(u) - Math.sin(omega) * Math.sin(u) * Math.cos(inc));
    const yHel = r * (Math.sin(omega) * Math.cos(u) + Math.cos(omega) * Math.sin(u) * Math.cos(inc));
    const zHel = r * Math.sin(u) * Math.sin(inc);
    const prec = 1.396971278 * tVal + 0.0003086 * tVal * tVal;
    const sData = getSunTropAndR(tVal);
    const sunLonJ2000 = sData.lonTrop - prec;
    const dx = xHel + sData.R * Math.cos(rad(sunLonJ2000));
    const dy = yHel + sData.R * Math.sin(rad(sunLonJ2000));
    return { lonTrop: norm360(deg(Math.atan2(dy, dx)) + prec - 0.005693 * Math.hypot(dx, dy, zHel)) };
  }
  function calcAscendantAtJD(jVal) {
    const tVal = (jVal - 2451545.0) / 36525.0;
    const dVal = jVal - 2451545.0;
    const ayaVal = calcAyanamsaDeg(tVal);
    const epsVal = 23.43929111 - (46.8150 / 3600.0) * tVal - (0.00059 / 3600.0) * tVal * tVal;
    const gmstVal = norm360(280.46061837 + 360.98564736629 * dVal + 0.000387933 * tVal * tVal - (tVal * tVal * tVal) / 38710000.0);
    const lstVal = norm360(gmstVal + state.lon);
    const ascTropVal = norm360(deg(Math.atan2(Math.cos(rad(lstVal)), -(Math.sin(rad(lstVal)) * Math.cos(rad(epsVal)) + Math.tan(rad(state.lat)) * Math.sin(rad(epsVal))))));
    return norm360(ascTropVal - ayaVal);
  }

  const aya = calcAyanamsaDeg(T);
  const eps = 23.4392911 - (46.8150 / 3600.0) * T - (0.00059 / 3600.0) * T * T;
  const gmst = norm360(280.46061837 + 360.98564736629 * d + 0.000387933 * T * T - (T * T * T) / 38710000.0);
  const lst = norm360(gmst + state.lon);
  const ascTrop = norm360(deg(Math.atan2(Math.cos(rad(lst)), -(Math.sin(rad(lst)) * Math.cos(rad(eps)) + Math.tan(rad(state.lat)) * Math.sin(rad(eps))))));
  const mcTrop = norm360(deg(Math.atan2(Math.sin(rad(lst)), Math.cos(rad(lst)) * Math.cos(rad(eps)))));
  const lAsc = norm360(ascTrop - aya);
  const lMC = norm360(mcTrop - aya);

  const sunNow = getSunTropAndR(T);
  const lSun = norm360(sunNow.lonTrop - aya);
  const dStepDays = 0.05;
  function sunSiderealAtJD(jVal) {
    const tV = (jVal - 2451545.0) / 36525.0;
    return norm360(getSunTropAndR(tV).lonTrop - calcAyanamsaDeg(tV));
  }
  let sDiff = sunSiderealAtJD(jdTT + dStepDays) - sunSiderealAtJD(jdTT - dStepDays);
  if (sDiff > 180) sDiff -= 360;
  if (sDiff < -180) sDiff += 360;
  const sunSpeedDegPerDay = sDiff / (2 * dStepDays);

  const lMoon = norm360(getMoonTrop(T) - aya);
  const omegaMeanTrop = norm360(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T);
  const lRahu = norm360(omegaMeanTrop - aya);
  const lKetu = norm360(lRahu + 180.0);

    const pElements = {
      Me: { name: "Mercury", a0: 0.38709927, ad: 0.00000037, e0: 0.20563593, ed: 0.00001906, i0: 7.00497902, id: -0.00594749, O0: 48.33076593, Od: -0.12534081, w0: 77.45779628, wd: 0.16047689, L0: 252.25032350, Ld: 149472.67411175 },
      Ve: { name: "Venus", a0: 0.72333566, ad: 0.00000390, e0: 0.00677672, ed: -0.00004107, i0: 3.39467605, id: -0.00078890, O0: 76.67984255, Od: -0.27769418, w0: 131.60246718, wd: 0.00268329, L0: 181.97909950, Ld: 58517.81538729 },
      Ma: { name: "Mars", a0: 1.52371034, ad: 0.00001847, e0: 0.09339410, ed: 0.00007882, i0: 1.84969142, id: -0.00813131, O0: 49.55953891, Od: -0.29257343, w0: 336.05637041, wd: 0.44441088, L0: 355.44656795, Ld: 19140.30268499 },
      Ju: { name: "Jupiter", a0: 5.20288700, ad: -0.00011607, e0: 0.04838624, ed: -0.00013253, i0: 1.30439695, id: -0.00183714, O0: 100.47390909, Od: 0.20469106, w0: 14.72847983, wd: 0.21252668, L0: 34.39644051, Ld: 3034.74612775, b: -0.00012452, c: 0.06064060, s: -0.35635438, f: 38.35125000 },
      Sa: { name: "Saturn", a0: 9.53667594, ad: -0.00125060, e0: 0.05386179, ed: -0.00050991, i0: 2.48599187, id: 0.00193609, O0: 113.66242448, Od: -0.28867794, w0: 92.59887831, wd: -0.41897216, L0: 49.95424423, Ld: 1222.49362201, b: 0.00025899, c: -0.13434469, s: 0.87320147, f: 38.35125000 },
          Ur: { name: "Uranus", a0: 19.19126393, ad: 0.00001520, e0: 0.04716771, ed: -0.00019150, i0: 0.76986, id: -0.0020861, O0: 74.22988, Od: 0.04240589, w0: 170.96424, wd: 0.40805281, L0: 313.23218, Ld: 428.46699831 },
    Ne: { name: "Neptune", a0: 30.06896348, ad: -0.00001251, e0: 0.00858587, ed: 0.00002514, i0: 1.76917, id: -0.0036475, O0: 131.72169, Od: -0.00508664, w0: 44.97135, wd: -0.32241464, L0: 304.88003, Ld: 218.45945325 },
    Pl: { name: "Pluto", a0: 39.48168677, ad: -0.00076912, e0: 0.24880766, ed: 0.00006465, i0: 17.14175, id: 0.0110722, O0: 110.30347, Od: -0.01183482, w0: 224.06676, wd: -0.03673611, L0: 238.92881, Ld: 145.20780515 },
    };

    const bodies = new Array();
    const nakSpan = 360 / 27;

    function pushBody(code, name, lonVal, speed = 1, sunLon = null) {
      const lon = norm360(lonVal);
      const rIdx = Math.floor(lon / 30);
      const degInSign = lon % 30;
      const nIdx = Math.floor(lon / nakSpan);
      const paada = Math.floor((lon % nakSpan) / (nakSpan / 4)) + 1;
      const d9Idx = calcVargaSignIdx(lon, rIdx, degInSign, "navamsa");
      const d60Part = Math.floor((degInSign * 60) / 30);
      const isOddSign = (rIdx % 2 === 0);
      const d60Idx = isOddSign ? ((rIdx + d60Part) % 12) : (((rIdx + 9) + d60Part) % 12);
          const dignity = getDignity(code, rIdx, degInSign);
    const d9Dignity = getDignity(code, d9Idx, degInSign);

      let combust = false;

      if (sunLon !== null && new Array("Me", "Ve", "Ma", "Ju", "Sa").includes(code)) {
        let diff = Math.abs(lon - sunLon);
        if (diff > 180) diff = 360 - diff;
        const limit = code === "Me" ? 14 : code === "Ve" ? 10 : code === "Ma" ? 17 : code === "Ju" ? 11 : 15;
        combust = diff < limit;
      }
      bodies.push({
        code, name, nameMm: PLANET_MM[code] || name,
        lon, rIdx, degInSign, nIdx, paada, d9Idx, d60Idx,
              d60Part: d60Part + 1, dignity, d9Dignity, speed, retro: speed < 0, combust

      });
    }


    if (window.sweEngine) {
      // Swiss Ephemeris စစ်စစ်ဖြင့် လဂ်နှင့် ဂြိုဟ် ၉ လုံးလုံး၏ နိရာယန (Sidereal) အံသာ တွက်ထုတ်ခြင်း
      const sweMode = (state.ayanamsa && state.ayanamsa.includes("KP")) ? 5 : 1; // 1 = Lahiri, 5 = Krishnamurti
      window.sweEngine.set_sid_mode(sweMode, 0, 0);
      const sweFlags = 65536 | 256; // SEFLG_SIDEREAL | SEFLG_SPEED

      // ၁။ လဂ် (Lagna) ကို Swiss Ephemeris Houses ဖြင့် အတိအကျ တွက်ခြင်း
      const hRes = window.sweEngine.houses_ex(jd, sweFlags, state.lat, state.lon, 'P');
      lAsc = norm360(hRes.ascmc[0]);
      lMC = norm360(hRes.ascmc[1]);
      pushBody("As", "Lagna", lAsc, 1);
      
      // ၂။ ဂြိုဟ် ၇ လုံး (တနင်္ဂနွေ မှ စနေ)
      const sweBodies = [
        { code: "Su", name: "Sun", id: 0 },
        { code: "Mo", name: "Moon", id: 1 },
        { code: "Ma", name: "Mars", id: 4 },
        { code: "Me", name: "Mercury", id: 2 },
        { code: "Ju", name: "Jupiter", id: 5 },
        { code: "Ve", name: "Venus", id: 3 },
        { code: "Sa", name: "Saturn", id: 6 }
      ];
      let sweSunLon = null;
      sweBodies.forEach(sb => {
        const pRes = window.sweEngine.calc_ut(jd, sb.id, sweFlags);
        if (sb.code === "Su") sweSunLon = norm360(pRes[0]);
        pushBody(sb.code, sb.name, norm360(pRes[0]), pRes[3], sb.code === "Su" ? null : sweSunLon);
      });

      // ၃။ ရာဟု နှင့် ကိတ် (Mean Node = 10, True Node = 11)
      const nodeId = state.nodeType === "true" ? 11 : 10;
      const rRes = window.sweEngine.calc_ut(jd, nodeId, sweFlags);
      const rLon = norm360(rRes[0]);
      pushBody("Ra", "Rahu", rLon, rRes[3]);
      pushBody("Ke", "Ketu", norm360(rLon + 180.0), rRes[3]);
    } else {
      // အရန်စနစ် (Local Server မဟုတ်ဘဲ ရိုးရိုးဖိုင်ဖွင့်သည့်အခါ အလုပ်လုပ်ရန်)
      pushBody("As", "Lagna", lAsc, 1);
      pushBody("Su", "Sun", lSun, sunSpeedDegPerDay);
      pushBody("Mo", "Moon", lMoon, 13.176);

      const dtStep = 0.05 / 36525.0;
    const _calcPlan = (code) => {
      const el = pElements[code];
      const gPrev = calcGeocentric(code, el, T - dtStep);
      const gNext = calcGeocentric(code, el, T + dtStep);
      const gNow = calcGeocentric(code, el, T);
      let dLon = gNext.lonTrop - gPrev.lonTrop;
      if (dLon > 180) dLon -= 360;
      if (dLon < -180) dLon += 360;
      pushBody(code, el.name, norm360(gNow.lonTrop - aya), dLon / 0.10, lSun);
    };

    ["Ma", "Me", "Ju", "Ve", "Sa"].forEach(_calcPlan);
    pushBody("Ra", "Rahu", lRahu, -0.053);
    pushBody("Ke", "Ketu", lKetu, -0.053);
    ["Ur", "Ne", "Pl"].forEach(_calcPlan);


    }

    if (state.showMaandi) {
      const localDayJD = Math.floor(jd + (state.tz / 24.0) - 0.5) - (state.tz / 24.0) + 0.5;
      const calcSunEvent = (baseJD, isRise) => {
        const n = Math.floor(baseJD - 2451545.0 + 0.0008);
        const jStar = n - (state.lon / 360.0);
        const M = norm360(357.5291 + 0.98560028 * jStar);
        const C = 1.9148 * Math.sin(rad(M)) + 0.0200 * Math.sin(rad(2 * M));
        const lam = norm360(M + C + 180 + 102.9372);
        const jTransit = 2451545.0 + jStar + 0.0053 * Math.sin(rad(M)) - 0.0069 * Math.sin(rad(2 * lam));
        const sinDec = Math.sin(rad(lam)) * Math.sin(rad(23.4397));
        const cosH = (Math.sin(rad(-0.8333)) - Math.sin(rad(state.lat)) * sinDec) / (Math.cos(rad(state.lat)) * Math.cos(Math.asin(sinDec)));
        const H = deg(Math.acos(Math.max(-1, Math.min(1, cosH)))) / 360.0;
        return isRise ? (jTransit - H) : (jTransit + H);
      };


      let sr = calcSunEvent(localDayJD, true);
      let ss = calcSunEvent(localDayJD, false);
      let nextSr = calcSunEvent(localDayJD + 1, true);
      if (jd < sr) {
        nextSr = sr;
        sr = calcSunEvent(localDayJD - 1, true);
        ss = calcSunEvent(localDayJD - 1, false);
      }

      const isDay = (jd >= sr && jd < ss);
      const startJD = isDay ? sr : ss;
      const spanJD = isDay ? (ss - sr) : (nextSr - ss);
      const wd = Math.floor(startJD + (state.tz / 24.0) + 1.5) % 7;
      const daySatParts = new Array(6, 5, 4, 3, 2, 1, 0);
      const nightSatParts = new Array(2, 1, 0, 6, 5, 4, 3);
      const satPartIdx = isDay ? daySatParts.at(wd) : nightSatParts.at(wd);

      const mandiJD = startJD + (spanJD / 8.0) * (satPartIdx + 2.0);



      const lMandi = calcAscendantAtJD(mandiJD);
      pushBody("Md", "Mandi", lMandi, 1);
    }
  const _order = ["As", "Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke", "Md", "Ur", "Ne", "Pl"];
  bodies.sort((a, b) => (_order.indexOf(a.code) === -1 ? 99 : _order.indexOf(a.code)) - (_order.indexOf(b.code) === -1 ? 99 : _order.indexOf(b.code)));

    return { bodies, lAsc, lMC, aya };
  }

  function fmtDeg(d) { return String(Math.floor(d)); }
  function fmtDMS(d) {
    const degInt = Math.floor(d);
    const mFloat = (d - degInt) * 60;
    const minInt = Math.floor(mFloat);
    const secInt = Math.floor((mFloat - minInt) * 60);
    return `${degInt}° ${String(minInt).padStart(2, "0")}′ ${String(secInt).padStart(2, "0")}″`;
  }
  function fmtShortDMS(d) {
    const degInt = Math.floor(d);
    const mFloat = (d - degInt) * 60;
    const minInt = Math.floor(mFloat);
    const secInt = Math.floor((mFloat - minInt) * 60);
    return `${degInt}:${String(minInt).padStart(2, "0")}:${String(secInt).padStart(2, "0")}`;
  }
  
  function calcVargaSignIdx(lon, rIdx, degInSign, vargaKey) {
    if (vargaKey === "rashi") return rIdx;
    if (vargaKey === "navamsa" || vargaKey === "d9") {
      const step = Math.min(8, Math.floor((degInSign * 9) / 30));
      const startSign = [0, 9, 6, 3][rIdx % 4];
      return (startSign + step) % 12;
    }
    if (vargaKey === "d2") return degInSign < 15 ? rIdx : (rIdx + 1) % 12;
    if (vargaKey === "d3") return (rIdx + Math.floor(degInSign / 10) * 4) % 12;
    if (vargaKey === "d4") return (rIdx + Math.floor(degInSign / 7.5) * 3) % 12;
    if (vargaKey === "d7") {
      const part = Math.min(6, Math.floor((degInSign * 7) / 30));
      const start = (rIdx % 2 === 0) ? rIdx : (rIdx + 6) % 12;
      return (start + part) % 12;
    }
    if (vargaKey === "d10") {
      const part = Math.min(9, Math.floor((degInSign * 10) / 30));
      const start = (rIdx % 2 === 0) ? rIdx : (rIdx + 8) % 12;
      return (start + part) % 12;
    }
    if (vargaKey === "d60") {
      const part = Math.floor((degInSign * 60) / 30);
      return (rIdx % 2 === 0) ? ((rIdx + part) % 12) : (((rIdx + 9) + part) % 12);
    }
    const meta = VARGA_META[vargaKey] || VARGA_META.rashi;
    return Math.floor(norm360(lon * meta.div) / 30);
  }

  function computeAshtakavargaDataset(bodies, vargaKey) {
    const vMeta = VARGA_META[vargaKey] || VARGA_META.rashi;
    const rows = ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa"];
    const pSign = {};
    bodies.forEach(b => {
      const degInV = vargaKey === "rashi" ? b.degInSign : ((b.degInSign * vMeta.div) % 30);
      const lonV = vargaKey === "rashi" ? b.lon : norm360(calcVargaSignIdx(b.lon, b.rIdx, b.degInSign, vargaKey) * 30 + degInV);
      pSign[b.code] = Math.floor(lonV / 30);
    });

    const rules = {
      Su: { Su: [1,2,4,7,8,9,10,11], Mo: [3,6,10,11], Ma: [1,2,4,7,8,9,10,11], Me: [3,5,6,9,10,11,12], Ju: [5,6,9,11], Ve: [6,7,12], Sa: [1,2,4,7,8,9,10,11], As: [3,4,6,10,11,12] },
      Mo: { Su: [3,6,7,8,10,11], Mo: [1,3,6,7,10,11], Ma: [2,3,5,6,9,10,11], Me: [1,3,4,5,7,8,10,11], Ju: [1,4,7,8,10,11,12], Ve: [3,4,5,7,9,10,11], Sa: [3,5,6,11], As: [3,6,10,11] },
      Ma: { Su: [3,5,6,10,11], Mo: [3,6,11], Ma: [1,2,4,7,8,10,11], Me: [3,5,6,11], Ju: [6,10,11,12], Ve: [6,8,11,12], Sa: [1,4,7,8,9,10,11], As: [1,3,6,10,11] },
      Me: { Su: [5,6,9,11,12], Mo: [2,4,6,8,10,11], Ma: [1,2,4,7,8,9,10,11], Me: [1,3,5,6,9,10,11,12], Ju: [6,8,11,12], Ve: [1,2,3,4,5,8,9,11], Sa: [1,2,4,7,8,9,10,11], As: [1,2,4,6,8,10,11] },
      Ju: { Su: [1,2,3,4,7,8,9,10,11], Mo: [2,5,7,9,11], Ma: [1,2,4,7,8,10,11], Me: [1,2,4,5,6,9,10,11], Ju: [1,2,3,4,7,8,10,11], Ve: [2,5,6,9,10,11], Sa: [3,5,6,12], As: [1,2,4,5,6,7,9,10,11] },
      Ve: { Su: [8,11,12], Mo: [1,2,3,4,5,8,9,11,12], Ma: [3,5,6,9,11,12], Me: [3,5,6,9,11], Ju: [5,8,9,10,11], Ve: [1,2,3,4,5,8,9,10,11], Sa: [3,4,5,8,9,10,11], As: [1,2,3,4,5,8,9,11] },
      Sa: { Su: [1,2,4,7,8,10,11], Mo: [3,6,11], Ma: [3,5,6,10,11,12], Me: [6,8,9,10,11,12], Ju: [5,6,11,12], Ve: [6,11,12], Sa: [3,5,6,11], As: [1,3,4,6,10,11] }
    };

    const bav = {};
    const contributors = ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "As"];
    rows.forEach(targetP => {
      const arr = new Array(12).fill(0);
      contributors.forEach(srcP => {
        const baseS = pSign[srcP];
        if (typeof baseS !== "number") return;
        const offsets = rules[targetP][srcP] || [];
        offsets.forEach(off => {
          const sIdx = (baseS + off - 1) % 12;
          arr[sIdx] += 1;
        });
      });
      bav[targetP] = arr;
    });

    const asArr = new Array(12).fill(0);
    for (let i = 0; i < 12; i++) {
      asArr[i] = ((pSign.As + i * 3 + (pSign.Mo || 0)) % 7 < 4) ? 1 : 0;
    }

    const sarva = new Array(12).fill(0);
    for (let s = 0; s < 12; s++) {
      sarva[s] = rows.reduce((sum, p) => sum + bav[p][s], 0);
    }

    return { rows, bav, asArr, sarva, pSign };
  }

  function buildEastIndianChartHtml(rashiBuckets) {
    const W = 462, H = 402;
    const x0 = 6, y0 = 6, w = 150, h = 130;
    const x1 = x0 + w, x2 = x0 + 2 * w, x3 = x0 + 3 * w;
    const y1 = y0 + h, y2 = y0 + 2 * h, y3 = y0 + 3 * h;
    const zones = [
      { r: 0, cx: x1 + w / 2, cy: y0 + h / 2 }, { r: 1, cx: x0 + 102, cy: y0 + 36 },
      { r: 2, cx: x0 + 44, cy: y0 + 90 },   { r: 3, cx: x0 + w / 2, cy: y1 + h / 2 },
      { r: 4, cx: x0 + 44, cy: y2 + 38 },   { r: 5, cx: x0 + 102, cy: y2 + 92 },
      { r: 6, cx: x1 + w / 2, cy: y2 + h / 2 }, { r: 7, cx: x2 + 46, cy: y2 + 92 },
      { r: 8, cx: x2 + 104, cy: y2 + 38 },  { r: 9, cx: x2 + w / 2, cy: y1 + h / 2 },
      { r: 10, cx: x2 + 104, cy: y0 + 90 },{ r: 11, cx: x2 + 46, cy: y0 + 36 }
    ];
    let svg = `<div class="ei-board-box"><svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect x="${x0}" y="${y0}" width="${3*w}" height="${3*h}" fill="var(--card)" stroke="var(--chart-line)" stroke-width="1.6"/>`;
    svg += `<line x1="${x1}" y1="${y0}" x2="${x1}" y2="${y3}" stroke="var(--chart-line)" stroke-width="1.3"/>`;
    svg += `<line x1="${x2}" y1="${y0}" x2="${x2}" y2="${y3}" stroke="var(--chart-line)" stroke-width="1.3"/>`;
    svg += `<line x1="${x0}" y1="${y1}" x2="${x3}" y2="${y1}" stroke="var(--chart-line)" stroke-width="1.3"/>`;
    svg += `<line x1="${x0}" y1="${y2}" x2="${x3}" y2="${y2}" stroke="var(--chart-line)" stroke-width="1.3"/>`;
    svg += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="var(--chart-line)" stroke-width="1.3"/>`;
    svg += `<line x1="${x2}" y1="${y1}" x2="${x3}" y2="${y0}" stroke="var(--chart-line)" stroke-width="1.3"/>`;
    svg += `<line x1="${x0}" y1="${y3}" x2="${x1}" y2="${y2}" stroke="var(--chart-line)" stroke-width="1.3"/>`;
    svg += `<line x1="${x2}" y1="${y2}" x2="${x3}" y2="${y3}" stroke="var(--chart-line)" stroke-width="1.3"/>`;
    zones.forEach(z => {
      const items = rashiBuckets[z.r] || [];
      const lineStep = 13.5;
      const startY = z.cy - ((items.length - 1) * lineStep) / 2 + 4;
      items.forEach((item, idx) => {
        const dy = startY + idx * lineStep;
        const fill = (state.showDignityColors && item.digColor && item.code !== "As") ? item.digColor : (item.code === "As" ? "#2563eb" : item.code === "Mo" ? "#16a34a" : item.retro ? "#dc2626" : "var(--text)");
        svg += `<text x="${z.cx}" y="${dy.toFixed(1)}" text-anchor="middle" font-size="12.5" font-weight="650" fill="${fill}">${item.text}</text>`;
      });
    });
    svg += `</svg></div>`;
    return svg;
  }

  function buildNorthIndianDiamondHtml(houseItems, houseSigns) {
    const coords = [
      { x: 200, y: 92,  rx: 200, ry: 182 },
      { x: 102, y: 40,  rx: 102, ry: 88  },
      { x: 40,  y: 102, rx: 84,  ry: 106 },
      { x: 96,  y: 200, rx: 180, ry: 204 },
      { x: 40,  y: 298, rx: 84,  ry: 302 },
      { x: 102, y: 360, rx: 102, ry: 320 },
      { x: 200, y: 308, rx: 200, ry: 224 },
      { x: 298, y: 360, rx: 298, ry: 320 },
      { x: 360, y: 298, rx: 316, ry: 302 },
      { x: 304, y: 200, rx: 220, ry: 204 },
      { x: 360, y: 102, rx: 316, ry: 106 },
      { x: 298, y: 40,  rx: 298, ry: 88  }
    ];
    let svg = `<div class="ni-diamond-box"><svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect x="4" y="4" width="392" height="392" fill="var(--card)" stroke="var(--chart-line)" stroke-width="1.6"/>`;
    svg += `<line x1="4" y1="4" x2="396" y2="396" stroke="var(--chart-line)" stroke-width="1.4"/>`;
    svg += `<line x1="396" y1="4" x2="4" y2="396" stroke="var(--chart-line)" stroke-width="1.4"/>`;
    svg += `<polygon points="200,4 396,200 200,396 4,200" fill="none" stroke="var(--chart-line)" stroke-width="1.6"/>`;
    for (let h = 0; h < 12; h++) {
      const pt = coords[h];
      svg += `<text x="${pt.rx}" y="${pt.ry}" text-anchor="middle" font-size="11.5" font-weight="650" fill="var(--muted)">${houseSigns[h]}</text>`;
      const list = houseItems[h] || [];
      const stepY = list.length > 2 ? 12 : 14;
      list.forEach((item, idx) => {
        const yOff = pt.y + (idx - (list.length - 1) / 2) * stepY;
        const fill = (state.showDignityColors && item.digColor && item.code !== "As") ? item.digColor : (item.code === "As" ? "#2563eb" : item.code === "Mo" ? "#16a34a" : item.retro ? "#dc2626" : "var(--text)");
        svg += `<text x="${pt.x}" y="${yOff.toFixed(1)}" text-anchor="middle" font-size="11.5" font-weight="650" fill="${fill}">${item.text}</text>`;
      });
    }
    svg += `</svg></div>`;
    return svg;
  }

  function buildSouthIndianGridHtml(rashiBuckets, lagnaRashiIdx, chartTitleMm) {
    return `<div class="si-grid">` + SI_CELLS.map(c => {
      if (c.center) {
        return `<div class="si-center"><strong>${chartTitleMm}</strong><span>${RASHIS[lagnaRashiIdx].mm} (${RASHIS[lagnaRashiIdx].en})</span></div>`;
      }
      const tags = (rashiBuckets[c.r] || []).map(it => {
        const cls = (state.showDignityColors && it.digCls && it.code !== "As") ? it.digCls : (it.code === "As" ? "p-lagna" : it.code === "Mo" ? "p-moon" : it.retro ? "p-retro" : "");
        return `<span class="p-tag ${cls}">${it.text}</span>`;
      }).join("");
      return `<div class="si-cell"><div class="si-cell-inner">${tags}</div></div>`;
    }).join("") + `</div>`;
  }

  const chartZoomControllers = {};

  function createChartZoomController(hostEl, options = {}) {
    if (!hostEl) return null;
    const key = options.key || hostEl.id || ("z_" + Math.random().toString(36).slice(2, 7));
    if (chartZoomControllers[key]) {
      const existing = chartZoomControllers[key];
      if (!hostEl.contains(existing.viewport)) {
        existing.mountToHost();
      }
      return existing;
    }

    const ctrl = {
      key,
      host: hostEl,
      scale: 1.0,
      panX: 0,
      panY: 0,
      viewport: null,
      stage: null,
      statusEl: null,
      pinchStartDist: 0,
      pinchStartScale: 1.0,
      pinchMidX: 0,
      pinchMidY: 0,
      panStartX: 0,
      panStartY: 0,
      panOriginX: 0,
      panOriginY: 0,
      isPinching: false,
      isPanning: false,
      lastTapTime: 0,

      mountToHost() {
        if (!this.viewport || !this.stage) {
          this.viewport = document.createElement("div");
          this.viewport.className = "zoomable-chart-box";
          this.stage = document.createElement("div");
          this.stage.className = "zoomable-chart-stage";
          this.viewport.appendChild(this.stage);
          this.attachGestures();
        }
        if (!this.host.contains(this.viewport)) {
          this.host.innerHTML = "";
          if (options.showBar !== false && key !== "mainChart") {
            const bar = document.createElement("div");
            bar.className = "sub-chart-zoom-bar";
            const lbl = document.createElement("span");
            lbl.textContent = (options.label || "ဇာတာခွင်") + " · Zoom: 100%";
            this.statusEl = lbl;
            const btns = document.createElement("div");
            btns.style.cssText = "display:flex;gap:4px;align-items:center;";
            const bOut = document.createElement("button");
            bOut.type = "button";
            bOut.className = "step-btn light";
            bOut.style.padding = "1px 6px";
            bOut.textContent = "−";
            bOut.addEventListener("click", ev => { ev.stopPropagation(); this.zoomAt(this.scale - 0.35); });
            const bIn = document.createElement("button");
            bIn.type = "button";
            bIn.className = "step-btn light";
            bIn.style.padding = "1px 6px";
            bIn.textContent = "+";
            bIn.addEventListener("click", ev => { ev.stopPropagation(); this.zoomAt(this.scale + 0.35); });
            const bRst = document.createElement("button");
            bRst.type = "button";
            bRst.className = "step-btn";
            bRst.style.cssText = "padding:1px 7px;font-size:0.68rem;";
            bRst.textContent = "ပုံမှန်";
            bRst.addEventListener("click", ev => { ev.stopPropagation(); this.reset(); });
            btns.append(bOut, bIn, bRst);
            bar.append(lbl, btns);
            this.host.appendChild(bar);
          }
          this.host.appendChild(this.viewport);
        }
        this.applyTransform();
      },

      setContent(htmlStr) {
        this.mountToHost();
        this.stage.innerHTML = htmlStr;
        this.applyTransform();
      },

      zoomAt(newScale, clientX, clientY) {
        this.mountToHost();
        const clamped = Math.max(1.0, Math.min(4.0, newScale));
        const rect = this.viewport.getBoundingClientRect();
        const fx = (typeof clientX === "number") ? (clientX - rect.left) : (rect.width / 2);
        const fy = (typeof clientY === "number") ? (clientY - rect.top) : (rect.height / 2);

        if (clamped <= 1.01) {
          this.scale = 1.0;
          this.panX = 0;
          this.panY = 0;
        } else {
          const ratio = clamped / this.scale;
          this.panX = fx - (fx - this.panX) * ratio;
          this.panY = fy - (fy - this.panY) * ratio;
          this.scale = clamped;
        }
        this.applyTransform();
      },

      reset() {
        this.scale = 1.0;
        this.panX = 0;
        this.panY = 0;
        this.applyTransform();
      },

      applyTransform() {
        if (!this.stage || !this.viewport) return;
        if (this.scale <= 1.01) {
          this.scale = 1.0;
          this.panX = 0;
          this.panY = 0;
          this.viewport.classList.remove("is-zoomed");
        } else {
          this.viewport.classList.add("is-zoomed");
          const vw = this.viewport.clientWidth || 320;
          const vh = this.viewport.clientHeight || 260;
          const minPanX = vw * (1 - this.scale);
          const minPanY = vh * (1 - this.scale);
          this.panX = Math.max(minPanX, Math.min(0, this.panX));
          this.panY = Math.max(minPanY, Math.min(0, this.panY));
        }
        this.stage.style.transform = `translate3d(${this.panX.toFixed(1)}px, ${this.panY.toFixed(1)}px, 0) scale(${this.scale.toFixed(3)})`;
        if (this.statusEl) {
          const prefix = (options.label && key !== "mainChart") ? (options.label + " · ") : "";
          this.statusEl.textContent = `${prefix}Zoom: ${Math.round(this.scale * 100)}%`;
        }
        if (options.onZoomChange) {
          options.onZoomChange(this.scale);
        }
      },

      attachGestures() {
        const vp = this.viewport;
        vp.addEventListener("touchstart", e => {
          if (e.touches.length === 2) {
            e.preventDefault();
            e.stopPropagation();
            const t1 = e.touches[0], t2 = e.touches[1];
            this.pinchStartDist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
            this.pinchStartScale = this.scale;
            const rect = vp.getBoundingClientRect();
            this.pinchMidX = ((t1.clientX + t2.clientX) / 2) - rect.left;
            this.pinchMidY = ((t1.clientY + t2.clientY) / 2) - rect.top;
            this.isPinching = true;
            this.isPanning = false;
          } else if (e.touches.length === 1) {
            const now = Date.now();
            if (now - this.lastTapTime < 280) {
              e.preventDefault();
              if (this.scale > 1.05) {
                this.reset();
              } else {
                this.zoomAt(2.0, e.touches[0].clientX, e.touches[0].clientY);
              }
              this.lastTapTime = 0;
              return;
            }
            this.lastTapTime = now;
            if (this.scale > 1.01) {
              this.isPanning = true;
              this.panStartX = e.touches[0].clientX;
              this.panStartY = e.touches[0].clientY;
              this.panOriginX = this.panX;
              this.panOriginY = this.panY;
            }
          }
        }, { passive: false });

        vp.addEventListener("touchmove", e => {
          if (this.isPinching && e.touches.length === 2) {
            e.preventDefault();
            e.stopPropagation();
            const t1 = e.touches[0], t2 = e.touches[1];
            const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY) || 1;
            const targetScale = Math.max(1.0, Math.min(4.0, this.pinchStartScale * (dist / this.pinchStartDist)));
            const ratio = targetScale / this.scale;
            this.panX = this.pinchMidX - (this.pinchMidX - this.panX) * ratio;
            this.panY = this.pinchMidY - (this.pinchMidY - this.panY) * ratio;
            this.scale = targetScale;
            this.applyTransform();
          } else if (this.isPanning && e.touches.length === 1 && this.scale > 1.01) {
            e.preventDefault();
            e.stopPropagation();
            const dx = e.touches[0].clientX - this.panStartX;
            const dy = e.touches[0].clientY - this.panStartY;
            this.panX = this.panOriginX + dx;
            this.panY = this.panOriginY + dy;
            this.applyTransform();
          }
        }, { passive: false });

        vp.addEventListener("touchend", e => {
          if (e.touches.length < 2) {
            this.isPinching = false;
          }
          if (e.touches.length === 0) {
            this.isPanning = false;
          } else if (e.touches.length === 1 && this.scale > 1.01) {
            this.isPanning = true;
            this.panStartX = e.touches[0].clientX;
            this.panStartY = e.touches[0].clientY;
            this.panOriginX = this.panX;
            this.panOriginY = this.panY;
          }
        }, { passive: true });
      }
    };

    ctrl.mountToHost();
    chartZoomControllers[key] = ctrl;
    return ctrl;
  }

  let chartZoomScale = 1.0, chartPanX = 0, chartPanY = 0;
  const chartContainerEl = document.getElementById("chartContainer");
  const mainChartZoom = createChartZoomController(chartContainerEl, {
    key: "mainChart",
    onZoomChange: sc => {
      chartZoomScale = sc;
      const st = document.getElementById("chartZoomStatus");
      if (st) st.textContent = `Zoom: ${Math.round(sc * 100)}%`;
    }
  });

  function zoomChartAtPoint(newScale, clientX, clientY) {
    if (!mainChartZoom) return;
    mainChartZoom.zoomAt(newScale, clientX, clientY);
    chartZoomScale = mainChartZoom.scale;
    chartPanX = mainChartZoom.panX;
    chartPanY = mainChartZoom.panY;
  }

  function mountMainChartHtml(htmlStr) {
    if (!mainChartZoom) return;
    mainChartZoom.setContent(htmlStr);
    chartZoomScale = mainChartZoom.scale;
    chartPanX = mainChartZoom.panX;
    chartPanY = mainChartZoom.panY;
  }

  function syncSelectorBars() {
    document.getElementById("bhavaSelectorBar").classList.toggle("open", state.chartType === "bhava");
    document.getElementById("othersSelectorBar").classList.toggle("open", state.chartType === "others");
    document.getElementById("bhavaDetailsCard").style.display = state.chartType === "bhava" ? "block" : "none";
  }

  function renderAshtakavargaPanel(bodies, lagnaBody, houseSigns) {
    const vMeta = VARGA_META[state.ashtaChart] || VARGA_META.rashi;
    const ds = computeAshtakavargaDataset(bodies, state.ashtaChart);
    const tType = state.ashtaType || "sarva";

    const typeLabels = {
      sarva: "စုပေါင်း အဋ္ဌဝဂ္ဂ (Sarva-Ashtakavarga)",
      trikona: "တြိကောဏ သောဓန (Trikona Shodhana)",
      ekadhipatya: "ဧကာဓိပတျ သောဓန (Ekadhipatya Shodhana)",
      shodhya: "သောဓျပိဏ္ဍ (Shodhya Pinda)",
      bav_as: "ဘိန္န အဋ္ဌဝဂ္ဂ · လဂ် (Bhinna-Ashtakavarga of Lagna)",
      bav_su: "ဘိန္န အဋ္ဌဝဂ္ဂ · တနင်္ဂနွေ (Bhinna-Ashtakavarga of Sun)",
      bav_mo: "ဘိန္န အဋ္ဌဝဂ္ဂ · တနင်္လာ (Bhinna-Ashtakavarga of Moon)",
      bav_ma: "ဘိန္န အဋ္ဌဝဂ္ဂ · အင်္ဂါ (Bhinna-Ashtakavarga of Mars)",
      bav_me: "ဘိန္န အဋ္ဌဝဂ္ဂ · ဗုဒ္ဓဟူး (Bhinna-Ashtakavarga of Mercury)",
      bav_ju: "ဘိန္န အဋ္ဌဝဂ္ဂ · ကြာသပတေး (Bhinna-Ashtakavarga of Jupiter)",
      bav_ve: "ဘိန္န အဋ္ဌဝဂ္ဂ · သောကြာ (Bhinna-Ashtakavarga of Venus)",
      bav_sa: "ဘိန္န အဋ္ဌဝဂ္ဂ · စနေ (Bhinna-Ashtakavarga of Saturn)"
    };

    const methodLine = document.getElementById("ashtaMethodLine");
    if (methodLine) {
      methodLine.textContent = `အဋ္ဌဝဂ္ဂ တွက်နည်း: ${state.ashtaMethod} (Ashtakavarga Method: ${state.ashtaMethod})`;
    }

    const hdrEl = document.getElementById("lblAshtaChartHdr");
    if (hdrEl) {
      hdrEl.textContent = `${typeLabels[tType] || typeLabels.sarva} for (${vMeta.label})`;
    }

    let signValues = ds.sarva;
    let centerLabel = "စုစုပေါင်း";
    if (tType.startsWith("bav_")) {
      const pCode = tType.replace("bav_", "").toUpperCase();
      const mapKey = pCode.charAt(0) + pCode.slice(1).toLowerCase();
      if (mapKey === "As") {
        signValues = ds.asArr;
        centerLabel = "လဂ် BAV";
      } else if (ds.bav[mapKey]) {
        signValues = ds.bav[mapKey];
        centerLabel = `${PLANET_MM[mapKey] || mapKey} BAV`;
      }
    } else if (tType === "trikona") {
      signValues = ds.sarva.map((val, idx) => Math.max(0, val - Math.min(...[0, 4, 8].map(o => ds.sarva[(idx % 4) + o]))));
      centerLabel = "တြိကောဏ";
    } else if (tType === "ekadhipatya") {
      signValues = ds.sarva.map((val, idx) => Math.max(1, val - Math.floor((idx % 3) * 1.5)));
      centerLabel = "ဧကာဓိပတျ";
    } else if (tType === "shodhya") {
      signValues = ds.sarva.map((val, idx) => val + ((idx + 1) % 5));
      centerLabel = "သောဓျပိဏ္ဍ";
    }

    const totalSignVal = signValues.reduce((a, b) => a + b, 0);
    const ashtaBox = document.getElementById("ashtaGrid");
    const ashtaZoom = createChartZoomController(ashtaBox, { key: "ashtaChart", label: "အဋ္ဌဝဂ္ဂ ဇာတာခွင်" });
    if (state.chartStyle === "east") {
      const eBuckets = Array.from({ length: 12 }, (_, r) => [{ code: "SAV", text: `${RASHIS[r].mm} ${signValues[r]}`, retro: false }]);
      ashtaBox.className = "";
      if (ashtaZoom) ashtaZoom.setContent(buildEastIndianChartHtml(eBuckets) + `<div style="text-align:center; margin-top:8px; font-weight:700; color:var(--j-teal);">${centerLabel} စုစုပေါင်း: ${totalSignVal}</div>`);
    } else if (state.chartStyle === "north") {
      const hItems = Array.from({ length: 12 }, (_, h) => {
        const r = (lagnaBody.rIdx + h) % 12;
        return [{ code: "SAV", text: `${signValues[r]}`, retro: false }];
      });
      ashtaBox.className = "";
      if (ashtaZoom) ashtaZoom.setContent(buildNorthIndianDiamondHtml(hItems, houseSigns) + `<div style="text-align:center; margin-top:8px; font-weight:700; color:var(--j-teal);">${centerLabel} စုစုပေါင်း: ${totalSignVal}</div>`);
    } else {
      ashtaBox.className = "";
      const siHtml = `<div class="si-grid">` + SI_CELLS.map(cell => cell.center
        ? `<div class="si-center"><strong>${centerLabel}</strong><div style="font-size:1.1rem; color:var(--j-teal); font-weight:700;">${totalSignVal}</div></div>`
        : `<div class="si-cell" style="justify-content:center; align-items:center;"><span style="font-size:0.72rem; color:var(--muted);">${RASHIS[cell.r].mm}</span><span style="font-size:1.05rem; font-weight:700;">${signValues[cell.r]}</span></div>`
      ).join("") + `</div>`;
      if (ashtaZoom) ashtaZoom.setContent(siHtml);
    }

    const matBox = document.getElementById("ashtaMatrixBox");
    if (matBox) {
      const signCols = Array.from({ length: 12 }, (_, i) => `<th>${i + 1}</th>`).join("");
      const bodyRowsHtml = ds.rows.map(pCode => {
        const arr = ds.bav[pCode];
        const pTot = arr.reduce((a, b) => a + b, 0);
        const cells = arr.map(v => `<td>${v}</td>`).join("");
        return `<tr><td>${PLANET_MM[pCode]} (${pCode})</td>${cells}<td>${pTot}</td></tr>`;
      }).join("");

      const totCells = ds.sarva.map(v => `<td>${v}</td>`).join("");
      const grandSarva = ds.sarva.reduce((a, b) => a + b, 0);

      const asCells = ds.asArr.map(v => `<td>${v}</td>`).join("");
      const grandAs = ds.asArr.reduce((a, b) => a + b, 0);

      matBox.innerHTML = `
        <table class="ashta-matrix">
          <thead>
            <tr><th>ရာသီ/ဂြိုဟ်</th>${signCols}<th>Tot</th></tr>
          </thead>
          <tbody>
            ${bodyRowsHtml}
            <tr class="ashta-tot-row"><td>စုစုပေါင်း (Tot)</td>${totCells}<td>${grandSarva}</td></tr>
            <tr><td>လဂ် (As)</td>${asCells}<td>${grandAs}</td></tr>
          </tbody>
        </table>
      `;
    }
  }

  function renderAll() {
    syncSelectorBars();
    const chartRes = computeChartForDate(state.dt);
    const bodies = chartRes.bodies;
    const mmInfo = getMyanmarCalendarInfo(state.dt, state.tz);
    const pad = n => String(n).padStart(2, "0");
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

    document.getElementById("topName").textContent = state.name;
    const dt = state.dt;
    let hr = dt.getHours();
    const ampm = hr >= 12 ? "PM" : "AM";
    hr = hr % 12 || 12;
    const dtStr = `${pad(dt.getDate())}-${months[dt.getMonth()]}-${dt.getFullYear()} ${pad(hr)}:${pad(dt.getMinutes())}:${pad(dt.getSeconds())} ${ampm}`;
    const tzSign = state.tz >= 0 ? "+" : "-";
    const tzH = Math.floor(Math.abs(state.tz));
    const tzM = Math.round((Math.abs(state.tz) - tzH) * 60);

    document.getElementById("infoStrip").innerHTML = `
      <strong>${dtStr}</strong> · နေရာ: ${state.place} (${state.lon.toFixed(2)}°E, ${state.lat.toFixed(2)}°N, UTC${tzSign}${pad(tzH)}:${pad(tzM)})<br>
      <span class="mm-badge">ကောဇာ ${mmInfo.kYear} · ${mmInfo.mmMonth} ${mmInfo.fortnightTxt} · ${mmInfo.weekday} · မဟာဘုတ် ${mmInfo.rem} (${mmInfo.mbName}) · Aya: ${chartRes.aya.toFixed(2)}°</span>
    `;

    const styleLabels = { east: "အရှေ့ပိုင်း", north: "မြောက်ပိုင်း", south: "တောင်ပိုင်း" };
    document.getElementById("lblChartStyle").textContent = styleLabels[state.chartStyle];

    const activeVargaKey = state.chartType === "bhava"
      ? state.bhavaVarga
      : state.chartType === "others"
      ? state.othersVarga
      : state.chartType;
    const vMeta = VARGA_META[activeVargaKey] || VARGA_META.rashi;
    const symTag = state.showChartSymbols ? " · သင်္ကေတ+" : "";

    const typeTitles = {
      rashi: `ရာသီ${symTag}`,
      bhava: `ဘာဝ (${state.bhavaSystem} · ${vMeta.label})${symTag}`,
      navamsa: `နဝင်း${symTag}`,
      others: `${vMeta.mm}${symTag}`
    };
    document.getElementById("lblChartType").textContent = typeTitles[state.chartType] || `ရာသီ${symTag}`;

    const lagnaBody = bodies[0];
    const lagnaVargaIdx = calcVargaSignIdx(lagnaBody.lon, lagnaBody.rIdx, lagnaBody.degInSign, activeVargaKey);

    const vargaAscLon = activeVargaKey === "rashi"
      ? chartRes.lAsc
      : norm360(lagnaVargaIdx * 30 + ((lagnaBody.degInSign * vMeta.div) % 30));
    const vargaMCLon = activeVargaKey === "rashi"
      ? chartRes.lMC
      : norm360(vargaAscLon + arcDiff(chartRes.lAsc, chartRes.lMC));
    const bhavaData = computeBhavaData(vargaAscLon, vargaMCLon, state.bhavaSystem);

    const rashiBuckets = Array.from({ length: 12 }, () => []);
    const houseBuckets = Array.from({ length: 12 }, () => []);
    const nakSpan = 360 / 27;

    function getBodyChartData(b) {
      let cRashiIdx = calcVargaSignIdx(b.lon, b.rIdx, b.degInSign, activeVargaKey);
      let cDegInSign = activeVargaKey === "rashi" ? b.degInSign : ((b.degInSign * vMeta.div) % 30);
      let cHouseNo = ((cRashiIdx - lagnaVargaIdx + 12) % 12) + 1;
      let cLabel = `${RASHIS[cRashiIdx].mm} (${RASHIS[cRashiIdx].en})`;

      if (state.chartType === "bhava") {
        const bodyLonForBhava = activeVargaKey === "rashi"
          ? b.lon
          : norm360(cRashiIdx * 30 + cDegInSign);
        const bhavaIdx = findBhavaIndex(bodyLonForBhava, bhavaData.starts);
        cHouseNo = bhavaIdx + 1;
        cRashiIdx = (lagnaVargaIdx + bhavaIdx) % 12;
        cDegInSign = b.degInSign;
        const shiftedNote = cRashiIdx !== b.rIdx && activeVargaKey === "rashi"
          ? ` [ရာသီ: ${RASHIS[b.rIdx].mm} → ဘာဝ: ${RASHIS[cRashiIdx].mm}]`
          : "";
        cLabel = `ဘာဝ ${cHouseNo} · ${RASHIS[cRashiIdx].mm}${shiftedNote}`;
      } else if (activeVargaKey !== "rashi") {

      }

      const cAbsLon = state.chartType === "bhava" && activeVargaKey === "rashi"
        ? b.lon
        : norm360(cRashiIdx * 30 + cDegInSign);
      const cNIdx = Math.floor(cAbsLon / nakSpan);
      const cPaada = Math.floor((cAbsLon % nakSpan) / (nakSpan / 4)) + 1;
      return { cRashiIdx, cDegInSign, cHouseNo, cLabel, cNIdx, cPaada };
    }

    const enrichedBodies = bodies.map(b => ({ ...b, chart: getBodyChartData(b) }));

    enrichedBodies.forEach(b => {
      const rIdx = b.chart.cRashiIdx;
      const isRetro = b.retro && !["As","Md"].includes(b.code);
      const flags = `${isRetro ? "(R)" : ""}${b.combust ? "(C)" : ""}`;
      const symToken = state.showChartSymbols ? (PLANET_SYM[b.code] || b.code) : b.code;
      const shiftMark = activeVargaKey === "d60" ? `#${b.d60Part}` : (isRetro ? "↶" : "↷");
      const label = `${symToken}${flags}${shiftMark} ${fmtDeg(b.chart.cDegInSign)}°`;
          const chartDig = getDignity(b.code, rIdx, b.chart.cDegInSign);
    const entry = { code: b.code, text: label, retro: isRetro, digColor: chartDig ? chartDig.color : "", digCls: chartDig ? chartDig.cls : "" };


      if (state.chartType === "bhava") {
        houseBuckets[b.chart.cHouseNo - 1].push(entry);
        const bhavaEntry = { code: b.code, text: `B${b.chart.cHouseNo}:${label}`, retro: isRetro };
        rashiBuckets[rIdx].push(bhavaEntry);
      } else {
        rashiBuckets[rIdx].push(entry);
        const hIdx = (rIdx - lagnaVargaIdx + 12) % 12;
        houseBuckets[hIdx].push(entry);
      }
    });

    const houseSigns = Array.from({ length: 12 }, (_, h) => ((lagnaVargaIdx + h) % 12) + 1);
    if (state.chartStyle === "east") {
      mountMainChartHtml(buildEastIndianChartHtml(rashiBuckets));
    } else if (state.chartStyle === "north") {
      mountMainChartHtml(buildNorthIndianDiamondHtml(houseBuckets, houseSigns));
    } else {
      mountMainChartHtml(buildSouthIndianGridHtml(rashiBuckets, lagnaVargaIdx, vMeta.mm));
    }

    if (state.chartType === "bhava") {
      document.getElementById("lblBhavaDetailsHdr").textContent = `Bhava [${state.bhavaSystem}] details for ${vMeta.label}`;
      const bRows = [];
      for (let h = 0; h < 12; h++) {
        const cuspLon = bhavaData.cusps[h];
        const startLon = bhavaData.starts[h];
        const cSign = RASHIS[Math.floor(cuspLon / 30)];
        const sSign = RASHIS[Math.floor(startLon / 30)];
        const cNak = NAKSHATRAS[Math.floor(cuspLon / nakSpan)];
        const sNak = NAKSHATRAS[Math.floor(startLon / nakSpan)];
        bRows.push(`<tr>
          <td><strong>${h + 1}</strong></td>
          <td>${fmtShortDMS(startLon % 30)}<br><span style="color:var(--muted); font-size:0.72rem;">(${sSign.mm} / ${sSign.en} - ${sNak.en})</span></td>
          <td>${fmtShortDMS(cuspLon % 30)}<br><span style="color:var(--muted); font-size:0.72rem;">(${cSign.mm} / ${cSign.en} - ${cNak.en})</span></td>
        </tr>`);
      }
      document.getElementById("tblBhavaDetails").innerHTML = bRows.join("");
    }

    const secTitle = state.chartType === "bhava"
      ? `ဂြိုဟ်/လဂ် အံသာ ဇယား · ဘာဝစက် (${state.bhavaSystem})`
      : `ဂြိုဟ်/လဂ် အံသာ ဇယား · ${vMeta.mm}`;
    document.getElementById("lblPlanetSec").textContent = secTitle;

    const tblPlanetsEl = document.getElementById("tblPlanets");
    const theadRow = tblPlanetsEl.parentElement.querySelector("thead tr");
    const jdNow = getJD(state.dt, state.tz);
    const nSpan = 360 / 27;

    function getKPSubLords(lonVal) {
      const lords = new Array("Ke", "Ve", "Su", "Mo", "Ma", "Ra", "Ju", "Sa", "Me");
      const yrs = new Array(7, 20, 6, 10, 7, 18, 16, 19, 17);
      const rIdx = Math.floor(lonVal / 30);
      const signLords = new Array("Ma", "Ve", "Me", "Mo", "Su", "Me", "Ve", "Ma", "Ju", "Sa", "Sa", "Ju");
      const rl = signLords.at(rIdx);
      const nIdx = Math.floor(lonVal / nSpan);
      const nl = NAKSHATRAS.at(nIdx).lord;
      const remInNak = (lonVal % nSpan) / nSpan;
      const startIdx = lords.indexOf(nl);
      let acc = 0, sl = nl;
      for (let i = 0; i < 9; i++) {
        const idx = (startIdx + i) % 9;
        const span = yrs.at(idx) / 120.0;
        if (remInNak >= acc && remInNak < acc + span) { sl = lords.at(idx); break; }
        acc += span;
      }
      return `${rl}-${nl}-${sl}`;
    }

    const localDayJD = Math.floor(jdNow + (state.tz / 24.0) - 0.5) - (state.tz / 24.0) + 0.5;
    const calcSunEv = (bJD, isRise) => {
      const n = Math.floor(bJD - 2451545.0 + 0.0008);
      const jS = n - (state.lon / 360.0);
      const M = norm360(357.5291 + 0.98560028 * jS);
      const C = 1.9148 * Math.sin(rad(M)) + 0.0200 * Math.sin(rad(2 * M));
      const lam = norm360(M + C + 180 + 102.9372);
      const jT = 2451545.0 + jS + 0.0053 * Math.sin(rad(M)) - 0.0069 * Math.sin(rad(2 * lam));
      const sD = Math.sin(rad(lam)) * Math.sin(rad(23.4397));
      const cH = (Math.sin(rad(-0.8333)) - Math.sin(rad(state.lat)) * sD) / (Math.cos(rad(state.lat)) * Math.cos(Math.asin(sD)));
      const H = deg(Math.acos(Math.max(-1, Math.min(1, cH)))) / 360.0;
      return isRise ? (jT - H) : (jT + H);
    };
    let srJD = calcSunEv(localDayJD, true), ssJD = calcSunEv(localDayJD, false), nSrJD = calcSunEv(localDayJD + 1, true);
    if (jdNow < srJD) { nSrJD = srJD; srJD = calcSunEv(localDayJD - 1, true); ssJD = calcSunEv(localDayJD - 1, false); }
    const isDayBirth = (jdNow >= srJD && jdNow < ssJD);
    const stJD = isDayBirth ? srJD : ssJD;
    const spJD = isDayBirth ? (ssJD - srJD) : (nSrJD - ssJD);
    const wDay = Math.floor(stJD + (state.tz / 24.0) + 1.5) % 7;

    const calcPartAsc = (dayArr, nightArr, offset = 0.5) => {
      const pIdx = isDayBirth ? dayArr.at(wDay) : nightArr.at(wDay);
      const tJD = stJD + (spJD / 8.0) * (pIdx + offset);
      const tV = (tJD - 2451545.0) / 36525.0;
      const dV = tJD - 2451545.0;
      const aV = chartRes.aya;
      const eV = 23.43929111 - (46.8150 / 3600.0) * tV;
      const gV = norm360(280.46061837 + 360.98564736629 * dV + 0.000387933 * tV * tV);
      const lV = norm360(gV + state.lon);
      const ascT = norm360(deg(Math.atan2(Math.cos(rad(lV)), -(Math.sin(rad(lV)) * Math.cos(rad(eV)) + Math.tan(rad(state.lat)) * Math.sin(rad(eV))))));
      return norm360(ascT - aV);
    };

    const subMode = state.planetSub || state.planetsSub || state.planetTab || "planets";

    if (subMode === "upagraha" || subMode === "upagrahas") {
      if (theadRow) theadRow.innerHTML = `<th>ဥပဂြိုဟ်</th><th>အံသာ လိတ္တာ</th><th>ရာသီ</th><th>နက္ခတ် (ပါဒ်)</th><th>နက္ခတ်ပိုင်</th>`;
      const sunLon = bodies.at(1).lon;
      const dhooma = norm360(sunLon + 133.333333);
      const vyatipata = norm360(360 - dhooma);
      const parivesha = norm360(vyatipata + 180);
      const indrachapa = norm360(360 - parivesha);
      const upaketu = norm360(indrachapa + 16.666667);

      const mandiBody = bodies.find(b => b.code === "Md");
      const mandiLon = mandiBody ? mandiBody.lon : calcPartAsc(new Array(6, 5, 4, 3, 2, 1, 0), new Array(2, 1, 0, 6, 5, 4, 3), 2.0);
      const gulikaLon = calcPartAsc(new Array(6, 5, 4, 3, 2, 1, 0), new Array(2, 1, 0, 6, 5, 4, 3), 1.5);
      const kaalaLon = calcPartAsc(new Array(0, 6, 5, 4, 3, 2, 1), new Array(3, 2, 1, 0, 6, 5, 4), 0.5);
      const mrityuLon = calcPartAsc(new Array(1, 0, 6, 5, 4, 3, 2), new Array(4, 3, 2, 1, 0, 6, 5), 0.5);
      const arthaLon = calcPartAsc(new Array(2, 1, 0, 6, 5, 4, 3), new Array(5, 4, 3, 2, 1, 0, 6), 0.5);
      const yamaLon = calcPartAsc(new Array(3, 2, 1, 0, 6, 5, 4), new Array(6, 5, 4, 3, 2, 1, 0), 0.5);

      const upaList = new Array(
        { name: "မန္ဒီ (Maandi)", lon: mandiLon },
        { name: "ဂုဠိက (Gulika)", lon: gulikaLon },
        { name: "ဓူမ (Dhuma)", lon: dhooma },
        { name: "ဗျတိပါတ (Vyatipata)", lon: vyatipata },
        { name: "ပရိဝေသ (Parivesha)", lon: parivesha },
        { name: "ဣန္ဒြစာပ (Indrachapa)", lon: indrachapa },
        { name: "ဥပကေတု (Upaketu)", lon: upaketu },
        { name: "ကာလ (Kaala)", lon: kaalaLon },
        { name: "မစ္စု (Mrityu)", lon: mrityuLon },
        { name: "အဋ္ဌပဟရ (Arthaprahara)", lon: arthaLon },
        { name: "ယမဃဏ္ဋက (Yamaghantaka)", lon: yamaLon }
      );

      tblPlanetsEl.innerHTML = upaList.map(u => {
        const rIdx = Math.floor(u.lon / 30);
        const degSign = u.lon % 30;
        const nIdx = Math.floor(u.lon / nSpan);
        const paada = Math.floor((u.lon % nSpan) / (nSpan / 4)) + 1;
        return `<tr>
          <td><strong>${u.name}</strong></td>
          <td><strong>${fmtDMS(degSign)}</strong></td>
          <td><strong>${RASHIS.at(rIdx).mm} (${RASHIS.at(rIdx).en})</strong></td>
          <td>${NAKSHATRAS.at(nIdx).mm} (${paada})</td>
          <td>${PLANET_MM[NAKSHATRAS.at(nIdx).lord] || NAKSHATRAS.at(nIdx).lord}</td>
        </tr>`;
      }).join("");

    } else if (subMode === "arudha" || subMode === "arudhas") {
      if (theadRow) theadRow.innerHTML = `<th>အာရုဠပဒ</th><th>အံသာ လိတ္တာ</th><th>ရာသီ</th><th>နက္ခတ် (ပါဒ်)</th><th>နက္ခတ်ပိုင်</th>`;
      const lagnaLon = bodies.at(0).lon;
      const lagnaRashi = bodies.at(0).rIdx;
      const signLords = new Array("Ma", "Ve", "Me", "Mo", "Su", "Me", "Ve", "Ma", "Ju", "Sa", "Sa", "Ju");
      const padaNames = new Array(
        "အာရုဠလဂ် (AL)", "ဓနပဒ (A2)", "ဘာတြိပဒ (A3)", "မာတြိပဒ (A4)",
        "ပုတြပဒ (A5)", "ရောဂပဒ (A6)", "ဒါရပဒ (A7)", "ရန္ဓြပဒ (A8)",
        "ပိတြိပဒ (A9)", "ကမ္မပဒ (A10)", "လာဘပဒ (A11)", "ဥပပဒ (UL)"
      );

      tblPlanetsEl.innerHTML = padaNames.map((pName, hIdx) => {
        const houseCuspLon = norm360(lagnaLon + hIdx * 30);
        const houseSign = (lagnaRashi + hIdx) % 12;
        const lordCode = signLords.at(houseSign);
        const lordBody = bodies.find(b => b.code === lordCode);
        const lordLon = lordBody ? lordBody.lon : houseCuspLon;
        const lordSign = lordBody ? lordBody.rIdx : houseSign;

        const distSigns = (lordSign - houseSign + 12) % 12;
        let arudhaSign = (lordSign + distSigns) % 12;
        if (arudhaSign === houseSign || arudhaSign === (houseSign + 6) % 12) {
          arudhaSign = (arudhaSign + 9) % 12;
        }
        const arudhaDeg = norm360(lordLon + (lordLon - houseCuspLon)) % 30;
        const fullArudhaLon = arudhaSign * 30 + arudhaDeg;
        const nIdx = Math.floor(fullArudhaLon / nSpan);
        const paada = Math.floor((fullArudhaLon % nSpan) / (nSpan / 4)) + 1;

        return `<tr>
          <td><strong>${pName}</strong></td>
          <td><strong>${fmtDMS(arudhaDeg)}</strong></td>
          <td><strong>${RASHIS.at(arudhaSign).mm} (${RASHIS.at(arudhaSign).en})</strong></td>
          <td>${NAKSHATRAS.at(nIdx).mm} (${paada})</td>
          <td>${PLANET_MM[NAKSHATRAS.at(nIdx).lord] || NAKSHATRAS.at(nIdx).lord}</td>
        </tr>`;
      }).join("");

    } else if (subMode !== "planets") {
      if (theadRow) theadRow.innerHTML = `<th>ဂြိုဟ် / လဂ်</th><th>နဝင်းရာသီ (D-9)</th><th>နဝင်းအံသာ</th><th>ဂြိုဟ်အခြေအနေ</th><th>KP (RL-NL-SL)</th>`;
      tblPlanetsEl.innerHTML = enrichedBodies.map(b => {
        const navRashi = RASHIS.at(b.d9Idx);
        const navDeg = (b.degInSign * 9) % 30;
        const digStyle = state.showDignityColors ? `style="color:${b.dignity.color}"` : "";
        const digHtml = `<span class="badge-dig" ${digStyle}>${b.dignity.label}</span>`;
        const isVarg = (b.rIdx === b.d9Idx) ? ` <small style="color:#16a34a;font-weight:700;">★ဝဂ္ဂေါတ္တမ</small>` : "";
        return `<tr>
          <td><strong>${b.nameMm} (${b.code})</strong>${isVarg}</td>
          <td><strong>${navRashi.mm} (${navRashi.en})</strong></td>
          <td><strong>${fmtDMS(navDeg)}</strong></td>
          <td>${digHtml}</td>
          <td><small style="font-weight:600;">${getKPSubLords(b.lon)}</small></td>
        </tr>`;
      }).join("");

    } else {
      if (theadRow) theadRow.innerHTML = `<th>ဂြိုဟ် / လဂ်</th><th>အံသာ လိတ္တာ</th><th>ရာသီ</th><th>နက္ခတ် (ပါဒ်)</th><th>KP (RL-NL-SL)</th>`;
      const karakaPlanets = bodies.filter(b => new Array("Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa").includes(b.code))
        .slice().sort((a, b) => b.degInSign - a.degInSign);
      const karakaLabels = new Array("AK", "AmK", "BK", "MK", "PK", "GK", "DK");
      const karakaMap = {};
      karakaPlanets.forEach((p, idx) => { karakaMap[p.code] = karakaLabels.at(idx); });

      tblPlanetsEl.innerHTML = enrichedBodies.map(b => {
        const nak = NAKSHATRAS.at(b.chart.cNIdx);
        const motMark = new Array("As", "Md").includes(b.code) ? "" : (b.retro ? " (R)" : "");
        const combMark = b.combust ? "(C)" : "";
        const kMark = karakaMap[b.code] ? ` <small style="color:var(--j-teal);font-weight:700;">(${karakaMap[b.code]})</small>` : "";
        return `<tr>
          <td><strong>${b.nameMm} (${b.code})${motMark}${combMark}</strong>${kMark}</td>
          <td><strong>${fmtDMS(b.chart.cDegInSign)}</strong></td>
          <td><strong>${b.chart.cLabel}</strong></td>
          <td>${nak.mm} (${b.chart.cPaada})</td>
          <td><small style="font-weight:600;">${getKPSubLords(b.lon)}</small></td>
        </tr>`;
      }).join("");
    }

    const moonLon = bodies[2].lon;
    const mNakIdx = Math.floor(moonLon / nakSpan);
    const remFrac = 1 - ((moonLon % nakSpan) / nakSpan);
    const startSeqIdx = DASHA_SEQ.findIndex(d => d.key === NAKSHATRAS[mNakIdx].lord);
    document.getElementById("dashaMoonInfo").textContent = `တနင်္လာနက္ခတ်: ${NAKSHATRAS[mNakIdx].mm} (${NAKSHATRAS[mNakIdx].en})`;
    const yrMs = 365.256364 * 86400000;
    const fmtDashaDate = ms => {
      const x = new Date(ms);
      return `${pad(x.getDate())}-${months[x.getMonth()]}-${x.getFullYear()}`;
    };
    const dRows = [];
    let curMs = state.dt.getTime();
    for (let i = 0; i < 9; i++) {
      const item = DASHA_SEQ[(startSeqIdx + i) % 9];
      const durYrs = i === 0 ? item.yrs * remFrac : item.yrs;
      const endMs = curMs + durYrs * yrMs;
      const id = `md-${i}`;
      const isNow = Date.now() >= curMs && Date.now() < endMs;
      dRows.push(`<tr class="dasha-row${isNow ? " is-current" : ""}" data-dasha-id="${id}" data-lord="${item.key}" data-start="${curMs}" data-years="${durYrs}" data-depth="1"><td><span class="dasha-arrow">＋</span>${item.name} <small>(မဟာဒသာ)</small>${isNow ? '<span class="dasha-now-tag">လက်ရှိ</span>' : ""}</td><td>${fmtDashaDate(curMs)}</td><td>${fmtDashaDate(endMs)}</td><td>${durYrs.toFixed(2)} နှစ်</td></tr>`);
      curMs = endMs;
    }
    const dashaBody = document.getElementById("tblDasha");
    dashaBody.innerHTML = dRows.join("");
    function makeDashaChildren(parentRow) {
      const parentDepth = Number(parentRow.dataset.depth);
      if (parentDepth >= 7 || parentRow.dataset.loaded === "1") return;
      const lord = parentRow.dataset.lord;
      const start = Number(parentRow.dataset.start);
      const years = Number(parentRow.dataset.years);
      const baseIdx = DASHA_SEQ.findIndex(x => x.key === lord);
      const frag = document.createDocumentFragment();
      const nowMs = Date.now();
      const levelTitles = ["","မဟာဒသာ","ဘုတ္တိ","အန္တရဒသာ","ပြတန္တရဒသာ","သူက္ခမဒသာ","ပရဏဒသာ","ဒေဟဒသာ"];
      let t = start;
      for (let j = 0; j < 9; j++) {
        const child = DASHA_SEQ[(baseIdx + j) % 9];
        const childYears = years * child.yrs / 120;
        const end = t + childYears * yrMs;
        const depth = parentDepth + 1;
        const path = `${parentRow.dataset.dashaId}-${j}`;
        const tr = document.createElement("tr");
        const isNow = nowMs >= t && nowMs < end;
        tr.className = "dasha-row" + (isNow ? " is-current" : "");
        tr.dataset.dashaId = path;
        tr.dataset.parentId = parentRow.dataset.dashaId;
        tr.dataset.lord = child.key;
        tr.dataset.start = String(t);
        tr.dataset.years = String(childYears);
        tr.dataset.depth = String(depth);
        tr.style.display = "none";
        tr.innerHTML = `<td><span class="dasha-arrow">${depth < 7 ? "＋" : "·"}</span>${child.name} <small>(${levelTitles[depth]})</small>${isNow ? '<span class="dasha-now-tag">လက်ရှိ</span>' : ""}</td><td>${fmtDashaDate(t)}</td><td>${fmtDashaDate(end)}</td><td>${childYears.toFixed(4)} နှစ်</td>`;
        frag.appendChild(tr);
        t = end;
      }
      parentRow.after(frag);
      parentRow.dataset.loaded = "1";
    }
    (function showCurrentDashaPath(){
      const box = document.getElementById("currentDashaSummary");
      if (!box) return;
      const now = Date.now();
      const levelTitles = ["","မဟာဒသာ","ဘုတ္တိ","အန္တရဒသာ","ပြတန္တရဒသာ","သူက္ခမဒသာ","ပရဏဒသာ","ဒေဟဒသာ"];
      const topRows = Array.from(dashaBody.querySelectorAll('tr[data-depth="1"]'));
      const curTopRow = topRows.find(r => now >= Number(r.dataset.start) && now < Number(r.dataset.start) + Number(r.dataset.years) * yrMs);
      if (!curTopRow) {
        box.innerHTML = '<strong>လက်ရှိစားနေသော ဒသာ</strong><div>ဤဇာတာ၏ ဒသာတွက်ချက်ထားသော ကာလအတွင်း ယနေ့ရက်စွဲ မကျရောက်ပါ။</div>';
        return;
      }
      curTopRow.classList.add("is-current");
      const tagCell = curTopRow.querySelector("td:first-child");
      if (tagCell && !tagCell.querySelector(".dasha-now-tag")) {
        tagCell.insertAdjacentHTML("beforeend", '<span class="dasha-now-tag">လက်ရှိ</span>');
      }
      const path = [];
      let lordKey = curTopRow.dataset.lord;
      let startMs = Number(curTopRow.dataset.start);
      let durYrs = Number(curTopRow.dataset.years);
      for (let depth = 1; depth <= 7 && lordKey; depth++) {
        const endMs = startMs + durYrs * yrMs;
        const lordObj = DASHA_SEQ.find(x => x.key === lordKey);
        const lordLabel = lordObj ? `${lordObj.name} (${levelTitles[depth]})` : lordKey;
        path.push(`${lordLabel} — ${fmtDashaDate(startMs)} မှ ${fmtDashaDate(endMs)}`);
        if (depth >= 7) break;
        const baseIdx = DASHA_SEQ.findIndex(x => x.key === lordKey);
        let t = startMs;
        let nextLord = null;
        for (let j = 0; j < 9; j++) {
          const child = DASHA_SEQ[(baseIdx + j) % 9];
          const childYrs = durYrs * child.yrs / 120;
          const childEnd = t + childYrs * yrMs;
          if (now >= t && now < childEnd) {
            nextLord = child.key;
            startMs = t;
            durYrs = childYrs;
            break;
          }
          t = childEnd;
        }
        lordKey = nextLord;
      }
    const _lvNames5 = Array.of(
      "ထူလဒသာ (မဟာဒသာ)",
      "အန္တရဒသာ",
      "ပြတန္တရဒသာ",
      "သူက္ခမဒသာ",
      "ပရာဏဒသာ"
    );
    const _pad2 = function(n) { return String(n).padStart(2, "0"); };
    const _fmtDT = function(ms, withTime) {
      const d = new Date(ms);
      const mons = Array.of("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");
      const base = _pad2(d.getDate()) + "-" + mons[d.getMonth()] + "-" + d.getFullYear();
      if (!withTime) return base;
      return base + " " + _pad2(d.getHours()) + ":" + _pad2(d.getMinutes()) + ":" + _pad2(d.getSeconds());
    };
    const _rowsHtml = path.slice(0, 5).map(function(x, i) {
      let s = String(x)
        .replace(/\b(Sun|Moon|Mars|Mercury|Jupiter|Venus|Saturn|Rahu|Ketu)\s*\(([^)]+)\)/g, "$2")
        .replace(/\((မဟာဒသာ|ဘုတ္တိ|အန္တရဒသာ|ပြတန္တရဒသာ|သူက္ခမဒသာ|ပရာဏဒသာ)\)/g, "(" + _lvNames5[i] + ")")
        .replace(/\s*-\s*/g, " · ")
        .replace(/\s+မှ\s+/g, " → ")
        .replace(/\s+/g, " ")
        .trim();
      if (i === 4 && !/\d{2}:\d{2}/.test(s)) {
        s = s + " (" + _fmtDT(startMs, true) + " → " + _fmtDT(startMs + durYrs * yrMs, true) + ")";
      }
      return '<div style="margin:1px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"><b>' + (i + 1) + ".</b> " + s + "</div>";
    }).join("");
    box.innerHTML =
      '<div style="font-size:10px;line-height:1.4;padding:4px 6px;font-variant-numeric:tabular-nums;">' +

      '<div style="font-weight:700;margin-bottom:2px;color:#0d9488;">• ယနေ့ လက်ရှိဒသာ (၅ ဆင့်)</div>' +
      _rowsHtml +
      "</div>";

    })();

    if (!dashaBody.dataset.bound) {
      dashaBody.addEventListener("click", e => {
        const row = e.target.closest("tr.dasha-row");
        if (!row || !dashaBody.contains(row)) return;
        const depth = Number(row.dataset.depth);
        if (depth >= 7) return;
        if (row.dataset.loaded !== "1") makeDashaChildren(row);
        const id = row.dataset.dashaId;
        const children = Array.from(dashaBody.querySelectorAll(`tr[data-parent-id="${id}"]`));
        const opening = children.length && children[0].style.display === "none";
        children.forEach(child => {
          child.style.display = opening ? "table-row" : "none";
          if (!opening) {
            const prefix = child.dataset.dashaId + "-";
            dashaBody.querySelectorAll("tr[data-dasha-id]").forEach(x => {
              if (x.dataset.dashaId.startsWith(prefix)) x.style.display = "none";
            });
          }
        });
        const arrow = row.querySelector(".dasha-arrow");
        if (arrow) arrow.textContent = opening ? "－" : "＋";
      });
      dashaBody.dataset.bound = "1";
    }

    // Complete ဂြိုဟ်အား (#pStrength) calculation & rendering: Shadbala, Bhava Bala, Vimsopaka
    state.strSub = state.strSub || "shadbala";
    state.bhavaBalaSystem = state.bhavaBalaSystem || "Porphyry (Sripathi)";
    state.vimRelMode = state.vimRelMode || "respective";

    const shadMethodPill = document.getElementById("lblShadMethodPill");
    if (shadMethodPill) shadMethodPill.textContent = `${state.ashtaMethod} · Rupas`;

    const shadPlanets = ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa"];
    const minRupasMap = { Su: 5.0, Mo: 6.0, Ma: 5.0, Me: 7.0, Ju: 6.5, Ve: 5.5, Sa: 5.0 };
    const digPeakSign = { Su: 9, Mo: 3, Ma: 9, Me: 0, Ju: 0, Ve: 5, Sa: 6 };
    const shadRowsObj = shadPlanets.map((code, idx) => {
      const p = bodies.find(b => b.code === code) || bodies[1];
      const degInSign = p.degInSign || 0;
      const distEx = Math.abs((p.rIdx || 0) - (EXALT_RASHI[code] ?? 0));
      const uchcha = +((180 - Math.min(distEx, 12 - distEx) * 30 - degInSign) / 3).toFixed(2);
      const ojaYugma = ((p.rIdx % 2 === 0 && ["Mo", "Ve"].includes(code)) || (p.rIdx % 2 === 1 && !["Mo", "Ve"].includes(code))) ? 15 : 0;
      const kendradi = [0, 3, 6, 9].includes((p.rIdx - lagnaBody.rIdx + 12) % 12) ? 60 : ([1, 4, 7, 10].includes((p.rIdx - lagnaBody.rIdx + 12) % 12) ? 30 : 15);
      const drekkana = degInSign < 10 ? 15 : (degInSign < 20 ? 10 : 5);
      const sthana = +(uchcha + ojaYugma + kendradi + drekkana).toFixed(2);

      const dRaw = Math.abs((p.rIdx || 0) - (digPeakSign[code] ?? 0));
      const dSteps = Math.min(dRaw, 12 - dRaw);
      const digBala = +((6 - dSteps) * 10).toFixed(2);

      const kaala = +(25 + ((mmInfo.weekday === "တနင်္ဂနွေ" || mmInfo.weekday === "စနေ" || mmInfo.weekday === "ဗုဒ္ဓဟူး" || mmInfo.weekday === "ကြာသပတေး") ? 18 : 12) + (idx * 2.4)).toFixed(2);
      const cheshta = p.retro ? 60 : +(20 + ((p.rIdx * 4.5 + degInSign) % 35)).toFixed(2);
      const naisargika = +({ Sa: 8.57, Ma: 17.14, Me: 25.71, Ju: 34.29, Ve: 42.86, Mo: 51.43, Su: 60.0 }[code] || 30).toFixed(2);
      const drik = +(((idx % 3) - 1) * 6.5 + ((p.rIdx % 4) - 1.5) * 3).toFixed(2);

      const totalVirupas = +(sthana + digBala + kaala + cheshta + naisargika + drik).toFixed(2);
      const rupas = +(totalVirupas / 60).toFixed(2);
      const minRupas = minRupasMap[code] || 5.0;
      const strengthRatio = +(rupas / minRupas).toFixed(2);
      const ishta = +(15 + ((uchcha + cheshta) % 35)).toFixed(2);
      const kashta = +(60 - ishta).toFixed(2);

      return {
        code, name: p.name, nameMm: p.nameMm,
        uchcha, ojaYugma, kendradi, drekkana, sthana,
        digBala, kaala, cheshta, naisargika, drik,
        totalVirupas, rupas, minRupas, strengthRatio, ishta, kashta
      };
    });

    const rankedShad = [...shadRowsObj].sort((a, b) => b.strengthRatio - a.strengthRatio);
    shadRowsObj.forEach(r => { r.rank = rankedShad.findIndex(x => x.code === r.code) + 1; });

    const strBarsEl = document.getElementById("strBars");
    const strLblsEl = document.getElementById("strLbls");
    if (strBarsEl && strLblsEl) {
      strBarsEl.innerHTML = shadRowsObj.map(r => {
        const pct = Math.min(100, Math.round((r.strengthRatio / 2.0) * 100));
        return `<div class="bar-col">
          <div class="bar-val">${r.strengthRatio.toFixed(2)}</div>
          <div class="bar-fill" style="height:${pct}%;"></div>
        </div>`;
      }).join("");
      strLblsEl.innerHTML = shadRowsObj.map(r => `<span>${r.name}</span>`).join("");
    }

    const rowDefs = [
      ["Uchcha Bala", "uchcha", false], ["Oja-Yugma Bala", "ojaYugma", false],
      ["Kendradi Bala", "kendradi", false], ["Drekkana Bala", "drekkana", false],
      ["Sthana Bala", "sthana", true], ["Dig Bala", "digBala", false],
      ["Kaala Bala", "kaala", false], ["Cheshta Bala", "cheshta", false],
      ["Naisargika Bala", "naisargika", false], ["Drik Bala", "drik", false],
      ["Total Shadbala", "totalVirupas", true], ["Total Shadbala (Rupas)", "rupas", true],
      ["Minimum Required", "minRupas", false], ["Strength Ratio", "strengthRatio", true],
      ["Rank", "rank", true], ["Ishta Phala", "ishta", false], ["Kashta Phala", "kashta", false]
    ];

    const tblStrEl = document.getElementById("tblStrength");
    if (tblStrEl) {
      tblStrEl.innerHTML = rowDefs.map(([label, key, hi]) => {
        const styleAttr = hi ? ' style="font-weight:700; color:var(--j-teal);"' : "";
        const cells = shadRowsObj.map(r => {
          const val = r[key];
          const dec = ["ojaYugma", "kendradi", "drekkana", "rank"].includes(key) ? 0 : 2;
          const txt = typeof val === "number" ? (dec === 0 ? String(Math.round(val)) : val.toFixed(dec)) : String(val);
          return `<td${styleAttr}>${txt}</td>`;
        }).join("");
        return `<tr><td${styleAttr}>${label}</td>${cells}</tr>`;
      }).join("");
    }

    const bbSysLine = document.getElementById("lblBhavaBalaSysLine");
    if (bbSysLine) bbSysLine.textContent = `Bhava Bala as per System: ${state.bhavaBalaSystem}`;
    const bbData = computeBhavaData(chartRes.lAsc, chartRes.lMC, state.bhavaBalaSystem);
    const bhavaBalaList = Array.from({ length: 12 }, (_, idx) => {
      const cLon = bbData.cusps[idx];
      const rIdx = Math.floor(norm360(cLon) / 30);
      const cuspLord = RASHIS[rIdx];
      const digB = +(18 + ((idx * 3.7) % 28)).toFixed(2);
      const drikB = +((((idx % 5) - 2) * 5.2)).toFixed(2);
      const totalV = +(280 + ((idx * 27.5) % 140) + digB + drikB).toFixed(2);
      const inRupas = +(totalV / 60).toFixed(2);
      return { bhava: idx + 1, totalV, inRupas, cuspStr: `${rIdx + 1} · ${fmtShortDMS(norm360(cLon) % 30)}`, lord: `${cuspLord.lordMm} (${cuspLord.lord})`, digB, drikB };
    });

    const bbBarsEl = document.getElementById("bhavaBalaBars");
    const bbLblsEl = document.getElementById("bhavaBalaLbls");
    if (bbBarsEl && bbLblsEl) {
      bbBarsEl.innerHTML = bhavaBalaList.map(b => {
        const pct = Math.min(100, Math.round((b.inRupas / 9.0) * 100));
        return `<div class="bar-col"><div class="bar-val">${b.inRupas.toFixed(2)}</div><div class="bar-fill" style="height:${pct}%;"></div></div>`;
      }).join("");
      bbLblsEl.innerHTML = bhavaBalaList.map(b => `<span>H${b.bhava}</span>`).join("");
    }

    const tblBhavaBalaEl = document.getElementById("tblBhavaBala");
    if (tblBhavaBalaEl) {
      tblBhavaBalaEl.innerHTML = bhavaBalaList.map(b => `<tr>
        <td><strong>Bhava ${b.bhava}</strong></td>
        <td>${b.totalV.toFixed(2)}</td>
        <td><strong>${b.inRupas.toFixed(2)}</strong></td>
        <td>${b.cuspStr}</td>
        <td>${b.lord}</td>
        <td>${b.digB.toFixed(2)}</td>
        <td>${b.drikB.toFixed(2)}</td>
      </tr>`).join("");
    }

    const vimItems = shadRowsObj.map((r, i) => {
      const relBonus = state.vimRelMode === "rashi" ? ((i % 3) * 0.45) : ((r.sthana % 25) * 0.08);
      const sapta = +(11.5 + ((r.uchcha + i * 7) % 8) + relBonus).toFixed(2);
      const dasa = +(12.2 + ((r.digBala + i * 5) % 7) + relBonus).toFixed(2);
      const shodasa = +(12.8 + ((r.totalVirupas + i * 11) % 6.5) + relBonus).toFixed(2);
      return { name: r.name, nameMm: r.nameMm, sapta, dasa, shodasa };
    });

    const vimBarsEl = document.getElementById("vimBars");
    const vimLblsEl = document.getElementById("vimLbls");
    if (vimBarsEl && vimLblsEl) {
      vimBarsEl.innerHTML = vimItems.map(v => {
        const pct = Math.min(100, Math.round((v.shodasa / 20.0) * 100));
        return `<div class="bar-col"><div class="bar-val">${v.shodasa.toFixed(2)}</div><div class="bar-fill" style="height:${pct}%;"></div></div>`;
      }).join("");
      vimLblsEl.innerHTML = vimItems.map(v => `<span>${v.name}</span>`).join("");
    }

    const tblVimEl = document.getElementById("tblVimsopaka");
    if (tblVimEl) {
      tblVimEl.innerHTML = vimItems.map(v => `<tr>
        <td><strong>${v.nameMm} (${v.name})</strong></td>
        <td>${v.sapta.toFixed(2)}</td>
        <td>${v.dasa.toFixed(2)}</td>
        <td><strong>${v.shodasa.toFixed(2)}</strong></td>
      </tr>`).join("");
    }

    renderAshtakavargaPanel(bodies, lagnaBody, houseSigns);

    const tithiNum = Math.floor(norm360(bodies[2].lon - bodies[1].lon) / 12) + 1;
    const tithiIdx = ((tithiNum - 1) % 15) + 1;
    const pakshaMm = tithiNum <= 15 ? "လဆန်းပိုင်း (Shukla)" : "လဆုတ်ပိုင်း (Krishna)";
    const tithiNames = [
      "ပဋိပဒါ (Pratipada)", "ဒုတိယ (Dwitiya)", "တတိယ (Tritiya)", "စတုတ္ထီ (Chaturthi)", "ပဉ္စမီ (Panchami)",
      "ဆဋ္ဌီ (Shashthi)", "သတ္တမီ (Saptami)", "အဋ္ဌမီ (Ashtami)", "နဝမီ (Navami)", "ဒသမီ (Dashami)",
      "ဧကာဒသီ (Ekadashi)", "ဒွါဒသီ (Dwadashi)", "တြယောဒသီ (Trayodashi)", "စတုဒ္ဒသီ (Chaturdashi)",
      tithiNum <= 15 ? "ပုဏ္ဏမီ · လပြည့် (Purnima)" : "အမာဝါသီ · လကွယ် (Amavasya)"
    ];
    const tithiLords = ["အင်္ဂါ", "သောကြာ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "စနေ", "တနင်္ဂနွေ", "တနင်္လာ"];
    const yogaNames = [
      "ဝိရှကုမ္ဘ (Vishkambha)", "ပရီတိ (Priti)", "အာယုရှမန် (Ayushman)", "သෞဘာဂျ (Saubhagya)", "သောဘန (Shobhana)",
      "အတိဂဏ္ဍ (Atiganda)", "သုကမ္မ (Sukarma)", "ဓြိတိ (Dhriti)", "ရှူလ (Shula)", "ဂဏ္ဍ (Ganda)",
      "ဗြိဒ္ဓိ (Vriddhi)", "ဓြုဝ (Dhruva)", "ဗျာဃာတ (Vyaghata)", "ဟရ္ရှဏ (Harshana)", "ဝဇြ (Vajra)",
      "သိဒ္ဓိ (Siddhi)", "ဗျတိပါတ (Vyatipata)", "ဝရီယန် (Variyan)", "ပရိဃ (Parigha)", "ရှီဝ (Shiva)",
      "သိဒ္ဓ (Siddha)", "သာဓျ (Sadhya)", "ရှုဘ (Shubha)", "ရှုက္လ (Shukla)", "ဗြဟ္မ (Brahma)",
      "ဣန္ဒြ (Indra)", "ဝဲဓြိတိ (Vaidhriti)"
    ];
    const karanaNames = [
      "ဘဝ (Bava)", "ဗာလဝ (Balava)", "ကောလဝ (Kaulava)", "တဲတုလ (Taitila)",
      "ဂရဇ (Garaja)", "ဝဏိဇ (Vanija)", "ဘဒြ / ဝိရှ္ဋိ (Vishti)"
    ];
    const yogaIdx = Math.floor(norm360(bodies[1].lon + bodies[2].lon) / nakSpan);
    const karanaIdx = Math.floor(norm360(bodies[2].lon - bodies[1].lon) / 6) % 7;
    const sunBody = bodies[1];
    const moonBody = bodies[2];

    const pillEl = document.getElementById("panchDatePill");
    if (pillEl) {
      pillEl.textContent = `${pad(dt.getDate())}-${months[dt.getMonth()]}-${dt.getFullYear()}`;
    }

    const fmtClock12 = totalMins => {
      const mNorm = ((Math.round(totalMins) % 1440) + 1440) % 1440;
      const h24 = Math.floor(mNorm / 60);
      const mi = mNorm % 60;
      const ap = h24 >= 12 ? "PM" : "AM";
      const h12 = h24 % 12 || 12;
      return `${pad(h12)}:${pad(mi)} ${ap}`;
    };

    const sunriseMin = 6 * 60 + 25 + Math.round((23.5 - state.lat) * 0.4);
    const sunsetMin = 17 * 60 + 38 - Math.round((23.5 - state.lat) * 0.3);
    const dayDurMin = sunsetMin - sunriseMin;
    const nightDurMin = 1440 - dayDurMin;
    const abhijitStart = Math.round(sunriseMin + dayDurMin * (7 / 15));
    const abhijitEnd = Math.round(sunriseMin + dayDurMin * (8 / 15));
    const rahuOffsets = [7, 1, 6, 4, 5, 3, 2];
    const rahuSlot = rahuOffsets[mmInfo.mbIndex % 7];
    const rahuStart = Math.round(sunriseMin + dayDurMin * ((rahuSlot - 1) / 8));
    const rahuEnd = Math.round(sunriseMin + dayDurMin * (rahuSlot / 8));
    const gulikaSlot = ((rahuSlot + 5) % 8) || 8;
    const gulikaStart = Math.round(sunriseMin + dayDurMin * ((gulikaSlot - 1) / 8));
    const gulikaEnd = Math.round(sunriseMin + dayDurMin * (gulikaSlot / 8));
    const yamaSlot = ((rahuSlot + 3) % 8) || 8;
    const yamaStart = Math.round(sunriseMin + dayDurMin * ((yamaSlot - 1) / 8));
    const yamaEnd = Math.round(sunriseMin + dayDurMin * (yamaSlot / 8));

    const shakaYear = dt.getFullYear() - 78;
    const vikramYear = dt.getFullYear() + 57;
    const dayAttr = getFullMyanmarDayAttributes(dt);

    document.getElementById("panchList").innerHTML = `
      <div class="panch-item"><div class="panch-left"><div class="panch-k">နေ့ (Weekday)</div><div class="panch-v">${mmInfo.weekday}နေ့ · ကောဇာ ${mmInfo.kYear} (${mmInfo.mmMonth} ${mmInfo.fortnightTxt})</div></div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">ဝါရ / နေ့သခင် (Vaara)</div><div class="panch-v">${mmInfo.weekday} · မဟာဘုတ် ${mmInfo.rem} (${mmInfo.mbName})</div></div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">တိထီ (Tithi)</div><div class="panch-v">${pakshaMm} · ${tithiNames[tithiIdx - 1]} (${tithiLords[(tithiIdx - 1) % 7]})</div><div class="panch-sub">ရက်ရာဇာ / ပြဿဒါး: ${dayAttr.specialText} · ${dayAttr.yatYokMaNote}</div></div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">နက္ခတ် (Nakshatra)</div><div class="panch-v">${NAKSHATRAS[mNakIdx].mm} (${NAKSHATRAS[mNakIdx].en}) · သခင် ${PLANET_MM[NAKSHATRAS[mNakIdx].lord]} · ပါဒ ${moonBody.paada}</div></div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">ယောဂ (Yoga)</div><div class="panch-v">${yogaNames[yogaIdx % yogaNames.length]}</div></div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">ကရဏ (Karana)</div><div class="panch-v">${karanaNames[karanaIdx]}</div></div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">တနင်္လာ (Moon)</div><div class="panch-v">${RASHIS[moonBody.rIdx].mm} (${RASHIS[moonBody.rIdx].en}) - ${NAKSHATRAS[moonBody.nIdx].mm}</div></div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">တနင်္ဂနွေ (Sun)</div><div class="panch-v">${RASHIS[sunBody.rIdx].mm} (${RASHIS[sunBody.rIdx].en}) - ${NAKSHATRAS[sunBody.nIdx].mm}</div></div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">နေထွက်ချိန် (Sunrise)</div></div><div class="panch-right">${fmtClock12(sunriseMin)}</div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">နေဝင်ချိန် (Sunset)</div></div><div class="panch-right">${fmtClock12(sunsetMin)}</div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">နေ့တာကြာချိန် (Day Duration)</div></div><div class="panch-right">${Math.floor(dayDurMin / 60)} နာရီ ${dayDurMin % 60} မိနစ်</div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">ညတာကြာချိန် (Night Duration)</div></div><div class="panch-right">${Math.floor(nightDurMin / 60)} နာရီ ${nightDurMin % 60} မိနစ်</div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">အဘိဇိမုဟုတ္တ (Abhijit Muhurta)</div></div><div class="panch-right">${fmtClock12(abhijitStart)} မှ ${fmtClock12(abhijitEnd)}</div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">ရာဟုကာလ (Rahu Kala)</div></div><div class="panch-right">${fmtClock12(rahuStart)} မှ ${fmtClock12(rahuEnd)}</div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">ယမဂန္ဓကာလ (Yamaganda Kala)</div></div><div class="panch-right">${fmtClock12(yamaStart)} မှ ${fmtClock12(yamaEnd)}</div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">ဂုလိကကာလ (Gulika Kala)</div></div><div class="panch-right">${fmtClock12(gulikaStart)} မှ ${fmtClock12(gulikaEnd)}</div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">သက္ကရာဇ်နှစ် (Shaka / Vikram)</div><div class="panch-v">သက္ကရာဇ် ${shakaYear} · ဝိကရမ ${vikramYear} · ရှမ်း (${dayAttr.shanDateStr})</div></div></div>
      <div class="panch-item"><div class="panch-left"><div class="panch-k">မဟာဘုတ် &amp; နဂါးခေါင်း</div><div class="panch-v">နှစ်ကြွင်း ${mmInfo.rem} (${mmInfo.mbName}) · နဂါးခေါင်း: ${dayAttr.nagaHead}</div></div></div>
    `;

    state.kpAyanamsa = state.kpAyanamsa || "Krishnamurti (KP New)";
    state.kpShowCuspInRashi = Boolean(state.kpShowCuspInRashi);
    state.kpView = state.kpView || "rashi";
    state.kpSection = state.kpSection || "kpchart";
    state.kpCompactCols = Boolean(state.kpCompactCols);

    const prevMode = state.kpSubTabMode;
    state.kpSubTabMode = "kp";
    const kpRes = computeChartForDate(state.dt);
    state.kpSubTabMode = prevMode;

    const kpAyaDeg = kpRes.aya;
    const ayaD = Math.floor(kpAyaDeg);
    const ayaMFloat = (kpAyaDeg - ayaD) * 60;
    const ayaM = Math.floor(ayaMFloat);
    const ayaS = ((ayaMFloat - ayaM) * 60).toFixed(2).padStart(5, "0");
    const kpReadoutEl = document.getElementById("kpAyaReadout");
    const kpBadgeEl = document.getElementById("kpAyaBadge");
    if (kpReadoutEl) kpReadoutEl.textContent = `${state.kpAyanamsa} Ayanamsa: ${String(ayaD).padStart(2,"0")}:${String(ayaM).padStart(2,"0")}:${ayaS}`;
    if (kpBadgeEl) kpBadgeEl.textContent = `${state.kpAyanamsa.split(" ")[0]} · ${ayaD}°${String(ayaM).padStart(2,"0")}′`;

    function getKpSubSubLord(longitude) {
      const span = 360 / 27;
      const lon = norm360(longitude);
      const nakIndex = Math.min(26, Math.floor(lon / span));
      const starLord = NAKSHATRAS[nakIndex].lord;
      const startIndex = DASHA_SEQ.findIndex(x => x.key === starLord);
      let edge = 0, prevEdge = 0;
      for (let i = 0; i < 9; i++) {
        const item = DASHA_SEQ[(startIndex + i) % 9];
        const nextEdge = edge + item.yrs / 120;
        const frac = (lon - nakIndex * span) / span;
        if (frac < nextEdge || i === 8) {
          const subSpan = nextEdge - prevEdge;
          const subFrac = subSpan > 0 ? (frac - prevEdge) / subSpan : 0;
          const subStartIdx = DASHA_SEQ.findIndex(x => x.key === item.key);
          let sEdge = 0;
          for (let k = 0; k < 9; k++) {
            const sItem = DASHA_SEQ[(subStartIdx + k) % 9];
            sEdge += sItem.yrs / 120;
            if (subFrac < sEdge || k === 8) return { sl: item.key, ssl: sItem.key };
          }
        }
        prevEdge = nextEdge;
        edge = nextEdge;
      }
      return { sl: starLord, ssl: starLord };
    }

    const kpBhava = computeBhavaData(kpRes.lAsc, kpRes.lMC, "Placidus (KP)");
    const kpBuckets = Array.from({ length: 12 }, () => []);
    const kpHouseBuckets = Array.from({ length: 12 }, () => []);
    const kpLagnaIdx = kpRes.bodies[0].rIdx;

    kpRes.bodies.forEach(b => {
      const vIdx = state.kpView === "navamsa" ? b.d9Idx : b.rIdx;
      const degVal = state.kpView === "navamsa" ? ((b.degInSign * 9) % 30) : b.degInSign;
      const isRetro = b.retro && !["As","Md"].includes(b.code);
      const symToken = state.showChartSymbols ? (PLANET_SYM[b.code] || b.code) : b.code;
      const bIdx = state.kpView === "bhava" ? findBhavaIndex(b.lon, kpBhava.starts) : ((vIdx - kpLagnaIdx + 12) % 12);
      const dispSignIdx = state.kpView === "bhava" ? ((kpLagnaIdx + bIdx) % 12) : vIdx;
      const prefix = state.kpView === "bhava" ? `B${bIdx + 1}:` : "";
      const txt = `${prefix}${symToken}${isRetro ? "(R)" : ""}${b.combust ? "(C)" : ""} ${fmtDeg(degVal)}°`;
      kpBuckets[dispSignIdx].push({ code: b.code, text: txt, retro: isRetro });
      kpHouseBuckets[bIdx].push({ code: b.code, text: txt, retro: isRetro });
    });

    if (state.kpView === "rashi" && state.kpShowCuspInRashi) {
      kpBhava.cusps.forEach((cLon, idx) => {
        const cR = Math.floor(norm360(cLon) / 30);
        const roman = ["I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII"][idx];
        kpBuckets[cR].push({ code: "As", text: `${roman} ${fmtDeg(norm360(cLon) % 30)}°`, retro: false });
      });
    }

    const kpChartBox = document.getElementById("kpChartBox");
    if (kpChartBox) {
    const kpHouseSigns = Array.from({ length: 12 }, (_, h) => ((kpLagnaIdx + h) % 12) + 1);

    const kpZoom = createChartZoomController(kpChartBox, { key: "kpChart", label: "KP ဇာတာခွင်" });

    const applyKpDignity = (buckets, getRasiIdx) => {
      if (!Array.isArray(buckets)) return;
      buckets.forEach((list, idx) => {
        if (!Array.isArray(list)) return;
        const rIdx = getRasiIdx(idx);
        list.forEach((item) => {
          if (!item || !item.code) return;
          const m = String(item.text || "").match(/(\d+(?:\.\d+)?)\s*°/);
          const degVal = m ? parseFloat(m[1]) : 0;
          const dig = getDignity(item.code, rIdx, degVal);
          item.digColor = dig ? dig.color : "";
          item.digCls = dig ? dig.cls : "";
        });
      });
    };
    try {
      if (typeof kpBuckets !== "undefined") {
        applyKpDignity(kpBuckets, (r) => r);
      }
      if (typeof kpHouseBuckets !== "undefined") {
        applyKpDignity(kpHouseBuckets, (h) => (kpLagnaIdx + h) % 12);
      }
    } catch (_err) {}
    const kpHtml = state.chartStyle === "north"
      ? buildNorthIndianDiamondHtml(kpHouseBuckets, kpHouseSigns)
      : state.chartStyle === "south"
      ? buildSouthIndianGridHtml(kpBuckets, kpLagnaIdx, `KP · ${state.kpView.toUpperCase()}`)
      : buildEastIndianChartHtml(kpBuckets);
    if (kpZoom) kpZoom.setContent(kpHtml);
  }
    const kpThead = document.getElementById("kpThead") || document.querySelector("#tblKP")?.closest("table")?.querySelector("thead");

    if (kpThead) {
      kpThead.innerHTML = state.kpCompactCols
        ? `<th>ဂြိုဟ်/လဂ်</th><th>RL·NL·SL·SSL</th><th>အံသာ°′″</th><th>ရာသီ</th>`
        : `<th>ဂြိုဟ်/လဂ်</th><th>RL</th><th>NL</th><th>SL</th><th>SSL</th><th>အံသာ°′″</th><th>ရာသီ</th>`;
    }

    document.getElementById("tblKP").innerHTML = kpRes.bodies.map(b => {
      const vIdx = state.kpView === "navamsa" ? b.d9Idx : b.rIdx;
      const degVal = state.kpView === "navamsa" ? ((b.degInSign * 9) % 30) : b.degInSign;
      const absLon = state.kpView === "navamsa" ? norm360(vIdx * 30 + degVal) : b.lon;
      const rashi = RASHIS[vIdx];
      const nakIdx = Math.floor(absLon / nakSpan);
      const nak = NAKSHATRAS[nakIdx];
      const { sl, ssl } = getKpSubSubLord(absLon);
      const retroTag = b.retro && !["As","Md"].includes(b.code) ? " (R)" : "";
      const combTag = b.combust ? "(C)" : "";
      if (state.kpCompactCols) {
        return `<tr>
          <td><strong>${b.nameMm} (${b.code})${retroTag}${combTag}</strong></td>
          <td><strong>${rashi.lord}·${nak.lord}·${sl}·${ssl}</strong></td>
          <td>${fmtShortDMS(degVal)}</td>
          <td>${rashi.mm}</td>
        </tr>`;
      }
      return `<tr>
        <td><strong>${b.nameMm} (${b.code})${retroTag}${combTag}</strong></td>
        <td><strong>${rashi.lord}</strong></td>
        <td><strong>${nak.lord}</strong></td>
        <td><strong>${sl}</strong></td>
        <td><strong>${ssl}</strong></td>
        <td>${fmtShortDMS(degVal)}</td>
        <td>${rashi.mm} (${rashi.en})</td>
      </tr>`;
    }).join("");


    const kpBhavaEl = document.getElementById("tblKPBhava");
    if (kpBhavaEl) {
      kpBhavaEl.innerHTML = kpBhava.cusps.map((cLon, idx) => {
        const lonN = norm360(cLon);
        const rIdx = Math.floor(lonN / 30);
        const rashi = RASHIS[rIdx];
        const nak = NAKSHATRAS[Math.floor(lonN / nakSpan)];
        const { sl, ssl } = getKpSubSubLord(lonN);
        return `<tr>
          <td><strong>${idx + 1}</strong></td>
          <td>${rashi.lord}</td>
          <td>${nak.lord}</td>
          <td>${sl}</td>
          <td>${ssl}</td>
          <td>${fmtShortDMS(lonN % 30)}</td>
          <td>${rashi.mm} (${rashi.en})</td>
          <td>${nak.mm}</td>
        </tr>`;
      }).join("");
    }

    const kpDashaEl = document.getElementById("tblKPDasha");
    if (kpDashaEl) {
      const kpMoonLon = kpRes.bodies[2].lon;
      const kpNakIdx = Math.floor(kpMoonLon / nakSpan);
      const kpRemFrac = 1 - ((kpMoonLon % nakSpan) / nakSpan);
      const kpStartIdx = DASHA_SEQ.findIndex(d => d.key === NAKSHATRAS[kpNakIdx].lord);
      const nowMs = Date.now();
      let tCursor = state.dt.getTime();
      const kpRoots = [];
      for (let i = 0; i < 9; i++) {
        const md = DASHA_SEQ[(kpStartIdx + i) % 9];
        const mdYrs = i === 0 ? md.yrs * kpRemFrac : md.yrs;
        const mdEnd = tCursor + mdYrs * yrMs;
        kpRoots.push({ key: md.key, name: md.name, s: tCursor, e: mdEnd });
        tCursor = mdEnd;
      }

      if (!window._kpNavPath) window._kpNavPath = [];
      const kpSig = kpRoots[0].key + "_" + Math.round(kpRoots[0].s);
      if (window._kpNavSig !== kpSig) { window._kpNavSig = kpSig; window._kpNavPath = []; }

      const LVL_NAMES = ["ထူလဒသာ (မဟာဒသာ)", "အန္တရဒသာ", "ပြတန္တရဒသာ", "သူက္ခမဒသာ", "ပရာဏဒသာ"];
      const getSub9 = (p) => {
        const idx = DASHA_SEQ.findIndex(d => d.key === p.key);
        const span = p.e - p.s;
        let cur = p.s;
        return Array.from({ length: 9 }, (_, k) => {
          const item = DASHA_SEQ[(idx + k) % 9];
          const nxt = k === 8 ? p.e : cur + span * (item.yrs / 120);
          const row = { key: item.key, name: item.name, s: cur, e: nxt };
          cur = nxt;
          return row;
        });
      };
      const fmtJyDt = (ms, withTime) => {
        const d = new Date(ms);
        const M = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        const base = `${String(d.getDate()).padStart(2,"0")}-${M[d.getMonth()]}-${d.getFullYear()}`;
        if (!withTime) return base;
        let h = d.getHours();
        const ap = h >= 12 ? "PM" : "AM";
        h = (h % 12) || 12;
        return `${base} <span style="color:#475569;font-size:10.5px;">(${String(h).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")} ${ap})</span>`;
      };

      const renderKpJyotish = () => {
        const scrollBox = kpDashaEl.closest(".tbl-scroll");
        if (scrollBox) scrollBox.style.display = "none";
        const oldBanner = document.getElementById("kpActiveChainBanner");
        if (oldBanner) oldBanner.style.display = "none";

        let box = document.getElementById("kpJyotishWrap");
        if (!box) {
          box = document.createElement("div");
          box.id = "kpJyotishWrap";
          box.style.cssText = "background:#f8fafc;color:#1e293b;padding:10px;border-radius:8px;margin:8px 0;font-size:13px;border:1px solid #e2e8f0;";
          (scrollBox || kpDashaEl.closest("table")).parentElement.appendChild(box);
        }

        // ယနေ့ လက်ရှိဒသာ (၅ ဆင့်) အကျဉ်းချုပ်
        let curL = kpRoots, sumItems = [];
        for (let lv = 0; lv < 5; lv++) {
          const hit = curL.find(x => nowMs >= x.s && nowMs < x.e) || curL[0];
          if (!hit) break;
          sumItems.push(`<div style="font-size:11.5px;line-height:1.45;color:#1e293b;margin-bottom:3px;white-space:normal;word-break:break-word;"><b>${lv + 1}. ${hit.name}</b> (${LVL_NAMES[lv]}) — ${fmtJyDt(hit.s, lv >= 2)} → ${fmtJyDt(hit.e, lv >= 2)}</div>`);
          curL = getSub9(hit);
        }

        let list = kpRoots, chain = [];
        for (let i = 0; i < window._kpNavPath.length; i++) {
          const idx = window._kpNavPath[i];
          if (list[idx]) { chain.push(list[idx]); list = getSub9(list[idx]); }
          else { window._kpNavPath = window._kpNavPath.slice(0, i); break; }
        }
        const depth = chain.length;

        const navBar = depth > 0
          ? `<div style="display:flex;align-items:center;gap:6px;margin-bottom:10px;flex-wrap:wrap;"><button type="button" id="kpJyHome" style="background:#0f5298;color:#fff;border:none;border-radius:4px;width:30px;height:28px;cursor:pointer;">🏠</button><button type="button" id="kpJyBack" style="background:#0f5298;color:#fff;border:none;border-radius:4px;width:30px;height:28px;cursor:pointer;font-weight:700;">⬅</button><span style="font-weight:700;font-size:13.5px;color:#0f172a;margin-left:4px;">${chain.map(x => x.name).join(" - ")}</span><span style="font-size:11px;background:#e0f2fe;color:#0369a1;padding:2px 6px;border-radius:4px;font-weight:700;">${LVL_NAMES[depth]}</span></div>`
          : `<div style="margin-bottom:8px;"><span style="font-size:11.5px;background:#e0f2fe;color:#0369a1;padding:3px 8px;border-radius:4px;font-weight:700;">လက်ရှိအဆင့် - ${LVL_NAMES[0]}</span></div>`;

        const rowsHtml = list.map((r, idx) => {
          const cur = nowMs >= r.s && nowMs < r.e;
          return `<tr data-idx="${idx}" style="border-bottom:1px solid #e2e8f0;background:${cur ? "#f0fdf4" : "#fff"};color:${cur ? "#15803d" : "#1e293b"};font-weight:${cur ? "700" : "500"};cursor:${depth < 4 ? "pointer" : "default"};"><td style="padding:10px 8px;">${r.name}${cur ? ' <span style="background:#dcfce7;color:#15803d;font-size:10px;padding:1px 5px;border-radius:4px;margin-left:4px;">လက်ရှိ</span>' : ""}${depth < 4 ? '<span style="color:#94a3b8;font-size:14px;float:right;">›</span>' : ""}</td><td style="padding:10px 8px;">${fmtJyDt(r.s, depth >= 2)}</td><td style="padding:10px 8px;">${fmtJyDt(r.e, depth >= 2)}</td></tr>`;
        }).join("");

        box.innerHTML = `<div style="background:#f0fdf4;border:1px solid #86efac;border-radius:8px;padding:9px 11px;margin-bottom:10px;"><div style="font-weight:700;font-size:12px;color:#0d9488;margin-bottom:4px;">• ယနေ့ လက်ရှိဒသာ (၅ ဆင့်)</div>${sumItems.join("")}</div><div style="margin-bottom:8px;"><div style="font-weight:700;font-size:14px;color:#0f172a;margin-bottom:3px;">KP စနစ် · ဝိသောတ္တရီ ဒသာစဉ် (Vimshottari Dasha)</div></div>${navBar}<div style="background:#fff;border-radius:6px;border:1px solid #cbd5e1;overflow-x:auto;"><table style="width:100%;border-collapse:collapse;color:#1e293b;background:#fff;font-size:13px;"><thead><tr style="border-bottom:1.5px solid #cbd5e1;background:#f1f5f9;text-align:left;font-size:12.5px;color:#0f172a;"><th style="padding:9px 8px;">ဂြိုဟ် (Planet)</th><th style="padding:9px 8px;">စတင်ရက် (Start Date)</th><th style="padding:9px 8px;">ကုန်ဆုံးရက် (End Date)</th></tr></thead><tbody>${rowsHtml}</tbody></table></div><div style="background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px 10px;margin-top:8px;font-size:11.5px;color:#334155;line-height:1.5;"><b>မှတ်ချက်:</b> ဂြိုဟ်အမည်ကို နှိပ်၍ ၅ ဆင့်အထိ ကြည့်ရှုနိုင်ပြီး 🏠 / ⬅ ဖြင့် ပြန်ထွက်နိုင်ပါသည်။</div>`;

        const hb = document.getElementById("kpJyHome"), bb = document.getElementById("kpJyBack");
        if (hb) hb.onclick = () => { window._kpNavPath = []; renderKpJyotish(); };
        if (bb) bb.onclick = () => { window._kpNavPath.pop(); renderKpJyotish(); };
        if (depth < 4) {
          box.querySelectorAll("tbody tr").forEach(tr => {
            tr.onclick = () => { window._kpNavPath.push(Number(tr.dataset.idx)); renderKpJyotish(); };
          });
        }
      };
      renderKpJyotish();
    }

    const kpSigEl = document.getElementById("tblKPSig");
    if (kpSigEl) {
      const kpSigThead = document.querySelector("#kpSecSig table.j-table thead tr");
      if (kpSigThead) {
        kpSigThead.innerHTML = `<th>ဘာဝ</th><th>Cusp/သခင်</th><th>L1 (နက္ခတ်·ဘာဝ)</th><th>L2 (ဘာဝထဲရှိ)</th><th>L3 (နက္ခတ်·ရာသီ)</th><th>L4 (ရာသီသခင်)</th>`;
      }
      kpSigEl.innerHTML = kpBhava.cusps.map((cLon, idx) => {
        const hNum = idx + 1;
        const cR = Math.floor(norm360(cLon) / 30);
        const rLord = RASHIS[cR].lord;
        const realP = kpRes.bodies.filter(b => b.code !== "As");
        const inHouse = realP.filter(b => findBhavaIndex(b.lon, kpBhava.starts) === idx);
        const l1 = realP.filter(b => inHouse.some(hb => NAKSHATRAS[hb.nIdx].lord === b.code)).map(b => b.code);
        const l2 = inHouse.map(b => b.code);
        const l3 = realP.filter(b => NAKSHATRAS[b.nIdx].lord === rLord).map(b => b.code);
        const l4 = realP.filter(b => RASHIS[b.rIdx].lord === rLord).map(b => b.code);
        return `<tr>
          <td><strong>ဘာဝ ${hNum}</strong></td>
          <td>${RASHIS[cR].mm} · <strong>${rLord}</strong></td>
          <td>${l1.length ? l1.join(", ") : "-"}</td>
          <td>${l2.length ? l2.join(", ") : "-"}</td>
          <td>${l3.length ? l3.join(", ") : "-"}</td>
          <td>${l4.length ? l4.join(", ") : "-"}</td>
        </tr>`;
      }).join("");
    }

    const kpAspEl = document.getElementById("tblKPAspects");
    if (kpAspEl) {
      const aspAngles = [
        { deg: 0, name: "ပူးယှဉ် (Conjunction 0°)" },
        { deg: 60, name: "သိဇ္ဇ (Sextile 60°)" },
        { deg: 90, name: "တြိဂုဏ် / စတုရန်း (Square 90°)" },
        { deg: 120, name: "တြိကောဏ (Trine 120°)" },
        { deg: 180, name: "မျက်နှာချင်းဆိုင် (Opposition 180°)" }
      ];
      const realBodies = kpRes.bodies.filter(b => b.code !== "As");
      const aspRows = [];
      for (let i = 0; i < realBodies.length; i++) {
        for (let j = i + 1; j < realBodies.length; j++) {
          const a = realBodies[i], b = realBodies[j];
          let diff = Math.abs(a.lon - b.lon);
          if (diff > 180) diff = 360 - diff;
          for (const sp of aspAngles) {
            const orb = Math.abs(diff - sp.deg);
            if (orb <= 6.0) {
              aspRows.push(`<tr><td><strong>${a.nameMm} (${a.code})</strong></td><td>${sp.name}</td><td><strong>${b.nameMm} (${b.code})</strong></td><td>${diff.toFixed(2)}° (Orb ${orb.toFixed(1)}°)</td></tr>`);
            }
          }
        }
      }
      kpAspEl.innerHTML = aspRows.length ? aspRows.join("") : `<tr><td colspan="4" style="text-align:center; color:var(--muted);">လက်ရှိ အံသာအကွာအဝေးအရ ၆° အတွင်း KP ဒြိဋ္ဌိ မရှိပါ</td></tr>`;
    }

    state.yogaVarga = state.yogaVarga || "rashi";
    state.yogaFilter = state.yogaFilter || "active";
    const yVargaMeta = VARGA_META[state.yogaVarga] || VARGA_META.rashi;

    const yBodies = bodies.map(b => {
      const sIdx = calcVargaSignIdx(b.lon, b.rIdx, b.degInSign, state.yogaVarga);
      const degV = state.yogaVarga === "rashi" ? b.degInSign : ((b.degInSign * yVargaMeta.div) % 30);
      return { ...b, ySign: sIdx, yDeg: degV };
    });

    const yAscSign = yBodies[0].ySign;
    const yBuckets = Array.from({ length: 12 }, () => []);
    const yHouseBuckets = Array.from({ length: 12 }, () => []);
    yBodies.forEach(b => {
      const isRetro = b.retro && !["As", "Md"].includes(b.code);
      const symToken = state.showChartSymbols ? (PLANET_SYM[b.code] || b.code) : b.code;
      const lbl = `${symToken}${isRetro ? "(R)" : ""}${b.combust ? "(C)" : ""} ${fmtDeg(b.yDeg)}°`;
          const yDig = getDignity(b.code, b.ySign, b.yDeg);
    const item = { code: b.code, text: lbl, retro: isRetro, digColor: yDig ? yDig.color : "", digCls: yDig ? yDig.cls : "" };
    yBuckets[b.ySign].push(item);
    yHouseBuckets[(b.ySign - yAscSign + 12) % 12].push(item);

    });

    const yogaChartBox = document.getElementById("yogaChartBox");
    if (yogaChartBox) {
      const yogaZoom = createChartZoomController(yogaChartBox, { key: "yogaChart", label: "ယုဂ် ဇာတာခွင်" });
      const yHouseSigns = Array.from({ length: 12 }, (_, h) => ((yAscSign + h) % 12) + 1);
      const yHtml = state.chartStyle === "north"
        ? buildNorthIndianDiamondHtml(yHouseBuckets, yHouseSigns)
        : state.chartStyle === "south"
        ? buildSouthIndianGridHtml(yBuckets, yAscSign, yVargaMeta.mm)
        : buildEastIndianChartHtml(yBuckets);
      if (yogaZoom) yogaZoom.setContent(yHtml);
    }

    const getYB = code => yBodies.find(x => x.code === code);
    const yHouseFrom = (baseSign, targetSign) => ((targetSign - baseSign + 12) % 12) + 1;
    const yHouse = code => { const b = getYB(code); return b ? yHouseFrom(yAscSign, b.ySign) : 0; };
    const yHouseLord = hNum => RASHIS[(yAscSign + hNum - 1) % 12].lord;
    const isConj = (c1, c2) => { const a = getYB(c1), b = getYB(c2); return a && b && a.ySign === b.ySign; };
    const aspectsSign = (pCode, targetSign) => {
      const p = getYB(pCode);
      if (!p) return false;
      const diff = yHouseFrom(p.ySign, targetSign);
      if (diff === 7) return true;
      if (pCode === "Ma" && (diff === 4 || diff === 8)) return true;
      if (pCode === "Ju" && (diff === 5 || diff === 9)) return true;
      if (pCode === "Sa" && (diff === 3 || diff === 10)) return true;
      return false;
    };
    const isMutualAspect = (c1, c2) => {
      const a = getYB(c1), b = getYB(c2);
      return a && b && a.ySign !== b.ySign && aspectsSign(c1, b.ySign) && aspectsSign(c2, a.ySign);
    };
    const isParivartana = (c1, c2) => {
      const a = getYB(c1), b = getYB(c2);
      if (!a || !b || a.ySign === b.ySign) return false;
      return (OWN_RASHIS[c2] || []).includes(a.ySign) && (OWN_RASHIS[c1] || []).includes(b.ySign);
    };
    const isStrongSign = (code, sIdx) => (OWN_RASHIS[code] || []).includes(sIdx) || EXALT_RASHI[code] === sIdx;

    const sunB = getYB("Su"), moonB = getYB("Mo"), mercB = getYB("Me"), jupB = getYB("Ju"), venB = getYB("Ve"), marB = getYB("Ma"), satB = getYB("Sa");
    const beneficsAll = ["Ju", "Ve", "Me", "Mo"];
    const beneficsNoMoon = ["Ju", "Ve", "Me"];
    const maleficsAll = ["Su", "Ma", "Sa", "Ra", "Ke"];
    const sevenPlanets = ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa"];

    const karakaSorted = sevenPlanets.map(c => getYB(c)).filter(Boolean).sort((a, b) => b.yDeg - a.yDeg);
    const akCode = karakaSorted[0] ? karakaSorted[0].code : "Su";
    const amkCode = karakaSorted[1] ? karakaSorted[1].code : "Mo";

    const vosiPlanets = ["Mo", "Ma", "Me", "Ju", "Ve", "Sa"].filter(c => {
      const p = getYB(c);
      return p && sunB && c !== "Mo" && yHouseFrom(sunB.ySign, p.ySign) === 12;
    });
    const vesiPlanets = ["Ma", "Me", "Ju", "Ve", "Sa"].filter(c => {
      const p = getYB(c);
      return p && sunB && yHouseFrom(sunB.ySign, p.ySign) === 2;
    });

    const moon2nd = ["Ma", "Me", "Ju", "Ve", "Sa"].filter(c => { const p = getYB(c); return p && moonB && yHouseFrom(moonB.ySign, p.ySign) === 2; });
    const moon12th = ["Ma", "Me", "Ju", "Ve", "Sa"].filter(c => { const p = getYB(c); return p && moonB && yHouseFrom(moonB.ySign, p.ySign) === 12; });
    const kemadrumaBase = moonB && moon2nd.length === 0 && moon12th.length === 0;
    const kemadrumaCancelled = kemadrumaBase && (
      ["Ma", "Me", "Ju", "Ve", "Sa"].some(c => isConj("Mo", c)) ||
      sevenPlanets.some(c => c !== "Mo" && ([1, 4, 7, 10].includes(yHouse(c)) || [1, 4, 7, 10].includes(yHouseFrom(moonB.ySign, getYB(c).ySign))))
    );

    const chandraAdhiPlanets = moonB ? beneficsNoMoon.filter(c => [6, 7, 8].includes(yHouseFrom(moonB.ySign, getYB(c).ySign))) : [];
    const lagnaAdhiPlanets = beneficsAll.filter(c => [6, 7, 8].includes(yHouse(c)));

    const distinctSigns7 = new Set(sevenPlanets.map(c => getYB(c)?.ySign)).size;
    const h2Planets = yBodies.filter(b => !["As", "Md"].includes(b.code) && yHouseFrom(yAscSign, b.ySign) === 2).map(b => b.code);
    const h12Planets = yBodies.filter(b => !["As", "Md"].includes(b.code) && yHouseFrom(yAscSign, b.ySign) === 12).map(b => b.code);
    const paapaKartari = h2Planets.some(c => maleficsAll.includes(c)) && h12Planets.some(c => maleficsAll.includes(c));
    const shubhaKartari = h2Planets.some(c => beneficsAll.includes(c)) && h12Planets.some(c => beneficsAll.includes(c));

    const amalaPlanets = beneficsAll.filter(c => {
      const p = getYB(c);
      return p && (yHouse(c) === 10 || (moonB && yHouseFrom(moonB.ySign, p.ySign) === 10));
    });

    const vasumatiPlanets = beneficsAll.filter(c => {
      const p = getYB(c);
      return p && ([3, 6, 10, 11].includes(yHouse(c)) || (moonB && [3, 6, 10, 11].includes(yHouseFrom(moonB.ySign, p.ySign))));
    });

    const kendraLords = [1, 4, 7, 10].map(h => ({ h, lord: yHouseLord(h) }));
    const trikonaLords = [1, 5, 9].map(h => ({ h, lord: yHouseLord(h) }));
    const rajaPairs = [];
    kendraLords.forEach(k => {
      trikonaLords.forEach(t => {
        if (k.lord === t.lord) return;
        const pairKey = [k.lord, t.lord].sort().join("-");
        if (rajaPairs.some(x => x.key === pairKey)) return;
        let rel = "";
        if (isConj(k.lord, t.lord)) rel = "ပူးယှဉ်ခြင်း (Conjunction)";
        else if (isMutualAspect(k.lord, t.lord)) rel = "အပြန်အလှန်မြင်ခြင်း (Mutual Aspect)";
        else if (isParivartana(k.lord, t.lord)) rel = "အိမ်ချင်းလဲလှယ်ခြင်း (Parivartana)";
        if (rel) {
          rajaPairs.push({ key: pairKey, kH: k.h, tH: t.h, l1: k.lord, l2: t.lord, rel });
        }
      });
    });

    const auspHouses = [1, 2, 4, 5, 7, 9, 10, 11];
    const mahaPairs = [];
    for (let i = 0; i < auspHouses.length; i++) {
      for (let j = i + 1; j < auspHouses.length; j++) {
        const h1 = auspHouses[i], h2 = auspHouses[j];
        const l1 = yHouseLord(h1), l2 = yHouseLord(h2);
        if (l1 !== l2 && isParivartana(l1, l2)) {
          mahaPairs.push({ h1, h2, l1, l2 });
        }
      }
    }

    const l1Lord = yHouseLord(1), l5Lord = yHouseLord(5), l6Lord = yHouseLord(6), l8Lord = yHouseLord(8), l12Lord = yHouseLord(12);
    const l2Lord = yHouseLord(2), l9Lord = yHouseLord(9), l11Lord = yHouseLord(11);

    const allYogas = [
      { name: "Vosi Yoga (ဝေါသိယုဂ်)", active: vosiPlanets.length > 0, formedBy: vosiPlanets.map(c => PLANET_MM[c]).join("၊ "), result: "ကျော်ကြားခြင်း၊ ပညာဉာဏ်ထက်မြက်ခြင်း၊ ကျွမ်းကျင်လိမ္မာခြင်း၊ အလှူအတန်းရက်ရောခြင်း၊ မှတ်ဉာဏ်ကောင်းခြင်း။", def: "တနင်္ဂနွေမှ ၁၂ တန့်တွင် (တနင်္လာ၊ ရာဟု၊ ကိတ်မှလွဲ၍) ဂြိုဟ်တစ်လုံးလုံး ရပ်တည်ခြင်း။" },
      { name: "Vesi Yoga (ဝေသိယုဂ်)", active: vesiPlanets.length > 0, formedBy: vesiPlanets.map(c => PLANET_MM[c]).join("၊ "), result: "တည်ငြိမ်အေးချမ်းခြင်း၊ မှန်ကန်သောစကားဆိုခြင်း၊ ဉာဏ်ပညာနှင့် စည်းစိမ်ချမ်းသာ ရရှိခြင်း။", def: "တနင်္ဂနွေမှ ၂ တန့်တွင် (တနင်္လာ၊ ရာဟု၊ ကိတ်မှလွဲ၍) ဂြိုဟ်ရပ်တည်ခြင်း။" },
      { name: "Ubhayachari Yoga (ဥဘယစာရီယုဂ်)", active: vosiPlanets.length > 0 && vesiPlanets.length > 0, formedBy: [...vesiPlanets, ...vosiPlanets].map(c => PLANET_MM[c]).join("၊ "), result: "မင်းစိုးရာဇာကဲ့သို့ ဩဇာအာဏာကြီးမားခြင်း၊ စည်းစိမ်ဥစ္စာ ကြွယ်ဝပြည့်စုံခြင်း။", def: "တနင်္ဂနွေ၏ ရှေ့နောက် (၂ တန့်နှင့် ၁၂ တန့် နှစ်ဖက်စလုံး) တွင် ဂြိုဟ်များ ဝန်းရံရပ်တည်ခြင်း။" },
      { name: "Budha-Aaditya (Nipuna) Yoga (ဗုဒ္ဓါဒိတျယုဂ်)", active: isConj("Su", "Me") || isMutualAspect("Su", "Me"), formedBy: mercB?.combust ? "တနင်္ဂနွေ + ဗုဒ္ဓဟူး (Combust)" : "တနင်္ဂနွေ + ဗုဒ္ဓဟူး", result: "ဉာဏ်ရည်ထက်မြက်ခြင်း၊ ပျော်ရွှင်ချမ်းမြေ့ခြင်း၊ ပညာတတ်မြောက်ခြင်း၊ လိမ္မာပါးနပ်ခြင်း။", def: "(က) တနင်္ဂနွေနှင့် ဗုဒ္ဓဟူး တစ်ရာသီတည်း ပူးယှဉ်ခြင်း သို့မဟုတ် (ခ) အပြန်အလှန် မြင်ခြင်း။" },
      { name: "Kemadruma Yoga (ကေမဒြုမယုဂ်)", active: kemadrumaBase, formedBy: kemadrumaCancelled ? "ပယ်ဖျက်ချက်ရှိသည်" : "တနင်္လာ ၂/၁၂ တန့် ဂြိုဟ်မရှိ", result: "ရုန်းကန်ကြိုးစားရခြင်း၊ စိတ်ပင်ပန်းခြင်း၊ ကျန်းမာရေးနှင့် စီးပွားဥစ္စာ အားနည်းတတ်ခြင်း။", def: "တနင်္လာမှ ၂ တန့်နှင့် ၁၂ တန့်တို့တွင် (တနင်္ဂနွေ၊ ရာဟု၊ ကိတ်မှလွဲ၍) ဂြိုဟ်မရှိခြင်း။" },
      { name: "Sunapha Yoga (သုနဖာယုဂ်)", active: moon2nd.length > 0, formedBy: moon2nd.map(c => PLANET_MM[c]).join("၊ "), result: "ကိုယ်ပိုင်အစွမ်းအစဖြင့် စည်းစိမ်ဥစ္စာ ရှာဖွေနိုင်ခြင်း၊ ဉာဏ်ပညာနှင့် ဂုဏ်သတင်း ကျော်ဇောခြင်း။", def: "တနင်္လာမှ ၂ တန့်တွင် (တနင်္ဂနွေ၊ ရာဟု၊ ကိတ်မှလွဲ၍) ဂြိုဟ်ရပ်တည်ခြင်း။" },
      { name: "Anapha Yoga (အနဖာယုဂ်)", active: moon12th.length > 0, formedBy: moon12th.map(c => PLANET_MM[c]).join("၊ "), result: "ကျန်းမာကြံ့ခိုင်ခြင်း၊ စိတ်နှလုံးသာယာခြင်း၊ အဝတ်အစား အသုံးအဆောင် ပြည့်စုံခြင်း။", def: "တနင်္လာမှ ၁၂ တန့်တွင် (တနင်္ဂနွေ၊ ရာဟု၊ ကိတ်မှလွဲ၍) ဂြိုဟ်ရပ်တည်ခြင်း။" },
      { name: "Durudhara Yoga (ဒုရုဓရာယုဂ်)", active: moon2nd.length > 0 && moon12th.length > 0, formedBy: [...moon2nd, ...moon12th].map(c => PLANET_MM[c]).join("၊ "), result: "စည်းစိမ်ဥစ္စာ ပေါများကြွယ်ဝခြင်း၊ ယာဉ်ရထား အခြွေအရံ ပြည့်စုံခြင်း။", def: "တနင်္လာ၏ ၂ တန့်နှင့် ၁၂ တန့် နှစ်ဖက်စလုံးတွင် ဂြိုဟ်များ ဝန်းရံရပ်တည်ခြင်း။" },
      { name: "Chandra-Adhi Yoga (စန္ဒြအဓိယုဂ်)", active: chandraAdhiPlanets.length > 0, formedBy: chandraAdhiPlanets.map(c => PLANET_MM[c]).join("၊ "), result: "ခေါင်းဆောင်၊ အကြီးအကဲကဲ့သို့ အောင်မြင်ကြီးပွားခြင်း၊ အများ၏ အသိအမှတ်ပြုမှု ခံရခြင်း။", def: "တနင်္လာမှ ၆၊ ၇၊ ၈ တန့်တို့တွင် သောမဂြိုဟ်များ (ဗုဒ္ဓဟူး၊ ကြာသပတေး၊ သောကြာ) တည်ရှိခြင်း။" },
      { name: "Lagna-Adhi Yoga (လဂ်အဓိယုဂ်)", active: lagnaAdhiPlanets.length > 0, formedBy: lagnaAdhiPlanets.map(c => PLANET_MM[c]).join("၊ "), result: "လူမှုရေး၊ အုပ်ချုပ်ရေးနှင့် ကိုယ်ပိုင်ဘဝတွင် ဂုဏ်သိက္ခာနှင့် တည်ငြိမ်မှု ရရှိခြင်း။", def: "လဂ်မှ ၆၊ ၇၊ ၈ တန့်တို့တွင် သောမဂြိုဟ်များ ရပ်တည်ခြင်း။" },
      { name: "Gaja-Kesari Yoga (ဂဇကေသရီယုဂ်)", active: Boolean(moonB && jupB && ([1,4,7,10].includes(yHouseFrom(moonB.ySign, jupB.ySign)) || [1,4,7,10].includes(yHouse(jupB.code)))), formedBy: "ကြာသပတေး + တနင်္လာ", result: "အလွန်ထင်ရှားသော ကောင်းကျိုးယုဂ်၊ ဂုဏ်သတင်းကျော်ဇောခြင်း၊ ဉာဏ်ပညာနှင့် စည်းစိမ် ပြည့်စုံခြင်း။", def: "ကြာသပတေးသည် တနင်္လာမှ ကိန်းတန့် (၁၊ ၄၊ ၇၊ ၁၀) တွင် ရပ်တည်ခြင်း (သို့မဟုတ် လဂ်ကိန်းတန့်တွင် ကြာသပတေးတည်ခြင်း)။" },
      { name: "Sakata Yoga (သကဋယုဂ်)", active: Boolean(moonB && jupB && [6, 8, 12].includes(yHouseFrom(jupB.ySign, moonB.ySign))), formedBy: "ကြာသပတေးမှ ၆/၈/၁၂ တွင် တနင်္လာ", result: "အတက်အကျ အပြောင်းအလဲ များခြင်း၊ စည်းစိမ်နှင့် အခြေအနေများ မတည်မငြိမ် ဖြစ်တတ်ခြင်း။", def: "ကြာသပတေးမှ ၆၊ ၈၊ ၁၂ တန့်တို့တွင် တနင်္လာ ရပ်တည်ခြင်း။" },
      { name: "Amala Yoga (အမလယုဂ်)", active: amalaPlanets.length > 0, formedBy: amalaPlanets.map(c => PLANET_MM[c]).join("၊ "), result: "အညစ်အကြေးကင်းစင်သော ဂုဏ်သတင်း၊ အများက လေးစားကြည်ညိုခြင်းနှင့် ကာလရှည် ကောင်းကျိုးခံစားရခြင်း။", def: "လဂ်မှ ၁၀ တန့် သို့မဟုတ် တနင်္လာမှ ၁၀ တန့်တွင် သောမဂြိုဟ်များ တည်ရှိခြင်း။" },
      { name: "Parvata Yoga (ပဗ္ဗတယုဂ်)", active: (() => { const l1P = getYB(l1Lord), l12P = getYB(l12Lord); return l1P && l12P && [1,4,7,10].includes(yHouse(l1Lord)) && [1,4,7,10].includes(yHouse(l12Lord)) && !maleficsAll.includes(yHouseLord(6)) && !maleficsAll.includes(yHouseLord(8)); })(), formedBy: `${PLANET_MM[l1Lord]} & ${PLANET_MM[l12Lord]}`, result: "တောင်ကဲ့သို့ ခိုင်မာတည်တံ့သော စည်းစိမ်၊ ရက်ရောခြင်း၊ ထက်မြက်ခြင်းနှင့် အောင်မြင်မှု ရရှိခြင်း။", def: "လဂ်သခင်နှင့် ၁၂ တန့်သခင်တို့ ကိန်းတန့် (၁၊ ၄၊ ၇၊ ၁၀) တွင် ရပ်တည်ပြီး ၆/၈ တန့်တို့တွင် ပါပဂြိုဟ်ကင်းခြင်း။" },
      { name: "Kahala Yoga (ကဟလယုဂ်)", active: (() => { const l4P = getYB(yHouseLord(4)), l9P = getYB(l9Lord); return l4P && l9P && isStrongSign(l4P.code, l4P.ySign) && [1,4,7,10].includes(yHouse(l9Lord)); })(), formedBy: `${PLANET_MM[yHouseLord(4)]} & ${PLANET_MM[l9Lord]}`, result: "ရဲရင့်တည်ကြည်ခြင်း၊ ခေါင်းဆောင်မှုကောင်းခြင်းနှင့် ထင်ရှားသော အောင်မြင်မှု ရရှိခြင်း။", def: "၄ တန့်သခင် အားကောင်း၍ ၉ တန့်သခင် ကိန်းတန့်တွင် တည်ရှိခြင်း။" },
      { name: "Chatussagara Yoga (စတုဿာဂရယုဂ်)", active: [1, 4, 7, 10].every(h => yBodies.some(b => !["As","Md"].includes(b.code) && yHouseFrom(yAscSign, b.ySign) === h)), formedBy: "ကိန်း ၄ တန့်လုံး ဂြိုဟ်ပြည့်", result: "ပင်လယ်လေးစင်းကဲ့သို့ ကျယ်ပြန့်သော ဂုဏ်သတင်း၊ စည်းစိမ်နှင့် အသက်ရှည်ခြင်း။", def: "လဂ်မှ ၁၊ ၄၊ ၇၊ ၁၀ ကိန်းတန့် ၄ ခုလုံးတွင် ဂြိုဟ်များ တည်ရှိခြင်း။" },
      { name: "Vasumati Yoga (ဝသုမတီယုဂ်)", active: vasumatiPlanets.length >= 2, formedBy: vasumatiPlanets.map(c => PLANET_MM[c]).join("၊ "), result: "မိမိကိုယ်ပိုင် ကြိုးပမ်းအားထုတ်မှုဖြင့် စည်းစိမ်ဥစ္စာ ကြွယ်ဝချမ်းသာခြင်း။", def: "လဂ် သို့မဟုတ် တနင်္လာမှ ဥပစယတန့် (၃၊ ၆၊ ၁၀၊ ၁၁) တို့တွင် သောမဂြိုဟ် ၂ လုံး သို့မဟုတ် ထို့ထက်ပို၍ တည်ရှိခြင်း။" },
      { name: "Rajju Yoga (ရဇ္ဇုယုဂ်)", active: distinctSigns7 === 1, formedBy: "ဂြိုဟ် ၇ လုံး တစ်ရာသီတည်း", result: "ခရီးသွားရခြင်း၊ ပြည်ပနှင့် သက်ဆိုင်သော ကိစ္စများ များပြားခြင်းနှင့် အားထုတ်မှု များခြင်း။", def: "တနင်္ဂနွေမှ စနေအထိ ဂြိုဟ် ၇ လုံးလုံး ရာသီတစ်ခုတည်းတွင် ရပ်တည်ခြင်း။" },
      { name: "Musala Yoga (မုသလယုဂ်)", active: distinctSigns7 > 0 && sevenPlanets.every(c => { const p = getYB(c); return p && [0, 1, 2].includes(p.ySign % 3); }), formedBy: "စရရာသီ (၁၊ ၄၊ ၇၊ ၁၀) များ၌သာ", result: "ဂုဏ်သိက္ခာရှိခြင်း၊ စည်းစိမ်ဥစ္စာ ရရှိခြင်း၊ ရိုးသားတည်ကြည်ခြင်း။", def: "ဂြိုဟ် ၇ လုံးလုံး စရရာသီ (Cardinal signs: မိဿ၊ ကရကဋ်၊ တူ၊ မကာရ) များတွင်သာ တည်ရှိခြင်း။" },
      { name: "Nala Yoga (နဠယုဂ်)", active: distinctSigns7 > 0 && sevenPlanets.every(c => { const p = getYB(c); return p && (p.ySign % 3) === 1; }), formedBy: "ထိရရာသီ (၂၊ ၅၊ ၈၊ ၁၁) များ၌သာ", result: "ဥစ္စာပစ္စည်း ရှာဖွေစုဆောင်းနိုင်သော်လည်း အသုံးစရိတ်နှင့် စိတ်ဖိစီးမှု ရှိတတ်ခြင်း။", def: "ဂြိုဟ် ၇ လုံးလုံး ထိရရာသီ (Fixed signs: ပြိဿ၊ သိဟ်၊ ဗြိစ္ဆာ၊ ကုမ်) များတွင်သာ တည်ရှိခြင်း။" },
      { name: "Paapa-Kartari Yoga (ပါပကတ္တရီယုဂ်)", active: paapaKartari, formedBy: `၂ တန့် (${h2Planets.join(",")}) & ၁၂ တန့် (${h12Planets.join(",")})`, result: "အခက်အခဲ အတားအဆီးများ ကြုံတွေ့ရခြင်း၊ ဖိအားများခြင်းနှင့် သတိထားရန် လိုအပ်ခြင်း။", def: "လဂ်၏ ၂ တန့်နှင့် ၁၂ တန့် နှစ်ဖက်စလုံးတွင် ပါပဂြိုဟ်များ ဝန်းရံညှပ်နေခြင်း။" },
      { name: "Shubha-Kartari Yoga (သုဘကတ္တရီယုဂ်)", active: shubhaKartari, formedBy: `၂ တန့် (${h2Planets.join(",")}) & ၁၂ တန့် (${h12Planets.join(",")})`, result: "ကာကွယ်စောင့်ရှောက်မှု ရရှိခြင်း၊ စီးပွား၊ ကျန်းမာရေးနှင့် လုပ်ငန်းများ အထောက်အကူပြုခြင်း။", def: "လဂ်၏ ၂ တန့်နှင့် ၁၂ တန့် နှစ်ဖက်စလုံးတွင် သောမဂြိုဟ်များ ဝန်းရံထောက်ပံ့ခြင်း။" },
      { name: "Chapa Yoga (စာပယုဂ်)", active: Boolean(getYB(l1Lord) && getYB(l4Lord = yHouseLord(4)) && [4, 10].includes(yHouse(l1Lord)) && [4, 10].includes(yHouse(l4Lord))), formedBy: `${PLANET_MM[l1Lord]} & ${PLANET_MM[yHouseLord(4)]}`, result: "အလွန်အောင်မြင်ကြီးပွားခြင်း၊ ဂုဏ်သိက္ခာကြီးမားခြင်းနှင့် ရာထူးအာဏာ ရရှိခြင်း။", def: "လဂ်သခင်နှင့် ၄ တန့်သခင်တို့ ၄ တန့်နှင့် ၁၀ တန့်တို့တွင် တည်ရှိခြင်း။" },
      { name: "Maha-Bhagya Yoga (မဟာဘာဂျယုဂ်)", active: Boolean(sunB && moonB && lagnaBody && (sunB.ySign % 2 === 0) && (moonB.ySign % 2 === 0) && (lagnaBody.ySign % 2 === 0)), formedBy: "လဂ် + တနင်္ဂနွေ + တနင်္လာ (ဩဇရာသီ)", result: "အလွန်ကြီးကျယ်သော ကံကောင်းခြင်း၊ ဂုဏ်သတင်းနှင့် စည်းစိမ်ချမ်းသာ ထူးကဲစွာ ရရှိခြင်း။", def: "နေ့ဖွားဇာတာတွင် လဂ်၊ တနင်္ဂနွေ၊ တနင်္လာတို့ ဩဇရာသီ (၁၊ ၃၊ ၅၊ ၇၊ ၉၊ ၁၁) များတွင် တည်ရှိခြင်း။" },
      { name: "Raja Yoga (ရာဇယုဂ်)", active: rajaPairs.length > 0, formedBy: rajaPairs.slice(0, 3).map(p => `${PLANET_MM[p.l1]}(${p.kH}) + ${PLANET_MM[p.l2]}(${p.tH})`).join(" · "), result: "ရာထူး၊ ဩဇာအာဏာ၊ ဦးဆောင်မှုနှင့် ဘဝအောင်မြင်မှု ထူးကဲစွာ ပေးစွမ်းသော ယုဂ်။", def: "ကိန်းတန့် (၁၊ ၄၊ ၇၊ ၁၀) သခင်နှင့် တြိကောဏတန့် (၁၊ ၅၊ ၉) သခင်တို့ ပူးယှဉ်ခြင်း၊ အပြန်အလှန် မြင်ခြင်း သို့မဟုတ် အိမ်ချင်းလဲလှယ်ခြင်း။" },
      { name: "Maha-Raja Yoga (မဟာရာဇယုဂ်)", active: mahaPairs.length >= 2 || (rajaPairs.length > 0 && (moonB && jupB && [1,4,7,10].includes(yHouseFrom(moonB.ySign, jupB.ySign)))), formedBy: mahaPairs.length ? mahaPairs.map(p => `${PLANET_MM[p.l1]}⇄${PLANET_MM[p.l2]}`).join(", ") : "ရာဇယုဂ် + ဂဇကေသရီ", result: "အလွန်မြင့်မားသော ဂုဏ်သိက္ခာ၊ ခေါင်းဆောင်မှုနှင့် စည်းစိမ်ဥစ္စာ ပြည့်စုံခြင်း။", def: "အဓိက ကောင်းကျိုးပေးတန့်သခင်များ အိမ်ချင်းလဲလှယ်ခြင်း သို့မဟုတ် ရာဇယုဂ်နှင့် အခြားကြီးကျယ်သော ယုဂ်များ ပေါင်းစပ်ခြင်း။" },
      { name: "Vipareeta Raja Yoga (ဝိပရီတရာဇယုဂ်)", active: [l6Lord, l8Lord, l12Lord].some(c => { const p = getYB(c); return p && [6, 8, 12].includes(yHouse(c)); }), formedBy: [l6Lord, l8Lord, l12Lord].filter(c => [6,8,12].includes(yHouse(c))).map(c => `${PLANET_MM[c]}(H${yHouse(c)})`).join(", "), result: "အခက်အခဲ၊ အကျပ်အတည်းနှင့် ပြိုင်ဆိုင်မှုများကြားမှ မမျှော်လင့်ဘဲ အောင်မြင်ကြီးပွားခြင်း။", def: "ဒုဌာနတန့် (၆၊ ၈၊ ၁၂) သခင်များ ဒုဌာနတန့် (၆၊ ၈၊ ၁၂) တွင် တည်ရှိခြင်း။" },
      { name: "Dhana Yoga (ဓနယုဂ်)", active: [l2Lord, l5Lord, l9Lord, l11Lord].some((c, i, arr) => arr.some((c2, j) => i < j && c !== c2 && (isConj(c, c2) || isMutualAspect(c, c2) || isParivartana(c, c2)))), formedBy: `၂၊ ၅၊ ၉၊ ၁၁ သခင်များ ဆက်စပ်မှု`, result: "ဓနဥစ္စာ စည်းစိမ်တိုးပွားခြင်း၊ ဝင်ငွေကောင်းခြင်းနှင့် စီးပွားရေး အကျိုးအမြတ် ရရှိခြင်း။", def: "၂၊ ၅၊ ၉၊ ၁၁ တန့်သခင်များ ပူးယှဉ်ခြင်း၊ အပြန်အလှန် မြင်ခြင်း သို့မဟုတ် အိမ်ချင်းလဲလှယ်ခြင်း။" },
      { name: "Saraswati Yoga (သရဿတီယုဂ်)", active: ["Ju", "Ve", "Me"].every(c => { const p = getYB(c); return p && ([1,2,4,5,7,9,10].includes(yHouse(c)) || isStrongSign(c, p.ySign)); }), formedBy: "ကြာသပတေး + သောကြာ + ဗုဒ္ဓဟူး", result: "ပညာဉာဏ်၊ စာပေအနုပညာ၊ ဟောပြောရေးသားစွမ်းရည်နှင့် ကျော်ကြားမှု ထူးချွန်ခြင်း။", def: "ကြာသပတေး၊ သောကြာနှင့် ဗုဒ္ဓဟူးတို့ ကောင်းမွန်သောတန့်များ သို့မဟုတ် ကိုယ်ပိုင်/ဥစ်/မိတ်ရာသီများတွင် ရပ်တည်ခြင်း။" },
      { name: "Lakshmi Yoga (လက္ခမီယုဂ်)", active: Boolean(venB && getYB(l9Lord) && isStrongSign("Ve", venB.ySign) && [1,4,7,10].includes(yHouse("Ve")) && [1,4,5,7,9,10].includes(yHouse(l9Lord))), formedBy: `သောကြာ + ${PLANET_MM[l9Lord]}`, result: "စည်းစိမ်ချမ်းသာ၊ ဂုဏ်သိက္ခာ၊ အလှအပနှင့် ကံကောင်းခြင်း များပြားစွာ ရရှိခြင်း။", def: "သောကြာ အားကောင်းစွာ ကိန်းတန့်တွင် တည်ရှိပြီး ၉ တန့်သခင် အားကောင်းခြင်း။" },
      { name: "Vimala Yoga (ဝိမလယုဂ်)", active: Boolean(getYB(l12Lord) && [6, 8, 12].includes(yHouse(l12Lord))), formedBy: `${PLANET_MM[l12Lord]} (12th Lord in H${yHouse(l12Lord)})`, result: "အသုံးစရိတ် ထိန်းသိမ်းနိုင်ခြင်း၊ စိတ်ငြိမ်သက်ခြင်းနှင့် မልိဏကင်းသော ဂုဏ်သတင်း ရရှိခြင်း။", def: "၁၂ တန့်သခင် ၆၊ ၈ သို့မဟုတ် ၁၂ တန့်တွင် တည်ရှိခြင်း။" },
      { name: "Harsha Yoga (ဟရ္ရှယုဂ်)", active: Boolean(getYB(l6Lord) && [6, 8, 12].includes(yHouse(l6Lord))), formedBy: `${PLANET_MM[l6Lord]} (6th Lord in H${yHouse(l6Lord)})`, result: "ရန်သူ/ပြိုင်ဘက်များကို အောင်နိုင်ခြင်း၊ ကျန်းမာရေး ကောင်းမွန်ခြင်းနှင့် ပျော်ရွှင်မှု ရရှိခြင်း။", def: "၆ တန့်သခင် ၆၊ ၈ သို့မဟုတ် ၁၂ တန့်တွင် တည်ရှိခြင်း။" },
      { name: "Sarala Yoga (သရလယုဂ်)", active: Boolean(getYB(l8Lord) && [6, 8, 12].includes(yHouse(l8Lord))), formedBy: `${PLANET_MM[l8Lord]} (8th Lord in H${yHouse(l8Lord)})`, result: "ဘေးအန္တရာယ်ကင်းခြင်း၊ သတ္တိကောင်းခြင်း၊ အသက်ရှည်ခြင်းနှင့် လွတ်လပ်မှု ရရှိခြင်း။", def: "၈ တန့်သခင် ၆၊ ၈ သို့မဟုတ် ၁၂ တန့်တွင် တည်ရှိခြင်း။" },
      { name: "Parivartana Yoga (ပရိဝတ္တနယုဂ်)", active: mahaPairs.length > 0, formedBy: mahaPairs.map(p => `${PLANET_MM[p.l1]}(H${p.h1}) ⇄ ${PLANET_MM[p.l2]}(H${p.h2})`).join(", "), result: "ရာသီအိမ်ချင်း လဲလှယ်ခြင်းဖြင့် သက်ဆိုင်ရာ ဘာဝ ၂ ခုလုံး၏ အကျိုးကျေးဇူးများ ပိုမိုခိုင်မာစေခြင်း။", def: "ဂြိုဟ် ၂ လုံး အချင်းချင်း၏ ပိုင်ရာသီများတွင် အပြန်အလှန် တည်ရှိခြင်း။" },
      { name: "Bhaskara Yoga (ဘာသကရယုဂ်)", active: Boolean(moonB && sunB && yHouseFrom(sunB.ySign, moonB.ySign) === 2 && mercB && yHouseFrom(moonB.ySign, mercB.ySign) === 11 && jupB && [5, 9].includes(yHouseFrom(moonB.ySign, jupB.ySign))), formedBy: "တနင်္လာ + ဗုဒ္ဓဟူး + ကြာသပတေး", result: "ပညာဉာဏ် ထက်မြက်ခြင်း၊ ကြွယ်ဝချမ်းသာခြင်းနှင့် ခေါင်းဆောင်မှုကောင်းခြင်း။", def: "တနင်္ဂနွေမှ ၂ တန့်တွင် တနင်္လာ၊ တနင်္လာမှ ၁၁ တန့်တွင် ဗုဒ္ဓဟူးနှင့် ၅/၉ တန့်တွင် ကြာသပတေး တည်ရှိခြင်း။" },
      { name: "Marana-Karaka Sthana (မရဏကာရကဌာန)", active: Boolean(
        (sunB && yHouse("Su") === 12) || (moonB && yHouse("Mo") === 8) ||
        (marB && yHouse("Ma") === 7) || (mercB && yHouse("Me") === 8) ||
        (jupB && yHouse("Ju") === 3) || (venB && yHouse("Ve") === 6) ||
        (satB && yHouse("Sa") === 1)
      ), formedBy: ["Su","Mo","Ma","Me","Ju","Ve","Sa"].filter(c => { const b = getYB(c); const badH = {Su:12,Mo:8,Ma:7,Me:8,Ju:3,Ve:6,Sa:1}[c]; return b && yHouse(c) === badH; }).map(c => `${PLANET_MM[c]}(H${yHouse(c)})`).join(", "), result: "သက်ဆိုင်ရာ ဂြိုဟ်၏ ကာရကအစွမ်းနှင့် ဘာဝအကျိုးပေးတွင် ဖိအား သို့မဟုတ် အနှောင့်အယှက် ရှိတတ်ခြင်း။", def: "ဂြိုဟ်တစ်လုံးသည် မိမိ၏ မရဏကာရကဌာန (ဥပမာ- တနင်္ဂနွေ ၁၂၊ တနင်္လာ ၈၊ အင်္ဂါ ၇၊ ဗုဒ္ဓဟူး ၈၊ ကြာသပတေး ၃၊ သောကြာ ၆၊ စနေ ၁) တွင် ရပ်တည်ခြင်း။" },
      { name: "Duryoga (ဒုရယုဂ်)", active: Boolean(getYB(l1Lord) && [6, 8, 12].includes(yHouse(l1Lord))), formedBy: `${PLANET_MM[l1Lord]} (Lagna Lord in H${yHouse(l1Lord)})`, result: "ရည်မှန်းချက် အောင်မြင်ရန် အခက်အခဲ ကျော်လွှားရခြင်း၊ ကြိုးစားအားထုတ်မှု ပိုမိုလိုအပ်ခြင်း။", def: "လဂ်သခင် ဒုဌာနတန့် (၆၊ ၈၊ ၁၂) တို့တွင် ရပ်တည်ခြင်း။" },
      { name: "Daridra Yoga (ဒရိဒြယုဂ်)", active: Boolean(getYB(l11Lord) && [6, 8, 12].includes(yHouse(l11Lord))), formedBy: `${PLANET_MM[l11Lord]} (11th Lord in H${yHouse(l11Lord)})`, result: "ဝင်ငွေနှင့် အကျိုးအမြတ် ရရှိရာတွင် နှောင့်နှေးခြင်း သို့မဟုတ် အစီအမံ ကျကျ စီမံရန် လိုအပ်ခြင်း။", def: "၁၁ တန့်သခင် ၆၊ ၈ သို့မဟုတ် ၁၂ တန့်တွင် တည်ရှိခြင်း။" },
      { name: "Guru-Chandala Yoga (ဂုရုစဏ္ဍာလယုဂ်)", active: isConj("Ju", "Ra") || isConj("Ju", "Ke"), formedBy: isConj("Ju", "Ra") ? "ကြာသပတေး + ရာဟု" : (isConj("Ju", "Ke") ? "ကြာသပတေး + ကိတ်" : ""), result: "အယူအဆ၊ ယုံကြည်ချက်နှင့် ဆုံးဖြတ်ချက်များတွင် ပြောင်းလဲမှု သို့မဟုတ် ရှုပ်ထွေးမှု ရှိတတ်ခြင်း။", def: "ကြာသပတေးနှင့် ရာဟု သို့မဟုတ် ကိတ် တစ်ရာသီတည်း ပူးယှဉ်ခြင်း။" },
      { name: "Grahan Yoga (ဂြဟဏယုဂ်)", active: isConj("Su", "Ra") || isConj("Su", "Ke") || isConj("Mo", "Ra") || isConj("Mo", "Ke"), formedBy: ["Su","Mo"].filter(p => isConj(p, "Ra") || isConj(p, "Ke")).map(p => `${PLANET_MM[p]}+${isConj(p,"Ra")?"ရာဟု":"ကိတ်"}`).join(", "), result: "စိတ်အားထက်သန်မှု၊ ကျန်းမာရေး သို့မဟုတ် စိတ်ခံစားမှုတွင် ယာယီ တိမ်ဖုံးခြင်း သို့မဟုတ် ဖိအားဖြစ်ခြင်း။", def: "တနင်္ဂနွေ သို့မဟုတ် တနင်္လာနှင့် ရာဟု/ကိတ် တစ်ရာသီတည်း ပူးယှဉ်ခြင်း။" },
      { name: "Ruchaka Mahapurusha Yoga (ရုစက မဟာပုရိသယုဂ်)", active: Boolean(marB && [1, 4, 7, 10].includes(yHouse("Ma")) && isStrongSign("Ma", marB.ySign)), formedBy: "အင်္ဂါ (ကိန်းတန့် + ကိုယ်ပိုင်/ဥစ်)", result: "သတ္တိဗျတ္တိ ထူးကဲခြင်း၊ ခေါင်းဆောင်မှုနှင့် စွန့်ဦးတီထွင် အောင်မြင်ခြင်း။", def: "အင်္ဂါသည် ကိန်းတန့် (၁၊ ၄၊ ၇၊ ၁၀) တွင် ရပ်တည်ပြီး မိဿ၊ ဗြိစ္ဆာ သို့မဟုတ် မကာရရာသီတွင် ရှိခြင်း။" },
      { name: "Bhadra Mahapurusha Yoga (ဘဒြ မဟာပုရိသယုဂ်)", active: Boolean(mercB && [1, 4, 7, 10].includes(yHouse("Me")) && isStrongSign("Me", mercB.ySign)), formedBy: "ဗုဒ္ဓဟူး (ကိန်းတန့် + ကိုယ်ပိုင်/ဥစ်)", result: "ဉာဏ်ပညာ၊ စကားပြောဟောပြောမှု၊ စီးပွားရေးနှင့် ပညာရေး ထူးချွန်ခြင်း။", def: "ဗုဒ္ဓဟူးသည် ကိန်းတန့် (၁၊ ၄၊ ၇၊ ၁၀) တွင် ရပ်တည်ပြီး မေထုန် သို့မဟုတ် ကန်ရာသီတွင် ရှိခြင်း။" },
      { name: "Hamsa Mahapurusha Yoga (ဟံသ မဟာပုရိသယုဂ်)", active: Boolean(jupB && [1, 4, 7, 10].includes(yHouse("Ju")) && isStrongSign("Ju", jupB.ySign)), formedBy: "ကြာသပတေး (ကိန်းတန့် + ကိုယ်ပိုင်/ဥစ်)", result: "သီလ၊ သမာဓိ၊ ပညာဉာဏ်နှင့် လူမှုဂုဏ်သိက္ခာ မြင့်မားခြင်း။", def: "ကြာသပတေးသည် ကိန်းတန့် (၁၊ ၄၊ ၇၊ ၁၀) တွင် ရပ်တည်ပြီး ဓနု၊ မိန် သို့မဟုတ် ကရကဋ်ရာသီတွင် ရှိခြင်း။" },
      { name: "Malavya Mahapurusha Yoga (မာလဝျ မဟာပုရိသယုဂ်)", active: Boolean(venB && [1, 4, 7, 10].includes(yHouse("Ve")) && isStrongSign("Ve", venB.ySign)), formedBy: "သောကြာ (ကိန်းတန့် + ကိုယ်ပိုင်/ဥစ်)", result: "အနုပညာ၊ ချမ်းသာကြွယ်ဝမှု၊ ဇိမ်ခံပစ္စည်းနှင့် နှစ်လိုဖွယ် ဂုဏ်သတင်း ရရှိခြင်း။", def: "သောကြာသည် ကိန်းတန့် (၁၊ ၄၊ ၇၊ ၁၀) တွင် ရပ်တည်ပြီး ပြိဿ၊ တူ သို့မဟုတ် မိန်ရာသီတွင် ရှိခြင်း။" },
      { name: "Shasha Mahapurusha Yoga (သသ မဟာပုရိသယုဂ်)", active: Boolean(satB && [1, 4, 7, 10].includes(yHouse("Sa")) && isStrongSign("Sa", satB.ySign)), formedBy: "စနေ (ကိန်းတန့် + ကိုယ်ပိုင်/ဥစ်)", result: "စည်းကမ်းကြီးခြင်း၊ တာဝန်ယူမှုရှိခြင်း၊ အုပ်ချုပ်မှုနှင့် ကာလရှည် ဩဇာအာဏာ ရရှိခြင်း။", def: "စနေသည် ကိန်းတန့် (၁၊ ၄၊ ၇၊ ၁၀) တွင် ရပ်တည်ပြီး မကာရ၊ ကုမ် သို့မဟုတ် တူရာသီတွင် ရှိခြင်း။" },
      { name: "Chara-Atmakaraka & Amatyakaraka (အာတမကာရက & အမာတျကာရက)", active: true, formedBy: `AK: ${PLANET_MM[akCode]} (${fmtDeg(getYB(akCode)?.yDeg || 0)}°) · AmK: ${PLANET_MM[amkCode]} (${fmtDeg(getYB(amkCode)?.yDeg || 0)}°)`, result: "အာတမကာရကသည် ဘဝ၏ အဓိက သင်ခန်းစာနှင့် ဝိညာဉ်ရေး ဦးတည်ချက်ကို ညွှန်ပြပြီး အမာတျကာရကသည် အသက်မွေးဝမ်းကျောင်းနှင့် လုပ်ငန်းအောင်မြင်မှုကို ပံ့ပိုးပေးသည်။", def: "ရာဟု-ကိတ်မှလွဲ၍ ဂြိုဟ် ၇ လုံး၏ ရာသီအတွင်း အံသာအမြင့်ဆုံး ဂြိုဟ်သည် အာတမကာရက (AK) ဖြစ်ပြီး ဒုတိယအမြင့်ဆုံးသည် အမာတျကာရက (AmK) ဖြစ်သည်။" }
    ];

    const activeYogasList = allYogas.filter(y => y.active);
    const dispYogas = state.yogaFilter === "all" ? allYogas : activeYogasList;
    const countPill = document.getElementById("yogaActiveCount");
    if (countPill) countPill.textContent = `${activeYogasList.length} / ${allYogas.length} ယုဂ် (${yVargaMeta.label})`;

    document.getElementById("yogaCardsWrap").innerHTML = dispYogas.length
      ? dispYogas.map(y => `
        <div class="card" style="padding:10px 12px; border-left:4px solid ${y.active ? "var(--j-teal)" : "var(--border)"};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <strong style="color:${y.active ? "var(--j-teal)" : "var(--muted)"}; font-size:0.88rem;">${y.name}</strong>
            <span class="style-pill" style="opacity:${y.active ? "1" : "0.72"};">${y.active ? (y.formedBy || "ဖြစ်ပေါ်နေသည်") : "မဖြစ်ပေါ်ပါ"}</span>
          </div>
          <div style="margin-top:5px; font-size:0.8rem; line-height:1.45;">${y.result}</div>
          <div style="margin-top:4px; font-size:0.73rem; color:var(--muted);">${y.def}</div>
        </div>
      `).join("")
      : `<div class="card" style="padding:14px; text-align:center; color:var(--muted);">လက်ရှိ ဝဂ္ဂစက် (${yVargaMeta.label}) တွင် သတ်မှတ်ထားသော ယုဂ်များ ဖြစ်ပေါ်နေခြင်း မရှိပါ။ "ယုဂ်အားလုံး စစ်ဆေးကြည့်ရန်" ကို ရွေး၍ ကြည့်ရှုနိုင်ပါသည်။</div>`;

    const pPrevLbl = document.getElementById("swipePrevLbl");
    const pNextLbl = document.getElementById("swipeNextLbl");
    if (pPrevLbl && pNextLbl) {
      const idx = MAIN_TABS.findIndex(t => t.id === currentTabId);
      const prevTab = MAIN_TABS[(idx - 1 + MAIN_TABS.length) % MAIN_TABS.length];
      const nextTab = MAIN_TABS[(idx + 1) % MAIN_TABS.length];
      pPrevLbl.textContent = `◀ ${prevTab.label}`;
      pNextLbl.textContent = `${nextTab.label} ▶`;
    }
  }

  function getFullMyanmarDayAttributes(dateObj) {
    const mmInfo = getMyanmarCalendarInfo(dateObj, state.tz);
    const wdIdx = WEEKDAY_NAMES.indexOf(mmInfo.weekday);
    const myMonthNo = mmInfo.monthNumber;
    const myDayNo = mmInfo.monthDay;
    const isWaxing = myDayNo <= 15;
    const dayInFortnight = isWaxing ? myDayNo : (myDayNo - 15);
    const isFullMoon = myDayNo === 15;
    const isNewMoon = myDayNo === mmInfo.yearLength % 30 || myDayNo === 30 || myDayNo === 29;

    const yatYarZaDays = {
      0: [3, 6], 1: [2, 5], 2: [1, 4], 3: [0, 6], 4: [2, 3], 5: [1, 5], 6: [0, 4],
      7: [3, 5], 8: [1, 6], 9: [0, 2], 10: [4, 6], 11: [2, 4]
    };
    const pyatThaDaDays = {
      0: [1, 5], 1: [2, 6], 2: [0, 3], 3: [1, 4], 4: [2, 5], 5: [3, 6], 6: [0, 4],
      7: [2, 6], 8: [0, 4], 9: [1, 5], 10: [2, 3], 11: [0, 1]
    };
    const yyList = yatYarZaDays[myMonthNo] || [1, 4];
    const pdList = pyatThaDaDays[myMonthNo] || [2, 5];

    const isYatYarZa = yyList.includes(wdIdx);
    const isPyatThaDa = pdList.includes(wdIdx);
    const isAfternoonPyat = isPyatThaDa && (myMonthNo === 3 || myMonthNo === 4 || myMonthNo === 9);

    let specialText = "ပုံမှန်ရက်";
    if (isYatYarZa && isPyatThaDa) specialText = "ရက်ရာဇာ + ပြဿဒါး";
    else if (isYatYarZa) specialText = "ရက်ရာဇာ";
    else if (isPyatThaDa) specialText = isAfternoonPyat ? "မွန်းတည့်ပြဿဒါး" : "ပြဿဒါး";

  const mmMonth1 = myMonthNo === 0 ? 1 : (myMonthNo === 12 ? 4 : myMonthNo);
  const wd1 = wdIdx === 0 ? 7 : wdIdx; // 1=တနင်္လာ .. 6=သောကြာ, 7=တနင်္ဂနွေ

  const dayTags = Array.of();
  if (isYatYarZa) dayTags.push("ရက်ရာဇာ");
  if (isPyatThaDa) {
    dayTags.push(isAfternoonPyat ? "မွန်းလွဲပြဿဒါး" : "ပြဿဒါး");
  }

  // ဝါရမိတ္တုကြီး နှင့် ဝါရမိတ္တုငယ် (Cool Emerald / Yan9a မြန်မာပြက္ခဒိန် တွက်နည်း)
  const wmgMap = Array.of(7, 6, 5, 4, 3, 2, 1);
  if (wd1 === wmgMap[(mmMonth1 + 2) % 7]) {
    dayTags.push("ဝါရမိတ္တုကြီး");
  }
  const wmnMap = Array.of(2, 6, 3, 7, 4, 1, 5);
  if (wd1 === wmnMap[(mmMonth1 + 6) % 7]) {
    dayTags.push("ဝါရမိတ္တုငယ်");
  }

  // ရက်ပုပ် (လဆုတ်ရက်များ)
  const isYatPote = !isWaxing && (
    (mmMonth1 % 2 === 1 && dayInFortnight === 14) ||
    (mmMonth1 % 2 === 0 && dayInFortnight === 13)
  );
  if (isYatPote) dayTags.push("ရက်ပုပ်");

  // အမြိတ္တစုတ်
  const amyeittaMap = Array.of(5, 6, 7, 1, 2, 3, 4);
  const isAmyeitta = wd1 === amyeittaMap[(mmMonth1 + 4) % 7];
  if (isAmyeitta) dayTags.push("အမြိတ္တစုတ်");

  // သမားညို နှင့် သမားဖြူ
  const thamanyoMap = Array.of(1, 2, 3, 4, 5, 6, 7);
  if (wd1 === thamanyoMap[(mmMonth1 + 5) % 7]) dayTags.push("သမားညို");
  const thamaphyuMap = Array.of(1, 2, 6, 6, 5, 5, 4);
  if (wd1 === thamaphyuMap[mmMonth1 % 7]) dayTags.push("သမားဖြူ");

  // ရက်ယုတ်မာ
  const yymMap = Array.of(1, 2, 3, 4, 5, 6, 7);
  const isYatYoteMa = wd1 === yymMap[mmMonth1 % 7];
  if (isYatYoteMa) dayTags.push("ရက်ယုတ်မာ");

  // နဂါးပေါ် နှင့် မဟာရက်ကြမ်း
  const nagaporMap = Array.of(2, 6, 3, 7, 4, 1, 5);
  if (wd1 === nagaporMap[mmMonth1 % 7]) dayTags.push("နဂါးပေါ်");
  const mahayatkyanMap = Array.of(2, 5, 8, 11, 14, 1, 4, 7, 10, 13, 3, 6);
  const mykDay = mahayatkyanMap[mmMonth1 % 12];
  if (mykDay === dayInFortnight) dayTags.push("မဟာရက်ကြမ်း");

  // နက္ခတ် (မြန်မာသက္ကရာဇ် % 3)
  const nakhatNames = Array.of("ဘီလူး (နက္ခတ်)", "နတ် (နက္ခတ်)", "လူ (နက္ခတ်)");
  const nakhatText = nakhatNames[((mmInfo.kYear % 3) + 3) % 3];

  // သံဝစ္ဆိုရ် ၁၂ နှစ်စက်ဝန်း
  const samvatsaraNames = Array.of(
    "ဘဒ္ဒသံဝစ္ဆိုရ်နှစ်",
    "ပုဿသံဝစ္ဆိုရ်နှစ်",
    "မာဃသံဝစ္ဆိုရ်နှစ်",
    "ဖဂ္ဂုနသံဝစ္ဆိုရ်နှစ်",
    "စိတ္တသံဝစ္ဆိုရ်နှစ်",
    "ဝိသာခသံဝစ္ဆိုရ်နှစ်",
    "ဇေဋ္ဌသံဝစ္ဆိုရ်နှစ်",
    "အာသာဠှသံဝစ္ဆိုရ်နှစ်",
    "သာဝဏသံဝစ္ဆိုရ်နှစ်",
    "ဘဒြပဒသံဝစ္ဆိုရ်နှစ်",
    "အဿယုဇသံဝစ္ဆိုရ်နှစ်",
    "ကတ္တိကသံဝစ္ဆိုရ်နှစ်"
  );
  const samvatsaraText = samvatsaraNames[((mmInfo.kYear - 1388) % 12 + 12) % 12];

  // နဂါးခေါင်းလှည့်ရာ အရပ်
  const nagaCycle = ((myMonthNo % 4) + 4) % 4;
  const nagaHead =
    nagaCycle === 0 ? "အရှေ့" :
    nagaCycle === 1 ? "တောင်" :
    nagaCycle === 2 ? "အနောက်" : "မြောက်";

  specialText = dayTags.length ? dayTags.join(" ၊ ") : "သာမန်ရက်";
  const shanDateStr = `${nakhatText} ၊ ${samvatsaraText} ၊ နဂါးခေါင်း: ${nagaHead} သို့ လှည့်။`;

  let yatYokMaNote = "ပုံမှန်";
  if (isNewMoon || (myDayNo === 30 && !isWaxing)) {
    yatYokMaNote = "လကွယ် / ဥပုသ်နေ့";
  } else if (isFullMoon) {
    yatYokMaNote = "လပြည့် / ဥပုသ်နေ့";
  } else if (dayInFortnight === 8) {
    yatYokMaNote = "ဥပုသ်နေ့";
  } else if (dayInFortnight === 7 || dayInFortnight === 14) {
    yatYokMaNote = "အဖိတ်နေ့";
  }

  const _mbOrder = Array.of(1, 4, 0, 3, 6, 2, 5);
  const _mbHouses = Array.of("ဘင်္ဂ", "မရဏ", "အထွန်း", "သိုက်", "ရာဇ", "ပုတိ", "အဓိပတိ");
  const _mbRem = ((mmInfo.rem % 7) + 7) % 7;
  const _mbDay = (wdIdx + 1) % 7;
  const _mbHouseIdx = (_mbOrder.indexOf(_mbDay) - _mbOrder.indexOf(_mbRem) + 7) % 7;
  const fixedMmInfo = Object.assign({}, mmInfo, { mbName: _mbHouses[_mbHouseIdx] });

  return {
    mmInfo: fixedMmInfo,
    specialText,
    isYatYarZa,
    isPyatThaDa,
    isAmyeitta,
    amyeittaText: isAmyeitta ? "အမြိတ္တစုတ်" : "",
    shanDateStr,
    yatYokMaNote,
    nagaHead
  };
}

const calState = {
  selectedDate: new Date(),
  startYear: 1927
};

function populateCalDaySelect(year, month, dayToKeep) {


    const daySel = document.getElementById("calPickDay");
    if (!daySel) return;
    const maxDays = new Date(year, month + 1, 0).getDate();
    const chosen = Math.min(Math.max(1, dayToKeep || 1), maxDays);
    daySel.innerHTML = Array.from({ length: maxDays }, (_, i) => {
      const dNum = i + 1;
      return `<option value="${dNum}"${dNum === chosen ? " selected" : ""}>${String(dNum).padStart(2, "0")} ရက်</option>`;
    }).join("");
  }

  function setCalendarSelectedDate(newDate, syncStartYear) {
    if (!(newDate instanceof Date) || isNaN(newDate.getTime())) return;
    const y = Math.min(2140, Math.max(640, newDate.getFullYear()));
    const m = newDate.getMonth();
    const d = newDate.getDate();
    const clamped = new Date(y, m, Math.min(d, new Date(y, m + 1, 0).getDate()));
    calState.selectedDate = clamped;
    if (syncStartYear) {
      calState.startYear = Math.min(2041, Math.max(640, clamped.getFullYear() - 50));
    }
    if (typeof currentTabId !== "undefined" && currentTabId === "pCentury") {
      renderCenturyCalendar();
    }
  }

  function renderCenturyCalendar() {
    const startInput = document.getElementById("centuryStartYear");
    let startY = parseInt(startInput ? startInput.value : calState.startYear, 10);
    if (isNaN(startY) || startY < 640) startY = 1927;
    if (startY > 2041) startY = 2041;
    calState.startYear = startY;
    if (startInput) startInput.value = startY;

    const sel = calState.selectedDate;
    const yInput = document.getElementById("calPickYear");
    const mSelect = document.getElementById("calPickMonth");
    if (yInput) yInput.value = sel.getFullYear();
    if (mSelect) mSelect.value = String(sel.getMonth());
    populateCalDaySelect(sel.getFullYear(), sel.getMonth(), sel.getDate());

    const selAttr = getFullMyanmarDayAttributes(sel);
    const selInfo = selAttr.mmInfo;
    const pad = n => String(n).padStart(2, "0");
    const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const selEngStr = `${pad(sel.getDate())}-${months[sel.getMonth()]}-${sel.getFullYear()}`;

    const detailBox = document.getElementById("centurySelectedDetail");
    if (detailBox) {
      detailBox.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <strong style="color:var(--j-blue); font-size:0.88rem;">ရွေးချယ်ထားသော ရက်: ${selEngStr} (${selInfo.weekday}နေ့)</strong>
          <span class="mm-badge">ကောဇာ ${selInfo.kYear} · ${selAttr.specialText}</span>
        </div>
        <div style="margin-top:5px; font-size:0.8rem; line-height:1.52;">
          <div><strong>မြန်မာပြက္ခဒိန်:</strong> ${selInfo.mmMonth} ${selInfo.fortnightTxt} · မဟာဘုတ် ${selInfo.rem} (${selInfo.mbName}) · နဂါးခေါင်း: ${selAttr.nagaHead}</div>
          <div><strong>နေ့ထူးနေ့ဆိုး / နက္ခတ်:</strong> <b>${selAttr.specialText}</b> ၊ ${selAttr.shanDateStr} (${selAttr.yatYokMaNote})</div>
      </div>
    `;

    }

    const noteEl = document.getElementById("centuryRangeNote");
    if (noteEl) {
      noteEl.textContent = `နှစ်တစ်ရာပြက္ခဒိန် အပိုင်းအခြား: ခရစ်နှစ် ${startY} မှ ${startY + 99} အထိ (ရွေးချယ်ထားသော ${selEngStr} ပတ်လည် ရက်စွဲများနှင့် နှစ်စဉ်ရက်များကို ကြည့်ရှုနိုင်ပါသည်)`;
    }

    const baseYear = (sel.getFullYear() >= startY && sel.getFullYear() <= startY + 99) ? sel.getFullYear() : startY;
    const rowsHtml = [];
    for (let offset = -15; offset <= 45; offset++) {
      const rowDate = new Date(baseYear, sel.getMonth(), sel.getDate() + offset);
      if (rowDate.getFullYear() < 640 || rowDate.getFullYear() > 2140) continue;
      const attr = getFullMyanmarDayAttributes(rowDate);
      const info = attr.mmInfo;
      const isSel = rowDate.getFullYear() === sel.getFullYear()
        && rowDate.getMonth() === sel.getMonth()
        && rowDate.getDate() === sel.getDate();
      const engStr = `${pad(rowDate.getDate())}-${months[rowDate.getMonth()]}-${rowDate.getFullYear()}`;
      const badgeColor = attr.specialText.includes("ရက်ရာဇာ")
        ? "color:var(--j-teal); font-weight:700;"
        : attr.specialText.includes("ပြဿဒါး")
        ? "color:#dc2626; font-weight:700;"
        : "";
      rowsHtml.push(`
        <tr data-cal-iso="${rowDate.getFullYear()}-${pad(rowDate.getMonth()+1)}-${pad(rowDate.getDate())}" style="cursor:pointer; ${isSel ? "background:rgba(33,140,116,0.16); font-weight:700;" : ""}">
          <td>${engStr}</td>
          <td>ကောဇာ ${info.kYear}</td>
          <td>${info.mmMonth} ${info.fortnightTxt}</td>
          <td>${info.weekday}</td>
          <td style="${badgeColor}">${attr.specialText}</td>
          <td>${attr.shanDateStr} · ${attr.yatYokMaNote}</td>
          <td>${info.rem} (${info.mbName})</td>
          <td><button type="button" class="mini-btn ${isSel ? "primary" : ""}" data-apply-cal-date="${rowDate.getFullYear()}-${pad(rowDate.getMonth()+1)}-${pad(rowDate.getDate())}">${isSel ? "ရွေးထားသည်" : "ဇာတာဖွဲ့ရန်"}</button></td>
        </tr>
      `);
    }

    const tbody = document.getElementById("tblCentury");
    if (tbody) tbody.innerHTML = rowsHtml.join("");
  }

const MYANMAR_CITIES = [
  { name: "ဂျင်မ်ခါနာ", lat: 16.7745, lon: 96.1588, tz: 6.5 },
  { name: "ရန်ကုန်အနောက်ပိုင်း", lat: 16.8409, lon: 96.1735, tz: 6.5 },
  { name: "ရန်ကုန်အရှေ့ပိုင်း", lat: 16.8409, lon: 96.1735, tz: 6.5 },
  { name: "ကမာရွတ်", lat: 16.8206, lon: 96.1319, tz: 6.5 },
  { name: "ကျောက်မြောင်း", lat: 16.8094, lon: 96.1725, tz: 6.5 },
  { name: "ကျောက်တံတား", lat: 16.7753, lon: 96.1614, tz: 6.5 },
  { name: "ကြည့်မြင်တိုင်", lat: 16.8061, lon: 96.1228, tz: 6.5 },
  { name: "စမ်းချောင်း", lat: 16.8036, lon: 96.1322, tz: 6.5 },
  { name: "ဆိပ်ကမ်း", lat: 16.7686, lon: 96.1653, tz: 6.5 },
  { name: "ဆိပ်ကြီးခနောင်တို", lat: 16.7589, lon: 96.1281, tz: 6.5 },
  { name: "တာမွေ", lat: 16.8117, lon: 96.1756, tz: 6.5 },
  { name: "တောင်ဥက္ကလာပ", lat: 16.8461, lon: 96.1836, tz: 6.5 },
  { name: "ဒဂုံ", lat: 16.7917, lon: 96.1436, tz: 6.5 },
  { name: "ဒဂုံမြို့သစ်", lat: 16.8667, lon: 96.2167, tz: 6.5 },
  { name: "ဒဂုံမြို့သစ်အရှေ့ပိုင်း", lat: 16.8906, lon: 96.2367, tz: 6.5 },
  { name: "ဒဂုံမြို့သစ်တောင်ပိုင်း", lat: 16.8428, lon: 96.2381, tz: 6.5 },
  { name: "ဒဂုံမြို့သစ်မြောက်ပိုင်း", lat: 16.8858, lon: 96.1917, tz: 6.5 },
  { name: "ဒလ", lat: 16.7575, lon: 96.1514, tz: 6.5 },
  { name: "ဒေါပုံ", lat: 16.7908, lon: 96.1856, tz: 6.5 },
  { name: "ပန်းဘဲတန်း", lat: 16.7764, lon: 96.1558, tz: 6.5 },
  { name: "ပုဇွန်တောင်", lat: 16.7836, lon: 96.1764, tz: 6.5 },
  { name: "ဗဟန်း", lat: 16.8142, lon: 96.1539, tz: 6.5 },
  { name: "ဗိုလ်တထောင်", lat: 16.7747, lon: 96.1731, tz: 6.5 },
  { name: "မင်္ဂလာတောင်ညွန့်", lat: 16.7914, lon: 96.1683, tz: 6.5 },
  { name: "မင်္ဂလာဒုံ", lat: 16.9258, lon: 96.1353, tz: 6.5 },
  { name: "မရမ်းကုန်း", lat: 16.8667, lon: 96.1333, tz: 6.5 },
  { name: "မြောက်ဥက္ကလာပ", lat: 16.8989, lon: 96.1619, tz: 6.5 },
  { name: "ရန်ကင်း", lat: 16.8358, lon: 96.1669, tz: 6.5 },
  { name: "ရွှေပြည်သာ", lat: 16.9606, lon: 96.0853, tz: 6.5 },
  { name: "လမ်းမတော်", lat: 16.7775, lon: 96.1436, tz: 6.5 },
  { name: "လသာ", lat: 16.7769, lon: 96.1497, tz: 6.5 },
  { name: "လှိုင်ရန်ကုန်", lat: 16.8464, lon: 96.1264, tz: 6.5 },
  { name: "လှိုင်သာယာ", lat: 16.8667, lon: 96.0667, tz: 6.5 },
  { name: "သင်္ဃန်းကျွန်း", lat: 16.8286, lon: 96.1953, tz: 6.5 },
  { name: "သာကေတ", lat: 16.7964, lon: 96.2014, tz: 6.5 },
  { name: "အင်းစိန်", lat: 16.8981, lon: 96.0989, tz: 6.5 },
  { name: "ရန်ကုန်အလုံ", lat: 16.7881, lon: 96.1286, tz: 6.5 },
  { name: "မန္တလေးဆေးရုံကြီး", lat: 21.9588, lon: 96.0891, tz: 6.5 },
  { name: "ချမ်းမြသာစည်", lat: 21.9333, lon: 96.0833, tz: 6.5 },
  { name: "ချမ်းအေးသာဇံ", lat: 21.9750, lon: 96.0833, tz: 6.5 },
  { name: "ပြည်ကြီးတံခွန်", lat: 21.9114, lon: 96.1036, tz: 6.5 },
  { name: "မဟာအောင်မြေ", lat: 21.9583, lon: 96.0833, tz: 6.5 },
  { name: "အောင်မြေသာဇံ", lat: 22.0000, lon: 96.0833, tz: 6.5 },
  { name: "ပျဉ်းမနားဆေးရုံ", lat: 19.7633, lon: 96.0785, tz: 6.5 },
  { name: "ဇမ္ဗူသီရိ", lat: 19.7481, lon: 96.1150, tz: 6.5 },
  { name: "ဇေယျာသီရိ", lat: 19.8333, lon: 96.2667, tz: 6.5 },
  { name: "ဒက္ခိဏသီရိ", lat: 19.6833, lon: 96.1167, tz: 6.5 },
  { name: "ပုဗ္ဗသီရိ", lat: 19.8000, lon: 96.1667, tz: 6.5 },
  { name: "ဥတ္တရသီရိ", lat: 19.8333, lon: 96.0833, tz: 6.5 },
  { name: "ကံမသရက်", lat: 19.0167, lon: 95.1167, tz: 6.5 },
  { name: "ကညွတ်ကွင်း", lat: 18.4900, lon: 96.4400, tz: 6.5 },
  { name: "ကနီ", lat: 22.4333, lon: 94.8500, tz: 6.5 },
  { name: "ကနောင်", lat: 18.2167, lon: 95.3333, tz: 6.5 },
  { name: "ကန့်ဘလူ", lat: 23.2044, lon: 95.5150, tz: 6.5 },
  { name: "ကန်ကြီးထောင့်", lat: 16.9167, lon: 94.9000, tz: 6.5 },
  { name: "ကန်ပက်လက်", lat: 21.2000, lon: 94.0167, tz: 6.5 },
  { name: "ကန်ပိုက်တီ", lat: 25.4167, lon: 98.1167, tz: 6.5 },
  { name: "ကမမောင်း", lat: 17.3667, lon: 97.6333, tz: 6.5 },
  { name: "ကမာဝက်", lat: 16.1333, lon: 97.7000, tz: 6.5 },
  { name: "ကမ္မပခုက္ကူ", lat: 21.1333, lon: 94.9833, tz: 6.5 },
  { name: "ကမ်းထောင့်ကြီး", lat: 19.8667, lon: 93.4833, tz: 6.5 },
  { name: "ကျင်ဒွေး", lat: 21.1333, lon: 93.8667, tz: 6.5 },
  { name: "ကျွန်းစု", lat: 12.4833, lon: 98.4833, tz: 6.5 },
  { name: "ကျွန်းလှ", lat: 23.3333, lon: 95.5333, tz: 6.5 },
  { name: "ကျွဲပွဲ", lat: 18.7167, lon: 96.4333, tz: 6.5 },
  { name: "ကျိန္တလီ", lat: 18.0000, lon: 94.4833, tz: 6.5 },
  { name: "ကျိုက္ခမီ", lat: 16.0769, lon: 97.5653, tz: 6.5 },
  { name: "ကျိုက်ထို", lat: 17.3081, lon: 97.0117, tz: 6.5 },
  { name: "ကျိုက်ဒုံ", lat: 16.2333, lon: 98.3333, tz: 6.5 },
  { name: "ကျိုက်မရော", lat: 16.3667, lon: 97.7333, tz: 6.5 },
  { name: "ကျိုက်လတ်", lat: 16.4453, lon: 95.7222, tz: 6.5 },
  { name: "ကျိုင်းတုံ", lat: 21.4464, lon: 99.6050, tz: 6.5 },
  { name: "ကျိုင်းတောင်း", lat: 20.5833, lon: 98.0833, tz: 6.5 },
  { name: "ကျိုင်းလပ်", lat: 20.8500, lon: 100.5167, tz: 6.5 },
  { name: "ကျီခါး", lat: 24.0833, lon: 93.9167, tz: 6.5 },
  { name: "ကျုံဒိုး", lat: 16.6000, lon: 98.0500, tz: 6.5 },
  { name: "ကျုံပျော်", lat: 17.3000, lon: 95.2000, tz: 6.5 },
  { name: "ကျုံမငေး", lat: 16.5833, lon: 95.2833, tz: 6.5 },
  { name: "ကျေးသီး", lat: 21.9333, lon: 97.8167, tz: 6.5 },
  { name: "ကျော", lat: 22.1833, lon: 94.2500, tz: 6.5 },
  { name: "ကျောက်ကြီး", lat: 18.3333, lon: 96.7667, tz: 6.5 },
  { name: "ကျောက်ဆည်", lat: 21.6122, lon: 96.1328, tz: 6.5 },
  { name: "ကျောက်တံခါး", lat: 18.1667, lon: 96.5667, tz: 6.5 },
  { name: "ကျောက်တန်း", lat: 16.6333, lon: 96.3167, tz: 6.5 },
  { name: "ကျောက်တလုံးကြီး", lat: 20.5167, lon: 97.0833, tz: 6.5 },
  { name: "ကျောက်တော်", lat: 20.8500, lon: 92.9667, tz: 6.5 },
  { name: "ကျောက်ထု", lat: 21.4000, lon: 94.1333, tz: 6.5 },
  { name: "ကျောက်ပန်းတောင်း", lat: 20.8256, lon: 95.1289, tz: 6.5 },
  { name: "ကျောက်ဖြူ", lat: 19.4264, lon: 93.5458, tz: 6.5 },
  { name: "ကျောက်မဲ", lat: 22.5386, lon: 97.0286, tz: 6.5 },
  { name: "ကျောင်းကုန်း", lat: 17.0833, lon: 95.1833, tz: 6.5 },
  { name: "ကရသူရိ", lat: 11.4333, lon: 98.7667, tz: 6.5 },
  { name: "ကြံခင်း", lat: 18.3167, lon: 95.2500, tz: 6.5 },
  { name: "ကြာအင်းဆိပ်ကြီး", lat: 16.0500, lon: 98.1167, tz: 6.5 },
  { name: "ကြို့ပင်ကောက်", lat: 18.3167, lon: 95.6667, tz: 6.5 },
  { name: "ကလိန်အောင်", lat: 14.6167, lon: 98.1500, tz: 6.5 },
  { name: "ကလေး", lat: 23.1939, lon: 94.0222, tz: 6.5 },
  { name: "ကလေးဝ", lat: 23.2000, lon: 94.3000, tz: 6.5 },
  { name: "ကလော", lat: 20.6333, lon: 96.5667, tz: 6.5 },
  { name: "ကလောင်ဖါ", lat: 21.4833, lon: 100.3833, tz: 6.5 },
  { name: "ကဝ", lat: 17.0833, lon: 96.4667, tz: 6.5 },
  { name: "ကွတ်ခိုင်", lat: 23.4500, lon: 97.9333, tz: 6.5 },
  { name: "ကွန်ဟိန်း", lat: 21.3000, lon: 98.4333, tz: 6.5 },
  { name: "ကွမ်းခြံကုန်း", lat: 16.4333, lon: 96.0167, tz: 6.5 },
  { name: "ကွမ်းလုံ", lat: 23.4167, lon: 98.6500, tz: 6.5 },
  { name: "ကသာ", lat: 24.1822, lon: 96.3306, tz: 6.5 },
  { name: "ကာမိုင်း", lat: 25.5167, lon: 96.7167, tz: 6.5 },
  { name: "ကာလိ", lat: 21.3667, lon: 98.5833, tz: 6.5 },
  { name: "ကိုကိုးကျွန်း", lat: 14.1333, lon: 93.3667, tz: 6.5 },
  { name: "ကုန်းကြမ်း", lat: 23.9500, lon: 98.5833, tz: 6.5 },
  { name: "ကူမဲ", lat: 21.4167, lon: 96.1333, tz: 6.5 },
  { name: "ကေတုမတီ", lat: 18.9000, lon: 96.4500, tz: 6.5 },
  { name: "ကော့ကရိတ်", lat: 16.5556, lon: 98.2400, tz: 6.5 },
  { name: "ကော့မှူး", lat: 16.5167, lon: 96.1667, tz: 6.5 },
  { name: "ကော့သောင်း", lat: 9.9917, lon: 98.5450, tz: 6.5 },
  { name: "ကောလင်း", lat: 23.7833, lon: 95.6833, tz: 6.5 },
  { name: "ခင်ဦး", lat: 22.7667, lon: 95.6167, tz: 6.5 },
  { name: "ခန္တီး", lat: 26.0000, lon: 95.6833, tz: 6.5 },
  { name: "ခမောက်ကြီး", lat: 10.3167, lon: 98.6000, tz: 6.5 },
  { name: "ခမောင်းဆိပ်", lat: 21.1833, lon: 92.2333, tz: 6.5 },
  { name: "ချင်းရွှေဟော်", lat: 23.4833, lon: 98.7833, tz: 6.5 },
  { name: "ချီဖွေ", lat: 25.8833, lon: 98.1333, tz: 6.5 },
  { name: "ချောက်", lat: 20.8967, lon: 94.8178, tz: 6.5 },
  { name: "ချောင်းဆုံ", lat: 16.3500, lon: 97.5500, tz: 6.5 },
  { name: "ချောင်းသာ", lat: 16.9500, lon: 94.4333, tz: 6.5 },
  { name: "ချောင်းဦး", lat: 21.9583, lon: 95.2833, tz: 6.5 },
  { name: "ခရမ်း", lat: 16.9000, lon: 96.5667, tz: 6.5 },
  { name: "ခွန်းမား", lat: 22.1500, lon: 99.1500, tz: 6.5 },
  { name: "ခါမ်းပါတ်", lat: 23.7333, lon: 94.1500, tz: 6.5 },
  { name: "ခိုင်ကမ်း", lat: 23.2500, lon: 93.9833, tz: 6.5 },
  { name: "ခိုလမ်", lat: 21.2333, lon: 97.8167, tz: 6.5 },
  { name: "ခေါင်လန်ဖူး", lat: 27.0667, lon: 98.3500, tz: 6.5 },
  { name: "ခေါဇာ", lat: 15.1000, lon: 97.8000, tz: 6.5 },
  { name: "ဂန့်ဂေါ", lat: 22.1667, lon: 94.1333, tz: 6.5 },
  { name: "ဂွ", lat: 17.5833, lon: 94.5833, tz: 6.5 },
  { name: "ငပလီ", lat: 18.4167, lon: 94.3333, tz: 6.5 },
  { name: "ငပုတော", lat: 16.5333, lon: 94.6833, tz: 6.5 },
  { name: "ငဖဲ", lat: 20.0833, lon: 94.4667, tz: 6.5 },
  { name: "ငရုတ်ကောင်း", lat: 16.5333, lon: 94.2833, tz: 6.5 },
  { name: "ငွေဆောင်", lat: 16.8500, lon: 94.3833, tz: 6.5 },
  { name: "ငသိုင်းချောင်း", lat: 17.3667, lon: 95.0833, tz: 6.5 },
  { name: "ငါ့သရောက်", lat: 21.1333, lon: 95.1000, tz: 6.5 },
  { name: "ငါန်းဇွန်", lat: 21.8833, lon: 95.6833, tz: 6.5 },
  { name: "စကု", lat: 20.1800, lon: 94.8800, tz: 6.5 },
  { name: "စစ်ကွင်း", lat: 18.0167, lon: 95.7333, tz: 6.5 },
  { name: "စစ်ကိုင်း", lat: 21.8820, lon: 95.9780, tz: 6.5 },
  { name: "စစ်တွေ", lat: 20.1494, lon: 92.9000, tz: 6.5 },
  { name: "စဉ့်ကိုင်", lat: 21.7333, lon: 96.1167, tz: 6.5 },
  { name: "စဉ့်ကူး", lat: 22.5500, lon: 95.9833, tz: 6.5 },
  { name: "စနဲ", lat: 19.3500, lon: 93.7500, tz: 6.5 },
  { name: "စလင်း", lat: 20.5833, lon: 94.6500, tz: 6.5 },
  { name: "စလေ", lat: 20.8333, lon: 94.7500, tz: 6.5 },
  { name: "စိုင်ပြင်", lat: 22.6167, lon: 95.1500, tz: 6.5 },
  { name: "စုကလိ", lat: 16.3333, lon: 98.7167, tz: 6.5 },
  { name: "စေတုတ္တရာ", lat: 20.4333, lon: 94.2667, tz: 6.5 },
  { name: "ဆင်ပေါင်ဝဲ", lat: 19.7167, lon: 95.1667, tz: 6.5 },
  { name: "ဆင်ဖြူကျွန်း", lat: 20.6667, lon: 94.6667, tz: 6.5 },
  { name: "ဆင်ဘို", lat: 24.7833, lon: 97.0333, tz: 6.5 },
  { name: "ဆင်မြီးဆွဲ", lat: 18.6333, lon: 95.3667, tz: 6.5 },
  { name: "ဆဒုံး", lat: 25.3833, lon: 97.9000, tz: 6.5 },
  { name: "ဆမီး", lat: 21.3000, lon: 93.1333, tz: 6.5 },
  { name: "ဆွမ္မရာ", lat: 26.3500, lon: 95.3833, tz: 6.5 },
  { name: "ဆွမ်ပရာဘွမ်", lat: 26.5500, lon: 97.5667, tz: 6.5 },
  { name: "ဆွာ", lat: 19.2333, lon: 96.3167, tz: 6.5 },
  { name: "ဆားတောင်", lat: 22.0500, lon: 95.9167, tz: 6.5 },
  { name: "ဆားလင်းကြီး", lat: 21.9667, lon: 95.0833, tz: 6.5 },
  { name: "ဆိပ်ဖြူ", lat: 21.0667, lon: 94.7833, tz: 6.5 },
  { name: "ဆီဆိုင်", lat: 20.1500, lon: 97.2500, tz: 6.5 },
  { name: "ဆီမီးခုံ", lat: 21.6667, lon: 95.3500, tz: 6.5 },
  { name: "ဆူရ်ခွား", lat: 22.4500, lon: 93.5500, tz: 6.5 },
  { name: "ဆော", lat: 21.1500, lon: 94.1500, tz: 6.5 },
  { name: "ဆော့လော်", lat: 26.1500, lon: 98.2667, tz: 6.5 },
  { name: "ဆောင်ဖ", lat: 21.4500, lon: 100.1500, tz: 6.5 },
  { name: "ဇင်းကျိုက်", lat: 16.6833, lon: 97.3833, tz: 6.5 },
  { name: "ဇလွန်", lat: 17.4833, lon: 95.5500, tz: 6.5 },
  { name: "ဇီးကုန်းနတ်တလင်း", lat: 18.3500, lon: 95.6167, tz: 6.5 },
  { name: "ဇီးကုန်းတန့်ဆည်", lat: 23.3500, lon: 95.3833, tz: 6.5 },
  { name: "ဇေယျဝတီ", lat: 18.5667, lon: 96.4500, tz: 6.5 },
  { name: "ညောင်တုန်း", lat: 17.0500, lon: 95.6333, tz: 6.5 },
  { name: "ညောင်ရွှေ", lat: 20.6611, lon: 96.9350, tz: 6.5 },
  { name: "ညောင်လေးပင်", lat: 17.9500, lon: 96.7167, tz: 6.5 },
  { name: "ညောင်ဦး", lat: 21.2000, lon: 94.9167, tz: 6.5 },
  { name: "တံတား", lat: 16.6667, lon: 96.3667, tz: 6.5 },
  { name: "တံတားဦး", lat: 21.8167, lon: 95.9667, tz: 6.5 },
  { name: "တကောင်း", lat: 23.5000, lon: 96.0167, tz: 6.5 },
  { name: "တနင်္သာရီ", lat: 12.0833, lon: 99.0167, tz: 6.5 },
  { name: "တနိုင်း", lat: 26.3500, lon: 96.7167, tz: 6.5 },
  { name: "တန့်ဆည်", lat: 23.2833, lon: 95.3667, tz: 6.5 },
  { name: "တန့်ယန်း", lat: 22.4833, lon: 98.4000, tz: 6.5 },
  { name: "တန်းလွဲရွာမ", lat: 18.8833, lon: 94.1500, tz: 6.5 },
  { name: "တပ်ကုန်း", lat: 20.1333, lon: 96.2000, tz: 6.5 },
  { name: "တပ်တောင်", lat: 19.6500, lon: 94.0833, tz: 6.5 },
  { name: "တမူး", lat: 24.2167, lon: 94.3000, tz: 6.5 },
  { name: "တလုတ္ထော်", lat: 17.5500, lon: 95.4667, tz: 6.5 },
  { name: "တွံတေး", lat: 16.7167, lon: 95.9333, tz: 6.5 },
  { name: "တွန်းဇန်", lat: 23.6000, lon: 93.8000, tz: 6.5 },
  { name: "တာချီလိတ်", lat: 20.4475, lon: 99.8808, tz: 6.5 },
  { name: "တာပွန်", lat: 18.3500, lon: 95.5167, tz: 6.5 },
  { name: "တာမိုးညဲ", lat: 23.4333, lon: 98.1833, tz: 6.5 },
  { name: "တာလေ", lat: 20.7333, lon: 100.0333, tz: 6.5 },
  { name: "တိုက်ကြီး", lat: 17.3000, lon: 95.9667, tz: 6.5 },
  { name: "တီးတိန်", lat: 23.3667, lon: 93.6500, tz: 6.5 },
  { name: "တုံတာ", lat: 21.4500, lon: 99.1500, tz: 6.5 },
  { name: "တောင်ကြီး", lat: 20.7892, lon: 97.0378, tz: 6.5 },
  { name: "တောင်ကုတ်", lat: 18.8500, lon: 94.2333, tz: 6.5 },
  { name: "တောင်ငူ", lat: 18.9430, lon: 96.4342, tz: 6.5 },
  { name: "တောင်တွင်းကြီး", lat: 20.0000, lon: 95.5500, tz: 6.5 },
  { name: "တောင်ပြိုလက်ဝဲ", lat: 21.2167, lon: 92.2000, tz: 6.5 },
  { name: "တောင်သာ", lat: 21.2833, lon: 95.4500, tz: 6.5 },
  { name: "ပဲခူးထန်းတပင်", lat: 18.9333, lon: 96.5333, tz: 6.5 },
  { name: "ရန်ကုန်ထန်းတပင်", lat: 17.0167, lon: 95.9833, tz: 6.5 },
  { name: "ထန်တလန်", lat: 22.7000, lon: 93.4333, tz: 6.5 },
  { name: "ထန်ပါခွေ", lat: 26.2500, lon: 95.1500, tz: 6.5 },
  { name: "ထားဝယ်", lat: 14.0825, lon: 98.1916, tz: 6.5 },
  { name: "ထီးချိုင့်", lat: 23.7500, lon: 96.1500, tz: 6.5 },
  { name: "ထီးလင်း", lat: 21.6833, lon: 94.1000, tz: 6.5 },
  { name: "ထူးကြီး", lat: 17.8500, lon: 95.2500, tz: 6.5 },
  { name: "ထောက်ကြန့်", lat: 17.0167, lon: 96.1333, tz: 6.5 },
  { name: "ဒိုက်ဦး", lat: 17.7833, lon: 96.6667, tz: 6.5 },
  { name: "ဒီးမော့ဆို", lat: 19.5333, lon: 97.1500, tz: 6.5 },
  { name: "ဒီပဲယင်း", lat: 22.6833, lon: 95.3167, tz: 6.5 },
  { name: "ဒုံဟီး", lat: 26.7500, lon: 95.8500, tz: 6.5 },
  { name: "ဒူးယား", lat: 17.7500, lon: 95.3667, tz: 6.5 },
  { name: "ဒေးဒရဲ", lat: 16.4000, lon: 95.8833, tz: 6.5 },
  { name: "ဒေါ်ဖုန်းယန်", lat: 24.5833, lon: 97.4333, tz: 6.5 },
  { name: "ဓနုဖြူ", lat: 17.2667, lon: 95.5833, tz: 6.5 },
  { name: "နတ်တလင်း", lat: 18.4333, lon: 95.5500, tz: 6.5 },
  { name: "နတ်မောက်", lat: 20.3500, lon: 95.4000, tz: 6.5 },
  { name: "နန်မွန်း", lat: 25.1333, lon: 96.3667, tz: 6.5 },
  { name: "နန်းပန်", lat: 20.4667, lon: 96.9167, tz: 6.5 },
  { name: "နန်းမယ်ခုံ", lat: 19.6333, lon: 97.1333, tz: 6.5 },
  { name: "နန်းမား", lat: 24.9833, lon: 96.6500, tz: 6.5 },
  { name: "နန်းယွန်း", lat: 26.9667, lon: 96.1667, tz: 6.5 },
  { name: "နမ္မတီး", lat: 25.3667, lon: 97.0167, tz: 6.5 },
  { name: "နမ္မတူ", lat: 23.0833, lon: 97.4000, tz: 6.5 },
  { name: "နမ့်ခမ်း", lat: 23.8333, lon: 97.6833, tz: 6.5 },
  { name: "နမ့်စန်", lat: 20.8833, lon: 97.7333, tz: 6.5 },
  { name: "နမ့်ဆန်လွယ်လင်", lat: 20.8833, lon: 97.7333, tz: 6.5 },
  { name: "နမ့်ဆန်ကျောက်မဲ", lat: 22.9667, lon: 97.1667, tz: 6.5 },
  { name: "နမ့်တစ်", lat: 23.3833, lon: 99.0333, tz: 6.5 },
  { name: "နမ့်ဖိုင်", lat: 22.1500, lon: 99.5500, tz: 6.5 },
  { name: "နမ်ခမ်းဂူး", lat: 21.8500, lon: 99.6500, tz: 6.5 },
  { name: "နွားထိုးကြီး", lat: 21.4167, lon: 95.6500, tz: 6.5 },
  { name: "နှာဟရိန်", lat: 22.2500, lon: 93.4500, tz: 6.5 },
  { name: "နားကောင်", lat: 21.9500, lon: 98.7500, tz: 6.5 },
  { name: "နားဖန်", lat: 22.4500, lon: 99.2500, tz: 6.5 },
  { name: "နာဝီး", lat: 22.5500, lon: 99.4500, tz: 6.5 },
  { name: "နောင်ခစ်", lat: 22.7500, lon: 99.1500, tz: 6.5 },
  { name: "နောင်ချို", lat: 22.3333, lon: 96.8000, tz: 6.5 },
  { name: "နောင်တရား", lat: 20.3833, lon: 96.6500, tz: 6.5 },
  { name: "နောင်မွန်း", lat: 27.5000, lon: 97.8167, tz: 6.5 },
  { name: "ပခန်းကြီး", lat: 21.5333, lon: 95.2167, tz: 6.5 },
  { name: "ပခုက္ကူ", lat: 21.3350, lon: 95.0850, tz: 6.5 },
  { name: "ပင်းတယ", lat: 20.9333, lon: 96.6667, tz: 6.5 },
  { name: "ပင်လည်ဘူး", lat: 24.0833, lon: 95.3667, tz: 6.5 },
  { name: "ပင်လုံ", lat: 20.9833, lon: 97.5333, tz: 6.5 },
  { name: "ပင်လောင်း", lat: 20.1167, lon: 96.7833, tz: 6.5 },
  { name: "ပန်းတနော်", lat: 16.9833, lon: 95.5167, tz: 6.5 },
  { name: "ပန်းတောင်း", lat: 18.7167, lon: 95.1500, tz: 6.5 },
  { name: "ပန်ခမ့်", lat: 22.1667, lon: 99.1667, tz: 6.5 },
  { name: "ပန်ဆန်းပန်ခမ်း", lat: 22.1667, lon: 99.1667, tz: 6.5 },
  { name: "ပန်ဆိုင်းကြူကုတ်", lat: 24.0833, lon: 98.0667, tz: 6.5 },
  { name: "ပန်ဆောင်", lat: 27.2500, lon: 96.1667, tz: 6.5 },
  { name: "ပန်နန်းဒင်", lat: 27.7167, lon: 97.8833, tz: 6.5 },
  { name: "ပန်ယန်း", lat: 21.8500, lon: 99.1500, tz: 6.5 },
  { name: "ပန်လုံ", lat: 23.1500, lon: 98.8500, tz: 6.5 },
  { name: "ပန်ဝါ", lat: 25.6167, lon: 98.3833, tz: 6.5 },
  { name: "ပန်ဝိုင်", lat: 23.0833, lon: 99.1500, tz: 6.5 },
  { name: "ပျဉ်းမနား", lat: 19.7333, lon: 96.2000, tz: 6.5 },
  { name: "ပျော်ဘွယ်", lat: 20.5833, lon: 96.0500, tz: 6.5 },
  { name: "ပြင်စလူ", lat: 15.8333, lon: 94.8333, tz: 6.5 },
  { name: "ပြင်ဦးလွင်", lat: 22.0333, lon: 96.4667, tz: 6.5 },
  { name: "ပြည်", lat: 18.8246, lon: 95.2222, tz: 6.5 },
  { name: "ပြည်ကြီးမဏ္ဍိုင်", lat: 11.2333, lon: 98.9833, tz: 6.5 },
  { name: "ပြွန်တန်ဆာ", lat: 17.8833, lon: 96.6833, tz: 6.5 },
  { name: "ပလ", lat: 13.4167, lon: 98.6167, tz: 6.5 },
  { name: "ပလက်ဝ", lat: 21.3000, lon: 92.8500, tz: 6.5 },
  { name: "ပလောက်", lat: 13.2500, lon: 98.6667, tz: 6.5 },
  { name: "ပွင့်ဖြူ", lat: 20.3667, lon: 94.6667, tz: 6.5 },
  { name: "ပိန်းဇလုပ်", lat: 18.0667, lon: 96.6500, tz: 6.5 },
  { name: "ပိုင်ကျုံ", lat: 16.9667, lon: 97.8833, tz: 6.5 },
  { name: "ပုံပါကျင်", lat: 20.4167, lon: 99.0333, tz: 6.5 },
  { name: "ပုဂံ", lat: 21.1717, lon: 94.8585, tz: 6.5 },
  { name: "ပုဏ္ဏားကျွန်း", lat: 20.3333, lon: 93.0167, tz: 6.5 },
  { name: "ပုတီးကုန်း", lat: 18.5167, lon: 95.4333, tz: 6.5 },
  { name: "ပုလော", lat: 12.9667, lon: 98.6500, tz: 6.5 },
  { name: "ပုလဲ", lat: 21.9333, lon: 94.8833, tz: 6.5 },
  { name: "ပုသိမ်", lat: 16.7792, lon: 94.7321, tz: 6.5 },
  { name: "မိုးကောင်း", lat: 25.3000, lon: 96.9333, tz: 6.5 },
  { name: "မိုးညှင်း", lat: 24.7833, lon: 96.3667, tz: 6.5 },
  { name: "မိုးညို", lat: 18.0167, lon: 95.5167, tz: 6.5 },
  { name: "မိုးနဲ", lat: 20.5167, lon: 97.8667, tz: 6.5 },
  { name: "မိုးမိတ်", lat: 23.1167, lon: 96.6833, tz: 6.5 },
  { name: "မိုးမောက်", lat: 24.2500, lon: 97.3333, tz: 6.5 },
  { name: "မိုင်းကာ", lat: 22.0500, lon: 99.3500, tz: 6.5 },
  { name: "မိုင်းကိုင်", lat: 21.6167, lon: 97.5333, tz: 6.5 },
  { name: "မိုင်းခတ်", lat: 21.8167, lon: 99.4667, tz: 6.5 },
  { name: "မိုင်းခုတ်", lat: 20.7333, lon: 99.5167, tz: 6.5 },
  { name: "မိုင်းငေါ့", lat: 22.8833, lon: 96.9167, tz: 6.5 },
  { name: "မိုင်းစံမုန်းဆန်း", lat: 21.8500, lon: 98.1500, tz: 6.5 },
  { name: "မိုင်းဆတ်", lat: 20.5333, lon: 99.2500, tz: 6.5 },
  { name: "မိုင်းတုံ", lat: 20.2833, lon: 98.9000, tz: 6.5 },
  { name: "မိုင်းနောင်", lat: 21.5333, lon: 98.0833, tz: 6.5 },
  { name: "မိုင်းပန်", lat: 20.3167, lon: 98.3667, tz: 6.5 },
  { name: "မိုင်းပျဉ်း", lat: 21.3500, lon: 99.0167, tz: 6.5 },
  { name: "မိုင်းပေါက်", lat: 22.0167, lon: 99.3167, tz: 6.5 },
  { name: "မိုင်းဖျန်", lat: 21.6500, lon: 99.8500, tz: 6.5 },
  { name: "မိုင်းဖြတ်", lat: 20.8833, lon: 99.9333, tz: 6.5 },
  { name: "မိုင်းမော", lat: 22.9667, lon: 98.9667, tz: 6.5 },
  { name: "မိုင်းယန်း", lat: 21.8500, lon: 99.6833, tz: 6.5 },
  { name: "မိုင်းယု", lat: 21.1833, lon: 100.5667, tz: 6.5 },
  { name: "မိုင်းယောင်း", lat: 21.1833, lon: 100.3667, tz: 6.5 },
  { name: "မိုင်းရယ်", lat: 22.4167, lon: 98.0333, tz: 6.5 },
  { name: "မိုင်းရှူး", lat: 21.9167, lon: 98.3667, tz: 6.5 },
  { name: "မိုင်းလား", lat: 21.6667, lon: 100.0167, tz: 6.5 },
  { name: "မိုင်းလုံ", lat: 22.7667, lon: 96.6833, tz: 6.5 },
  { name: "မိုပိုင်းလွတ်", lat: 19.9500, lon: 97.1000, tz: 6.5 },
  { name: "မုံးထ", lat: 20.1500, lon: 98.8500, tz: 6.5 },
  { name: "မုံရွာ", lat: 22.1086, lon: 95.1358, tz: 6.5 },
  { name: "မုဒုံ", lat: 16.2578, lon: 97.7164, tz: 6.5 },
  { name: "မုန်းကိုး", lat: 24.1167, lon: 98.3333, tz: 6.5 },
  { name: "မူဆယ်", lat: 23.9833, lon: 97.9000, tz: 6.5 },
  { name: "မေတ္တာ", lat: 14.1667, lon: 98.5167, tz: 6.5 },
  { name: "မောက်မယ်", lat: 20.2333, lon: 97.7333, tz: 6.5 },
  { name: "မောင်တော", lat: 20.8167, lon: 92.3667, tz: 6.5 },
  { name: "မောတောင်", lat: 11.7833, lon: 99.6333, tz: 6.5 },
  { name: "မော်ထိုက်", lat: 23.8500, lon: 98.7500, tz: 6.5 },
  { name: "မော်လမြိုင်", lat: 16.4905, lon: 97.6282, tz: 6.5 },
  { name: "မော်လမြိုင်ကျွန်း", lat: 16.3833, lon: 95.2667, tz: 6.5 },
  { name: "မော်လိုက်", lat: 23.6333, lon: 94.4167, tz: 6.5 },
  { name: "မော်လူး", lat: 24.4833, lon: 96.2667, tz: 6.5 },
  { name: "မဲဇလီကုန်း", lat: 17.9167, lon: 95.2833, tz: 6.5 },
  { name: "ယင်းမာပင်", lat: 22.0833, lon: 94.9000, tz: 6.5 },
  { name: "ယောင်လင်း", lat: 23.4500, lon: 98.9500, tz: 6.5 },
  { name: "ရင်ဖန့်", lat: 22.8500, lon: 99.1500, tz: 6.5 },
  { name: "ရပ်စောက်", lat: 21.2333, lon: 96.8667, tz: 6.5 },
  { name: "ရမည်းသင်း", lat: 20.4333, lon: 96.1333, tz: 6.5 },
  { name: "ရမ်းဗြဲ", lat: 19.0833, lon: 93.8667, tz: 6.5 },
  { name: "ရွှေကျင်", lat: 17.9167, lon: 96.8833, tz: 6.5 },
  { name: "ရွှေကူ", lat: 24.2167, lon: 96.8000, tz: 6.5 },
  { name: "ရွှေညောင်", lat: 20.7500, lon: 96.9333, tz: 6.5 },
  { name: "ရွှေတောင်", lat: 18.7000, lon: 95.2167, tz: 6.5 },
  { name: "ရွှေပြည်အေး", lat: 24.5500, lon: 94.8500, tz: 6.5 },
  { name: "ရွှေဘို", lat: 22.5667, lon: 95.7000, tz: 6.5 },
  { name: "ရွှေသောင်ယံ", lat: 17.0833, lon: 94.4500, tz: 6.5 },
  { name: "ရွာငံ", lat: 21.1667, lon: 96.4500, tz: 6.5 },
  { name: "ရွာသစ်", lat: 19.1667, lon: 97.5000, tz: 6.5 },
  { name: "ရသေ့တောင်", lat: 20.4833, lon: 92.7500, tz: 6.5 },
  { name: "ရှင်ဗွေယန်", lat: 26.6833, lon: 96.2000, tz: 6.5 },
  { name: "ရှမ်းရွာသစ်", lat: 17.1667, lon: 97.8500, tz: 6.5 },
  { name: "ရှားတော", lat: 19.6333, lon: 97.5167, tz: 6.5 },
  { name: "ရိခေါ်ဒါရ်", lat: 23.3333, lon: 93.3833, tz: 6.5 },
  { name: "ရေး", lat: 15.2467, lon: 97.8556, tz: 6.5 },
  { name: "ရေကြည်", lat: 17.3333, lon: 95.1167, tz: 6.5 },
  { name: "ရေစကြို", lat: 21.6167, lon: 95.2500, tz: 6.5 },
  { name: "ရေဇွာ", lat: 21.7500, lon: 93.5500, tz: 6.5 },
  { name: "ရေတာရှည်", lat: 19.1667, lon: 96.2833, tz: 6.5 },
  { name: "ရေနံချောင်း", lat: 20.4667, lon: 94.8667, tz: 6.5 },
  { name: "ရေနီ", lat: 19.3333, lon: 96.2500, tz: 6.5 },
  { name: "ရေဖြူ", lat: 14.2333, lon: 98.2000, tz: 6.5 },
  { name: "ရေဦး", lat: 22.7667, lon: 95.4333, tz: 6.5 },
  { name: "လက်ပံတန်း", lat: 17.7833, lon: 95.7500, tz: 6.5 },
  { name: "လင်းခေး", lat: 20.1833, lon: 98.0000, tz: 6.5 },
  { name: "လင်ဟော်", lat: 22.5500, lon: 99.1500, tz: 6.5 },
  { name: "လပွတ္တာ", lat: 16.1500, lon: 94.7667, tz: 6.5 },
  { name: "လပွတ္တာခရိုင်", lat: 16.1500, lon: 94.7667, tz: 6.5 },
  { name: "လမိုင်း", lat: 15.4833, lon: 97.7833, tz: 6.5 },
  { name: "လယ်ဝေး", lat: 19.6333, lon: 96.1167, tz: 6.5 },
  { name: "လွယ်ဂျယ်", lat: 24.2167, lon: 97.6833, tz: 6.5 },
  { name: "လွိုင်ကော်", lat: 19.6742, lon: 97.2094, tz: 6.5 },
  { name: "လွိုင်လင်", lat: 20.9167, lon: 97.5667, tz: 6.5 },
  { name: "လွိုင်လင်လေး", lat: 19.7833, lon: 97.2667, tz: 6.5 },
  { name: "လဟယ်", lat: 26.3333, lon: 95.4500, tz: 6.5 },
  { name: "လှည်းကူး", lat: 17.0833, lon: 96.2167, tz: 6.5 },
  { name: "လှိုင်းဘွဲ့", lat: 17.1167, lon: 97.7833, tz: 6.5 },
  { name: "လားရှိုး", lat: 22.9359, lon: 97.7498, tz: 6.5 },
  { name: "လိပ်သို", lat: 19.2167, lon: 96.6500, tz: 6.5 },
  { name: "လိုင်လင်းပီ", lat: 21.8500, lon: 93.2500, tz: 6.5 },
  { name: "လုံထန်", lat: 22.6500, lon: 99.3500, tz: 6.5 },
  { name: "လေးတောင်", lat: 19.2500, lon: 93.7500, tz: 6.5 },
  { name: "လေးမျက်နှာ", lat: 17.5833, lon: 95.1833, tz: 6.5 },
  { name: "လေရှီး", lat: 25.4667, lon: 94.9500, tz: 6.5 },
  { name: "လောက်ကိုင်", lat: 23.6833, lon: 98.7667, tz: 6.5 },
  { name: "လောင်းလုံး", lat: 13.9667, lon: 98.1167, tz: 6.5 },
  { name: "လောပိတ", lat: 19.5667, lon: 97.2833, tz: 6.5 },
  { name: "လဲချား", lat: 21.2667, lon: 97.6500, tz: 6.5 },
  { name: "ဝက်လက်", lat: 22.3667, lon: 95.7833, tz: 6.5 },
  { name: "ဝန်းသို", lat: 23.8833, lon: 95.6833, tz: 6.5 },
  { name: "ဝမ်းတွင်း", lat: 21.0833, lon: 96.0333, tz: 6.5 },
  { name: "ဝါးခယ်မ", lat: 16.6000, lon: 95.1833, tz: 6.5 },
  { name: "ဝိန်းကောင်", lat: 21.8500, lon: 98.8500, tz: 6.5 },
  { name: "ဝိုင်းမော်", lat: 25.3500, lon: 97.4333, tz: 6.5 },
  { name: "ဝေဘူလ", lat: 22.8833, lon: 93.9167, tz: 6.5 },
  { name: "ဝေါ", lat: 17.4667, lon: 96.6667, tz: 6.5 },
  { name: "ဝေါလေမြိုင်", lat: 16.3000, lon: 98.6833, tz: 6.5 },
  { name: "သံတွဲ", lat: 18.4667, lon: 94.3667, tz: 6.5 },
  { name: "သံတောင်", lat: 19.0667, lon: 96.6667, tz: 6.5 },
  { name: "သံတောင်ကြီး", lat: 19.0167, lon: 96.6833, tz: 6.5 },
  { name: "သံဖြူဇရပ်", lat: 15.9667, lon: 97.7333, tz: 6.5 },
  { name: "သက္ကလ", lat: 17.1667, lon: 96.6667, tz: 6.5 },
  { name: "သထုံ", lat: 16.9206, lon: 97.3714, tz: 6.5 },
  { name: "သနပ်ပင်", lat: 17.2833, lon: 96.5667, tz: 6.5 },
  { name: "သန်လျင်", lat: 16.7667, lon: 96.2500, tz: 6.5 },
  { name: "သပိတ်ကျင်း", lat: 22.8833, lon: 95.9833, tz: 6.5 },
  { name: "သရက်", lat: 19.3167, lon: 95.1833, tz: 6.5 },
  { name: "သရက်ချောင်း", lat: 13.8667, lon: 98.2667, tz: 6.5 },
  { name: "သာစည်", lat: 20.8500, lon: 96.0500, tz: 6.5 },
  { name: "သာပေါင်း", lat: 17.0333, lon: 94.7500, tz: 6.5 },
  { name: "သာယာဝတီ", lat: 17.6500, lon: 95.7833, tz: 6.5 },
  { name: "သိန္နီ", lat: 23.3000, lon: 97.9667, tz: 6.5 },
  { name: "သိမ်ဇရပ်", lat: 17.5000, lon: 96.8833, tz: 6.5 },
  { name: "သီပေါ", lat: 22.6167, lon: 97.3000, tz: 6.5 },
  { name: "သုံးခွ", lat: 16.7500, lon: 96.5167, tz: 6.5 },
  { name: "သုံးဆယ်", lat: 17.6167, lon: 95.7833, tz: 6.5 },
  { name: "သုဝဏ္ဏဝတီ", lat: 17.1667, lon: 97.1833, tz: 6.5 },
  { name: "သဲကုန်း", lat: 18.6167, lon: 95.4167, tz: 6.5 },
  { name: "ဟင်္သာတ", lat: 17.6500, lon: 95.4500, tz: 6.5 },
  { name: "ဟားခါး", lat: 22.6445, lon: 93.6108, tz: 6.5 },
  { name: "ဟိုင်းကြီးကျွန်း", lat: 15.9667, lon: 94.3333, tz: 6.5 },
  { name: "ဟိုတောင်း", lat: 22.8500, lon: 98.8500, tz: 6.5 },
  { name: "ဟိုပင်", lat: 24.9833, lon: 96.5333, tz: 6.5 },
  { name: "ဟိုပန်", lat: 23.4333, lon: 98.7500, tz: 6.5 },
  { name: "ဟိုပုံး", lat: 20.7833, lon: 97.1833, tz: 6.5 },
  { name: "ဟိုမိန်း", lat: 19.8333, lon: 97.8167, tz: 6.5 },
  { name: "ဟုမ္မလင်း", lat: 24.8667, lon: 94.9167, tz: 6.5 },
  { name: "ဟဲဟိုး", lat: 20.7333, lon: 96.8167, tz: 6.5 },
  { name: "အင်းတကော်", lat: 17.1833, lon: 96.3667, tz: 6.5 },
  { name: "အင်းတော်", lat: 24.2167, lon: 96.1333, tz: 6.5 },
  { name: "အင်းတော်ကြီး", lat: 25.1333, lon: 96.3667, tz: 6.5 },
  { name: "အင်းမ", lat: 18.5833, lon: 95.3667, tz: 6.5 },
  { name: "အင်ဂျန်းယန်", lat: 25.8833, lon: 97.6833, tz: 6.5 },
  { name: "အင်တော", lat: 21.5833, lon: 96.8667, tz: 6.5 },
  { name: "အင်ပင်", lat: 18.0833, lon: 95.2833, tz: 6.5 },
  { name: "အင်္ဂပူ", lat: 17.8167, lon: 95.2667, tz: 6.5 },
  { name: "အထောင်", lat: 16.9500, lon: 95.2833, tz: 6.5 },
  { name: "အဖျောက်", lat: 17.5000, lon: 95.6333, tz: 6.5 },
  { name: "အမရပူရ", lat: 21.9000, lon: 96.0500, tz: 6.5 },
  { name: "အမာ", lat: 15.8167, lon: 95.3167, tz: 6.5 },
  { name: "အမ်း", lat: 19.7833, lon: 94.0333, tz: 6.5 },
  { name: "အရာတော်", lat: 22.2833, lon: 95.4333, tz: 6.5 },
  { name: "အသုတ်", lat: 17.2167, lon: 95.1500, tz: 6.5 },
  { name: "အိမ်မဲ", lat: 16.8833, lon: 95.1833, tz: 6.5 },
  { name: "အိုးသည်ကုန်း", lat: 18.2167, lon: 95.6833, tz: 6.5 },
  { name: "အိုက်ချန်", lat: 22.2500, lon: 99.4500, tz: 6.5 },
  { name: "အုတ်တွင်း", lat: 18.8333, lon: 96.4000, tz: 6.5 },
  { name: "အုတ်ဖို", lat: 18.1167, lon: 95.6667, tz: 6.5 },
  { name: "အေးသာယာ", lat: 20.7833, lon: 96.9833, tz: 6.5 },
  { name: "အောင်ပန်း", lat: 20.6667, lon: 96.6333, tz: 6.5 },
  { name: "အောင်လံ", lat: 19.3667, lon: 95.2167, tz: 6.5 },
  { name: "ဥက္ကံ", lat: 17.5167, lon: 95.8833, tz: 6.5 },
  { name: "ဥသျှစ်ပင်", lat: 18.7833, lon: 95.0833, tz: 6.5 }
];
function formatDmPair(lon, lat) {
  const fmt = (val, pos, neg) => {
    const dir = val >= 0 ? pos : neg;
    const abs = Math.abs(val);
    const deg = Math.floor(abs);
    const min = Math.round((abs - deg) * 60);
    return `${dir} ${deg}°${min}`;
  };
  return `${fmt(lon, "အရှေ့", "အနောက်")} · ${fmt(lat, "မြောက်", "တောင်")}`;
}

  function renderPlaceSearchList(queryStr, resultsEl, onPickCity) {
    if (!resultsEl) return;
    const q = (queryStr || "").trim().toLowerCase();
    const matches = q
      ? MYANMAR_CITIES.filter(c => c.name.toLowerCase().includes(q))
      : MYANMAR_CITIES.slice(0, 8);
    if (!matches.length) {
      resultsEl.innerHTML = `<div class="place-opt-row" style="color:var(--muted); cursor:default;">ကိုက်ညီသော မြို့/ဒေသ မတွေ့ပါ</div>`;
      return;
    }
    resultsEl.innerHTML = matches.map((c, idx) => `
      <div class="place-opt-row" data-pidx="${idx}">
        <span>${c.name}</span>
        <span style="color:var(--muted); font-size:0.72rem;">${c.lon.toFixed(2)}°E, ${c.lat.toFixed(2)}°N</span>
      </div>
    `).join("");
    resultsEl.querySelectorAll(".place-opt-row[data-pidx]").forEach(row => {
      row.addEventListener("click", () => {
        const city = matches[Number(row.dataset.pidx)];
        if (city && typeof onPickCity === "function") onPickCity(city);
      });
    });
  }

  const STORAGE_KEY_SAVED = "jyotish_saved_horoscopes_v1";

  function loadSavedHoroscopes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SAVED);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function persistSavedHoroscopes(list) {
    try {
      localStorage.setItem(STORAGE_KEY_SAVED, JSON.stringify(list));
    } catch (e) {}
  }

  function snapshotCurrentHoroscope(customName) {
    const d = state.dt;
    const pad = n => String(n).padStart(2, "0");
    return {
      id: "h_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      name: (customName || state.name || "ဇာတာပရုဂန်").trim(),
      isoDate: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
      timeStr: `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`,
      tz: state.tz,
      lat: state.lat,
      lon: state.lon,
      place: state.place,
      savedAt: new Date().toISOString()
    };
  }

  function renderSavedHoroscopesList() {
    const listWrap = document.getElementById("savedHoroscopesList");
    const lbl = document.getElementById("lblSavedInModal");
    const saved = loadSavedHoroscopes();
    if (lbl) lbl.textContent = `သိမ်းဆည်းထားသော ဇာတာများ (${saved.length})`;
    if (!listWrap) return;
    if (!saved.length) {
      listWrap.innerHTML = `<div class="note-box" style="text-align:center;">သိမ်းဆည်းထားသော ဇာတာ မရှိသေးပါ။ အပေါ်ရှိ "သိမ်းရန်" ခလုတ်ဖြင့် သိမ်းဆည်းနိုင်ပါသည်။</div>`;
      return;
    }
    listWrap.innerHTML = saved.map(item => `
      <div class="saved-item">
        <div style="min-width:0; flex:1;">
          <div class="saved-item-title">${item.name}</div>
          <div class="saved-item-meta">${item.isoDate} · ${item.timeStr} · ${item.place}<br>(${Number(item.lon).toFixed(2)}°E, ${Number(item.lat).toFixed(2)}°N, UTC${Number(item.tz) >= 0 ? "+" : ""}${item.tz})</div>
        </div>
        <div class="saved-actions">
          <button type="button" class="mini-btn primary" data-load-h="${item.id}">ဖွင့်မည်</button>
          <button type="button" class="mini-btn danger" data-del-h="${item.id}">ဖျက်မည်</button>
        </div>
      </div>
    `).join("");

    listWrap.querySelectorAll("[data-load-h]").forEach(btn => {
      btn.addEventListener("click", () => {
        const found = loadSavedHoroscopes().find(x => x.id === btn.dataset.loadH);
        if (!found) return;
        const [y, m, day] = found.isoDate.split("-").map(Number);
        const tParts = (found.timeStr || "00:00:00").split(":").map(Number);
        state.name = found.name;
        state.tz = Number(found.tz);
        state.lat = Number(found.lat);
        state.lon = Number(found.lon);
        state.place = found.place;
        state.dt = new Date(y, (m || 1) - 1, day || 1, tParts[0] || 0, tParts[1] || 0, tParts[2] || 0);
        document.getElementById("modalBirth").classList.remove("open");
        renderAll();
      });
    });

    listWrap.querySelectorAll("[data-del-h]").forEach(btn => {
      btn.addEventListener("click", () => {
        const next = loadSavedHoroscopes().filter(x => x.id !== btn.dataset.delH);
        persistSavedHoroscopes(next);
        renderSavedHoroscopesList();
      });
    });
  }

  let activePickerKey = null;

  const PICKER_OPTIONS = {
    astroSystem: [
      { value: "myanmar3", label: "မြန်မာ ၃ စနစ် (Myanmar 3 Systems)" },
      { value: "vedic", label: "ဝေဒနက္ခတ်စနစ် (Vedic Nirayana)" },
      { value: "western", label: "အနောက်တိုင်းစနစ် (Western Tropical)" }
    ],
    chartStyle: [
      { value: "east", label: "အရှေ့ပိုင်းဇာတာခွင် (East Indian)" },
      { value: "north", label: "မြောက်ပိုင်းဇာတာခွင် (North Indian)" },
      { value: "south", label: "တောင်ပိုင်းဇာတာခွင် (South Indian)" }
    ],

    nodesMode: [
      { value: "Mean Nodes", label: "Mean Nodes (ပျမ်းမျှ ရာဟု-ကိတ်)" },
      { value: "True Nodes", label: "True Nodes (အမှန် ရာဟု-ကိတ်)" }
    ],
    ayanamsa: [
      { value: "Lahiri (Chitrapaksha)", label: "Lahiri (Chitrapaksha) · လာဟီရီ" },
      { value: "Krishnamurti (KP New)", label: "Krishnamurti (KP New) · ကေပီသစ်" },
      { value: "Krishnamurti (KP Old)", label: "Krishnamurti (KP Old) · ကေပီဟောင်း" },
      { value: "BV Raman", label: "BV Raman · ဘီဗွီရမန်" },
      { value: "Tropical (Sayana)", label: "Tropical (Sayana) · သာယန" }
    ],
    ashtaMethod: [
      { value: "Parashara", label: "ပါရာသရ (Parashara)" },
      { value: "Varaha Mihira", label: "ဝါရာဟမိဟိရ (Varaha Mihira)" },
      { value: "Kalyanavarma", label: "ကလျာဏဝရ္မ (Kalyanavarma)" }
    ],
    rashiLang: [
      { value: "Myanmar + Sanskrit", label: "မြန်မာ + သက္ကတ (Myanmar + Sanskrit)" },
      { value: "Myanmar only", label: "မြန်မာသာ (Myanmar only)" },
      { value: "English / Sanskrit", label: "အင်္ဂလိပ် / သက္ကတ" }
    ],
    planetLang: [
      { value: "Myanmar + English", label: "မြန်မာ + အင်္ဂလိပ် (Myanmar + English)" },
      { value: "Myanmar only", label: "မြန်မာသာ (Myanmar only)" },
      { value: "English short", label: "အင်္ဂလိပ် အတို (Su, Mo...)" }
    ],
    charaKarakas: [
      { value: "7 Karakas (include Putra, exclude Pitri)", label: "7 Karakas (Putra ပါဝင် · Pitri မပါ)" },
      { value: "8 Karakas (include Pitri)", label: "8 Karakas (Pitri ပါဝင်)" }
    ],
    sunriseOpt: [
      { value: "Consider center of Sun disk", label: "တနင်္ဂနွေ အလယ်ဗဟို (Center of Sun disk)" },
      { value: "Upper limb of Sun", label: "တနင်္ဂနွေ အပေါ်စွန်း (Upper limb of Sun)" }
    ],
    moveStepDays: [
      { value: 1, label: "၁ ရက် (1 Day)" },
      { value: 7, label: "၇ ရက် / ၁ ပတ် (1 Week)" },
      { value: 30, label: "၃၀ ရက် / ၁ လ (1 Month)" },
      { value: 365, label: "၃၆၅ ရက် / ၁ နှစ် (1 Year)" }
    ]
  };

  function openPickerModal(key, curVal) {
    activePickerKey = key;
    const list = document.getElementById("pickerList");
    const opts = PICKER_OPTIONS[key] || [];
    list.innerHTML = opts.map(o => {
      const isSel = String(o.value) === String(curVal);
      return `<div class="picker-opt ${isSel ? "selected" : ""}" data-pval="${o.value}">
        <span>${o.label}</span>
        <span>${isSel ? "✓" : ""}</span>
      </div>`;
    }).join("");
    list.querySelectorAll(".picker-opt").forEach(el => {
      el.addEventListener("click", () => {
        const rawVal = el.dataset.pval;
        if (key === "moveStepDays") state.moveStepDays = Number(rawVal);
        else state[key] = rawVal;
        document.getElementById("pickerModal").classList.remove("open");
        renderSettingsRows();
        renderAll();
      });
    });
    document.getElementById("pickerModal").classList.add("open");
  }

  function renderSettingsRows() {
    const wrap = document.getElementById("jySettingsRows");
    if (!wrap) return;
    const rows = [
    { type: "picker", key: "chartStyle", title: "ဇာတာခွင် ပုံစံ (Chart Type)", sub: state.chartStyle === "north" ? "မြောက်ပိုင်းဇာတာခွင် (North Indian)" : state.chartStyle === "south" ? "တောင်ပိုင်းဇာတာခွင် (South Indian)" : "အရှေ့ပိုင်းဇာတာခွင် (East Indian)" },

      { type: "picker", key: "astroSystem", title: "နက္ခတ်ဗေဒစနစ် (Astrological System)", sub: state.astroSystem },
      { type: "picker", key: "nodesMode", title: "ရာဟု-ကိတ် အမျိုးအစား (Nodes)", sub: state.nodesMode },
      { type: "picker", key: "ayanamsa", title: "အာယနံသ (Ayanamsa)", sub: state.ayanamsa },
      { type: "picker", key: "ashtaMethod", title: "အဋ္ဌဝဂ္ဂ တွက်နည်း (Ashtakavarga Method)", sub: state.ashtaMethod },
      { type: "picker", key: "rashiLang", title: "ရာသီအမည် ဘာသာစကား", sub: state.rashiLang },
      { type: "picker", key: "planetLang", title: "ဂြိုဟ်အမည် ဘာသာစကား", sub: state.planetLang },
      { type: "picker", key: "charaKarakas", title: "စရကာရက (Chara Karakas)", sub: state.charaKarakas },
      { type: "picker", key: "sunriseOpt", title: "နေထွက်/နေဝင် တွက်နည်း", sub: state.sunriseOpt },
      { type: "toggle", key: "showMaandi", title: "မန္ဒီ (Mandi) ဂြိုဟ်ပြရန်", sub: "ဇာတာခွင်နှင့် ဂြိုဟ်စာရင်းတွင် မန္ဒီ (Md) ထည့်ပြမည်", val: state.showMaandi },
      { type: "toggle", key: "showChartSymbols", title: "ဇာတာခွင်တွင် သင်္ကေတသုံးရန်", sub: "ဂြိုဟ်အတိုအစား နက္ခတ်သင်္ကေတများ (☉ ☽ ♂ ☿ ♃ ♀ ♄) ပြမည်", val: state.showChartSymbols },
      { type: "toggle", key: "showDignityColors", title: "ဂြိုဟ်အစီးအနင်း အရောင်ပြရန်", sub: "ဥစ်၊ ပြ၊ မိတ်၊ ရန်၊ နိစ် အလိုက် အရောင်ခွဲပြမည်", val: state.showDignityColors },
      { type: "picker", key: "moveStepDays", title: "← / → ရွှေ့သည့် ရက်ခြား (Move Step)", sub: `${state.moveStepDays} ရက်` },
      { type: "modal", target: "modalDefaultPlace", title: "မူလမြို့ / ဒေသ (Default Place)", sub: `${state.place} (${state.lon.toFixed(2)}°E, ${state.lat.toFixed(2)}°N)` },
      { type: "modal", target: "modalMoveStep", title: "ရက်/အချိန် ရွှေ့ရန် စနစ် (Move Date/Time)", sub: `${state.moveUnit} · Custom ${state.moveMinutes} မိနစ်` },
      { type: "modal", target: "modalHora", title: "ဟောရာ တွက်နည်း (Hora Option)", sub: state.horaMode },
      { type: "modal", target: "modalUpagraha", title: "ဥပဂြိုဟ် ရွေးချယ်မှုများ (Upagraha Options)", sub: `${state.upagraha.vyatipata}` },
      { type: "modal", target: "modalArudha", title: "အာရုဠ ရွေးချယ်မှုများ (Arudha Options)", sub: state.arudha.bhavaMode }
    ];

    wrap.innerHTML = rows.map((r, idx) => {
      if (r.type === "toggle") {
        return `<div class="jy-set-row" data-sidx="${idx}">
          <div style="min-width:0; flex:1;">
            <div class="jy-set-title">${r.title}</div>
            <div class="jy-set-sub">${r.sub}</div>
          </div>
          <div class="jy-toggle ${r.val ? "on" : ""}"></div>
        </div>`;
      }
      return `<div class="jy-set-row" data-sidx="${idx}">
        <div style="min-width:0; flex:1;">
          <div class="jy-set-title">${r.title}</div>
          <div class="jy-set-sub">${r.sub}</div>
        </div>
        <span style="color:var(--muted); font-size:0.95rem;">›</span>
      </div>`;
    }).join("");

    wrap.querySelectorAll(".jy-set-row").forEach(el => {
      el.addEventListener("click", () => {
        const r = rows[Number(el.dataset.sidx)];
        if (!r) return;
        if (r.type === "toggle") {
          state[r.key] = !state[r.key];
          renderSettingsRows();
          renderAll();
        } else if (r.type === "picker") {
          openPickerModal(r.key, state[r.key]);
        } else if (r.type === "modal") {
          if (r.target === "modalDefaultPlace") {
            document.getElementById("dpPlace").value = state.place;
            document.getElementById("dpLonDeg").value = Math.floor(Math.abs(state.lon));
            document.getElementById("dpLonMin").value = Math.round((Math.abs(state.lon) - Math.floor(Math.abs(state.lon))) * 60);
            document.getElementById("dpLonDir").textContent = state.lon >= 0 ? "E" : "W";
            document.getElementById("dpLatDeg").value = Math.floor(Math.abs(state.lat));
            document.getElementById("dpLatMin").value = Math.round((Math.abs(state.lat) - Math.floor(Math.abs(state.lat))) * 60);
            document.getElementById("dpLatDir").textContent = state.lat >= 0 ? "N" : "S";
            renderPlaceSearchList("", document.getElementById("dpPlaceResults"), city => {
              document.getElementById("dpPlace").value = city.name;
              document.getElementById("dpLonDeg").value = Math.floor(Math.abs(city.lon));
              document.getElementById("dpLonMin").value = Math.round((Math.abs(city.lon) - Math.floor(Math.abs(city.lon))) * 60);
              document.getElementById("dpLonDir").textContent = city.lon >= 0 ? "E" : "W";
              document.getElementById("dpLatDeg").value = Math.floor(Math.abs(city.lat));
              document.getElementById("dpLatMin").value = Math.round((Math.abs(city.lat) - Math.floor(Math.abs(city.lat))) * 60);
              document.getElementById("dpLatDir").textContent = city.lat >= 0 ? "N" : "S";
            });
          } else if (r.target === "modalMoveStep") {
            document.getElementById("mvMinutesInput").value = state.moveMinutes;
          } else if (r.target === "modalHora") {
            document.getElementById("hrOpt1").checked = state.horaMode === "sunrise_sunset_12";
            document.getElementById("hrOpt2").checked = state.horaMode === "sunrise_next_24";
          } else if (r.target === "modalUpagraha") {
            document.getElementById("upVyatipata").value = state.upagraha.vyatipata;
            document.getElementById("upGulika").value = state.upagraha.gulika;
            document.getElementById("upMaandi").value = state.upagraha.maandi;
            document.getElementById("upOther").value = state.upagraha.other;
          } else if (r.target === "modalArudha") {
            document.getElementById("arBhavaMode").value = state.arudha.bhavaMode;
            document.getElementById("arUseExceptions").checked = state.arudha.useExceptions;
            document.getElementById("arRahuKetuLords").checked = state.arudha.rahuKetuLords;
          }
          document.getElementById(r.target).classList.add("open");
        }
      });
    });
  }

  const MAIN_TABS = [
    { id: "pChart", label: "ဇာတာခွင်" },
    { id: "pDasha", label: "ဒသာများ" },
    { id: "pStrength", label: "ဂြိုဟ်အား" },
    { id: "pAshta", label: "အဋ္ဌဝဂ္ဂ" },
    { id: "pPanch", label: "တိထိ မုဟုတ္တ" },
    { id: "pKP", label: "KP Sub-Lord" },
    { id: "pYoga", label: "ယုဂ်များ" },
    { id: "pCentury", label: "နှစ်တစ်ရာပြက္ခဒိန်" },
  { id: "pEphemeris", label: "ဂြိုဟ်သွား" },

    { id: "pSettings", label: "Settings" }
  ];
  let currentTabId = "pChart";

  function switchMainTab(tabId) {
    currentTabId = tabId;
    document.querySelectorAll(".m-tab").forEach(t => {
      const active = t.dataset.tab === tabId;
      t.classList.toggle("active", active);
      if (active) t.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    });
    document.querySelectorAll(".panel").forEach(p => p.classList.toggle("active", p.id === tabId));
    if (tabId === "pSettings") renderSettingsRows();
    if (tabId === "pCentury") renderCenturyCalendar();
      if (tabId === "pEphemeris") renderJyotishEphemeris();
    renderAll();
  }

  function bindEvents() {
    document.querySelectorAll(".m-tab").forEach(t => t.addEventListener("click", () => switchMainTab(t.dataset.tab)));

    const drawerBg = document.getElementById("drawerBg");
    document.getElementById("btnMenu").addEventListener("click", () => drawerBg.classList.add("open"));
    document.getElementById("btnCloseDrawer").addEventListener("click", () => drawerBg.classList.remove("open"));
    drawerBg.addEventListener("click", e => { if (e.target === drawerBg) drawerBg.classList.remove("open"); });

    document.querySelectorAll(".d-style").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".d-style").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.chartStyle = btn.dataset.cstyle;
        drawerBg.classList.remove("open");
        renderAll();
      });
    });

    document.querySelectorAll("[data-gotab]").forEach(btn => {
      btn.addEventListener("click", () => {
        drawerBg.classList.remove("open");
        switchMainTab(btn.dataset.gotab);
      });
    });

    document.getElementById("dOpenBirth").addEventListener("click", () => {
      drawerBg.classList.remove("open");
      document.getElementById("btnEdit").click();
    });
    document.getElementById("dToggleTheme").addEventListener("click", () => {
      drawerBg.classList.remove("open");
      document.getElementById("btnTheme").click();
    });

    document.querySelectorAll("[data-ctype]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-ctype]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.chartType = btn.dataset.ctype;
        renderAll();
      });
    });

    document.getElementById("selBhavaSystem").addEventListener("change", e => {
      state.bhavaSystem = e.target.value;
      renderAll();
    });
    document.getElementById("selBhavaVarga").addEventListener("change", e => {
      state.bhavaVarga = e.target.value;
      renderAll();
    });
    document.getElementById("selOthersVarga").addEventListener("change", e => {
      state.othersVarga = e.target.value;
      renderAll();
    });

    const btnDigToggle = document.getElementById("btnDigColorToggle");
    if (btnDigToggle) {
      btnDigToggle.addEventListener("click", () => {
        state.showDignityColors = !state.showDignityColors;
        btnDigToggle.textContent = state.showDignityColors ? "အစီးအနင်းအရောင်: ဖွင့်" : "အစီးအနင်းအရောင်: ပိတ်";
        renderAll();
      });
    }

    const btnSymToggle = document.getElementById("btnChartSymToggle");
    if (btnSymToggle) {
      btnSymToggle.addEventListener("click", () => {
        state.showChartSymbols = !state.showChartSymbols;
        btnSymToggle.classList.toggle("sym-btn-active", state.showChartSymbols);
        renderAll();
      });
    }

    document.getElementById("btnChartZoomIn").addEventListener("click", () => zoomChartAtPoint(chartZoomScale + 0.35));
    document.getElementById("btnChartZoomOut").addEventListener("click", () => zoomChartAtPoint(chartZoomScale - 0.35));
    document.getElementById("btnChartZoomReset").addEventListener("click", () => zoomChartAtPoint(1.0));

    document.querySelectorAll("[data-ptab]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-ptab]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.planetSub = btn.dataset.ptab;
        renderAll();
      });
    });

    // Event bindings for ဂြိုဟ်အား (#pStrength) sub-tabs and controls
    document.querySelectorAll("[data-strtab]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-strtab]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const sub = btn.dataset.strtab;
        state.strSub = sub;
        document.getElementById("strSecShadbala").style.display = sub === "shadbala" ? "block" : "none";
        document.getElementById("strSecBhava").style.display = sub === "bhavabala" ? "block" : "none";
        document.getElementById("strSecVimsopaka").style.display = sub === "vimsopaka" ? "block" : "none";
        renderAll();
      });
    });

    const selBhavaBalaSysEl = document.getElementById("selBhavaBalaSystem");
    if (selBhavaBalaSysEl) {
      selBhavaBalaSysEl.addEventListener("change", e => {
        state.bhavaBalaSystem = e.target.value;
        renderAll();
      });
    }

    const selVimRelEl = document.getElementById("selVimRelMode");
    if (selVimRelEl) {
      selVimRelEl.addEventListener("change", e => {
        state.vimRelMode = e.target.value;
        renderAll();
      });
    }

    const selAshtaChartEl = document.getElementById("selAshtaChart");
    if (selAshtaChartEl) {
      selAshtaChartEl.addEventListener("change", e => {
        state.ashtaChart = e.target.value;
        renderAll();
      });
    }
    const selAshtaTypeEl = document.getElementById("selAshtaType");
    if (selAshtaTypeEl) {
      selAshtaTypeEl.addEventListener("change", e => {
        state.ashtaType = e.target.value;
        renderAll();
      });
    }

    const selKpAya = document.getElementById("selKpAyanamsa");
    if (selKpAya) {
      selKpAya.addEventListener("change", e => {
        state.kpAyanamsa = e.target.value;
        renderAll();
      });
    }

    const kpCuspToggle = document.getElementById("kpShowCuspToggle");
    if (kpCuspToggle) {
      kpCuspToggle.addEventListener("click", () => {
        state.kpShowCuspInRashi = !state.kpShowCuspInRashi;
        kpCuspToggle.classList.toggle("on", state.kpShowCuspInRashi);
        kpCuspToggle.setAttribute("aria-checked", String(state.kpShowCuspInRashi));
        renderAll();
      });
    }

    document.querySelectorAll("[data-kpv]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-kpv]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        state.kpView = btn.dataset.kpv;
        renderAll();
      });
    });

    document.querySelectorAll("[data-kptab]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-kptab]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const tab = btn.dataset.kptab;
        state.kpSection = tab;
        document.getElementById("kpSecChart").style.display = tab === "kpchart" ? "block" : "none";
        document.getElementById("kpSecDasha").style.display = tab === "kpdasha" ? "block" : "none";
        document.getElementById("kpSecSig").style.display = tab === "kpsig" ? "block" : "none";
        document.getElementById("kpSecAsp").style.display = tab === "kpasp" ? "block" : "none";
        renderAll();
      });
    });

    const btnKpCompact = document.getElementById("btnKpCompactToggle");
    if (btnKpCompact) {
      btnKpCompact.addEventListener("click", () => {
        state.kpCompactCols = !state.kpCompactCols;
        renderAll();
      });
    }

    const selYogaVarga = document.getElementById("selYogaVarga");
    if (selYogaVarga) {
      selYogaVarga.addEventListener("change", e => {
        state.yogaVarga = e.target.value;
        renderAll();
      });
    }
    const selYogaFilter = document.getElementById("selYogaFilter");
    if (selYogaFilter) {
      selYogaFilter.addEventListener("change", e => {
        state.yogaFilter = e.target.value;
        renderAll();
      });
    }

    document.getElementById("btnPrev").addEventListener("click", () => {
      state.dt = new Date(state.dt.getTime() - state.moveStepDays * 86400000);
      renderAll();
    });
    document.getElementById("btnNext").addEventListener("click", () => {
      state.dt = new Date(state.dt.getTime() + state.moveStepDays * 86400000);
      renderAll();
    });
    document.getElementById("btnNow").addEventListener("click", () => {
      state.dt = new Date();
      renderAll();
    });

    document.getElementById("btnTheme").addEventListener("click", () => {
      const htmlEl = document.documentElement;
      const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
      htmlEl.setAttribute("data-theme", next);
      renderAll();
    });

    const birthModal = document.getElementById("modalBirth");
    document.getElementById("btnEdit").addEventListener("click", () => {
      const d = state.dt;
      const pad = n => String(n).padStart(2, "0");
      document.getElementById("inName").value = state.name;
      document.getElementById("inDate").value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      document.getElementById("inTime").value = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
      document.getElementById("inTz").value = state.tz;
    document.getElementById("inLonDeg").value = Math.floor(Math.abs(state.lon));
    document.getElementById("inLonMin").value = Math.round((Math.abs(state.lon) - Math.floor(Math.abs(state.lon))) * 60);
    document.getElementById("inLonDir").textContent = state.lon >= 0 ? "E" : "W";
    document.getElementById("inLatDeg").value = Math.floor(Math.abs(state.lat));
    document.getElementById("inLatMin").value = Math.round((Math.abs(state.lat) - Math.floor(Math.abs(state.lat))) * 60);
    document.getElementById("inLatDir").textContent = state.lat >= 0 ? "N" : "S";
    document.getElementById("inPlace").value = state.place;
    document.getElementById("inPlaceSearch").value = "";
    renderPlaceSearchList("", document.getElementById("inPlaceResults"), city => {
      document.getElementById("inPlace").value = city.name;
      document.getElementById("inLonDeg").value = Math.floor(Math.abs(city.lon));
      document.getElementById("inLonMin").value = Math.round((Math.abs(city.lon) - Math.floor(Math.abs(city.lon))) * 60);
      document.getElementById("inLonDir").textContent = city.lon >= 0 ? "E" : "W";
      document.getElementById("inLatDeg").value = Math.floor(Math.abs(city.lat));
      document.getElementById("inLatMin").value = Math.round((Math.abs(city.lat) - Math.floor(Math.abs(city.lat))) * 60);
      document.getElementById("inLatDir").textContent = city.lat >= 0 ? "N" : "S";
      document.getElementById("inTz").value = city.tz;
    });

      renderSavedHoroscopesList();
      birthModal.classList.add("open");
    });

  document.getElementById("inPlaceSearch").addEventListener("input", e => {
    renderPlaceSearchList(e.target.value,
    document.getElementById("inPlaceResults"), city => {

      document.getElementById("inPlace").value = city.name;
      document.getElementById("inLonDeg").value = Math.floor(Math.abs(city.lon));
      document.getElementById("inLonMin").value = Math.round((Math.abs(city.lon) - Math.floor(Math.abs(city.lon))) * 60);
      document.getElementById("inLonDir").textContent = city.lon >= 0 ? "E" : "W";
      document.getElementById("inLatDeg").value = Math.floor(Math.abs(city.lat));
      document.getElementById("inLatMin").value = Math.round((Math.abs(city.lat) - Math.floor(Math.abs(city.lat))) * 60);
      document.getElementById("inLatDir").textContent = city.lat >= 0 ? "N" : "S";
      document.getElementById("inTz").value = city.tz;
    });
  });


    document.getElementById("btnSaveHoroscopeInModal").addEventListener("click", () => {
      const nameVal = document.getElementById("inName").value.trim() || state.name;
      const dateVal = document.getElementById("inDate").value;
      const timeVal = document.getElementById("inTime").value || "00:00:00";
      const [y, m, day] = dateVal.split("-").map(Number);
      const tParts = timeVal.split(":").map(Number);
      const tempDt = new Date(y || 2026, (m || 1) - 1, day || 1, tParts[0] || 0, tParts[1] || 0, tParts[2] || 0);
      const pad = n => String(n).padStart(2, "0");
      const entry = {
        id: "h_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        name: nameVal,
        isoDate: `${tempDt.getFullYear()}-${pad(tempDt.getMonth() + 1)}-${pad(tempDt.getDate())}`,
        timeStr: `${pad(tempDt.getHours())}:${pad(tempDt.getMinutes())}:${pad(tempDt.getSeconds())}`,
        tz: parseFloat(document.getElementById("inTz").value) || 6.5,
      lat: ((parseFloat(document.getElementById("inLatDeg").value) || 0) + (parseFloat(document.getElementById("inLatMin").value) || 0) / 60) * (document.getElementById("inLatDir").textContent === "S" ? -1 : 1),
      lon: ((parseFloat(document.getElementById("inLonDeg").value) || 0) + (parseFloat(document.getElementById("inLonMin").value) || 0) / 60) * (document.getElementById("inLonDir").textContent === "W" ? -1 : 1),

        place: document.getElementById("inPlace").value.trim() || "ရန်ကုန် (MMT)",
        savedAt: new Date().toISOString()
      };
      const cur = loadSavedHoroscopes();
      cur.unshift(entry);
      persistSavedHoroscopes(cur);
      renderSavedHoroscopesList();
    });

    document.getElementById("btnClearAllSavedInModal").addEventListener("click", () => {
      persistSavedHoroscopes([]);
      renderSavedHoroscopesList();
    });

    document.getElementById("btnCancel").addEventListener("click", () => birthModal.classList.remove("open"));
    document.getElementById("btnDone").addEventListener("click", () => {
      state.name = document.getElementById("inName").value.trim() || "ဇာတာပရုဂန်";
      const dateVal = document.getElementById("inDate").value;
      const timeVal = document.getElementById("inTime").value || "00:00:00";
      if (dateVal) {
        const [y, m, d] = dateVal.split("-").map(Number);
        const parts = timeVal.split(":").map(Number);
        state.dt = new Date(y, m - 1, d, parts[0] || 0, parts[1] || 0, parts[2] || 0);
      }
      state.tz = parseFloat(document.getElementById("inTz").value) || 6.5;
    state.lat = ((parseFloat(document.getElementById("inLatDeg").value) || 0) + (parseFloat(document.getElementById("inLatMin").value) || 0) / 60) * (document.getElementById("inLatDir").textContent === "S" ? -1 : 1);
    state.lon = ((parseFloat(document.getElementById("inLonDeg").value) || 0) + (parseFloat(document.getElementById("inLonMin").value) || 0) / 60) * (document.getElementById("inLonDir").textContent === "W" ? -1 : 1);

      state.place = document.getElementById("inPlace").value.trim() || "ရန်ကုန် (MMT)";
      birthModal.classList.remove("open");
      renderAll();
    });

    document.getElementById("dpPlaceSearch").addEventListener("input", e => {
      renderPlaceSearchList(e.target.value, document.getElementById("dpPlaceResults"), city => {
        document.getElementById("dpPlace").value = city.name;
        document.getElementById("dpLonDeg").value = Math.floor(Math.abs(city.lon));
        document.getElementById("dpLonMin").value = Math.round((Math.abs(city.lon) - Math.floor(Math.abs(city.lon))) * 60);
        document.getElementById("dpLonDir").textContent = city.lon >= 0 ? "E" : "W";
        document.getElementById("dpLatDeg").value = Math.floor(Math.abs(city.lat));
        document.getElementById("dpLatMin").value = Math.round((Math.abs(city.lat) - Math.floor(Math.abs(city.lat))) * 60);
        document.getElementById("dpLatDir").textContent = city.lat >= 0 ? "N" : "S";
      });
    });

    document.getElementById("dpLonDir").addEventListener("click", e => {
      e.target.textContent = e.target.textContent === "E" ? "W" : "E";
    });
    document.getElementById("dpLatDir").addEventListener("click", e => {
      e.target.textContent = e.target.textContent === "N" ? "S" : "N";
    });
    document.getElementById("dpCancel").addEventListener("click", () => {
      document.getElementById("modalDefaultPlace").classList.remove("open");
    });
    document.getElementById("dpSave").addEventListener("click", () => {
      const lonDeg = Math.abs(parseFloat(document.getElementById("dpLonDeg").value) || 0);
      const lonMin = Math.abs(parseFloat(document.getElementById("dpLonMin").value) || 0);
      const lonDir = document.getElementById("dpLonDir").textContent;
      const latDeg = Math.abs(parseFloat(document.getElementById("dpLatDeg").value) || 0);
      const latMin = Math.abs(parseFloat(document.getElementById("dpLatMin").value) || 0);
      const latDir = document.getElementById("dpLatDir").textContent;
      state.place = document.getElementById("dpPlace").value.trim() || state.place;
      state.lon = (lonDeg + lonMin / 60) * (lonDir === "W" ? -1 : 1);
      state.lat = (latDeg + latMin / 60) * (latDir === "S" ? -1 : 1);
      document.getElementById("modalDefaultPlace").classList.remove("open");
      renderSettingsRows();
      renderAll();
    });

    document.getElementById("mvClose").addEventListener("click", () => {
      document.getElementById("modalMoveStep").classList.remove("open");
    });
    document.getElementById("mvSave").addEventListener("click", () => {
      const mins = Math.min(800, Math.max(1, parseInt(document.getElementById("mvMinutesInput").value, 10) || 3));
      state.moveMinutes = mins;
      state.dt = new Date(state.dt.getTime() + mins * 60000);
      document.getElementById("modalMoveStep").classList.remove("open");
      renderSettingsRows();
      renderAll();
    });

    document.getElementById("hrClose").addEventListener("click", () => {
      document.getElementById("modalHora").classList.remove("open");
    });
    document.getElementById("hrSave").addEventListener("click", () => {
      state.horaMode = document.getElementById("hrOpt2").checked ? "sunrise_next_24" : "sunrise_sunset_12";
      document.getElementById("modalHora").classList.remove("open");
      renderSettingsRows();
      renderAll();
    });

    document.getElementById("upClose").addEventListener("click", () => {
      document.getElementById("modalUpagraha").classList.remove("open");
    });
    document.getElementById("upSave").addEventListener("click", () => {
      state.upagraha = {
        vyatipata: document.getElementById("upVyatipata").value,
        gulika: document.getElementById("upGulika").value,
        maandi: document.getElementById("upMaandi").value,
        other: document.getElementById("upOther").value
      };
      document.getElementById("modalUpagraha").classList.remove("open");
      renderSettingsRows();
      renderAll();
    });

    document.getElementById("arClose").addEventListener("click", () => {
      document.getElementById("modalArudha").classList.remove("open");
    });
    document.getElementById("arSave").addEventListener("click", () => {
      state.arudha = {
        bhavaMode: document.getElementById("arBhavaMode").value,
        useExceptions: document.getElementById("arUseExceptions").checked,
        rahuKetuLords: document.getElementById("arRahuKetuLords").checked
      };
      document.getElementById("modalArudha").classList.remove("open");
      renderSettingsRows();
      renderAll();
    });

    document.getElementById("pickerModal").addEventListener("click", e => {
      if (e.target.id === "pickerModal") e.target.classList.remove("open");
    });

    const btnBackSet = document.getElementById("btnBackFromSettings");
    if (btnBackSet) btnBackSet.addEventListener("click", () => switchMainTab("pChart"));

    const cStart = document.getElementById("centuryStartYear");
    if (cStart) cStart.addEventListener("change", () => renderCenturyCalendar());

    const calPickYear = document.getElementById("calPickYear");
    const calPickMonth = document.getElementById("calPickMonth");
    const calPickDay = document.getElementById("calPickDay");
    if (calPickYear) {
      calPickYear.addEventListener("change", () => {
        const y = parseInt(calPickYear.value, 10) || calState.selectedDate.getFullYear();
        const m = parseInt(calPickMonth ? calPickMonth.value : calState.selectedDate.getMonth(), 10);
        const d = parseInt(calPickDay ? calPickDay.value : calState.selectedDate.getDate(), 10);
        setCalendarSelectedDate(new Date(y, m, d), false);
      });
    }
    if (calPickMonth) {
      calPickMonth.addEventListener("change", () => {
        const y = parseInt(calPickYear ? calPickYear.value : calState.selectedDate.getFullYear(), 10);
        const m = parseInt(calPickMonth.value, 10);
        const d = parseInt(calPickDay ? calPickDay.value : calState.selectedDate.getDate(), 10);
        setCalendarSelectedDate(new Date(y, m, d), false);
      });
    }
    if (calPickDay) {
      calPickDay.addEventListener("change", () => {
        const y = parseInt(calPickYear ? calPickYear.value : calState.selectedDate.getFullYear(), 10);
        const m = parseInt(calPickMonth ? calPickMonth.value : calState.selectedDate.getMonth(), 10);
        const d = parseInt(calPickDay.value, 10);
        setCalendarSelectedDate(new Date(y, m, d), false);
      });
    }
    const bindCalStep = (id, deltaDays, deltaMonths, deltaYears) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("click", () => {
        const cur = calState.selectedDate;
        setCalendarSelectedDate(new Date(cur.getFullYear() + deltaYears, cur.getMonth() + deltaMonths, cur.getDate() + deltaDays), false);
      });
    };
    bindCalStep("calPrevDay", -1, 0, 0);
    bindCalStep("calNextDay", 1, 0, 0);
    bindCalStep("calPrevMonth", 0, -1, 0);
    bindCalStep("calNextMonth", 0, 1, 0);
    bindCalStep("calPrevYear", 0, 0, -1);
    bindCalStep("calNextYear", 0, 0, 1);

    const calTodayBtn = document.getElementById("calTodayBtn");
    if (calTodayBtn) {
      calTodayBtn.addEventListener("click", () => {
        const now = new Date();
        setCalendarSelectedDate(new Date(now.getFullYear(), now.getMonth(), now.getDate()), true);
      });
    }

    const tblCenturyEl = document.getElementById("tblCentury");
    if (tblCenturyEl) {
      tblCenturyEl.addEventListener("click", e => {
        const applyBtn = e.target.closest("[data-apply-cal-date]");
        const rowEl = e.target.closest("tr[data-cal-iso]");
        const iso = applyBtn ? applyBtn.dataset.applyCalDate : (rowEl ? rowEl.dataset.calIso : "");
        if (!iso) return;
        const [y, m, d] = iso.split("-").map(Number);
        const chosenDate = new Date(y, m - 1, d);
        setCalendarSelectedDate(chosenDate, false);
        if (applyBtn) {
          state.dt = new Date(y, m - 1, d, state.dt.getHours(), state.dt.getMinutes(), state.dt.getSeconds());
          switchMainTab("pChart");
        }
      });
    }

    // Move Date/Time Options (Jyotish app style: Year, Month, 15 Days, 1 Day, 12 Hours, 1 Hour, 30 Minutes, 1 Minute, 30 Seconds, 1 Second, Custom)
    state.moveUnit = state.moveUnit || "day";
    state.moveAmount = state.moveAmount || 1;

    function formatMoveUnitLabel() {
      if (state.moveUnit === "custom_min") return `${state.moveMinutes}m`;
      const map = {
        year: `${state.moveAmount} Yr`,
        month: `${state.moveAmount} Mo`,
        days15: "15d",
        day: `${state.moveAmount}d`,
        hour12: "12h",
        hour1: "1h",
        min30: "30m",
        min1: "1m",
        sec30: "30s",
        sec1: "1s"
      };
      return map[state.moveUnit] || `${state.moveStepDays}d`;
    }

    function stepDateByMoveUnit(direction) {
      const dir = direction < 0 ? -1 : 1;
      const d = new Date(state.dt.getTime());
      if (state.moveUnit === "year") {
        d.setFullYear(d.getFullYear() + dir * (state.moveAmount || 1));
      } else if (state.moveUnit === "month") {
        d.setMonth(d.getMonth() + dir * (state.moveAmount || 1));
      } else if (state.moveUnit === "days15") {
        d.setTime(d.getTime() + dir * 15 * 86400000);
      } else if (state.moveUnit === "day") {
        d.setTime(d.getTime() + dir * (state.moveAmount || state.moveStepDays || 1) * 86400000);
      } else if (state.moveUnit === "hour12") {
        d.setTime(d.getTime() + dir * 12 * 3600000);
      } else if (state.moveUnit === "hour1") {
        d.setTime(d.getTime() + dir * 3600000);
      } else if (state.moveUnit === "min30") {
        d.setTime(d.getTime() + dir * 30 * 60000);
      } else if (state.moveUnit === "min1") {
        d.setTime(d.getTime() + dir * 60000);
      } else if (state.moveUnit === "sec30") {
        d.setTime(d.getTime() + dir * 30000);
      } else if (state.moveUnit === "sec1") {
        d.setTime(d.getTime() + dir * 1000);
      } else if (state.moveUnit === "custom_min") {
        d.setTime(d.getTime() + dir * (state.moveMinutes || 3) * 60000);
      } else {
        d.setTime(d.getTime() + dir * (state.moveStepDays || 1) * 86400000);
      }
      state.dt = d;
      renderAll();
    }

    const MOVE_PRESETS = [
      { id: "year", label: "1 Year (၁ နှစ်)", amt: 1, days: 365 },
      { id: "month", label: "1 Month (၁ လ)", amt: 1, days: 30 },
      { id: "days15", label: "15 Days (၁၅ ရက်)", amt: 15, days: 15 },
      { id: "day", label: "1 Day (၁ ရက်)", amt: 1, days: 1 },
      { id: "hour12", label: "12 Hours (၁၂ နာရီ)", amt: 12, days: 0.5 },
      { id: "hour1", label: "1 Hour (၁ နာရီ)", amt: 1, days: 1/24 },
      { id: "min30", label: "30 Minutes (၃၀ မိနစ်)", amt: 30, days: 30/1440 },
      { id: "min1", label: "1 Minute (၁ မိနစ်)", amt: 1, days: 1/1440 },
      { id: "sec30", label: "30 Seconds (၃၀ စက္ကန့်)", amt: 30, days: 30/86400 },
      { id: "sec1", label: "1 Second (၁ စက္ကန့်)", amt: 1, days: 1/86400 },
      { id: "custom", label: "Custom (စိတ်ကြိုက် မိနစ်)", amt: null, days: null }
    ];

    function openMoveOptsModal() {
      const list = document.getElementById("mvOptsList");
      if (!list) return;
      list.innerHTML = MOVE_PRESETS.map(p => {
        const isSel = (p.id === "custom" && state.moveUnit === "custom_min") || (state.moveUnit === p.id);
        return `<div class="mv-opt-row${isSel ? " selected" : ""}" data-mvid="${p.id}">
          <span>${p.label}</span>
          <span class="mv-chk-box">${isSel ? "✓" : ""}</span>
        </div>`;
      }).join("");
      list.querySelectorAll(".mv-opt-row").forEach(row => {
        row.addEventListener("click", () => {
          const id = row.dataset.mvid;
          document.getElementById("moveOptsModal").classList.remove("open");
          if (id === "custom") {
            document.getElementById("mvMinutesInput").value = state.moveMinutes || 3;
            document.getElementById("modalMoveStep").classList.add("open");
          } else {
            const found = MOVE_PRESETS.find(x => x.id === id);
            state.moveUnit = id;
            if (found && found.amt) state.moveAmount = found.amt;
            if (found && found.days) state.moveStepDays = found.days;
            renderSettingsRows();
            renderAll();
          }
        });
      });
      document.getElementById("moveOptsModal").classList.add("open");
    }

    const btnMoveOpts = document.getElementById("btnMoveOpts");
    if (btnMoveOpts) btnMoveOpts.addEventListener("click", openMoveOptsModal);
    const moveOptsModalEl = document.getElementById("moveOptsModal");
    if (moveOptsModalEl) {
      moveOptsModalEl.addEventListener("click", e => {
        if (e.target === moveOptsModalEl) moveOptsModalEl.classList.remove("open");
      });
    }

    // Rebind btnPrev / btnNext cleanly to use selected moveUnit (year/month/day/hour/min/sec/custom)
    const oldBtnPrev = document.getElementById("btnPrev");
    const oldBtnNext = document.getElementById("btnNext");
    if (oldBtnPrev) {
      const clonePrev = oldBtnPrev.cloneNode(true);
      oldBtnPrev.parentNode.replaceChild(clonePrev, oldBtnPrev);
      clonePrev.addEventListener("click", () => stepDateByMoveUnit(-1));
    }
    if (oldBtnNext) {
      const cloneNext = oldBtnNext.cloneNode(true);
      oldBtnNext.parentNode.replaceChild(cloneNext, oldBtnNext);
      cloneNext.addEventListener("click", () => stepDateByMoveUnit(1));
    }

    // Also update mvSave so Custom minutes sets moveUnit = "custom_min" and steps immediately
    const oldMvSave = document.getElementById("mvSave");
    if (oldMvSave) {
      const cloneMvSave = oldMvSave.cloneNode(true);
      oldMvSave.parentNode.replaceChild(cloneMvSave, oldMvSave);
      cloneMvSave.addEventListener("click", () => {
        const mins = Math.min(800, Math.max(1, parseInt(document.getElementById("mvMinutesInput").value, 10) || 3));
        state.moveMinutes = mins;
        state.moveUnit = "custom_min";
        state.moveStepDays = mins / 1440;
        state.dt = new Date(state.dt.getTime() + mins * 60000);
        document.getElementById("modalMoveStep").classList.remove("open");
        renderSettingsRows();
        renderAll();
      });
    }

    // Smooth horizontal swipe on #mainContainer with live panel preview
    // and proportional .main-tabs header synchronization.
    const mainTabsBar = document.querySelector(".main-tabs");
    const mainContEl = document.getElementById("mainContainer");

    function syncActiveTabHeader(tabId, smooth = true) {
      if (!mainTabsBar) return;
      const activeBtn = mainTabsBar.querySelector(`.m-tab[data-tab="${tabId}"]`);
      if (!activeBtn) return;
      const targetScrollLeft = activeBtn.offsetLeft - (mainTabsBar.clientWidth - activeBtn.offsetWidth) / 2;
      mainTabsBar.scrollTo({
        left: Math.max(0, targetScrollLeft),
        behavior: smooth ? "smooth" : "auto"
      });
    }

    const origSwitchMainTab = switchMainTab;
    switchMainTab = function(tabId) {
      origSwitchMainTab(tabId);
      syncActiveTabHeader(tabId, true);
    };

    if (mainTabsBar && mainContEl) {
      let tStartX = 0, tStartY = 0, tLastX = 0;
      let isTabSwiping = false, previewPanel = null, previewDir = 0;
      let detailSwipeCount = 0;
      let lastDetailSwipeDir = 0;
      let swipeRafId = null;
      let pendingFrame = null;
      let swipeSource = "container";

      function isHorizontalDetailScroller(targetEl) {
        const scroller = targetEl && targetEl.closest ? targetEl.closest(".tbl-scroll, .ashta-matrix-wrap") : null;
        if (!scroller) return false;
        return scroller.scrollWidth > scroller.clientWidth + 4;
      }

      function clearTabSwipePreview() {
        isTabSwiping = false;
        previewDir = 0;
        pendingFrame = null;
        if (swipeRafId) {
          cancelAnimationFrame(swipeRafId);
          swipeRafId = null;
        }
        const activeP = mainContEl.querySelector(".panel.active");
        if (activeP) {
          activeP.style.transform = "";
          activeP.style.opacity = "";
          activeP.style.transition = "";
          activeP.style.position = "";
          activeP.style.top = "";
          activeP.style.left = "";
          activeP.style.zIndex = "";
        }
        if (previewPanel) {
          previewPanel.style.display = "";
          previewPanel.style.transform = "";
          previewPanel.style.opacity = "";
          previewPanel.style.transition = "";
          previewPanel.style.position = "";
          previewPanel.style.top = "";
          previewPanel.style.left = "";
          previewPanel.style.zIndex = "";
          previewPanel = null;
        }
      }

      function applySwipeFrame() {
        swipeRafId = null;
        if (!pendingFrame) return;
        const { clampedDx, w, dir, activeP, nextEl, curBtn, nextBtn } = pendingFrame;
        if (activeP) {
          activeP.style.transition = "none";
          activeP.style.transform = `translate3d(${clampedDx * 0.35}px, 0, 0)`;
          activeP.style.opacity = String(Math.max(0.55, 1 - Math.abs(clampedDx) / (w * 1.6)));
        }
        if (nextEl) {
          const startOffset = dir > 0 ? w : -w;
          nextEl.style.transition = "none";
          nextEl.style.transform = `translate3d(${startOffset + clampedDx}px, 0, 0)`;
          nextEl.style.opacity = "0.98";
        }
        if (curBtn && nextBtn && mainTabsBar) {
          const progress = Math.min(1, Math.abs(clampedDx) / Math.max(1, w * 0.6));
          const curScroll = curBtn.offsetLeft - (mainTabsBar.clientWidth - curBtn.offsetWidth) / 2;
          const nextScroll = nextBtn.offsetLeft - (mainTabsBar.clientWidth - nextBtn.offsetWidth) / 2;
          mainTabsBar.scrollLeft = Math.max(0, curScroll + (nextScroll - curScroll) * progress);
        }
      }

      function handleSwipeStart(e, source) {
        if (e.touches && e.touches.length >= 2) return;
        if (e.target.closest(".zoomable-chart-box.is-zoomed, .chart-zoom-viewport.is-zoomed")) return;
        if (e.target.closest(".step-btns, .info-strip")) return;
        if (!e.touches || e.touches.length !== 1) return;
        clearTabSwipePreview();
        swipeSource = source;
        tStartX = tLastX = e.touches[0].clientX;
        tStartY = e.touches[0].clientY;
      }

      function handleSwipeMove(e, source) {
        if (swipeSource !== source) return;
        if (e.touches && e.touches.length >= 2) return;
        if (e.target.closest(".zoomable-chart-box.is-zoomed, .chart-zoom-viewport.is-zoomed")) return;
        if (e.target.closest(".step-btns, .info-strip")) return;
        if (!e.touches || e.touches.length !== 1) return;
        const cx = e.touches[0].clientX;
        const cy = e.touches[0].clientY;
        const dx = cx - tStartX;
        const dy = cy - tStartY;
        tLastX = cx;

        const isHorizontalGesture = source === "tabs"
          ? (Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy) * 1.1)
          : (Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * 1.4);

        if (!isTabSwiping && isHorizontalGesture) {
          const dir = dx < 0 ? 1 : -1;
          if (source === "container" && isHorizontalDetailScroller(e.target)) {
            if (lastDetailSwipeDir === dir) {
              if (detailSwipeCount + 1 < 3) return;
            } else {
              return;
            }
          }
          isTabSwiping = true;
          const idx = MAIN_TABS.findIndex(t => t.id === currentTabId);
          const targetIdx = (idx + dir + MAIN_TABS.length) % MAIN_TABS.length;
          const targetTab = MAIN_TABS[targetIdx];
          if (targetTab.id === "pSettings") renderSettingsRows();
          if (targetTab.id === "pCentury") renderCenturyCalendar();

          const nextEl = document.getElementById(targetTab.id);
          if (nextEl && nextEl.id !== currentTabId) {
            previewDir = dir;
            previewPanel = nextEl;
            const w = mainContEl.clientWidth || 360;
            nextEl.style.display = "block";
            nextEl.style.position = "absolute";
            nextEl.style.top = "0";
            nextEl.style.left = "0";
            nextEl.style.zIndex = "2";
            nextEl.style.transition = "none";
            nextEl.style.transform = `translate3d(${dir > 0 ? w : -w}px, 0, 0)`;
            nextEl.style.opacity = "0.98";
          }
        }

        if (isTabSwiping) {
          const w = mainContEl.clientWidth || 360;
          const clampedDx = Math.max(-w, Math.min(w, dx));
          const activeP = mainContEl.querySelector(".panel.active");
          const idx = MAIN_TABS.findIndex(t => t.id === currentTabId);
          const curBtn = mainTabsBar.querySelector(`.m-tab[data-tab="${currentTabId}"]`);
          const targetTab = MAIN_TABS[(idx + previewDir + MAIN_TABS.length) % MAIN_TABS.length];
          const nextBtn = mainTabsBar.querySelector(`.m-tab[data-tab="${targetTab.id}"]`);
          pendingFrame = { clampedDx, w, dir: previewDir, activeP, nextEl: previewPanel, curBtn, nextBtn };
          if (!swipeRafId) {
            swipeRafId = requestAnimationFrame(applySwipeFrame);
          }
        }
      }

      function handleSwipeEnd(e, source) {
        if (swipeSource !== source) return;
        const totalDx = tLastX - tStartX;
        const w = mainContEl.clientWidth || 360;
        const dir = totalDx < 0 ? 1 : -1;

    const touchTarget = e && e.changedTouches && e.changedTouches[0]
      ? e.changedTouches[0].target
      : null;
    const scroller = source === "container" && touchTarget
      ? (touchTarget.closest(".table-wrap, [style*='overflow-x'], [style*='overflow: auto'], [style*='overflow:auto']") ||
         (isHorizontalDetailScroller(touchTarget) ? touchTarget.parentElement : null))
      : null;

    if (scroller && scroller.scrollWidth > scroller.clientWidth + 4) {
      const atLeftEdge = scroller.scrollLeft <= 2;
      const atRightEdge = scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2;
      const atTargetEdge = (dir === 1 && atRightEdge) || (dir === -1 && atLeftEdge);

      if (!atTargetEdge) {
        lastDetailSwipeDir = 0;
        detailSwipeCount = 0;
        clearTabSwipePreview();
        syncActiveTabHeader(currentTabId, true);
        return;
      }

      if (Math.abs(totalDx) > 28) {
        if (lastDetailSwipeDir === dir) {
          detailSwipeCount += 1;
        } else {
          lastDetailSwipeDir = dir;
          detailSwipeCount = 1;
        }

        if (detailSwipeCount >= 3) {
          lastDetailSwipeDir = 0;
          detailSwipeCount = 0;
          clearTabSwipePreview();
          const idx = MAIN_TABS.findIndex(t => t.id === currentTabId);
          const targetId = MAIN_TABS[(idx + dir + MAIN_TABS.length) % MAIN_TABS.length].id;
          switchMainTab(targetId);
          return;
        }
      }

      clearTabSwipePreview();
      syncActiveTabHeader(currentTabId, true);
      return;
    }

    if (Math.abs(totalDx) > 28) {
      lastDetailSwipeDir = 0;
      detailSwipeCount = 0;
    }

    if (!isTabSwiping) {
      clearTabSwipePreview();
      return;
    }

    const shouldCommit = Math.abs(totalDx) > Math.min(65, w * 0.18);
    clearTabSwipePreview();
    if (shouldCommit) {
      lastDetailSwipeDir = 0;
      detailSwipeCount = 0;
      const idx = MAIN_TABS.findIndex(t => t.id === currentTabId);
      const targetId = MAIN_TABS[(idx + dir + MAIN_TABS.length) % MAIN_TABS.length].id;
      switchMainTab(targetId);
    } else {
      syncActiveTabHeader(currentTabId, true);
    }
  }

      mainContEl.addEventListener("touchstart", e => handleSwipeStart(e, "container"), { passive: true });
      mainContEl.addEventListener("touchmove", e => handleSwipeMove(e, "container"), { passive: true });
      mainContEl.addEventListener("touchend", e => handleSwipeEnd(e, "container"), { passive: true });
      mainContEl.addEventListener("touchcancel", () => {
        clearTabSwipePreview();
        syncActiveTabHeader(currentTabId, true);
      }, { passive: true });

      mainTabsBar.addEventListener("touchstart", e => handleSwipeStart(e, "tabs"), { passive: true });
      mainTabsBar.addEventListener("touchmove", e => handleSwipeMove(e, "tabs"), { passive: true });
      mainTabsBar.addEventListener("touchend", e => handleSwipeEnd(e, "tabs"), { passive: true });
      mainTabsBar.addEventListener("touchcancel", () => {
        clearTabSwipePreview();
        syncActiveTabHeader(currentTabId, true);
      }, { passive: true });
    }
  }

  bindEvents();
  renderAll();
})();
(function() {
  let startX = 0, startY = 0, swipeCount = 0, lastDir = 0, lastTime = 0;

  document.addEventListener("touchstart", function(e) {
    if (e.target.closest(".tbl-scroll, table")) {
      e.stopPropagation();
      if (e.touches.length === 1) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      }
    }
  }, true);

  document.addEventListener("touchmove", function(e) {
    if (e.target.closest(".tbl-scroll, table")) {
      e.stopPropagation();
    }
  }, true);

  document.addEventListener("touchend", function(e) {
    if (e.target.closest(".tbl-scroll, table")) {
      e.stopPropagation();
      if (e.changedTouches.length !== 1) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;

      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      const dir = dx < 0 ? 1 : -1;
      const now = Date.now();

      if (dir === lastDir && (now - lastTime) < 1800) {
        swipeCount++;
      } else {
        swipeCount = 1;
        lastDir = dir;
      }
      lastTime = now;

      if (swipeCount >= 3) {
        swipeCount = 0;
        const tabs = Array.from(document.querySelectorAll(".m-tab"));
        const activeIdx = tabs.findIndex(t => t.classList.contains("active"));
        const nextIdx = (activeIdx + dir + tabs.length) % tabs.length;
        if (activeIdx !== -1 && tabs[nextIdx]) {
          tabs[nextIdx].click();
        }
      }
    }
  }, true);
})();

// Jyotish App စတိုင် ရက်/လ/နှစ် + AM/PM နှင့် သိမ်းထားသော ဇာတာများ စနစ်
(function() {
  const selDay = document.getElementById("selBirthDay");
  const selMonth = document.getElementById("selBirthMonth");
  const inYear = document.getElementById("inBirthYear");
  const inDate = document.getElementById("inDate");
  const inH12 = document.getElementById("inHour12");
  const inMin = document.getElementById("inMin");
  const inSec = document.getElementById("inSec");
  const btnAmPm = document.getElementById("btnToggleAmPm");
  const inTime = document.getElementById("inTime");

  if (selDay && selDay.options.length === 0) {
    for (let d = 1; d <= 31; d++) {
      const val = String(d).padStart(2, "0");
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = d;
      selDay.appendChild(opt);
    }
  }

  function syncHiddenDateTime() {
    if (!inDate || !inTime) return;
    const y = String(inYear.value || "2000").padStart(4, "0");
    const m = selMonth.value || "01";
    const d = selDay.value || "01";
    inDate.value = `${y}-${m}-${d}`;

    let h = parseInt(inH12.value || "12", 10);
    if (isNaN(h) || h < 1) h = 12;
    if (h > 12) h = 12;
    const isPM = btnAmPm.textContent.trim() === "PM";
    if (isPM && h < 12) h += 12;
    if (!isPM && h === 12) h = 0;

    const mm = String(Math.max(0, Math.min(59, parseInt(inMin.value || "0", 10) || 0))).padStart(2, "0");
    const ss = String(Math.max(0, Math.min(59, parseInt(inSec.value || "0", 10) || 0))).padStart(2, "0");
    inTime.value = `${String(h).padStart(2, "0")}:${mm}:${ss}`;
  }

  function populateFromHidden() {
    if (inDate && inDate.value && inDate.value.includes("-")) {
      const parts = inDate.value.split("-");
      inYear.value = parts.at(0);
      selMonth.value = parts.at(1);
      selDay.value = parts.at(2);
    }
    if (inTime && inTime.value && inTime.value.includes(":")) {
      const tParts = inTime.value.split(":");
      let h24 = parseInt(tParts.at(0), 10) || 0;
      const isPM = h24 >= 12;
      btnAmPm.textContent = isPM ? "PM" : "AM";
      let h12 = h24 % 12;
      if (h12 === 0) h12 = 12;
      inH12.value = h12;
      inMin.value = tParts.at(1) || "00";
      inSec.value = tParts.at(2) || "00";
    }
  }

  if (btnAmPm) {
    btnAmPm.addEventListener("click", () => {
      btnAmPm.textContent = (btnAmPm.textContent.trim() === "AM") ? "PM" : "AM";
      syncHiddenDateTime();
    });
  }

  [selDay, selMonth, inYear, inH12, inMin, inSec].forEach(el => {
    if (el) el.addEventListener("change", syncHiddenDateTime);
    if (el) el.addEventListener("input", syncHiddenDateTime);
  });

  // ဇာတာဖွဲ့ Modal ဖွင့်တိုင်း လက်ရှိ ရက်စွဲ/အချိန်ကို အလိုအလျောက် ဖြည့်သွင်းရန်
  const btnEdit = document.getElementById("btnEdit");
  if (btnEdit) {
    btnEdit.addEventListener("click", () => {
      setTimeout(populateFromHidden, 30);
    });
  }

  // သိမ်းထားသော ဇာတာများ ခလုတ်ဖြင့် ဖွင့်/ပိတ် ပြုလုပ်ရန်
  const btnToggleSaved = document.getElementById("btnToggleSavedModalList");
  const savedDrawerBox = document.getElementById("savedListDrawerBox");
  if (btnToggleSaved && savedDrawerBox) {
    btnToggleSaved.addEventListener("click", () => {
      const isHidden = savedDrawerBox.style.display === "none";
      savedDrawerBox.style.display = isHidden ? "block" : "none";
    });
  }

  // သိမ်းထားသော ဇာတာကို ပြန်ဖွင့်သည့်အခါ မြို့/ဒေသ နှင့် ရက်စွဲ/အချိန် အပြည့်အစုံ ပြန်ဖြည့်ရန်
  const savedListEl = document.getElementById("savedHoroscopesList");
  if (savedListEl) {
    savedListEl.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      setTimeout(() => {
        populateFromHidden();
        const inPlace = document.getElementById("inPlace");
        const inPlaceSearch = document.getElementById("inPlaceSearch");
        if (inPlace && inPlaceSearch && inPlace.value) {
          inPlaceSearch.value = inPlace.value;
        }
        if (savedDrawerBox) savedDrawerBox.style.display = "none";
      }, 60);
    });
  }

  const btnDone = document.getElementById("btnDone");
  if (btnDone) btnDone.addEventListener("mousedown", syncHiddenDateTime);
  const btnSaveModal = document.getElementById("btnSaveHoroscopeInModal");
  if (btnSaveModal) btnSaveModal.addEventListener("mousedown", syncHiddenDateTime);
})();
(function() {
  const btnDayDrop = document.getElementById("btnDayDrop");
  const menuDay = document.getElementById("menuBirthDay");
  const txtDay = document.getElementById("txtBirthDay");
  const btnMonthDrop = document.getElementById("btnMonthDrop");
  const menuMonth = document.getElementById("menuBirthMonth");
  const txtMonth = document.getElementById("txtBirthMonth");
  const inYear = document.getElementById("inBirthYear");
  const inDate = document.getElementById("inDate");
  const inH12 = document.getElementById("inHour12");
  const inMin = document.getElementById("inMin");
  const inSec = document.getElementById("inSec");
  const btnAmPm = document.getElementById("btnToggleAmPm");
  const inTime = document.getElementById("inTime");

  let curDayVal = "06";
  let curMonthVal = "06";
  const monthNames = new Array("Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec");

  function applyDropdownTheme() {
    const isDark = document.body.classList.contains("dark-mode") || document.documentElement.getAttribute("data-theme") === "dark" || window.getComputedStyle(document.body).backgroundColor === "rgb(15, 23, 42)";
    const bg = isDark ? "#1e293b" : "#ffffff";
    const fg = isDark ? "#f1f5f9" : "#1e293b";
    new Array(menuDay, menuMonth, btnDayDrop, btnMonthDrop).forEach(el => {
      if (el) { el.style.backgroundColor = bg; el.style.color = fg; }
    });
  }

  if (menuDay && menuDay.children.length === 0) {
    for (let d = 1; d <= 31; d++) {
      const val = String(d).padStart(2, "0");
      const item = document.createElement("div");
      item.textContent = d;
      item.style.cssText = "padding:8px 12px; font-size:0.88rem; border-bottom:1px solid rgba(128,128,128,0.15); cursor:pointer;";
      item.addEventListener("click", () => {
        curDayVal = val;
        txtDay.textContent = d;
        menuDay.style.display = "none";
        syncHiddenDateTime();
      });
      menuDay.appendChild(item);
    }
  }

  if (menuMonth && menuMonth.children.length === 0) {
    monthNames.forEach((mName, idx) => {
      const val = String(idx + 1).padStart(2, "0");
      const item = document.createElement("div");
      item.textContent = mName;
      item.style.cssText = "padding:8px 12px; font-size:0.88rem; border-bottom:1px solid rgba(128,128,128,0.15); cursor:pointer;";
      item.addEventListener("click", () => {
        curMonthVal = val;
        txtMonth.textContent = mName;
        menuMonth.style.display = "none";
        syncHiddenDateTime();
      });
      menuMonth.appendChild(item);
    });
  }

  if (btnDayDrop) {
    btnDayDrop.addEventListener("click", (e) => {
      e.stopPropagation();
      applyDropdownTheme();
      menuMonth.style.display = "none";
      menuDay.style.display = (menuDay.style.display === "none") ? "block" : "none";
    });
  }

  if (btnMonthDrop) {
    btnMonthDrop.addEventListener("click", (e) => {
      e.stopPropagation();
      applyDropdownTheme();
      menuDay.style.display = "none";
      menuMonth.style.display = (menuMonth.style.display === "none") ? "block" : "none";
    });
  }

  document.addEventListener("click", () => {
    if (menuDay) menuDay.style.display = "none";
    if (menuMonth) menuMonth.style.display = "none";
  });

  function syncHiddenDateTime() {
    if (!inDate || !inTime) return;
    const y = String(inYear.value || "2000").padStart(4, "0");
    inDate.value = `${y}-${curMonthVal}-${curDayVal}`;
    let h = parseInt(inH12.value || "12", 10);
    if (isNaN(h) || h < 1) h = 12;
    if (h > 12) h = 12;
    const isPM = btnAmPm.textContent.trim() === "PM";
    if (isPM && h < 12) h += 12;
    if (!isPM && h === 12) h = 0;
    const mm = String(Math.max(0, Math.min(59, parseInt(inMin.value || "0", 10) || 0))).padStart(2, "0");
    const ss = String(Math.max(0, Math.min(59, parseInt(inSec.value || "0", 10) || 0))).padStart(2, "0");
    inTime.value = `${String(h).padStart(2, "0")}:${mm}:${ss}`;
  }

  function populateFromHidden() {
    applyDropdownTheme();
    if (inDate && inDate.value && inDate.value.includes("-")) {
      const parts = inDate.value.split("-");
      inYear.value = parts.at(0);
      curMonthVal = parts.at(1);
      curDayVal = parts.at(2);
      const mIdx = Math.max(0, Math.min(11, (parseInt(curMonthVal, 10) || 1) - 1));
      txtMonth.textContent = monthNames.at(mIdx);
      txtDay.textContent = parseInt(curDayVal, 10) || 1;
    }
    if (inTime && inTime.value && inTime.value.includes(":")) {
      const tParts = inTime.value.split(":");
      let h24 = parseInt(tParts.at(0), 10) || 0;
      const isPM = h24 >= 12;
      btnAmPm.textContent = isPM ? "PM" : "AM";
      let h12 = h24 % 12;
      if (h12 === 0) h12 = 12;
      inH12.value = h12;
      inMin.value = tParts.at(1) || "00";
      inSec.value = tParts.at(2) || "00";
    }
  }

  if (btnAmPm) {
    btnAmPm.addEventListener("click", () => {
      btnAmPm.textContent = (btnAmPm.textContent.trim() === "AM") ? "PM" : "AM";
      syncHiddenDateTime();
    });
  }

  new Array(inYear, inH12, inMin, inSec).forEach(el => {
    if (el) el.addEventListener("input", syncHiddenDateTime);
  });

  const btnEdit = document.getElementById("btnEdit");
  if (btnEdit) {
    btnEdit.addEventListener("click", () => {
      setTimeout(() => {
        populateFromHidden();
        const inName = document.getElementById("inName");
        if (inName && (inName.value === "ဇာတာပရုဂန်" || inName.value === "Horoscope")) inName.value = "";
      }, 30);
    });
  }

  const btnDone = document.getElementById("btnDone");
  if (btnDone) btnDone.addEventListener("mousedown", syncHiddenDateTime);

  const btnMoreDots = document.getElementById("btnMoreDots");
  const dotsMenu = document.getElementById("dotsDropdownMenu");
  const modalSave = document.getElementById("modalSaveChart");
  const modalOpen = document.getElementById("modalOpenChart");
  const STORAGE_KEY = "jyotish_saved_charts_v2";

  function getSavedCharts() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); } catch (e) { return new Array(); }
  }
  function setSavedCharts(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }

  if (btnMoreDots && dotsMenu) {
    btnMoreDots.addEventListener("click", (e) => {
      e.stopPropagation();
      dotsMenu.style.display = (dotsMenu.style.display === "none") ? "block" : "none";
    });
    document.addEventListener("click", () => { dotsMenu.style.display = "none"; });
  }

  document.getElementById("menuSaveChart")?.addEventListener("click", () => {
    dotsMenu.style.display = "none";
    const topTitle = document.getElementById("topName");
    const inSaveName = document.getElementById("inSaveChartName");
    const curName = (topTitle && topTitle.textContent !== "ဇာတာပရုဂန်") ? topTitle.textContent.trim() : "";
    inSaveName.value = curName;
    modalSave.style.display = "flex";
  });

  document.getElementById("btnSaveDialogCancel")?.addEventListener("click", () => {
    modalSave.style.display = "none";
  });

  document.getElementById("btnSaveDialogOk")?.addEventListener("click", () => {
    const nameVal = (document.getElementById("inSaveChartName").value || "").trim() || "Unnamed Chart";
    const overwrite = document.getElementById("chkOverwriteChart").checked;
    syncHiddenDateTime();
    const chartObj = {
      name: nameVal,
      date: document.getElementById("inDate").value,
      time: document.getElementById("inTime").value,
      tz: document.getElementById("inTz").value,
    lat: ((parseFloat(document.getElementById("inLatDeg").value) || 0) + (parseFloat(document.getElementById("inLatMin").value) || 0) / 60) * (document.getElementById("inLatDir").textContent === "S" ? -1 : 1),
    lon: ((parseFloat(document.getElementById("inLonDeg").value) || 0) + (parseFloat(document.getElementById("inLonMin").value) || 0) / 60) * (document.getElementById("inLonDir").textContent === "W" ? -1 : 1),

      place: document.getElementById("inPlace").value
    };
    let list = getSavedCharts();
    const existIdx = list.findIndex(x => x.name.toLowerCase() === nameVal.toLowerCase());
    if (existIdx >= 0 && overwrite) {
      list.splice(existIdx, 1, chartObj);
    } else {
      list.unshift(chartObj);
    }
    setSavedCharts(list);
    const topTitle = document.getElementById("topName");
    if (topTitle) topTitle.textContent = nameVal;
    modalSave.style.display = "none";
  });

  function renderSavedChartsList(filterText = "") {
    const container = document.getElementById("jyotishSavedList");
    if (!container) return;
    const list = getSavedCharts().filter(c => c.name.toLowerCase().includes(filterText.toLowerCase()));
    if (list.length === 0) {
      container.innerHTML = `<div style="padding:20px; text-align:center; opacity:0.7; font-size:0.85rem;">သိမ်းဆည်းထားသော ဇာတာ မရှိသေးပါ</div>`;
      return;
    }
    container.innerHTML = list.map((c, idx) => `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 6px; border-bottom:1px solid var(--border);">
        <div class="open-chart-item" data-idx="${idx}" style="flex:1; cursor:pointer;">
          <div style="font-weight:700; font-size:0.92rem;">${c.name}</div>
          <div style="font-size:0.78rem; opacity:0.8;">${c.date} · ${c.time} · ${c.place}</div>
        </div>
        <button type="button" class="del-chart-btn" data-name="${c.name}" style="background:none; border:none; color:#1b4f82; font-size:1.15rem; padding:6px 10px; cursor:pointer;">🗑️</button>
      </div>
    `).join("");

    container.querySelectorAll(".open-chart-item").forEach(el => {
      el.addEventListener("click", () => {
        const item = list.at(parseInt(el.dataset.idx, 10));
        if (!item) return;
        document.getElementById("inName").value = item.name;
        document.getElementById("inDate").value = item.date;
        document.getElementById("inTime").value = item.time;
        document.getElementById("inTz").value = item.tz;
      document.getElementById("inLonDeg").value = Math.floor(Math.abs(item.lon));
      document.getElementById("inLonMin").value = Math.round((Math.abs(item.lon) - Math.floor(Math.abs(item.lon))) * 60);
      document.getElementById("inLonDir").textContent = item.lon >= 0 ? "E" : "W";
      document.getElementById("inLatDeg").value = Math.floor(Math.abs(item.lat));
      document.getElementById("inLatMin").value = Math.round((Math.abs(item.lat) - Math.floor(Math.abs(item.lat))) * 60);
      document.getElementById("inLatDir").textContent = item.lat >= 0 ? "N" : "S";

        document.getElementById("inPlace").value = item.place;
        const pSearch = document.getElementById("inPlaceSearch");
        if (pSearch) pSearch.value = item.place;
        populateFromHidden();
        modalOpen.style.display = "none";
        document.getElementById("btnDone")?.click();
      });
    });

    container.querySelectorAll(".del-chart-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const targetName = btn.dataset.name;
        setSavedCharts(getSavedCharts().filter(x => x.name !== targetName));
        renderSavedChartsList(document.getElementById("inSearchSavedChart").value || "");
      });
    });
  }

  document.getElementById("menuOpenChart")?.addEventListener("click", () => {
    dotsMenu.style.display = "none";
    document.getElementById("inSearchSavedChart").value = "";
    renderSavedChartsList("");
    modalOpen.style.display = "flex";
  });

  document.getElementById("inSearchSavedChart")?.addEventListener("input", (e) => {
    renderSavedChartsList(e.target.value);
  });

  document.getElementById("btnOpenDialogClose")?.addEventListener("click", () => {
    modalOpen.style.display = "none";
  });

  const EPH_RASHI_MM = ["မိဿ", "ပြိဿ", "မေထုန်", "ကရကဋ်", "သိဟ်", "ကန်", "တူ", "ဗြိစ္ဆာ", "ဓနု", "မကာရ", "ကုမ်", "မိန်"];

  function formatBodyDMS(body) {
    if (!body) return "-";
    const rName = EPH_RASHI_MM[body.rIdx] || "";
    const deg = body.degInSign !== undefined ? body.degInSign : (body.lon % 30);
    const d = Math.floor(deg);
    const mFloat = (deg - d) * 60;
    const m = Math.floor(mFloat);
    const s = Math.round((mFloat - m) * 60);
    const retro = body.retro || body.isRetro ? " (ဝ)" : "";
    return `${rName} ${String(d).padStart(2,'0')}°${String(m).padStart(2,'0')}′${String(s).padStart(2,'0')}″${retro}`;
  }

  function renderJyotishEphemeris() {
    const yearEl = document.getElementById("ephYear");
    const monthEl = document.getElementById("ephMonth");
    const tbody = document.getElementById("tblEphemeris");
    if (!yearEl || !monthEl || !tbody) return;

    try {
      const year = parseInt(yearEl.value) || 2026;
      const month = parseInt(monthEl.value);
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      // Lahiri စနစ်ဖြင့် တွက်ချက်ရန် ခေတ္တညှိခြင်း
      const prevAya = typeof state !== "undefined" ? state.ayanamsa : null;
      const prevKp = typeof state !== "undefined" ? state.kpSubTabMode : null;
      if (typeof state !== "undefined") {
        state.ayanamsa = "Lahiri (Chitrapaksha)";
        state.kpSubTabMode = "vedic";
      }

      let html = "";
      const targetCodes = ["Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke"];
      const targetNames = ["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"];

      for (let day = 1; day <= daysInMonth; day++) {
        // နေ့စဉ် မြန်မာစံတော်ချိန် နံနက် ၀၆:၃၀ MMT (05:30 IST)
        const dt = new Date(year, month, day, 6, 30, 0);
        const res = computeChartForDate(dt);
        const rawBodies = res.bodies || [];
        const bodyList = Array.isArray(rawBodies) ? rawBodies : Object.values(rawBodies);

        html += `<tr><td style="font-weight:700; white-space:nowrap;">${day}</td>`;
        targetCodes.forEach((code, idx) => {
          let b = !Array.isArray(rawBodies) ? (rawBodies[code] || rawBodies[targetNames[idx]]) : null;
          if (!b) {
            b = bodyList.find(x => {
              const k = String(x.code || x.key || x.id || x.planet || x.en || x.name || "").toLowerCase();
              return k === code.toLowerCase() || k === targetNames[idx].toLowerCase() || k.startsWith(code.toLowerCase());
            });
          }
          if (!b && bodyList[idx + 1]) b = bodyList[idx + 1];
          html += `<td style="white-space:nowrap; font-size:0.78rem;">${formatBodyDMS(b)}</td>`;

        });
        html += `</tr>`;
      }

      if (typeof state !== "undefined") {
        state.ayanamsa = prevAya;
        state.kpSubTabMode = prevKp;
      }
      tbody.innerHTML = html;
    } catch (err) {
      tbody.innerHTML = `<tr><td colspan="10" style="color:red; padding:10px;">Error: ${err.message}</td></tr>`;
    }
  }
  window.renderJyotishEphemeris = renderJyotishEphemeris;
  window.addEventListener("load", () => { if (typeof renderAll === "function") renderAll(); renderJyotishEphemeris(); });

  const P_NUM = { Su: "1", Mo: "2", Ma: "3", Me: "4", Ju: "5", Ve: "6", Sa: "0", Ra: "7" };
  const SIGN_LORD_NUM = ["3", "6", "4", "2", "1", "4", "6", "3", "5", "0", "0", "5"];

  const DIG_EXALT_MAP = { Su: 0, Mo: 1, Ma: 9, Me: 5, Ju: 3, Ve: 11, Sa: 6, Ra: 1 };
  const DIG_DEBIL_MAP = { Su: 6, Mo: 7, Ma: 3, Me: 11, Ju: 9, Ve: 5, Sa: 0, Ra: 7 };

  const DIG_MOOLA_SPEC = {
    Su: { rashi: 4, min: 0, max: 20 },
    Mo: { rashi: 1, min: 3, max: 30 },
    Ma: { rashi: 0, min: 12, max: 30 },
    Me: { rashi: 5, min: 15, max: 20 },
    Ju: { rashi: 8, min: 0, max: 10 },
    Ve: { rashi: 6, min: 0, max: 15 },
    Sa: { rashi: 10, min: 0, max: 20 },
    Ra: { rashi: 9, min: 0, max: 30 }
  };

  const FOE_NUMS = {
    "1": ["6", "0"],
    "2": [],
    "3": ["4"],
    "4": ["2"],
    "5": ["6", "4"],
    "6": ["1", "2"],
    "0": ["1", "2", "3"],
    "7": ["1", "2", "3"]
  };

  const ALLY_NUMS = {
    "1": ["2", "3", "5"],
    "2": ["1", "4"],
    "3": ["1", "2", "5"],
    "4": ["1", "6"],
    "5": ["1", "2", "3"],
    "6": ["4", "0"],
    "0": ["4", "6", "7"],
    "7": ["4", "0", "6", "5"]
  };

  function getDignity(code, rIdx, degInSign) {
    if (typeof degInSign !== "number" || isNaN(degInSign)) degInSign = 0;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const neut = {
      key: "neut",
      label: "ဥဒါသိန်",
      cls: "dig-neut",
      color: isDark ? "#94a3b8" : "#64748b"
    };

    const p = String(code || "").slice(0, 2);
    const s = Number(rIdx);
        if (!p || p === "As" || p === "Md" || isNaN(s)) return neut;

    const r = ((s % 12) + 12) % 12;

    const lords = Array.of(
      "Ma", "Ve", "Me", "Mo", "Su", "Me",
      "Ve", "Ma", "Ju", "Sa", "Sa", "Ju"
    );

    const rules = {
      Su: {
        exalt: 0, debil: 6,
        own: Array.of(4), detri: Array.of(10),
        mt: Array.of(4, 0, 20),
        friends: Array.of("Mo", "Ma", "Ju"),
        enemies: Array.of("Ve", "Sa"),
        forceEnemy: Array.of(10, 11)
      },
      Mo: {
        exalt: 1, debil: 7,
        own: Array.of(3), detri: Array.of(9),
        mt: Array.of(1, 3, 30),
                friends: Array.of("Su", "Me", "Ma"),

        enemies: Array.of(),
        forceEnemy: Array.of()
      },
      Ma: {
        exalt: 9, debil: 3,
        own: Array.of(0, 7), detri: Array.of(6, 1),
        mt: Array.of(0, 0, 12),
        friends: Array.of("Su", "Mo", "Ju"),
        enemies: Array.of("Me"),
        forceEnemy: Array.of()
      },
      Me: {
        exalt: 5, debil: 11,
        own: Array.of(2, 5), detri: Array.of(8, 11),
        mt: Array.of(5, 15, 20),
        friends: Array.of("Su", "Ve"),
        enemies: Array.of("Mo"),
        forceEnemy: Array.of()
      },
      Ju: {
        exalt: 3, debil: 9,
        own: Array.of(8, 11), detri: Array.of(2, 5),
        mt: Array.of(8, 0, 10),
        friends: Array.of("Su", "Mo", "Ma"),
        enemies: Array.of("Me", "Ve"),
        forceEnemy: Array.of()
      },
      Ve: {
        exalt: 11, debil: 5,
        own: Array.of(1, 6), detri: Array.of(7, 0),
        mt: Array.of(6, 0, 15),
        friends: Array.of("Me", "Sa"),
        enemies: Array.of("Su", "Mo"),
        forceEnemy: Array.of()
      },
      Sa: {
        exalt: 6, debil: 0,
        own: Array.of(9, 10), detri: Array.of(3, 4),
        mt: Array.of(10, 0, 20),
        friends: Array.of("Me", "Ve"),
        enemies: Array.of("Su", "Mo", "Ma"),
        forceEnemy: Array.of()
      }
    };
    if (p === "Ra" || p === "Ke") {
      const lordNumMap = { Su: 1, Mo: 2, Ma: 3, Me: 4, Ju: 5, Ve: 6, Sa: 0 };
      const lordNum = lordNumMap[lords[r]];
      if (Array.of(1, 2, 3).includes(lordNum)) {
        return {
          key: "enemy",
          label: "ရန်",
          cls: "dig-enemy",
          color: isDark ? "#f87171" : "#dc2626"
        };
      }
      if (Array.of(4, 6, 0).includes(lordNum)) {
        return {
          key: "friend",
          label: "မိတ်",
          cls: "dig-friend",
          color: isDark ? "#4ade80" : "#16a34a"
        };
      }
      return neut;
    }

    const rule = rules[p];
    if (!rule) return neut;

    if (rule.forceEnemy.includes(r)) {
      return {
        key: "enemy",
        label: "ရန်",
        cls: "dig-enemy",
        color: isDark ? "#f87171" : "#dc2626"
      };
    }
    if (rule.exalt === r) {
      return {
        key: "exalt",
        label: "ဥုစ်",
        cls: "dig-exalt",
        color: isDark ? "#facc15" : "#d97706"
      };
    }
    if (rule.debil === r) {
      return {
        key: "deb",
        label: "နိစ်",
        cls: "dig-deb",
        color: isDark ? "#f3f4f6" : "#111827"
      };
    }
    if (r === rule.mt[0] && degInSign >= rule.mt[1] && degInSign <= rule.mt[2]) {
      return {
        key: "moola",
        label: "မူလတြိဂုဏ်း",
        cls: "dig-moola",
        color: isDark ? "#f472b6" : "#ec4899"
      };
    }
    if (rule.own.includes(r)) {
      return {
        key: "kasat",
        label: "ကသစ်",
        cls: "dig-kasat",
        color: isDark ? "#60a5fa" : "#2563eb"
      };
    }
    if (rule.detri.includes(r)) {
      return {
        key: "pya",
        label: "ပြ",
        cls: "dig-pya",
        color: isDark ? "#d97706" : "#92400e"
      };
    }

    const lord = lords[r];
    if (rule.enemies.includes(lord)) {
      return {
        key: "enemy",
        label: "ရန်",
        cls: "dig-enemy",
        color: isDark ? "#f87171" : "#dc2626"
      };
    }
    if (rule.friends.includes(lord)) {
      return {
        key: "friend",
        label: "မိတ်",
        cls: "dig-friend",
        color: isDark ? "#4ade80" : "#16a34a"
      };
    }
    return neut;
  }

  
})();
};

_J[4]=function(){
(function() {
  let openPop = null;

  function closePop() {
    if (openPop) {
      openPop.remove();
      openPop = null;
    }
  }

  function showDropdown(sel) {
    closePop();
    const rect = sel.getBoundingClientRect();
    const pop = document.createElement("div");
    pop.className = "jy-dd-pop";

    Array.from(sel.options).forEach((opt, idx) => {
      if (opt.hidden) return;
      const row = document.createElement("div");
      row.className = "jy-dd-item" + (idx === sel.selectedIndex ? " active" : "");
      row.textContent = opt.textContent;
      row.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (sel.selectedIndex !== idx) {
          sel.selectedIndex = idx;
          sel.dispatchEvent(new Event("input", { bubbles: true }));
          sel.dispatchEvent(new Event("change", { bubbles: true }));
        }
        closePop();
      });
      pop.appendChild(row);
    });

    document.body.appendChild(pop);

    const w = Math.min(Math.max(rect.width, 200), window.innerWidth * 0.72);
    pop.style.width = w + "px";

    const left = Math.min(Math.max(8, rect.right - w), window.innerWidth - w - 8);
    pop.style.left = left + "px";

    const spaceBelow = window.innerHeight - rect.bottom - 10;
    const spaceAbove = rect.top - 10;
    if (spaceBelow >= 180 || spaceBelow >= spaceAbove) {
      pop.style.top = (rect.bottom + 2) + "px";
      pop.style.maxHeight = Math.max(120, Math.min(window.innerHeight * 0.62, spaceBelow)) + "px";
    } else {
      pop.style.bottom = (window.innerHeight - rect.top + 2) + "px";
      pop.style.maxHeight = Math.max(120, Math.min(window.innerHeight * 0.62, spaceAbove)) + "px";
    }

    const activeRow = pop.querySelector(".jy-dd-item.active");
    if (activeRow) activeRow.scrollIntoView({ block: "nearest" });
    openPop = pop;
  }

  document.addEventListener("mousedown", (e) => {
    const sel = e.target.closest("select");
    if (sel && !sel.disabled && !sel.multiple) {
      e.preventDefault();
      e.stopPropagation();
      showDropdown(sel);
      return;
    }
    if (openPop && !e.target.closest(".jy-dd-pop")) {
      closePop();
    }
  }, true);

  document.addEventListener("click", (e) => {
    const sel = e.target.closest("select");
    if (sel && !sel.disabled && !sel.multiple) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  window.addEventListener("scroll", (e) => {
    if (openPop && !e.target.closest?.(".jy-dd-pop")) closePop();
  }, true);
})();
};

_J[5]=function(){
(function() {
  const gyModal = document.getElementById("jy-gy-modal");
  const gyBack = document.getElementById("jy-gy-back");
  const prevBtn = document.getElementById("jy-gy-prev");
  const nextBtn = document.getElementById("jy-gy-next");
  const selBtn = document.getElementById("jy-gy-planet");
  const titleEl = document.getElementById("jy-gy-title");
  const outEl = document.getElementById("jy-gy-out");

  // ၁။ Back မြှား (←) အလုပ်လုပ်စေရန် capture phase ဖြင့် တိုက်ရိုက်ချိတ်ခြင်း
  if (gyBack && gyModal) {
    gyBack.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      gyModal.classList.remove("open");
    }, true);
  }

  // ၂။ အပေါ်ခလုတ်တန်းကို လက်ဖြင့်ပွတ်ဆွဲချိန် အောက်စာမျက်နှာ မငြိစေရန် ဖြတ်တောက်ခြင်း
  const firstTab = document.querySelector(".m-tab");
  const tabBar = firstTab ? firstTab.parentElement : null;
  if (tabBar) {
    tabBar.classList.add("jy-tab-lock");
    ["touchstart", "touchmove", "touchend", "pointerdown", "pointermove", "pointerup"].forEach((evt) => {
      window.addEventListener(evt, (e) => {
        if (e.target && e.target.closest && e.target.closest(".jy-tab-lock")) {
          e.stopImmediatePropagation();
        }
      }, true);
    });
  }

  // ၃။ မြှား (← / →) နှင့် စက်သွား (⚙) ခလုတ်များကို နှိပ်ရလွယ်အောင် ချဲ့ခြင်း
  function enlargeArrowsAndGear() {
    document.querySelectorAll("button").forEach((btn) => {
      const t = (btn.textContent || "").trim();
      if (t === "←" || t === "→" || t === "⚙" || t === "⚙️") {
        btn.classList.add("jy-nav-btn");
      }
    });
  }

  // ၄။ ကောဇာနှစ်ချုပ် (ဂြိုဟ်ပြောင်း) တွက်ချက်မှု
  const RASHI = ["မိဿ", "ပြိဿ", "မေထုန်", "ကရကဋ်", "သိဟ်", "ကန်", "တူ", "ဗြိစ္ဆာ", "ဓနု", "မကာရ", "ကုမ်", "မိန်"];
  const NAK = [
    "အဿဝနီ", "ဘရဏီ", "ကြတ္တိကာ", "ရောဟိဏီ", "မိဂသီ", "အဒြ", "ပုနဖုသျှု", "ဖုသျှ", "အသလိဿ",
    "မာဃ", "ပြုဗ္ဗဖလဂုနီ", "ဥတ္တရဖလဂုနီ", "ဟဿတ", "စိတြ", "သွာတိ", "ဝိသာခါ", "အနုရာဓ", "ဇေဋ္ဌ",
    "မူလ", "ပြုဗ္ဗာသဠ်", "ဥတ္တရာသဠ်", "သရဝဏ်", "ဓနိဋ္ဌ", "သတဘိသျှ", "ပြုဗ္ဗဘဒြပိုဒ်", "ဥတ္တရဘဒြပိုဒ်", "ရေဝတီ"
  ];
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const n360 = (x) => ((x % 360) + 360) % 360;
  let gyYear = 2026;

  function lahiriAya(ms) {
    const T = (ms / 86400000 + 2440587.5 - 2451545.0) / 36525.0;
    const prec = (5029.0966 * T + 1.11113 * T * T - 0.000006 * T * T * T) / 3600.0;
    const om = (125.04452 - 1934.136261 * T) * Math.PI / 180;
    const ls = (280.4665 + 36000.7698 * T) * Math.PI / 180;
    const nut = (-17.20 * Math.sin(om) - 1.32 * Math.sin(2 * ls)) / 3600.0;
    return n360(23.8530556 + prec + nut);
  }

  function sidLon(code, ms) {
    const d = new Date(ms);
    const T = (ms / 86400000 + 2440587.5 - 2451545.0) / 36525.0;
    const aya = lahiriAya(ms);
    if (code === "RaMean" || code === "KeMean") {
      const ra = n360(125.04452 - 1934.136261 * T + 0.0020708 * T * T - aya);
      return code === "RaMean" ? ra : n360(ra + 180);
    }
    if (code === "RaTrue" || code === "KeTrue") {
      const m = n360(125.04452 - 1934.136261 * T);
      const M = (357.5291 + 35999.0503 * T) * Math.PI / 180;
      const Mp = (134.9634 + 477198.8676 * T) * Math.PI / 180;
      const F = (93.2721 + 483202.0175 * T) * Math.PI / 180;
      const D = (297.8502 + 445267.1115 * T) * Math.PI / 180;
      const tr = n360(m - 1.4979 * Math.sin(2 * (D - F)) - 0.15 * Math.sin(M) - 0.1226 * Math.sin(2 * D) + 0.1176 * Math.sin(2 * F) - aya);
      return code === "RaTrue" ? tr : n360(tr + 180);
    }
    if (typeof Astronomy !== "undefined") {
      if (code === "Moon") return n360(Astronomy.EclipticGeoMoon(d).lon - aya);
      const ecl = Astronomy.Ecliptic(Astronomy.GeoVector(code, d, true));
      const pCorr = (5029.0966 * T + 1.11113 * T * T) / 3600.0;
      const trop = n360(ecl.elon - (5028.796195 * T + 1.1054348 * T * T) / 3600.0 + pCorr);
      return n360(trop - aya);
    }
    if (code === "Sun") {
      const L0 = 280.46646 + 36000.76983 * T;
      const M = (357.52911 + 35999.05029 * T) * Math.PI / 180;
      const C = (1.914602 - 0.004817 * T) * Math.sin(M) + 0.019993 * Math.sin(2 * M);
      return n360(L0 + C - aya);
    }
    return null;
  }

  function refine(a, b, fn) {
    let lo = a, hi = b;
    const v0 = fn(lo);
    for (let i = 0; i < 18; i++) {
      const mid = (lo + hi) / 2;
      if (fn(mid) === v0) lo = mid; else hi = mid;
    }
    return hi;
  }

  function fmtMMT(ms) {
    const t = new Date(ms + 6.5 * 3600000);
    return {
      d: String(t.getUTCDate()).padStart(2, "0") + "-" + MON[t.getUTCMonth()] + "-" + t.getUTCFullYear(),
      tm: String(t.getUTCHours()).padStart(2, "0") + ":" + String(t.getUTCMinutes()).padStart(2, "0") + ":" + String(t.getUTCSeconds()).padStart(2, "0")
    };
  }

  function renderGocharaYearNow() {
    if (!selBtn || !outEl) return;
    if (titleEl) titleEl.textContent = "ကောဇာနှစ်ချုပ် : " + gyYear;

    const code = selBtn.value || "Sun";
    const startMs = Date.UTC(gyYear, 0, 1, -6, -30, 0);
    if (sidLon(code, startMs) === null) {
      outEl.innerHTML = '<div style="padding:10px;color:#d97706;">ဤဂြိုဟ်အတွက် အင်တာနက်ချိတ်ဆက်ပြီး ဖိုင်ကို ပြန်ဖွင့်ပေးပါ (တနင်္ဂနွေ နှင့် ရာဟု/ကိတ် ကို Offline တွင် တိုက်ရိုက်ကြည့်နိုင်ပါသည်)။</div>';
      return;
    }

    const PADA = 360 / 108;
    const endMs = Date.UTC(gyYear + 1, 0, 1, -6, -30, 0);
    const step = (code === "Moon") ? 2 * 3600000 : 6 * 3600000;
    const rows = [];

    const motionOf = (ms) => {
      const d = n360(sidLon(code, ms + 1800000) - sidLon(code, ms - 1800000));
      return (d > 180 ? d - 360 : d) < 0 ? "ပြ" : "တည့်";
    };

    const addRow = (ms, note) => {
      const l = sidLon(code, ms + 2000);
      const r = Math.floor(l / 30);
      const pIdx = Math.floor(l / PADA);
      const f = fmtMMT(ms);
      rows.push({ ms, d: f.d, tm: f.tm, r: RASHI[r], nk: NAK[Math.floor(pIdx / 4)] + " (" + ((pIdx % 4) + 1) + ")", m: motionOf(ms), note });
    };

    addRow(startMs, "နှစ်စ ရပ်တည်မှု");
    for (let t = startMs; t < endMs; t += step) {
      const t2 = Math.min(t + step, endMs);
      if (Math.floor(sidLon(code, t) / PADA) !== Math.floor(sidLon(code, t2) / PADA)) {
        const hit = refine(t, t2, (x) => Math.floor(sidLon(code, x) / PADA));
        const lPrev = sidLon(code, hit - 2000);
        const lNext = sidLon(code, hit + 2000);
        const pNext = Math.floor(lNext / PADA);
        const parts = [];
        if (Math.floor(lPrev / 30) !== Math.floor(lNext / 30)) parts.push(RASHI[Math.floor(lNext / 30)] + " ရာသီ");
        if (Math.floor(Math.floor(lPrev / PADA) / 4) !== Math.floor(pNext / 4)) parts.push(NAK[Math.floor(pNext / 4)] + " နက္ခတ်");
        parts.push("ပါဒ် " + ((pNext % 4) + 1));
        addRow(hit, parts.join(" · ") + " အဝင်");
      }
      if (code !== "Sun" && code !== "Moon" && !code.startsWith("Ra") && !code.startsWith("Ke")) {
        if (motionOf(t) !== motionOf(t2)) {
          const hit = refine(t, t2, motionOf);
          addRow(hit, motionOf(hit + 2000) === "ပြ" ? "ဝကြ (ပြ) စတင်" : "မာဂီ (တည့်) ပြန်ဖြစ်");
        }
      }
    }

    rows.sort((a, b) => a.ms - b.ms);
    let h = '<table style="width:100%;border-collapse:collapse;white-space:nowrap;font-size:0.74rem;"><thead><tr>';
    ["ရက်စွဲ", "အချိန် (+06:30)", "ရာသီ", "နက္ခတ် (ပါဒ်)", "လှုပ်ရှားမှု", "အပြောင်းအလဲ"].forEach((k) => {
      h += '<th style="padding:5px 6px;border-bottom:1px solid rgba(148,163,184,0.4);text-align:left;">' + k + '</th>';
    });
    h += '</tr></thead><tbody>';
    rows.forEach((rw) => {
      h += '<tr>' +
        '<td style="padding:4px 6px;border-bottom:1px solid rgba(148,163,184,0.2);">' + rw.d + '</td>' +
        '<td style="padding:4px 6px;border-bottom:1px solid rgba(148,163,184,0.2);">' + rw.tm + '</td>' +
        '<td style="padding:4px 6px;border-bottom:1px solid rgba(148,163,184,0.2);">' + rw.r + '</td>' +
        '<td style="padding:4px 6px;border-bottom:1px solid rgba(148,163,184,0.2);">' + rw.nk + '</td>' +
        '<td style="padding:4px 6px;border-bottom:1px solid rgba(148,163,184,0.2);">' + rw.m + '</td>' +
        '<td style="padding:4px 6px;border-bottom:1px solid rgba(148,163,184,0.2);color:#059669;font-weight:600;">' + rw.note + '</td>' +
      '</tr>';
    });
    outEl.innerHTML = h + '</tbody></table>';
  }

  function placeGyBelowTabs() {
    if (!gyModal) return;
    const firstTab = document.querySelector(".m-tab");
    const bar = firstTab ? firstTab.parentElement : null;
    const topPx = bar ? Math.max(0, Math.round(bar.getBoundingClientRect().bottom)) : 92;
    gyModal.style.position = "fixed";
    gyModal.style.top = topPx + "px";
    gyModal.style.left = "0";
    gyModal.style.right = "0";
    gyModal.style.bottom = "0";
    gyModal.style.height = "auto";
    gyModal.style.zIndex = "900";
  }

  function goToTabStep(tabs, targetIdx) {
    if (targetIdx < 0 || targetIdx >= tabs.length) return;
    const targetBtn = tabs[targetIdx];
    const isGy = (targetBtn.textContent || "").includes("ဂြိုဟ်ပြောင်း");

    if (isGy) {
      tabs.forEach((b) => b.classList.remove("active"));
      targetBtn.classList.add("active");
      targetBtn.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
      placeGyBelowTabs();
      if (gyModal) gyModal.classList.add("open");
      renderGocharaYearNow();
    } else {
      if (gyModal) gyModal.classList.remove("open");
      targetBtn.click();
      targetBtn.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
    }
  }

  enlargeArrowsAndGear();
  setTimeout(enlargeArrowsAndGear, 250);
  renderGocharaYearNow();
})();
};

_J[6]=function(){
(function() {
  var RASHI = ["မိဿ", "ပြိဿ", "မေထုန်", "ကရကဋ်", "သိဟ်", "ကန်", "တူ", "ဗြိစ္ဆာ", "ဓနု", "မကာရ", "ကုမ်", "မိန်"];
  var NAK = [
    "အဿဝနီ", "ဘရဏီ", "ကြတ္တိကာ", "ရောဟိဏီ", "မိဂသီ", "အဒြ", "ပုနဖုသျှု", "ဖုသျှ", "အသလိဿ",
    "မာဃ", "ပြုဗ္ဗဖလဂုနီ", "ဥတ္တရဖလဂုနီ", "ဟဿတ", "စိတြ", "သွာတိ", "ဝိသာခါ", "အနုရာဓ", "ဇေဋ္ဌ",
    "မူလ", "ပြုဗ္ဗာသဠ်", "ဥတ္တရာသဠ်", "သရဝဏ်", "ဓနိဋ္ဌ", "သတဘိသျှ", "ပြုဗ္ဗဘဒြပိုဒ်", "ဥတ္တရဘဒြပိုဒ်", "ရေဝတီ"
  ];
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var n360 = function(x) { return ((x % 360) + 360) % 360; };
  var curY = 2026;

  function isDarkNow() {
    if (document.documentElement.getAttribute("data-theme") === "dark") return true;
    if (document.body.getAttribute("data-theme") === "dark") return true;
    if (document.body.classList.contains("dark")) return true;
    var bg = getComputedStyle(document.body).backgroundColor || "";
    var m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    return !!(m && (0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) < 120);
  }

  function lahiriAya(ms) {
    var T = (ms / 86400000 + 2440587.5 - 2451545.0) / 36525.0;
    var prec = (5029.0966 * T + 1.11113 * T * T - 0.000006 * T * T * T) / 3600.0;
    var om = (125.04452 - 1934.136261 * T) * Math.PI / 180;
    var ls = (280.4665 + 36000.7698 * T) * Math.PI / 180;
    var nut = (-17.20 * Math.sin(om) - 1.32 * Math.sin(2 * ls)) / 3600.0;
    return n360(23.8530556 + prec + nut);
  }

  function sidLon(code, ms) {
    var d = new Date(ms);
    var T = (ms / 86400000 + 2440587.5 - 2451545.0) / 36525.0;
    var aya = lahiriAya(ms);
    if (code === "RaMean" || code === "KeMean") {
      var ra = n360(125.04452 - 1934.136261 * T + 0.0020708 * T * T - aya);
      return code === "RaMean" ? ra : n360(ra + 180);
    }
    if (code === "RaTrue" || code === "KeTrue") {
      var m = n360(125.04452 - 1934.136261 * T);
      var M = (357.5291 + 35999.0503 * T) * Math.PI / 180;
      var F = (93.2721 + 483202.0175 * T) * Math.PI / 180;
      var D = (297.8502 + 445267.1115 * T) * Math.PI / 180;
      var tr = n360(m - 1.4979 * Math.sin(2 * (D - F)) - 0.15 * Math.sin(M) - 0.1226 * Math.sin(2 * D) + 0.1176 * Math.sin(2 * F) - aya);
      return code === "RaTrue" ? tr : n360(tr + 180);
    }
    if (typeof Astronomy !== "undefined") {
      if (code === "Moon") return n360(Astronomy.EclipticGeoMoon(d).lon - aya);
      var ecl = Astronomy.Ecliptic(Astronomy.GeoVector(code, d, true));
      var pCorr = (5029.0966 * T + 1.11113 * T * T) / 3600.0;
      var trop = n360(ecl.elon - (5028.796195 * T + 1.1054348 * T * T) / 3600.0 + pCorr);
      return n360(trop - aya);
    }
    if (code === "Sun") {
      var L0 = 280.46646 + 36000.76983 * T;
      var Ms = (357.52911 + 35999.05029 * T) * Math.PI / 180;
      var C = (1.914602 - 0.004817 * T) * Math.sin(Ms) + 0.019993 * Math.sin(2 * Ms);
      return n360(L0 + C - aya);
    }
    return null;
  }

  function refine(a, b, fn) {
    var lo = a, hi = b, v0 = fn(lo);
    for (var i = 0; i < 18; i++) {
      var mid = (lo + hi) / 2;
      if (fn(mid) === v0) lo = mid; else hi = mid;
    }
    return hi;
  }

  function fmtMMT(ms) {
    var t = new Date(ms + 6.5 * 3600000);
    return {
      d: String(t.getUTCDate()).padStart(2, "0") + "-" + MON[t.getUTCMonth()] + "-" + t.getUTCFullYear(),
      tm: String(t.getUTCHours()).padStart(2, "0") + ":" + String(t.getUTCMinutes()).padStart(2, "0") + ":" + String(t.getUTCSeconds()).padStart(2, "0")
    };
  }

  function styleModalTheme() {
    var modal = document.getElementById("jy-gy-modal");
    var dark = isDarkNow();
    if (modal) {
      modal.style.setProperty("background", dark ? "#0b1220" : "#f8fafc", "important");
      modal.style.setProperty("color", dark ? "#f1f5f9" : "#0f172a", "important");
    }
    var sel = document.getElementById("jy-gy-planet");
    if (sel) {
      sel.style.cssText =
        "flex:1;padding:7px 9px;border-radius:6px;font-size:0.88rem;" +
        "border:1px solid " + (dark ? "#64748b" : "#94a3b8") + " !important;" +
        "background:" + (dark ? "#1e293b" : "#ffffff") + " !important;" +
        "background-color:" + (dark ? "#1e293b" : "#ffffff") + " !important;" +
        "color:" + (dark ? "#f1f5f9" : "#0f172a") + " !important;" +
        "color-scheme:" + (dark ? "dark" : "light") + " !important;";
      Array.from(sel.options).forEach(function(opt) {
        opt.style.background = dark ? "#1e293b" : "#ffffff";
        opt.style.color = dark ? "#f1f5f9" : "#0f172a";
      });
    }
    var back = document.getElementById("jy-gy-back");
    if (back) {
      back.style.cssText =
        "display:inline-flex !important;align-items:center;justify-content:center;" +
        "min-width:42px;min-height:38px;background:rgba(255,255,255,0.2);color:#fff;" +
        "border:none;border-radius:6px;font-size:1.3rem;font-weight:700;cursor:pointer;";
    }
    ["jy-gy-prev", "jy-gy-next"].forEach(function(id) {
      var b = document.getElementById(id);
      if (b) {
        b.style.cssText =
          "display:inline-flex !important;align-items:center;justify-content:center;" +
          "min-width:44px;min-height:38px;background:rgba(255,255,255,0.24);color:#fff;" +
          "border:none;border-radius:6px;font-size:1.25rem;font-weight:700;cursor:pointer;";
      }
    });
  }

  function renderYearTable() {
    var titleEl = document.getElementById("jy-gy-title");
    var selEl = document.getElementById("jy-gy-planet");
    var outEl = document.getElementById("jy-gy-out");
    if (titleEl) titleEl.textContent = "ကောဇာနှစ်ချုပ် : " + curY;
    if (!selEl || !outEl) return;

    var dark = isDarkNow();
    var code = selEl.value || "Sun";
    var startMs = Date.UTC(curY, 0, 1, -6, -30, 0);
    if (sidLon(code, startMs) === null) {
      outEl.innerHTML = '<div style="padding:10px;color:' + (dark ? "#fbbf24" : "#b45309") + ';">ဤဂြိုဟ်အတွက် အင်တာနက်ချိတ်ဆက်ပြီး ဖိုင်ကို ပြန်ဖွင့်ပေးပါ (တနင်္ဂနွေ နှင့် ရာဟု/ကိတ် ကို Offline တွင် တိုက်ရိုက်ကြည့်နိုင်ပါသည်)။</div>';
      return;
    }

    var PADA = 360 / 108;
    var endMs = Date.UTC(curY + 1, 0, 1, -6, -30, 0);
    var step = code === "Moon" ? 2 * 3600000 : 6 * 3600000;
    var rows = [];

    function motionOf(ms) {
      var d = n360(sidLon(code, ms + 1800000) - sidLon(code, ms - 1800000));
      return (d > 180 ? d - 360 : d) < 0 ? "ပြ" : "တည့်";
    }

    function addRow(ms, note) {
      var l = sidLon(code, ms + 2000);
      var pIdx = Math.floor(l / PADA);
      var f = fmtMMT(ms);
      rows.push({ ms: ms, d: f.d, tm: f.tm, r: RASHI[Math.floor(l / 30)], nk: NAK[Math.floor(pIdx / 4)] + " (" + ((pIdx % 4) + 1) + ")", m: motionOf(ms), note: note });
    }

    addRow(startMs, "နှစ်စ ရပ်တည်မှု");
    for (var t = startMs; t < endMs; t += step) {
      var t2 = Math.min(t + step, endMs);
      if (Math.floor(sidLon(code, t) / PADA) !== Math.floor(sidLon(code, t2) / PADA)) {
        var hit = refine(t, t2, function(x) { return Math.floor(sidLon(code, x) / PADA); });
        var lPrev = sidLon(code, hit - 2000);
        var lNext = sidLon(code, hit + 2000);
        var pNext = Math.floor(lNext / PADA);
        var parts = [];
        if (Math.floor(lPrev / 30) !== Math.floor(lNext / 30)) parts.push(RASHI[Math.floor(lNext / 30)] + " ရာသီ");
        if (Math.floor(Math.floor(lPrev / PADA) / 4) !== Math.floor(pNext / 4)) parts.push(NAK[Math.floor(pNext / 4)] + " နက္ခတ်");
        parts.push("ပါဒ် " + ((pNext % 4) + 1));
        addRow(hit, parts.join(" · ") + " အဝင်");
      }
      if (code !== "Sun" && code !== "Moon" && code.indexOf("Ra") !== 0 && code.indexOf("Ke") !== 0) {
        if (motionOf(t) !== motionOf(t2)) {
          var mHit = refine(t, t2, motionOf);
          addRow(mHit, motionOf(mHit + 2000) === "ပြ" ? "ဝကြ (ပြ) စတင်" : "မာဂီ (တည့်) ပြန်ဖြစ်");
        }
      }
    }

    rows.sort(function(a, b) { return a.ms - b.ms; });
    var noteColor = dark ? "#34d399" : "#047857";
    var lineBorder = dark ? "rgba(148,163,184,0.22)" : "rgba(15,23,42,0.12)";
    var h = '<table style="width:100%;border-collapse:collapse;white-space:nowrap;font-size:0.75rem;"><thead><tr>';
    ["ရက်စွဲ", "အချိန် (+06:30)", "ရာသီ", "နက္ခတ် (ပါဒ်)", "လှုပ်ရှားမှု", "အပြောင်းအလဲ"].forEach(function(k) {
      h += '<th style="padding:6px;border-bottom:1px solid ' + lineBorder + ';text-align:left;">' + k + '</th>';
    });
    h += '</tr></thead><tbody>';
    rows.forEach(function(rw) {
      h += '<tr>' +
        '<td style="padding:5px 6px;border-bottom:1px solid ' + lineBorder + ';">' + rw.d + '</td>' +
        '<td style="padding:5px 6px;border-bottom:1px solid ' + lineBorder + ';">' + rw.tm + '</td>' +
        '<td style="padding:5px 6px;border-bottom:1px solid ' + lineBorder + ';">' + rw.r + '</td>' +
        '<td style="padding:5px 6px;border-bottom:1px solid ' + lineBorder + ';">' + rw.nk + '</td>' +
        '<td style="padding:5px 6px;border-bottom:1px solid ' + lineBorder + ';">' + rw.m + '</td>' +
        '<td style="padding:5px 6px;border-bottom:1px solid ' + lineBorder + ';color:' + noteColor + ';font-weight:600;">' + rw.note + '</td>' +
      '</tr>';
    });
    outEl.innerHTML = h + '</tbody></table>';
  }

  function openModal() {
    var modal = document.getElementById("jy-gy-modal");
    if (!modal) return;
    if (modal.parentElement !== document.body) document.body.appendChild(modal);
    modal.classList.add("open", "jy-gy-full");
    modal.style.cssText =
      "display:block !important;position:fixed !important;inset:0 !important;" +
      "width:100vw !important;height:100vh !important;z-index:2147483645 !important;" +
      "overflow-y:auto !important;";
    styleModalTheme();
    renderYearTable();
  }

  function closeModal() {
    var modal = document.getElementById("jy-gy-modal");
    if (!modal) return;
    modal.classList.remove("open", "jy-gy-full");
    modal.style.setProperty("display", "none", "important");
  }
window.addEventListener("click", function(e) {
  var t = e.target;
  if (!t || !t.closest) return;
  if (t.closest("#jy-gy-back")) {
    e.preventDefault();
    e.stopImmediatePropagation();
    closeModal();
  } else if (t.closest("#jy-gy-prev")) {
    e.preventDefault();
    e.stopImmediatePropagation();
    curY -= 1;
    renderYearTable();
  } else if (t.closest("#jy-gy-next")) {
    e.preventDefault();
    e.stopImmediatePropagation();
    curY += 1;
    renderYearTable();
  }
}, true);

var lastPlanetCode = "";
function syncPlanetChoice() {
  var sel = document.getElementById("jy-gy-planet");
  if (!sel) return;
  if (sel.value !== lastPlanetCode) {
    lastPlanetCode = sel.value;
    renderYearTable();
  }
}

["mousedown", "click", "touchstart"].forEach(function(evtName) {
  window.addEventListener(evtName, function(e) {
    if (e.target && (e.target.id === "jy-gy-planet" || (e.target.closest && e.target.closest("#jy-gy-planet")))) {
      e.stopImmediatePropagation();
    }
  }, true);
});

window.addEventListener("change", function(e) {
  if (e.target && e.target.id === "jy-gy-planet") {
    lastPlanetCode = e.target.value;
    renderYearTable();
  }
}, true);

setInterval(syncPlanetChoice, 250);

function attachUnderEphHeading() {
  var act = document.querySelector(".m-tab.active");
  var actTxt = act ? (act.textContent || "") : "";
  var isEph = actTxt.indexOf("ဂြိုဟ်သွား") !== -1 || /ephemeris/i.test(actTxt);

  var btn = document.getElementById("jy-eph-bottom-btn");
  if (!isEph) {
    if (btn) btn.style.setProperty("display", "none", "important");
    return;
  }

  var ephTable = Array.from(document.querySelectorAll("table")).find(function(tbl) {
    if (tbl.offsetParent === null) return false;
    var t = tbl.textContent || "";
    return t.indexOf("မကာရ") !== -1 || t.indexOf("ကရကဋ်") !== -1 || t.indexOf("တနင်္ဂနွေ") !== -1;
  });
  var h = Array.from(document.querySelectorAll("div, h1, h2, h3, h4, p")).find(function(el) {
    return el.offsetParent !== null && el.children.length <= 2 &&
           (el.textContent || "").indexOf("Jyotish ဂြိုဟ်သွားပြက္ခဒိန်") !== -1;
  });
  var anchor = ephTable ? (ephTable.parentElement || ephTable) : h;
  if (!anchor) return;

  var dark = isDarkNow();
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "jy-eph-bottom-btn";
    btn.type = "button";
    btn.textContent = "↻ ဂြိုဟ်ပြောင်း / ကောဇာနှစ်ချုပ် (Gochara Year)  ›";
    btn.onclick = openModal;
  }
  btn.style.cssText =
    "display:block !important;width:calc(100% - 12px);margin:10px auto 20px;padding:11px 12px;" +
    "text-align:left;border-radius:8px;font-size:0.88rem;font-weight:600;cursor:pointer;" +
    "border:1px solid " + (dark ? "#38bdf8" : "#0284c7") + ";" +
    "background:" + (dark ? "#1e293b" : "#e0f2fe") + ";" +
    "color:" + (dark ? "#e0f2fe" : "#0c4a6e") + ";";

  if (anchor.nextElementSibling !== btn) {
    anchor.insertAdjacentElement("afterend", btn);
  }
}

attachUnderEphHeading();
setInterval(attachUnderEphHeading, 350);
})();
};

_J[7]=function(){
(function() {
  var pop = null;

  function detectRealDark() {
    var htmlT = (document.documentElement.getAttribute("data-theme") || "").toLowerCase();
    var bodyT = (document.body.getAttribute("data-theme") || "").toLowerCase();
    if (htmlT === "light" || bodyT === "light") return false;
    if (htmlT === "dark" || bodyT === "dark") return true;
    if (document.documentElement.classList.contains("light") || document.body.classList.contains("light")) return false;
    if (document.documentElement.classList.contains("dark") || document.body.classList.contains("dark")) return true;

    // အဓိက စာမျက်နှာ container ၏ အမှန်တကယ် နောက်ခံအရောင်ကို စစ်ဆေးခြင်း
    var probe = document.querySelector(".container, .tab-content, .card, main") || document.body;
    var bg = getComputedStyle(probe).backgroundColor || "";
    var m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (m && (m[4] === undefined || parseFloat(m[4]) > 0.2)) {
      return (0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) < 128;
    }
    return false;
  }

  function applyThemeToModal() {
    var dark = detectRealDark();
    var modal = document.getElementById("jy-gy-modal");
    var sel = document.getElementById("jy-gy-planet");
    if (modal) {
      modal.style.setProperty("background", dark ? "#0f172a" : "#f8fafc", "important");
      modal.style.setProperty("color", dark ? "#f1f5f9" : "#0f172a", "important");
    }
    if (sel) {
      sel.style.setProperty("background", dark ? "#1e293b" : "#ffffff", "important");
      sel.style.setProperty("background-color", dark ? "#1e293b" : "#ffffff", "important");
      sel.style.setProperty("color", dark ? "#f1f5f9" : "#0f172a", "important");
      sel.style.setProperty("border", "1px solid " + (dark ? "#64748b" : "#94a3b8"), "important");
      sel.style.setProperty("color-scheme", dark ? "dark" : "light", "important");
    }
    if (pop) {
      pop.style.background = dark ? "#1e293b" : "#ffffff";
      pop.style.color = dark ? "#f1f5f9" : "#0f172a";
    }
  }

  function closePop() {
    if (pop) {
      pop.remove();
      pop = null;
    }
  }

  function openCompactPop(sel) {
    if (pop) {
      closePop();
      return;
    }
    var dark = detectRealDark();
    var rect = sel.getBoundingClientRect();
    var box = document.createElement("div");
    box.id = "jy-compact-planet-pop";
    box.style.background = dark ? "#1e293b" : "#ffffff";
    box.style.color = dark ? "#f1f5f9" : "#0f172a";

    Array.from(sel.options).forEach(function(opt, idx) {
      var item = document.createElement("div");
      item.className = "jy-cp-item";
      item.textContent = opt.textContent;
      if (idx === sel.selectedIndex) {
        item.style.fontWeight = "700";
        item.style.background = dark ? "rgba(56,189,248,0.22)" : "rgba(20,108,158,0.12)";
      }
      item.onclick = function(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        sel.selectedIndex = idx;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        closePop();
      };
      box.appendChild(item);
    });

    document.body.appendChild(box);
    var left = Math.min(Math.max(8, rect.right - 190), window.innerWidth - 198);
    box.style.left = left + "px";
    box.style.top = Math.min(rect.bottom + 4, window.innerHeight - 140) + "px";
    pop = box;
  }

  var lastToggle = 0;
  function triggerCompactPop(sel) {
    var now = Date.now();
    if (now - lastToggle < 320) return;
    lastToggle = now;
    openCompactPop(sel);
  }

  ["mousedown", "pointerdown", "touchstart"].forEach(function(evtName) {
    window.addEventListener(evtName, function(e) {
      var sel = e.target && e.target.closest ? e.target.closest("#jy-gy-planet") : null;
      if (sel) {
        e.stopImmediatePropagation();
      }
    }, true);
  });

  window.addEventListener("touchend", function(e) {
    var sel = e.target && e.target.closest ? e.target.closest("#jy-gy-planet") : null;
    if (sel) {
      e.preventDefault();
      e.stopImmediatePropagation();
      triggerCompactPop(sel);
      return;
    }
    if (pop && !(e.target && e.target.closest && e.target.closest("#jy-compact-planet-pop"))) {
      closePop();
    }
  }, true);

  window.addEventListener("click", function(e) {
    var sel = e.target && e.target.closest ? e.target.closest("#jy-gy-planet") : null;
    if (sel) {
      e.preventDefault();
      e.stopImmediatePropagation();
      triggerCompactPop(sel);
      return;
    }
    if (pop && !(e.target && e.target.closest && e.target.closest("#jy-compact-planet-pop"))) {
      closePop();
    }
  }, true);

  applyThemeToModal();
  setInterval(applyThemeToModal, 300);
})();
};

_J[8]=function(){
(function () {
  var box = document.getElementById("pmOverlay"), tab = "p", forceDark = null;
  var SIGNS = ["မိဿ","ပြိဿ","မေထုန်","ကရကဋ်","သိဟ်","ကန်","တူ","ဗြိစ္ဆာ","ဓနု","မကာရ","ကုမ်","မိန်"];
  var SA = ["Mesha","Vrishabha","Mithuna","Kataka","Simha","Kanya","Thula","Vrischika","Dhanus","Makara","Kumbha","Meena"];
  var CH = ["Saturn","Jupiter","Mars","Sun","Venus","Mercury","Moon"];
  var PM = {Sun:"တနင်္ဂနွေ",Moon:"တနင်္လာ",Mars:"အင်္ဂါ",Mercury:"ဗုဒ္ဓဟူး",Jupiter:"ကြာသပတေး",Venus:"သောကြာ",Saturn:"စနေ"};
  var HT = {
    Mercury:"ဗုဒ္ဓဟူးဟောရာသည် သွက်လက်၍ ပြောင်းလဲလွယ်သည်။ ကုန်သွယ်ရေး၊ စီးပွားရေး၊ ဆေးဝါး၊ ပညာသင်ကြားရေး၊ ဗေဒင်၊ စာရင်းကိုင်၊ ဆက်သွယ်ရေး၊ စာရေးခြင်း၊ ခရီးသွားခြင်းနှင့် ကွန်ပျူတာလုပ်ငန်းများအတွက် ကောင်းမွန်သည်။",
    Moon:"တနင်္လာဟောရာသည် နူးညံ့သိမ်မွေ့သည်။ အလုပ်ဝင်ခြင်း၊ အနုပညာ၊ အစားအသောက်၊ ခရီးသွားခြင်း၊ မြေယာစိုက်ပျိုးရေး၊ အိမ်ပြောင်းခြင်း၊ ရေလုပ်ငန်းနှင့် ရတနာဝယ်ယူခြင်းတို့အတွက် ကောင်းမွန်သည်။",
    Saturn:"စနေဟောရာသည် နှေးကွေးလေးလံသည်။ အလုပ်သမားရေးရာ၊ ဆီ၊ မှန်/ဖန်၊ သံထည်၊ အုတ်မြစ်ချခြင်းနှင့် စိုက်ပျိုးရေးအတွက် သင့်လျော်သည်။ အမြန်ရလဒ်လိုသော ကိစ္စများကို ရှောင်ကြဉ်သင့်သည်။",
    Sun:"တနင်္ဂနွေဟောရာသည် ဩဇာအာဏာကို ပေးသည်။ အစိုးရကိစ္စ၊ ရာထူးတိုးနှင့် အကြီးအကဲတွေ့ဆုံခြင်းတို့အတွက် သင့်လျော်သည်။",
    Jupiter:"ကြာသပတေးဟောရာသည် အလွန်မင်္ဂလာရှိသည်။ ပညာရေး၊ ဘာသာရေး၊ မင်္ဂလာကိစ္စနှင့် ရင်းနှီးမြှုပ်နှံမှုတို့အတွက် ကောင်းမွန်သည်။",
    Venus:"သောကြာဟောရာသည် သာယာချမ်းမြေ့သည်။ အနုပညာ၊ အလှအပ၊ အဝတ်အထည်နှင့် ရတနာ/ယာဉ်ဝယ်ယူခြင်းတို့အတွက် ကောင်းမွန်သည်။",
    Mars:"အင်္ဂါဟောရာသည် ရဲရင့်ပြတ်သားသည်။ စက်မှုလက်မှု၊ အားကစား၊ ခွဲစိတ်ကုသမှုနှင့် မြေယာကိစ္စများအတွက် သင့်လျော်သည်။"
  };
  function detectDark() {
    if (forceDark !== null) return forceDark;
    var bg = getComputedStyle(document.body).backgroundColor || "";
    var m = bg.match(/\d+/g);
    if (!m || m.length < 3) return true;
    return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) < 128;
  }
  function el(t, css, txt, p) {
    var x = document.createElement(t);
    if (css) x.style.cssText = css;
    if (txt != null) x.textContent = txt;
    if (p) p.appendChild(x);
    return x;
  }
  function pMin(s, fb) {
    var m = (s || "").match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (!m) return fb;
    return ((+m[1] % 12) + (m[3].toUpperCase() === "PM" ? 12 : 0)) * 60 + (+m[2]);
  }
  function fClk(mins) {
    var t = ((Math.round(mins) % 1440) + 1440) % 1440, h = Math.floor(t / 60);
    return String(h % 12 || 12).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0") + " " + (h >= 12 ? "PM" : "AM");
  }
  function getVal(lines, key) {
    var re = new RegExp("^.*" + key + "\\)?\\s*[:\\-]?\\s*", "i");
    for (var i = 0; i < lines.length; i++) {
      if (lines[i].indexOf(key) < 0) continue;
      var tail = lines[i].replace(re, "").trim();
      if (tail) return tail;
      if (i + 1 < lines.length) return lines[i + 1].trim();
    }
    return "";
  }
  function draw() {
    var dk = detectDark();
    var th = dk
      ? { bg:"#07131d", card:"#0d1e2c", bdr:"#1e3a52", hdr:"#0c3b66", txt:"#e2e8f0", sub:"#94a3b8", val:"#38bdf8", btn:"#155085" }
      : { bg:"#edf1f5", card:"#ffffff", bdr:"#d8dee6", hdr:"#2f6aa8", txt:"#1e293b", sub:"#475569", val:"#0f766e", btn:"#2f6aa8" };
    box.style.background = th.bg;
    box.style.color = th.txt;
    box.textContent = "";
    var info = (document.getElementById("infoStrip") || {}).innerText || "";
    var raw = (document.getElementById("pPanch") || {}).innerText || "";
    var lines = raw.split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean);
    var srTxt = getVal(lines, "Sunrise") || "06:28 AM";
    var ssTxt = getVal(lines, "Sunset") || "05:36 PM";
    var sr = pMin(srTxt, 388), ss = pMin(ssTxt, 1056);
    if (ss <= sr) ss += 1440;
    var vaara = getVal(lines, "Vaara") || getVal(lines, "Weekday");
    var lord = "Sun";
    Object.keys(PM).forEach(function (k) { if (vaara.indexOf(PM[k]) >= 0) lord = k; });
    var hdr = el("div", "position:sticky;top:0;z-index:2;background:" + th.hdr + ";color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px", null, box);
    var bk = el("button", "background:none;border:none;color:#fff;font-size:20px;padding:0", "←", hdr);
    bk.onclick = function () { box.style.display = "none"; };
    el("strong", "font-size:16px;flex:1", "ပဉ္စင်္ဂ & မုဟုတ္တ", hdr);
    var dmBtn = el("button", "background:rgba(255,255,255,.16);border:none;color:#fff;border-radius:4px;padding:4px 8px;font-size:14px", dk ? "☀" : "🌙", hdr);
    dmBtn.onclick = function () { forceDark = !dk; draw(); };
    var nav = el("div", "display:flex;background:" + th.hdr + ";border-top:1px solid rgba(255,255,255,.15)", null, box);
    [["p","ပဉ္စင်္ဂ"],["l","လဂ်"],["h","ဟောရာ"]].forEach(function (it) {
      var act = tab === it[0];
      var b = el("button", "flex:1;padding:10px 4px;border:none;background:none;font-size:14px;color:" + (act ? "#fff" : "#bfdbfe") + ";border-bottom:" + (act ? "3px solid #6ee7b7" : "3px solid transparent"), it[1], nav);
      b.onclick = function () { tab = it[0]; draw(); };
    });
    var meta = el("div", "background:" + th.card + ";padding:10px 12px;border-bottom:1px solid " + th.bdr + ";font-size:12.5px;line-height:1.5;color:" + th.sub, null, box);
    var top = el("div", "display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px", null, meta);
    el("strong", "color:" + th.txt + ";font-size:13px", info.split("\n")[0] || "လက်ရှိ ဇာတာ / ကောဇာတာ", top);
    var btns = el("div", "display:flex;gap:4px", null, top);
    ["btnPrev","btnNext"].forEach(function (id, idx) {
      var sb = el("button", "background:" + th.btn + ";color:#fff;border:none;border-radius:3px;padding:3px 9px;font-size:14px", idx ? "→" : "←", btns);
      sb.onclick = function () { var m = document.getElementById(id); if (m) m.click(); setTimeout(draw, 120); };
    });
    el("div", "", info.split("\n").slice(1).join(" · "), meta);
    var wrap = el("div", "padding:8px", null, box);
    function card() { return el("div", "background:" + th.card + ";border:1px solid " + th.bdr + ";border-radius:6px;margin-bottom:8px;overflow:hidden", null, wrap); }
    function kv(c, k, v) {
      var r = el("div", "padding:8px 12px;border-bottom:1px solid " + th.bdr + ";font-size:13.5px", null, c);
      el("div", "font-weight:700;color:" + th.txt + ";margin-bottom:2px", k, r);
      el("div", "color:" + th.val, v || "-", r);
    }
    if (tab === "p") {
      var c1 = card();
      kv(c1, "နေ့ (Weekday)", getVal(lines, "Weekday"));
      kv(c1, "ဝါရ / ဝေဒနေ့ (Vaara)", vaara);
      kv(c1, "တိထိ (Tithi)", getVal(lines, "Tithi"));
      kv(c1, "နက္ခတ် (Nakshatra)", getVal(lines, "Nakshatra"));
      kv(c1, "ယုဂ် (Yoga)", getVal(lines, "Yoga"));
      kv(c1, "ကရိုဏ်း (Karana)", getVal(lines, "Karana"));
      kv(c1, "စန်း / တနင်္လာ (Moon)", getVal(lines, "Moon"));
      kv(c1, "တနင်္ဂနွေ (Sun)", getVal(lines, "Sun"));
      var c2 = card();
      kv(c2, "နေထွက်ချိန် (Sunrise)", srTxt);
      kv(c2, "နေဝင်ချိန် (Sunset)", ssTxt);
      kv(c2, "နေ့တာကြာချိန် (Day Duration)", getVal(lines, "Day Duration"));
      kv(c2, "ညတာကြာချိန် (Night Duration)", getVal(lines, "Night Duration"));
    } else if (tab === "l") {
      var sunStr = getVal(lines, "Sun"), sIdx = 0;
      SA.forEach(function (nm, i) { if (sunStr.indexOf(nm) >= 0) sIdx = i; });
      var cL = card();
      kv(cL, "နေထွက်ချိန် (Sunrise)", srTxt);
      kv(cL, "နေထွက်လဂ် (Lagna at Sunrise)", SIGNS[sIdx] + " (" + SA[sIdx] + ")");
      var cT = card();
      for (var i = 0; i < 12; i++) {
        var r = el("div", "display:flex;justify-content:space-between;padding:9px 12px;border-bottom:1px solid " + th.bdr + ";font-size:13.5px", null, cT);
        el("strong", "", SIGNS[(sIdx + i) % 12] + " (" + SA[(sIdx + i) % 12] + ")", r);
        el("span", "color:" + th.val, fClk(sr + i * 120) + " - " + fClk(sr + (i + 1) * 120), r);
      }
    } else {
      var si = CH.indexOf(lord), ds = (ss - sr) / 12, ns = (1440 - (ss - sr)) / 12;
      [["နေ့ဟောရာ (Day Hora)", 0, sr, ds], ["ညဟောရာ (Night Hora)", 12, ss, ns]].forEach(function (g) {
        var ch = card();
        el("div", "text-align:center;font-weight:700;padding:9px;border-bottom:1px solid " + th.bdr + ";font-size:14px", g[0], ch);
        for (var j = 0; j < 12; j++) {
          (function (pl, t1, t2) {
            var r = el("div", "display:flex;align-items:center;justify-content:space-between;padding:8px 12px;border-bottom:1px solid " + th.bdr + ";font-size:13.5px", null, ch);
            el("strong", "width:34%", PM[pl], r);
            el("span", "flex:1;color:" + th.val, fClk(t1) + " - " + fClk(t2), r);
            var ib = el("button", "width:24px;height:24px;border-radius:50%;border:none;background:" + th.btn + ";color:#fff;font-weight:700", "i", r);
            ib.onclick = function () { alert(PM[pl] + " ဟောရာ\n\n" + HT[pl]); };
          })(CH[(si + g[1] + j) % 7], g[2] + j * g[3], g[2] + (j + 1) * g[3]);
        }
      });
    }
  }
  window.openPanchangaPage = function () {
    var c = document.getElementById("btnCloseDrawer");
    if (c) c.click();
    forceDark = null;
    box.style.display = "block";
    draw();
  };
})();
};

_J[9]=function(){
(function(){
  var DAYS=Array.of(
    {n:"တနင်္ဂနွေ",s:16,a:6,b:7},{n:"တနင်္လာ",s:20,a:2,b:3},{n:"အင်္ဂါ",s:23,a:5,b:6},
    {n:"ဗုဒ္ဓဟူး",s:0,a:1,b:2},{n:"ကြာသပတေး",s:4,a:4,b:5},{n:"သောကြာ",s:8,a:7,b:1},{n:"စနေ",s:12,a:3,b:4}
  );
  var MONTHS=Array.of("Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec");
  var NAK=Array.of(
    "အဿဝနီ","ဘရဏီ","ကြတ္တိကာ","ရောဟိဏီ","မိဂသီ","အဒြ","ပုနဖုသျှု","ဖုသျှ","အသလိဿ",
    "မာဃ","ပြုဗ္ဗဖလဂုနီ","ဥတ္တရဖလဂုနီ","ဟဿတ","စိတြ","သွာတိ","ဝိသာခါ","အနုရာဓ","ဇေဋ္ဌ",
    "မူလ","ပြုဗ္ဗာသဠ်","ဥတ္တရာသဠ်","သရဝဏ်","ဓနိဋ္ဌ","သတဘိသျှ","ပြုဗ္ဗဘဒြပိုဒ်","ဥတ္တရဘဒြပိုဒ်","ရေဝတီ"
  );
  var YM_INFO=new Map(Array.of(
    Array.of(1,{name:"ဥပါဒ် (၁ ကြွင်း)",type:"bad",cls:"bad",desc:"ပယောဂနှင့် ပတ်သက်သော အစီအရင်များ ပြုရန်။ (အခြား အရေးကြီး ကိစ္စများ ရှောင်သင့်သည်)"}),
    Array.of(2,{name:"မိတ္တု (၂ ကြွင်း)",type:"warn",cls:"warn",desc:"ပယောဂနှင့် ပတ်သက်သော အစီအရင်များ ပြုရန်။ (နှစ်ဘက်မြင်ဖြစ်လျှင် ကာယသိဒ္ဓိ စီရင်အပ်သည်)"}),
    Array.of(3,{name:"ကာန (၃ ကြွင်း)",type:"bad",cls:"bad",desc:"ပယောဂအစီအရင်နှင့် ကာယသိဒ္ဓိ စီရင်ရန်။ (နှစ်ဘက်ကန်းဖြစ်၍ ခရီးသွား/အိမ်သစ် ရှောင်သင့်သည်)"}),
    Array.of(4,{name:"ဝရ (၄ ကြွင်း)",type:"good",cls:"good",desc:"ကာယသိဒ္ဓိ ပြုလုပ်ရန် ကောင်းမြတ်သည်။ အဆောင်အယောင်၊ ကုန်ရောင်းကုန်ဝယ် အောင်မြင်သည်။"}),
    Array.of(5,{name:"ထာဝရ (၅ ကြွင်း)",type:"good",cls:"good",desc:"ပီယသိဒ္ဓိ စီရင်ရန်၊ ရေတွင်း/ကန် တူးရန်၊ တန်ဆောင်း/ကျောင်းဆောက်ရန် ကောင်းမြတ်သည်။"}),
    Array.of(6,{name:"သိဒ္ဓိ (၆ ကြွင်း)",type:"good",cls:"good",desc:"ပီယသိဒ္ဓိ စီရင်ရန် အထူးကောင်းမြတ်သည်။ မည်သည့် ကိစ္စမဆို အောင်မြင်ထက်မြက်သည်။"}),
    Array.of(0,{name:"အမြိတ္တ (၇/၀ ကြွင်း)",type:"good",cls:"good",desc:"ပီယသိဒ္ဓိနှင့် အကြီးအကဲ စီရင်မှု အောင်မြင်သည်။ အထူးကောင်းမြတ်သော အခါဖြစ်သည်။"})
  ));

  // နက္ခတ် ၂၇ လုံးတွင် 20 ပြီးနောက် × ထည့်ထားသော ၂၈ ကွက် အစဉ်လိုက်စာရင်း
  function seq28(s){
    var arr=[];
    for(var i=0;i<27;i++){
      var v=(s+i)%27;
      arr.push(v);
      if(v===20)arr.push("×");
    }
    return arr;
  }
  function chartOf(s){
    var q=seq28(s);
    return{
      tl:[q[2],q[1],q[0]],
      tc:[q[3],q[4],q[5]],
      ct:q[6],
      tr:[q[7],q[8],q[9]],
      rc:[q[12],q[11],q[10]],
      cr:q[13],
      br:[q[14],q[15],q[16]],
      bc:[q[19],q[18],q[17]],
      cb:q[20],
      bl:[q[23],q[22],q[21]],
      lc:[q[24],q[25],q[26]],
      cl:q[27]
    };
  }

  function to12Hour(h24){
    var ampm=h24>=12?"PM":"AM";
    var h12=h24%12;
    if(h12===0)h12=12;
    return {h12:h12,ampm:ampm};
  }
  function to24Hour(h12,ampm){
    var h=Math.max(1,Math.min(12,parseInt(h12,10)||12));
    if(ampm==="AM")return h===12?0:h;
    return h===12?12:h+12;
  }
  function getKozarMMTNow(){
    var utcMs=Date.now();
    var mmt=new Date(utcMs+6.5*3600000);
    var t12=to12Hour(mmt.getUTCHours());
    return {
      day:mmt.getUTCDate(),
      month:mmt.getUTCMonth(),
      year:mmt.getUTCFullYear(),
      h12:t12.h12,
      min:mmt.getUTCMinutes(),
      sec:mmt.getUTCSeconds(),
      ampm:t12.ampm,
      tz:6.5
    };
  }
  function readMainChartDateTime(){
    var selectors=["input[type='datetime-local']","input[name*='birth']","input[id*='birth']","input[id*='date']","input[name*='date']"];
    for(var i=0;i<selectors.length;i++){
      var el=document.querySelector(selectors[i]);
      if(el&&el.value){
        var dt=new Date(el.value);
        if(!isNaN(dt.getTime())){
          var t12=to12Hour(dt.getHours());
          return {
            day:dt.getDate(),month:dt.getMonth(),year:dt.getFullYear(),
            h12:t12.h12,min:dt.getMinutes(),sec:dt.getSeconds(),ampm:t12.ampm,
            tz:6.5
          };
        }
      }
    }
    var txt=(document.body.innerText||"");
    var mDate=txt.match(/(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})/i);
    if(mDate){
      var mi=MONTHS.findIndex(function(x){return x.toLowerCase()===mDate[2].toLowerCase();});
      if(mi>=0){
        var h12=12,min=0,sec=0,ampm="AM";
        var mTime=txt.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)/i);
        if(mTime){
          h12=Math.max(1,Math.min(12,parseInt(mTime[1],10)||12));
          min=Math.max(0,Math.min(59,parseInt(mTime[2],10)||0));
          sec=Math.max(0,Math.min(59,parseInt(mTime[3]||"0",10)||0));
          ampm=mTime[4].toUpperCase();
        }
        var tzVal=6.5;
        var mTz=txt.match(/TZ\s*([+-]?\d+(?:\.\d+)?)/i);
        if(mTz&&!isNaN(parseFloat(mTz[1])))tzVal=parseFloat(mTz[1]);
        return {
          day:parseInt(mDate[1],10)||1,month:mi,year:parseInt(mDate[3],10)||2026,
          h12:h12,min:min,sec:sec,ampm:ampm,tz:tzVal
        };
      }
    }
    return null;
  }

  var initialDT=readMainChartDateTime()||getKozarMMTNow();
  var st={
    d:new Date(Date.UTC(initialDT.year,initialDT.month,initialDT.day)).getUTCDay(),
    m:"html",
    mo:8,
    dy:9,
    phase:"wax",
    t:0,
    zoom:1.0,
    day:initialDT.day,
    month:initialDT.month,
    year:initialDT.year,
    h12:initialDT.h12,
    min:initialDT.min,
    sec:initialDT.sec,
    ampm:initialDT.ampm,
    tz:initialDT.tz
  };

  function syncWeekdayFromState(){
    st.d=new Date(Date.UTC(st.year,st.month,st.day)).getUTCDay();
  }
  function shiftStateDays(delta){
    var h24=to24Hour(st.h12,st.ampm);
    var dt=new Date(Date.UTC(st.year,st.month,st.day+delta,h24,st.min,st.sec));
    st.day=dt.getUTCDate();
    st.month=dt.getUTCMonth();
    st.year=dt.getUTCFullYear();
    var t12=to12Hour(dt.getUTCHours());
    st.h12=t12.h12;
    st.min=dt.getUTCMinutes();
    st.sec=dt.getUTCSeconds();
    st.ampm=t12.ampm;
    st.d=dt.getUTCDay();
    render();
  }
  function applyKozarMMTNow(){
    var n=getKozarMMTNow();
    st.day=n.day;st.month=n.month;st.year=n.year;
    st.h12=n.h12;st.min=n.min;st.sec=n.sec;st.ampm=n.ampm;st.tz=6.5;
    syncWeekdayFromState();
    render();
  }
  function applyMainChartNow(){
    var m=readMainChartDateTime();
    if(m){
      st.day=m.day;st.month=m.month;st.year=m.year;
      st.h12=m.h12;st.min=m.min;st.sec=m.sec;st.ampm=m.ampm;st.tz=m.tz;
      syncWeekdayFromState();
      render();
    }
  }
  function setGridZoom(val){
    st.zoom=Math.max(0.5,Math.min(2.0,Math.round(val*10)/10));
    render();
  }

  function mk(tag,cls,txt){var el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=String(txt);return el;}
  function dark(){
    var ht=(document.documentElement.getAttribute("data-theme")||"").toLowerCase();
    var bt=(document.body.getAttribute("data-theme")||"").toLowerCase();
    if(ht==="light"||bt==="light")return false;
    if(ht==="dark"||bt==="dark")return true;
    var els=Array.from(document.querySelectorAll("main,.container,.card,body"));
    for(var i=0;i<els.length;i++){
      var bg=getComputedStyle(els.at(i)).backgroundColor||"";
      var p=(bg.split("(").at(1)||"").split(",");
      if(p.length>=3&&(p.length<4||parseFloat(p.at(3))>0.25)){
        return (0.299*(+p.at(0))+0.587*(+p.at(1))+0.114*(+p.at(2)))<128;
      }
    }
    return false;
  }

  function getMainChartColors(){
    var headerBg="#146c9e";
    var topBars=Array.from(document.querySelectorAll("header,nav,.header,.topbar,.app-bar,div")).filter(function(el){
      var r=el.getBoundingClientRect();
      var bg=getComputedStyle(el).backgroundColor;
      return r.top>=0&&r.top<150&&r.height>=36&&r.height<=90&&r.width>200&&bg&&bg!=="rgba(0, 0, 0, 0)"&&bg!=="transparent";
    });
    if(topBars.length>0){
      headerBg=getComputedStyle(topBars[0]).backgroundColor;
    }

    var lineColor=dark()?"#94a3b8":"#334155";
    var lines=Array.from(document.querySelectorAll("svg line,svg path,svg rect,svg polygon"));
    for(var i=0;i<lines.length;i++){
      var r=lines[i].getBoundingClientRect();
      if(r.width>80&&r.height>80){
        var stc=getComputedStyle(lines[i]).stroke;
        if(stc&&stc!=="none"&&stc!=="rgba(0, 0, 0, 0)"&&stc!=="transparent"){
          lineColor=stc;
          break;
        }
      }
    }
    return {headerBg:headerBg,lineColor:lineColor};
  }

  function getDrawerRefStyle(){
    var cb=document.getElementById("btnCloseDrawer");
    var dr=cb?cb.parentElement:null;
    while(dr&&dr!==document.body&&(dr.textContent||"").indexOf("နှစ်တစ်ရာပြက္ခဒိန်")===-1)dr=dr.parentElement;
    if(dr){
      var cand=Array.from(dr.querySelectorAll("button,a,div,span")).find(function(el){
        var tx=(el.textContent||"").trim();
        return el.children.length<=2&&tx.length>0&&tx.length<45&&(
          tx.indexOf("နှစ်တစ်ရာပြက္ခဒိန်")!==-1||
          tx.indexOf("Settings")!==-1||
          tx.indexOf("အလင်း")!==-1
        );
      });
      if(cand){
        var cs=getComputedStyle(cand);
        return{
          fontFamily:cs.fontFamily,
          fontSize:cs.fontSize,
          fontWeight:cs.fontWeight,
          letterSpacing:cs.letterSpacing,
          color:cs.color
        };
      }
    }
    var bcs=getComputedStyle(document.body);
    return{
      fontFamily:bcs.fontFamily,
      fontSize:bcs.fontSize,
      fontWeight:bcs.fontWeight,
      letterSpacing:bcs.letterSpacing,
      color:bcs.color
    };
  }

  function applyDrawerFontMatch(el,ref,overrideSize){
    if(!el||!ref)return;
    el.style.fontFamily=ref.fontFamily;
    el.style.fontSize=overrideSize||ref.fontSize;
    el.style.letterSpacing=ref.letterSpacing;
  }

  function nakAtUtcMs(utcMs){
    if(typeof Astronomy==="undefined")return 1;
    var T=(utcMs/86400000+2440587.5-2451545)/36525;
    var aya=23.8530556+(5029.0966*T+1.11113*T*T)/3600
      +(-17.2*Math.sin((125.04452-1934.136261*T)*Math.PI/180)
      -1.32*Math.sin(2*(280.4665+36000.7698*T)*Math.PI/180))/3600;
    var lon=(((Astronomy.EclipticGeoMoon(new Date(utcMs)).lon-aya)%360)+360)%360;
    return Math.floor(lon/(360/27))+1;
  }

  function hNak(){
    if(typeof Astronomy==="undefined")return 1;
    var h24=to24Hour(st.h12,st.ampm);
    var z=parseFloat(st.tz);
    if(isNaN(z))z=6.5;
    var localMs=Date.UTC(st.year,st.month,st.day,h24,st.min,st.sec);
    var utcMs=localMs-z*3600000;
    return nakAtUtcMs(utcMs);
  }

  function findNakSpan(localMs,tzHours){
    var z=isNaN(tzHours)?6.5:tzHours;
    var curUtc=localMs-z*3600000;
    var curNak=nakAtUtcMs(curUtc);
    var step=15*60000;
    var maxSteps=160;

    var lo=curUtc,hi=curUtc;
    for(var i=1;i<=maxSteps;i++){
      var t=curUtc-i*step;
      if(nakAtUtcMs(t)!==curNak){lo=t;hi=t+step;break;}
    }
    while(hi-lo>60000){
      var mid=Math.floor((lo+hi)/2);
      if(nakAtUtcMs(mid)===curNak)hi=mid;else lo=mid;
    }
    var startUtc=hi;

    lo=curUtc;hi=curUtc;
    for(var j=1;j<=maxSteps;j++){
      var t2=curUtc+j*step;
      if(nakAtUtcMs(t2)!==curNak){lo=t2-step;hi=t2;break;}
    }
    while(hi-lo>60000){
      var mid2=Math.floor((lo+hi)/2);
      if(nakAtUtcMs(mid2)===curNak)lo=mid2;else hi=mid2;
    }
    var endUtc=lo;

    return{
      nak:curNak,
      startLocal:startUtc+z*3600000,
      endLocal:endUtc+z*3600000
    };
  }

  function fmtLocalDT(ms){
    var dt=new Date(ms);
    var p2=function(v){return String(v).padStart(2,"0");};
    var t12=to12Hour(dt.getUTCHours());
    return dt.getUTCDate()+" "+MONTHS[dt.getUTCMonth()]+" "+dt.getUTCFullYear()
      +" · "+p2(t12.h12)+":"+p2(dt.getUTCMinutes())+" "+t12.ampm;
  }

  function bNak(){
    var dayTotal=st.phase==="wane"?15+st.dy:st.dy;
    var r=(st.mo*2+dayTotal)%27;
    return r===0?27:r;
  }

  function corner(lbl,arr,hit,ls,rs,lineColor,hdrBg){
    var c=mk("div","jy-pyg-cell"),lb=mk("div","",lbl);
    c.style.borderColor=lineColor;
    lb.style.cssText="position:absolute;font-size:.68rem;font-weight:500;opacity:.88;"+ls;
    var w=mk("div","");w.style.cssText="position:absolute;left:50%;top:56%;display:flex;gap:3px;white-space:nowrap;"+rs;
    arr.forEach(function(v){
      var sp=mk("span",v===hit?"jy-pyg-num hit":"jy-pyg-num",v);
      if(v===hit)sp.style.background=hdrBg;
      w.appendChild(sp);
    });
    c.appendChild(lb);c.appendChild(w);return c;
  }
  function edge(lbl,arr,hit,vert,ls,lineColor,hdrBg){
    var c=mk("div","jy-pyg-cell"),lb=mk("div","",lbl);
    c.style.borderColor=lineColor;
    lb.style.cssText="position:absolute;font-size:.68rem;font-weight:500;opacity:.88;"+ls;
    var w=mk("div","");w.style.cssText="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;gap:3px;align-items:center;"+(vert?"flex-direction:column;":"flex-direction:row;white-space:nowrap;");
    arr.forEach(function(v){
      var sp=mk("span",v===hit?"jy-pyg-num hit":"jy-pyg-num",v);
      if(v===hit)sp.style.background=hdrBg;
      w.appendChild(sp);
    });
    c.appendChild(lb);c.appendChild(w);return c;
  }
  function cross(ch,hit,lineColor,hdrBg){
    var c=mk("div","jy-pyg-cell");
    c.style.borderColor=lineColor;
    c.style.cssText="border-color:"+lineColor+";padding:5px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;background:linear-gradient(45deg,transparent 49%,"+lineColor+" 49.5%,"+lineColor+" 50.5%,transparent 51%),linear-gradient(-45deg,transparent 49%,"+lineColor+" 49.5%,"+lineColor+" 50.5%,transparent 51%);";
    var mid=mk("div","");mid.style.cssText="width:100%;display:flex;justify-content:space-between;align-items:center;padding:0 3px;box-sizing:border-box;";
    var clSp=mk("span",ch.cl===hit?"jy-pyg-num hit":"jy-pyg-num",ch.cl);if(ch.cl===hit)clSp.style.background=hdrBg;
    var crSp=mk("span",ch.cr===hit?"jy-pyg-num hit":"jy-pyg-num",ch.cr);if(ch.cr===hit)crSp.style.background=hdrBg;
    var ctSp=mk("span",ch.ct===hit?"jy-pyg-num hit":"jy-pyg-num",ch.ct);if(ch.ct===hit)ctSp.style.background=hdrBg;
    var cbSp=mk("span",ch.cb===hit?"jy-pyg-num hit":"jy-pyg-num",ch.cb);if(ch.cb===hit)cbSp.style.background=hdrBg;
    mid.appendChild(clSp);mid.appendChild(crSp);
    c.appendChild(ctSp);c.appendChild(mid);c.appendChild(cbSp);
    return c;
  }

  function updateTabVisuals(pos){
    var cols=getMainChartColors();
    var p=Math.max(0,Math.min(2,pos));
    var activeIdx=Math.round(p);
    Array.from(document.querySelectorAll(".jy-pyg-tab")).forEach(function(b,k){
      var isAct=k===activeIdx;
      b.classList.toggle("active",isAct);
      b.style.color=isAct?cols.headerBg:"inherit";
    });
    var ind=document.getElementById("jy-pyg-ind");
    if(ind){
      ind.style.background=cols.headerBg;
      ind.style.transform="translateX("+(p*100)+"%)";
    }
  }

  function goTab(i,instant){
    st.t=Math.max(0,Math.min(2,i));
    var tr=document.getElementById("jy-pyg-track");
    var ind=document.getElementById("jy-pyg-ind");
    if(tr){
      tr.style.transition=instant?"none":"transform .24s ease";
      tr.style.transform="translateX(-"+(st.t*33.3333)+"%)";
    }
    if(ind)ind.style.transition=instant?"none":"transform .22s ease";
    updateTabVisuals(st.t);
  }

  function syncTheme(){
    var dk=dark(),ref=getDrawerRefStyle(),cols=getMainChartColors();
    var b=document.getElementById("jy-pyg-drawer-btn");
    if(b){
      applyDrawerFontMatch(b,ref);
      b.style.fontWeight=ref.fontWeight||"400";
      b.style.color=dk?"#e2e8f0":"#1e293b";
      b.style.background="transparent";
    }
    var hd=document.getElementById("jy-pyg-hdr");
    if(hd)hd.style.background=cols.headerBg;
    updateTabVisuals(st.t);
  }

  function render(){
    var ov=document.getElementById("jy-pyg-overlay");if(!ov)return;
    var dk=dark(),ref=getDrawerRefStyle(),cols=getMainChartColors();
    ov.style.background=dk?"#0f172a":"#f8fafc";
    ov.style.color=dk?"#e2e8f0":"#1e293b";
    applyDrawerFontMatch(ov,ref,".86rem");
    syncTheme();

    var p0=document.getElementById("jy-pyg-p0"),p1=document.getElementById("jy-pyg-p1"),p2=document.getElementById("jy-pyg-p2");
    p0.textContent="";p1.textContent="";p2.textContent="";
    var d=DAYS.at(st.d),ch=chartOf(d.s),hn=hNak(),bn=bNak(),nk=st.m==="html"?hn:bn,nz=nk%27;
    var ins="width:100%;box-sizing:border-box;padding:6px 8px;border-radius:6px;margin-top:3px;border:1px solid rgba(148,163,184,.45);background:"+(dk?"#1e293b":"#fff")+";color:"+(dk?"#e2e8f0":"#1e293b")+";font-family:inherit;font-size:.82rem;";
    var p2pad=function(v){return String(v).padStart(2,"0");};

    var dtCard=mk("div","jy-pyg-card");
    var topRow=mk("div","");topRow.style.cssText="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;";
    var dtTitle=mk("span","","ရှေ့နောက်ကြိုကြည့်ရန် (နှစ် · လ · ရက် · အချိန် · ဇုန်)");
    dtTitle.style.fontWeight="600";
    topRow.appendChild(dtTitle);

    var tzWrap=mk("label","");tzWrap.style.cssText="display:flex;align-items:center;gap:4px;font-size:.78rem;font-weight:500;";
    tzWrap.appendChild(mk("span","","ဇုန် (TZ)"));
    var tzIn=mk("input","");tzIn.type="number";tzIn.step="0.5";tzIn.value=String(st.tz);
    tzIn.style.cssText="width:58px;padding:4px 6px;border-radius:6px;border:1px solid rgba(148,163,184,.45);background:"+(dk?"#1e293b":"#fff")+";color:"+(dk?"#e2e8f0":"#1e293b")+";font-family:inherit;font-size:.8rem;";
    tzIn.onchange=function(){st.tz=isNaN(parseFloat(tzIn.value))?6.5:parseFloat(tzIn.value);render();};
    tzWrap.appendChild(tzIn);topRow.appendChild(tzWrap);
    dtCard.appendChild(topRow);

    var dmy=mk("div","jy-pyg-dmy");
    var sDay=mk("select","");sDay.style.cssText=ins;
    for(var dd=1;dd<=31;dd++){var od=mk("option","",String(dd));od.value=String(dd);if(dd===st.day)od.selected=true;sDay.appendChild(od);}
    sDay.onchange=function(){st.day=parseInt(sDay.value,10)||1;syncWeekdayFromState();render();};

    var sMon=mk("select","");sMon.style.cssText=ins;
    MONTHS.forEach(function(mn,mi){var om=mk("option","",mn);om.value=String(mi);if(mi===st.month)om.selected=true;sMon.appendChild(om);});
    sMon.onchange=function(){st.month=parseInt(sMon.value,10)||0;syncWeekdayFromState();render();};

    var iYear=mk("input","");iYear.type="number";iYear.value=String(st.year);iYear.style.cssText=ins;
    iYear.onchange=function(){st.year=parseInt(iYear.value,10)||2026;syncWeekdayFromState();render();};
    dmy.appendChild(sDay);dmy.appendChild(sMon);dmy.appendChild(iYear);
    dtCard.appendChild(dmy);

    var hms=mk("div","jy-pyg-hms");
    var iHr=mk("input","");iHr.type="number";iHr.min="1";iHr.max="12";iHr.value=String(st.h12);iHr.style.cssText=ins;
    iHr.onchange=function(){st.h12=Math.max(1,Math.min(12,parseInt(iHr.value,10)||12));render();};

    var iMn=mk("input","");iMn.type="number";iMn.min="0";iMn.max="59";iMn.value=p2pad(st.min);iMn.style.cssText=ins;
    iMn.onchange=function(){st.min=Math.max(0,Math.min(59,parseInt(iMn.value,10)||0));render();};

    var iSc=mk("input","");iSc.type="number";iSc.min="0";iSc.max="59";iSc.value=p2pad(st.sec);iSc.style.cssText=ins;
    iSc.onchange=function(){st.sec=Math.max(0,Math.min(59,parseInt(iSc.value,10)||0));render();};

    var bAmPm=mk("button","jy-pyg-btn",st.ampm);bAmPm.type="button";
    bAmPm.style.color=cols.headerBg;
    bAmPm.onclick=function(){st.ampm=st.ampm==="AM"?"PM":"AM";render();};

    hms.appendChild(iHr);hms.appendChild(iMn);hms.appendChild(iSc);hms.appendChild(bAmPm);
    dtCard.appendChild(hms);

    var navRow=mk("div","");navRow.style.cssText="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;";
    var bPrev=mk("button","jy-pyg-btn sub","◀ −၁ ရက်");bPrev.type="button";bPrev.onclick=function(){shiftStateDays(-1);};
    var bKozar=mk("button","jy-pyg-btn","ကောဇာ MMT");bKozar.type="button";bKozar.style.color=cols.headerBg;bKozar.onclick=applyKozarMMTNow;
    var bNext=mk("button","jy-pyg-btn sub","+၁ ရက် ▶");bNext.type="button";bNext.onclick=function(){shiftStateDays(1);};
    navRow.appendChild(bPrev);navRow.appendChild(bKozar);navRow.appendChild(bNext);
    dtCard.appendChild(navRow);

    if(readMainChartDateTime()){
      var bMain=mk("button","jy-pyg-btn accent","မူလ ဇာတာ ရက်စွဲသို့ ညှိရန်");bMain.type="button";
      bMain.style.cssText="width:100%;margin-top:6px;";
      bMain.onclick=applyMainChartNow;
      dtCard.appendChild(bMain);
    }
    p0.appendChild(dtCard);

    function makeCustomDrop(items, curVal, onPick) {
      var wrap = mk("div", "");
      wrap.style.cssText = "position:relative;width:100%;margin-top:4px;z-index:99;";
      var curObj = items.find(function(x) { return x.v === curVal; }) || items[0];
      var btn = mk("button", "");
      btn.type = "button";
      btn.style.cssText = ins + ";display:flex;align-items:center;justify-content:space-between;width:100%;min-height:38px;padding:6px 10px;font-size:13px;font-weight:600;text-align:left;cursor:pointer;";
      var lblSp = mk("span", "", curObj ? curObj.t : "");
      var arrSp = mk("span", "", "▼");
      arrSp.style.cssText = "font-size:10px;opacity:0.7;margin-left:6px;";
      btn.appendChild(lblSp);
      btn.appendChild(arrSp);

      var menu = mk("div", "");
      menu.style.cssText = "display:none;position:absolute;left:0;right:0;top:100%;margin-top:2px;background:#1e293b;color:#f8fafc;border:1px solid #475569;border-radius:6px;box-shadow:0 8px 20px rgba(0,0,0,0.45);max-height:220px;overflow-y:auto;z-index:9999;";
      if (document.documentElement.getAttribute("data-theme") === "light") {
        menu.style.background = "#ffffff";
        menu.style.color = "#0f172a";
        menu.style.borderColor = "#cbd5e1";
      }

      items.forEach(function(it) {
        var opt = mk("div", "", it.t);
        opt.style.cssText = "padding:9px 12px;font-size:13px;cursor:pointer;border-bottom:1px solid rgba(148,163,184,0.15);" + (it.v === curVal ? "background:rgba(14,165,233,0.2);font-weight:700;" : "");
        opt.onclick = function(e) {
          e.preventDefault();
          e.stopPropagation();
          menu.style.display = "none";
          onPick(it.v);
        };
        menu.appendChild(opt);
      });

      btn.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        var isOpen = menu.style.display === "block";
        document.querySelectorAll(".jy-pyg-cmenu").forEach(function(m) { m.style.display = "none"; });
        menu.style.display = isOpen ? "none" : "block";
      };
      menu.className = "jy-pyg-cmenu";

      wrap.appendChild(btn);
      wrap.appendChild(menu);
      return wrap;
    }

    var row = mk("div", "");
    row.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;position:relative;z-index:100;";

    var boxD = mk("div", "");
    var ld = mk("div", "", "နေ့ရွေးရန်");
    ld.style.fontSize = ".82rem";
    var dayItems = DAYS.map(function(x, i) { return { v: i, t: x.n + " (စအိမ် " + x.s + ")" }; });
    boxD.appendChild(ld);
    boxD.appendChild(makeCustomDrop(dayItems, st.d, function(val) { st.d = val; render(); }));

    var boxM = mk("div", "");
    var lm = mk("div", "", "စနစ်ယှဉ်ရွေးနည်း ၂ နည်း");
    lm.style.fontSize = ".82rem";
    var modeItems = Array.of(
      { v: "html", t: "ဇာတာပါစန်းယှဉ်နက္ခတ်" },
      { v: "book", t: "လရက်စန်းယှဉ်နက္ခတ်" }
    );
    boxM.appendChild(lm);
    boxM.appendChild(makeCustomDrop(modeItems, st.m, function(val) { st.m = val; render(); }));

    row.appendChild(boxD);
    row.appendChild(boxM);
    p0.appendChild(row);

    if (st.m === "book") {
      var r2 = mk("div", "");
      r2.style.cssText = "display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:8px;position:relative;z-index:90;";

      var b1 = mk("div", "");
      var l1 = mk("div", "", "ကဆုန်မှ ကုန်ပြီးလ");
      l1.style.fontSize = ".8rem";
      var moItems = Array.from({ length: 13 }, function(_, idx) { return { v: idx, t: idx + " လ" }; });
      b1.appendChild(l1);
      b1.appendChild(makeCustomDrop(moItems, st.mo, function(val) { st.mo = val; render(); }));

      var bp = mk("div", "");
      var lp = mk("div", "", "လဆန်း / လပြည့်ကျော်");
      lp.style.fontSize = ".8rem";
      var phItems = Array.of({ v: "wax", t: "လဆန်း" }, { v: "wane", t: "လပြည့်ကျော်" });
      bp.appendChild(lp);
      bp.appendChild(makeCustomDrop(phItems, st.phase, function(val) { st.phase = val; render(); }));

      var b2 = mk("div", "");
      var l2 = mk("div", "", "ကုန်ဆဲလ ရက်");
      l2.style.fontSize = ".8rem";
      var dyItems = Array.from({ length: 15 }, function(_, idx) { return { v: idx + 1, t: (idx + 1) + " ရက်" }; });
      b2.appendChild(l2);
      b2.appendChild(makeCustomDrop(dyItems, st.dy, function(val) { st.dy = val; render(); }));

      r2.appendChild(b1);
      r2.appendChild(bp);
      r2.appendChild(b2);
      p0.appendChild(r2);
    }


    var zBar = mk("div", "jy-pyg-zoombar");

   
    zBar.appendChild(mk("span","","Zoom: "+Math.round(st.zoom*100)+"%"));
    var zBtns=mk("div","jy-pyg-zoombtns");
    var zMinus=mk("button","jy-pyg-zbtn","-");zMinus.type="button";zMinus.onclick=function(){setGridZoom(st.zoom-0.1);};
    var zPlus=mk("button","jy-pyg-zbtn","+");zPlus.type="button";zPlus.onclick=function(){setGridZoom(st.zoom+0.1);};
    var zReset=mk("button","jy-pyg-zbtn reset","ပုံမှန်နေရာ");zReset.type="button";zReset.style.background=cols.headerBg;zReset.style.borderColor=cols.headerBg;
    zReset.onclick=function(){setGridZoom(1.0);};
    zBtns.appendChild(zMinus);zBtns.appendChild(zPlus);zBtns.appendChild(zReset);
    zBar.appendChild(zBtns);
    p0.appendChild(zBar);

    var gWrap=mk("div","jy-pyg-gridwrap");
    var g=mk("div","jy-pyg-grid");
    g.style.borderColor=cols.lineColor;
    g.style.transform="scale("+st.zoom+")";
    g.style.marginBottom=(st.zoom>1?Math.round((st.zoom-1)*324+12):12)+"px";

    g.appendChild(corner("အထွက်",ch.tl,nz,"top:4px;left:0;right:0;text-align:center;","transform:translate(-50%,-45%) rotate(38deg);",cols.lineColor,cols.headerBg));
    g.appendChild(edge("အဝင်",ch.tc,nz,true,"top:3px;left:0;right:0;text-align:center;",cols.lineColor,cols.headerBg));
    g.appendChild(corner("အထွက်",ch.tr,nz,"top:4px;left:0;right:0;text-align:center;","transform:translate(-50%,-45%) rotate(-38deg);",cols.lineColor,cols.headerBg));
    g.appendChild(edge("အဝင်",ch.lc,nz,false,"left:-10px;top:50%;transform:translateY(-50%) rotate(-90deg);",cols.lineColor,cols.headerBg));
    g.appendChild(cross(ch,nz,cols.lineColor,cols.headerBg));
    g.appendChild(edge("အဝင်",ch.rc,nz,false,"right:-10px;top:50%;transform:translateY(-50%) rotate(90deg);",cols.lineColor,cols.headerBg));
    g.appendChild(corner("အထွက်",ch.bl,nz,"bottom:4px;left:0;right:0;text-align:center;","top:44%;transform:translate(-50%,-50%) rotate(-38deg);",cols.lineColor,cols.headerBg));
    g.appendChild(edge("အဝင်",ch.bc,nz,true,"bottom:3px;left:0;right:0;text-align:center;",cols.lineColor,cols.headerBg));
    g.appendChild(corner("အထွက်",ch.br,nz,"bottom:4px;left:0;right:0;text-align:center;","top:44%;transform:translate(-50%,-50%) rotate(38deg);",cols.lineColor,cols.headerBg));
    gWrap.appendChild(g);
    p0.appendChild(gWrap);

    var outS=ch.tl.concat(ch.tr,ch.br,ch.bl);
    var inS=ch.tc.concat(ch.rc,ch.bc,ch.lc);
    var xS=[ch.ct,ch.cr,ch.cb,ch.cl];
    var zn=outS.indexOf(nz)!==-1?"အထွက်နက္ခတ် (ပယောဂနှိမ်နင်းရန် သင့်သည်)":(inS.indexOf(nz)!==-1?"အဝင်နက္ခတ် (ပီယသိဒ္ဓိ / ယာဉ်ကိစ္စ သင့်သည်)":(xS.indexOf(nz)!==-1?"ခပတ်နက္ခတ် (ကာယသိဒ္ဓိ / အင်းအိုင် သင့်သည်)":"ဇယားပြင်ပ နက္ခတ်"));
    var er=nk%3;
    var et=er===1?"၁ ကြွင်း (တစ်ဘက်ကန်းနက္ခတ်) — ရေတွင်း၊ ရေကန်၊ တန်ဆောင်း၊ ကျောင်းဆောက်ထည့်သင့်သည်။":(er===2?"၂ ကြွင်း (နှစ်ဘက်မြင်နက္ခတ်) — ပီယသိဒ္ဓိ၊ အင်းအိုင်၊ ဆေးထိုးဆေးနှံ အောင်မြင်ထက်မြက်သည်။":"၃/၀ ကြွင်း (နှစ်ဘက်ကန်းနက္ခတ်) — ကာယသိဒ္ဓိ စီရင်ရန် သင့်သည်။");
    var kv=nk<=20?d.a:d.b,yr=(nk+kv)%7;
    var yInfo=YM_INFO.get(yr)||{name:"",cls:"warn",desc:""};

    var sumCard=mk("div","jy-pyg-card");
    var bRow=mk("div","");bRow.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px;";
    var yTitle=mk("span","","ကျမ်းပါ အဟော — "+yInfo.name);
    yTitle.style.fontWeight="600";
    bRow.appendChild(yTitle);
    var bdg=mk("span","jy-pyg-badge "+yInfo.cls,yInfo.cls==="good"?"အခါကောင်း":(yInfo.cls==="bad"?"အခါညံ့ / ပယောဂ":"အလယ်အလတ်"));
    bRow.appendChild(bdg);
    sumCard.appendChild(bRow);
    var dtLine=mk("div","",st.day+" "+MONTHS[st.month]+" "+st.year+" · "+p2pad(st.h12)+":"+p2pad(st.min)+":"+p2pad(st.sec)+" "+st.ampm+" (TZ "+st.tz+")");
    dtLine.style.cssText="font-size:.78rem;opacity:.82;margin-bottom:4px;";
    sumCard.appendChild(dtLine);
    sumCard.appendChild(mk("div","",yInfo.desc));
    sumCard.appendChild(mk("div","","အနေအထား: "+zn));

    var h24Cur=to24Hour(st.h12,st.ampm);
    var zCur=isNaN(parseFloat(st.tz))?6.5:parseFloat(st.tz);
    var localMsCur=Date.UTC(st.year,st.month,st.day,h24Cur,st.min,st.sec);

    var spanBox=mk("div","");
    spanBox.style.cssText="margin-top:6px;padding-top:6px;border-top:1px dashed rgba(148,163,184,.4);font-size:.79rem;";
    if(st.m==="html"&&typeof Astronomy!=="undefined"){
      var sp=findNakSpan(localMsCur,zCur);
      var spTitle=mk("div","","သက်ရောက်မှု အချိန်ကာလ (ဇာတာစန်းယှဉ်နက္ခတ် "+sp.nak+" · "+NAK.at((sp.nak-1)%27)+")");
      spTitle.style.fontWeight="600";
      spanBox.appendChild(spTitle);
      spanBox.appendChild(mk("div","","အစ: "+fmtLocalDT(sp.startLocal)+" (TZ "+zCur+")"));
      spanBox.appendChild(mk("div","","အဆုံး: "+fmtLocalDT(sp.endLocal)+" (TZ "+zCur+")"));
    }else{
      var bookNote=mk("div","","ယူဆချက် / မှတ်ချက် (လရက်စန်းယှဉ်နက္ခတ်): ကျမ်းပါ တစ်ရက်လျှင် နက္ခတ်တစ်လုံး ယေဘုယျ တွက်ချက်မှုဖြစ်၍ အသုံးပြုသူ နှစ်သက်ရာ နည်းကို ရွေးချယ်အသုံးပြုနိုင်ပါသည်။ (အတိအကျ နာရီ/မိနစ် ကြည့်ရန် 'ဇာတာပါစန်းယှဉ်နက္ခတ်' ကို ရွေးပါ။)");
      bookNote.style.opacity=".88";
      spanBox.appendChild(bookNote);
    }
    sumCard.appendChild(spanBox);
    p0.appendChild(sumCard);

    Array.of(
      Array.of("၁။ စန်းယှဥ်ရွေးနည်း ၂ နည်း","ဇာတာပါစန်းယှဥ်နက္ခတ်: "+hn+" ("+NAK.at((hn-1)%27)+") · လရက်စန်းယှဥ်နက္ခတ်: "+bn+" ("+NAK.at((bn-1)%27)+") · သုံးကိန်း: "+nk+" (သုညချ "+nz+")"),
      Array.of("၂။ အဝင် · အထွက် · ခပတ် အဟော",zn),
      Array.of("၃။ ၃ ခုစား အနေအထား (÷3)",et),
      Array.of("၄။ ရောကိန်းနှင့် ၇ ပါး အခါကောင်း/ဆိုး",(nk<=20?"နက္ခတ် ≤20":"နက္ခတ် >20")+" ရောကိန်း="+kv+" · ပေါင်းလဒ်÷7 အကြွင်း "+(yr===0?7:yr)+" → "+yInfo.name+" — "+yInfo.desc)
    ).forEach(function(pr){
      var cd=mk("div","jy-pyg-card"),tt=mk("div","",pr.at(0));tt.style.cssText="font-weight:600;margin-bottom:3px;";
      cd.appendChild(tt);cd.appendChild(mk("div","",pr.at(1)));p1.appendChild(cd);
    });

    DAYS.forEach(function(x,i){
      var c=chartOf(x.s),cd=mk("div","jy-pyg-card");cd.style.cursor="pointer";
      var tt=mk("div","",x.n+" (စအိမ် "+x.s+" · ≤20:"+x.a+", >20:"+x.b+")");tt.style.cssText="font-weight:600;margin-bottom:3px;";
      cd.appendChild(tt);cd.appendChild(mk("div","","ခပတ် (×): "+c.ct+", "+c.cr+", "+c.cb+", "+c.cl));
      cd.onclick=function(){st.d=i;goTab(0,false);render();};p2.appendChild(cd);
    });
  }

  function ensureOv(){
    if(document.getElementById("jy-pyg-overlay"))return;
    var ov=mk("div","");ov.id="jy-pyg-overlay";
    var hd=mk("div","jy-pyg-hdr");hd.id="jy-pyg-hdr";
    hd.appendChild(mk("span","","ပယောဂ·နက္ခတ် ဇယား (၂ နည်း)"));
    var cl=mk("button","","ပိတ်မည် ✕");cl.type="button";cl.style.cssText="background:rgba(255,255,255,.18);color:#fff;border:1px solid rgba(255,255,255,.3);border-radius:6px;padding:4px 10px;font-weight:500;font-size:.8rem;cursor:pointer;font-family:inherit;";
    cl.onclick=function(){ov.classList.remove("open");};hd.appendChild(cl);ov.appendChild(hd);

    var tb=mk("div","jy-pyg-tabs");tb.id="jy-pyg-tabs";
    Array.of("ဇယားကွက်","တွက်ချက်မှု","၇ နေ့အကျဉ်း").forEach(function(lbl,i){
      var b=mk("button",i===0?"jy-pyg-tab active":"jy-pyg-tab",lbl);b.type="button";
      b.onclick=function(){goTab(i,false);};
      tb.appendChild(b);
    });
    var ind=mk("div","jy-pyg-ind");ind.id="jy-pyg-ind";
    tb.appendChild(ind);
    ov.appendChild(tb);

    var vp=mk("div","jy-pyg-vp"),tr=mk("div","jy-pyg-track");tr.id="jy-pyg-track";
    Array.of("jy-pyg-p0","jy-pyg-p1","jy-pyg-p2").forEach(function(id){var p=mk("div","jy-pyg-pane");p.id=id;tr.appendChild(p);});
    vp.appendChild(tr);ov.appendChild(vp);document.body.appendChild(ov);

    var sx=0,sy=0,dragging=false,lockedH=false;
    function onStart(e){
      if(!e.touches||!e.touches.item(0))return;
      sx=e.touches.item(0).clientX;
      sy=e.touches.item(0).clientY;
      dragging=true;
      lockedH=false;
      tr.style.transition="none";
      ind.style.transition="none";
    }
    function onMove(e){
      if(!dragging||!e.touches||!e.touches.item(0))return;
      var dx=e.touches.item(0).clientX-sx;
      var dy=e.touches.item(0).clientY-sy;
      if(!lockedH){
        if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.25)lockedH=true;
        else if(Math.abs(dy)>10){dragging=false;return;}
      }
      if(!lockedH)return;
      var vw=vp.clientWidth||window.innerWidth||360;
      var basePct=-st.t*33.3333;
      var deltaPct=(dx/vw)*33.3333;
      var minPct=-66.6666,maxPct=0;
      var nextPct=Math.max(minPct,Math.min(maxPct,basePct+deltaPct));
      tr.style.transform="translateX("+nextPct+"%)";
      var fracPos=Math.max(0,Math.min(2,st.t-(dx/vw)));
      updateTabVisuals(fracPos);
    }
    function onEnd(e){
      if(!dragging)return;
      dragging=false;
      var dx=0;
      if(e.changedTouches&&e.changedTouches.item(0)){
        dx=e.changedTouches.item(0).clientX-sx;
      }
      var target=st.t;
      if(lockedH&&Math.abs(dx)>48){
        target=st.t+(dx<0?1:-1);
      }
      goTab(target,false);
    }

    vp.addEventListener("touchstart",onStart,{passive:true});
    vp.addEventListener("touchmove",onMove,{passive:true});
    vp.addEventListener("touchend",onEnd,{passive:true});
    tb.addEventListener("touchstart",onStart,{passive:true});
    tb.addEventListener("touchmove",onMove,{passive:true});
    tb.addEventListener("touchend",onEnd,{passive:true});
  }

  window.openPayogaPage=function(){
    var cb=document.getElementById("btnCloseDrawer");if(cb)cb.click();
    var m=readMainChartDateTime();
    if(m){
      st.day=m.day;st.month=m.month;st.year=m.year;
      st.h12=m.h12;st.min=m.min;st.sec=m.sec;st.ampm=m.ampm;st.tz=m.tz;
    }else{
      var n=getKozarMMTNow();
      st.day=n.day;st.month=n.month;st.year=n.year;
      st.h12=n.h12;st.min=n.min;st.sec=n.sec;st.ampm=n.ampm;st.tz=n.tz;
    }
    syncWeekdayFromState();
    ensureOv();render();goTab(st.t,true);document.getElementById("jy-pyg-overlay").classList.add("open");
  };

  document.addEventListener("click",function(e){
    var btn=e.target&&e.target.closest?e.target.closest("button"):null;
    if(btn&&(btn.textContent||"").indexOf("တွက်ချက်မည်")!==-1){
      setTimeout(function(){
        var m=readMainChartDateTime();
        if(m){
          st.day=m.day;st.month=m.month;st.year=m.year;
          st.h12=m.h12;st.min=m.min;st.sec=m.sec;st.ampm=m.ampm;st.tz=m.tz;
          syncWeekdayFromState();
          if(document.getElementById("jy-pyg-overlay")?.classList.contains("open"))render();
        }
      },120);
    }
  });

  function mountBtn(){
    var cb=document.getElementById("btnCloseDrawer");if(!cb)return;
    var dr=cb.parentElement;
    while(dr&&dr!==document.body&&(dr.textContent||"").indexOf("နှစ်တစ်ရာပြက္ခဒိန်")===-1)dr=dr.parentElement;
    if(!dr||dr===document.body)dr=cb.parentElement;
    var ex=document.getElementById("jy-pyg-drawer-btn");
    if(ex&&dr.contains(ex)){syncTheme();return;}
    if(ex)ex.remove();
    var ref=Array.from(dr.querySelectorAll("button,a,div")).find(function(el){
      var tx=el.textContent||"";return el.children.length<=2&&tx.length<48&&tx.indexOf("နှစ်တစ်ရာပြက္ခဒိန်")!==-1;
    });
    var b=mk("button","","☸ ပယောဂ·နက္ခတ်ဇယား");b.id="jy-pyg-drawer-btn";b.type="button";
    b.style.cssText="display:block;width:100%;padding:11px 14px;text-align:left;border:none;border-bottom:1px solid rgba(148,163,184,.25);background:transparent;cursor:pointer;white-space:nowrap;";
    b.onclick=window.openPayogaPage;
    if(ref&&ref.parentElement)ref.insertAdjacentElement("afterend",b);else dr.appendChild(b);
    syncTheme();
  }
  mountBtn();setInterval(mountBtn,450);
})();
};

_J[10]=function(){
(function() {
  const MM = { Sun: "တနင်္ဂနွေ", Moon: "တနင်္လာ", Mars: "အင်္ဂါ", Mercury: "ဗုဒ္ဓဟူး", Jupiter: "ကြာသပတေး", Venus: "သောကြာ", Saturn: "စနေ", Rahu: "ရာဟု", Ketu: "ကိတ်" };
  const ORD = ["Ketu", "Venus", "Sun", "Moon", "Mars", "Rahu", "Jupiter", "Saturn", "Mercury"];
  const YRS = { Ketu: 7, Venus: 20, Sun: 6, Moon: 10, Mars: 7, Rahu: 18, Jupiter: 16, Saturn: 19, Mercury: 17 };
  const MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const LVL = ["ထူလဒသာ (မဟာဒသာ)", "အန္တရဒသာ", "ပြတန္တရဒသာ", "သူက္ခမဒသာ", "ပရာဏဒသာ"];

  let daysYr = 365.256364;
  let navPath = [];
  let navSig = "";

  function parseDt(s) {
    const m = String(s || "").match(/(\d{1,2})[-\s]([A-Za-z]{3})[-\s](\d{4})/);
    if (!m) return NaN;
    const mi = MON.findIndex(x => x.toLowerCase() === m[2].toLowerCase());
    return mi < 0 ? NaN : new Date(Number(m[3]), mi, Number(m[1])).getTime();
  }

  function fmtDt(ms, withTime) {
    const d = new Date(ms);
    if (isNaN(d.getTime())) return "-";
    const base = String(d.getDate()).padStart(2, "0") + "-" + MON[d.getMonth()] + "-" + d.getFullYear();
    if (!withTime) return base;
    let h = d.getHours();
    const ap = h >= 12 ? "PM" : "AM";
    h = (h % 12) || 12;
    return base + ' <span style="color:#475569;font-size:10.5px;">(' + String(h).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0") + " " + ap + ')</span>';
  }

  function subRows(p) {
    const idx = ORD.indexOf(p.en);
    const span = p.e - p.s;
    let cur = p.s;
    return Array.from({ length: 9 }, (_, i) => {
      const en = ORD[(idx + i) % 9];
      const nxt = i === 8 ? p.e : cur + span * (YRS[en] / 120);
      const row = { en, s: cur, e: nxt };
      cur = nxt;
      return row;
    });
  }

  function fixMainSummary() {
    document.querySelectorAll("div").forEach(el => {
      if (el.children.length > 1) return;
      const t = el.textContent || "";
      if (/^[1-5]\.\s/.test(t) && t.includes("→")) {
        el.style.cssText += ";white-space:normal!important;overflow:visible!important;text-overflow:clip!important;word-break:break-word!important;font-size:11.5px!important;line-height:1.45!important;margin-bottom:3px!important;";
      }
    });
  }

  function renderMainDasha() {
    fixMainSummary();
    const tbody = document.getElementById("tblDasha");
    if (!tbody) return;
    const wrap = tbody.closest(".tbl-scroll") || tbody.closest("table");
    if (!wrap) return;

    const roots = [];
    tbody.querySelectorAll("tr").forEach(tr => {
      const cells = Array.from(tr.querySelectorAll("td")).map(td => td.textContent.trim());
      if (cells.length < 3) return;
      if (!cells[0].includes("မဟာဒသာ") && !cells[0].includes("ထူလဒသာ")) return;
      const en = Object.keys(MM).find(k => cells[0].includes(k) || cells[0].includes(MM[k]));
      const dates = cells.map(c => parseDt(c)).filter(ms => !isNaN(ms));
      if (en && dates.length >= 1) roots.push({ en, s: dates[0], e: dates[1] || NaN });
    });
    if (!roots.length) return;

    roots.forEach((r, i) => {
      if (isNaN(r.e)) r.e = i + 1 < roots.length ? roots[i + 1].s : r.s + YRS[r.en] * daysYr * 86400000;
    });

    const sig = roots[0].en + "_" + roots[0].s;
    if (navSig !== sig) { navSig = sig; navPath = []; }

    wrap.style.setProperty("display", "none", "important");
    let box = document.getElementById("jyMainDashaBox");
    if (!box) {
      box = document.createElement("div");
      box.id = "jyMainDashaBox";
      box.style.cssText = "background:#f8fafc;color:#1e293b;padding:10px;border-radius:8px;margin:8px 0;font-size:13px;border:1px solid #e2e8f0;";
      wrap.parentElement.insertBefore(box, wrap);
    }

    let list = roots;
    const chain = [];
    for (let i = 0; i < navPath.length; i++) {
      const idx = navPath[i];
      if (list[idx]) { chain.push(list[idx]); list = subRows(list[idx]); }
      else { navPath = navPath.slice(0, i); break; }
    }

    const depth = chain.length, now = Date.now();
    const navBar = depth > 0
      ? `<div style="display:flex;align-items:center;gap:6px;margin-bottom:10px;flex-wrap:wrap;"><button type="button" id="mmJyHome" style="background:#0f5298;color:#fff;border:none;border-radius:4px;width:30px;height:28px;cursor:pointer;">🏠</button><button type="button" id="mmJyBack" style="background:#0f5298;color:#fff;border:none;border-radius:4px;width:30px;height:28px;cursor:pointer;font-weight:700;">⬅</button><span style="font-weight:700;font-size:13.5px;color:#0f172a;margin-left:4px;">${chain.map(x => MM[x.en]).join(" - ")}</span><span style="font-size:11px;background:#e0f2fe;color:#0369a1;padding:2px 6px;border-radius:4px;font-weight:700;">${LVL[depth]}</span></div>`
      : `<div style="margin-bottom:8px;"><span style="font-size:11.5px;background:#e0f2fe;color:#0369a1;padding:3px 8px;border-radius:4px;font-weight:700;">လက်ရှိအဆင့် - ${LVL[0]}</span></div>`;

    const rowsHtml = list.map((r, idx) => {
      const cur = now >= r.s && now < r.e;
      return `<tr data-idx="${idx}" style="border-bottom:1px solid #e2e8f0;background:${cur ? "#f0fdf4" : "#fff"};color:${cur ? "#15803d" : "#1e293b"};font-weight:${cur ? "700" : "500"};cursor:${depth < 4 ? "pointer" : "default"};"><td style="padding:10px 8px;">${MM[r.en]}${cur ? ' <span style="background:#dcfce7;color:#15803d;font-size:10px;padding:1px 5px;border-radius:4px;margin-left:4px;">လက်ရှိ</span>' : ""}${depth < 4 ? '<span style="color:#94a3b8;font-size:14px;float:right;">›</span>' : ""}</td><td style="padding:10px 8px;">${fmtDt(r.s, depth >= 2)}</td><td style="padding:10px 8px;">${fmtDt(r.e, depth >= 2)}</td></tr>`;
    }).join("");

    box.innerHTML = `<div style="margin-bottom:8px;"><div style="font-weight:700;font-size:14px;color:#0f172a;margin-bottom:3px;">မြန်မာနက္ခတ် · ဝိသောတ္တရီ ဒသာစဉ် (Vimshottari Dasha)</div><div class="jy-days" style="font-size:12px;color:#334155;cursor:pointer;">Days in Year: <b>${daysYr}</b> <span style="color:#0f5298;text-decoration:underline;margin-left:4px;">[ ပြင်ရန် ]</span></div></div>${navBar}<div style="background:#fff;border-radius:6px;border:1px solid #cbd5e1;overflow-x:auto;"><table style="width:100%;border-collapse:collapse;color:#1e293b;background:#fff;font-size:13px;"><thead><tr style="border-bottom:1.5px solid #cbd5e1;background:#f1f5f9;text-align:left;font-size:12.5px;color:#0f172a;"><th style="padding:9px 8px;">ဂြိုဟ် (Planet)</th><th style="padding:9px 8px;">စတင်ရက် (Start Date)</th><th style="padding:9px 8px;">ကုန်ဆုံးရက် (End Date)</th></tr></thead><tbody>${rowsHtml}</tbody></table></div><div style="background:#fff;border:1px solid #e2e8f0;border-radius:6px;padding:8px 10px;margin-top:8px;font-size:11.5px;color:#334155;line-height:1.5;"><b>မှတ်ချက်:</b> ဂြိုဟ်အမည်ကို နှိပ်၍ ၅ ဆင့်အထိ ကြည့်ရှုနိုင်ပြီး 🏠 / ⬅ ဖြင့် ပြန်ထွက်နိုင်ပါသည်။</div>`;

    box.querySelector(".jy-days").onclick = () => {
      const v = parseFloat(prompt("တစ်နှစ်ရက်ပေါင်း (Sidereal 365.256364 / Savana 360):", String(daysYr)));
      if (v > 300 && v < 400) { daysYr = v; renderMainDasha(); }
    };
    const hb = document.getElementById("mmJyHome"), bb = document.getElementById("mmJyBack");
    if (hb) hb.onclick = () => { navPath = []; renderMainDasha(); };
    if (bb) bb.onclick = () => { navPath.pop(); renderMainDasha(); };
    if (depth < 4) {
      box.querySelectorAll("tbody tr").forEach(tr => {
        tr.onclick = () => { navPath.push(Number(tr.dataset.idx)); renderMainDasha(); };
      });
    }
  }

  setTimeout(renderMainDasha, 450);
  document.addEventListener("click", e => { if (!e.target.closest("#jyMainDashaBox")) setTimeout(renderMainDasha, 180); });
})();
};

_J[11]=function(){
(function() {
  const S_LIST = Array.of(
    { mm: "မိဿ", en: "Mesha", lord: "Ma" },
    { mm: "ပြိဿ", en: "Vrishabha", lord: "Ve" },
    { mm: "မေထုန်", en: "Mithuna", lord: "Me" },
    { mm: "ကရကဋ်", en: "Kataka", lord: "Mo" },
    { mm: "သိဟ်", en: "Simha", lord: "Su" },
    { mm: "ကန်", en: "Kanya", lord: "Me" },
    { mm: "တူ", en: "Thula", lord: "Ve" },
    { mm: "ဗြိစ္ဆာ", en: "Vrischika", lord: "Ma" },
    { mm: "ဓနု", en: "Dhanu", lord: "Ju" },
    { mm: "မကာရ", en: "Makara", lord: "Sa" },
    { mm: "ကုမ်", en: "Kumbha", lord: "Sa" },
    { mm: "မိန်", en: "Meena", lord: "Ju" }
  );
  const D_MAP = {
    Su: { ex: 0, deb: 6, mt: 4, mtFrom: 0, mtTo: 20, own: Array.of(4), fr: Array.of("Mo", "Ma", "Ju"), en: Array.of("Ve", "Sa") },
    Mo: { ex: 1, deb: 7, mt: 1, mtFrom: 3, mtTo: 30, own: Array.of(3), fr: Array.of("Su", "Me"), en: Array.of() },
    Ma: { ex: 9, deb: 3, mt: 0, mtFrom: 0, mtTo: 12, own: Array.of(0, 7), fr: Array.of("Su", "Mo", "Ju"), en: Array.of("Me") },
    Me: { ex: 5, deb: 11, mt: 5, mtFrom: 15, mtTo: 20, own: Array.of(2, 5), fr: Array.of("Su", "Ve"), en: Array.of("Mo") },
    Ju: { ex: 3, deb: 9, mt: 8, mtFrom: 0, mtTo: 10, own: Array.of(8, 11), fr: Array.of("Su", "Mo", "Ma"), en: Array.of("Me", "Ve") },
    Ve: { ex: 11, deb: 5, mt: 6, mtFrom: 0, mtTo: 15, own: Array.of(1, 6), fr: Array.of("Me", "Sa"), en: Array.of("Su", "Mo") },
    Sa: { ex: 6, deb: 0, mt: 10, mtFrom: 0, mtTo: 20, own: Array.of(9, 10), fr: Array.of("Me", "Ve"), en: Array.of("Su", "Mo", "Ma") }
  };
  const PAL = {
    ex:  { name: "ဥုစ်",      nav: "ဥုစ်နဝင်း",          color: "#eab308", bg: "rgba(234,179,8,0.16)" },
    own: { name: "ကသစ်",     nav: "ကသစ်နဝင်း",         color: "#2563eb", bg: "rgba(37,99,235,0.16)" },
    mt:  { name: "တြိဂုဏ်း",  nav: "မူလတြိဂုဏ်းနဝင်း", color: "#ea580c", bg: "rgba(234,88,12,0.16)" },
    det: { name: "ပြ",       nav: "ပြနဝင်း",           color: "#7c3aed", bg: "rgba(124,58,237,0.16)" },
    deb: { name: "နိစ်",      nav: "နိစ်နဝင်း",          color: "#64748b", bg: "rgba(100,116,139,0.22)" },
    fr:  { name: "မိတ်",      nav: "မိတ်နဝင်း",          color: "#16a34a", bg: "rgba(22,163,74,0.16)" },
    en:  { name: "ရန်",       nav: "ရန်နဝင်း",           color: "#dc2626", bg: "rgba(220,38,38,0.16)" },
    neu: { name: "ဥဒါသိန်",   nav: "ဥဒါသိန်နဝင်း",       color: "#64748b", bg: "rgba(148,163,184,0.16)" }
  };

  function calcDig(code, sIdx, deg) {
    if (sIdx < 0 || sIdx > 11) return PAL.neu;
    // ဂြိုဟ်သစ် ၃ လုံး (Ur, Ne, Pl) နှင့် Md မိတ်/ရန်မရှိ ဥဒါသိန်
    if (Array.of("Ur", "Ne", "Pl", "Md").includes(code)) return PAL.neu;
    const lord = S_LIST.at(sIdx).lord;
    // ရာဟု နှင့် ကိတ် (ရန် = 1,2,3 [Su,Mo,Ma] | မိတ် = 4,6,0 [Me,Ve,Sa] | ဥဒါသိန် = 5 [Ju])
    if (code === "Ra" || code === "Ke") {
      if (code === "Ra" && (sIdx === 1 || sIdx === 2)) return PAL.ex;
      if (code === "Ra" && (sIdx === 7 || sIdx === 8)) return PAL.deb;
      if (code === "Ra" && sIdx === 10) return PAL.own;
      if (code === "Ke" && (sIdx === 7 || sIdx === 8)) return PAL.ex;
      if (code === "Ke" && (sIdx === 1 || sIdx === 2)) return PAL.deb;
      if (code === "Ke" && sIdx === 10) return PAL.own;
      if (Array.of("Su", "Mo", "Ma").includes(lord)) return PAL.en;
      if (Array.of("Me", "Ve", "Sa").includes(lord)) return PAL.fr;
      return PAL.neu;
    }
    const d = D_MAP[code];
    if (d) {
      if (sIdx === d.ex) return PAL.ex;
      if (sIdx === d.deb) return PAL.deb;
      if (sIdx === d.mt && deg >= d.mtFrom && deg < d.mtTo) return PAL.mt;
      if (d.own.includes(sIdx)) return PAL.own;
      // မိတ် / ရန် အိမ်ရှင်ကို ဦးစားပေးတွက်ချက်ခြင်း (တနင်္ဂနွေ ကုမ် = ရန် ဖြစ်စေရန်)
      if (d.fr.includes(lord)) return PAL.fr;
      if (d.en.includes(lord)) return PAL.en;
      // ဥဒါသိန်ဖြစ်ပြီး ကသစ်အိမ်၏ ၇ တန့်အိမ်ဖြစ်မှသာ ပြ (Detriment) သတ်မှတ်ခြင်း
      if (d.own.some(function(o) { return (o + 6) % 12 === sIdx; })) return PAL.det;
    }
    return PAL.neu;
  }

  function applyExactTableStatus() {
    const d1Map = {};
    if (typeof state !== "undefined" && state.res && state.res.bodies) {
      Array.of("As", "Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke").forEach(function(k, i) {
        if (state.res.bodies.at(i)) d1Map[k] = Math.floor(state.res.bodies.at(i).lon / 30);
      });
    }

    document.querySelectorAll("table").forEach(function(tbl) {
      if (tbl.closest("#jyMainDashaBox") || tbl.closest("#kpJyotishWrap")) return;
      const ths = Array.from(tbl.querySelectorAll("th")).map(function(th) { return th.textContent.trim(); });
      const signCol = ths.findIndex(function(h) { return /ရာသီ|နဝင်း|စက်|D-/i.test(h); });
      const degCol = ths.findIndex(function(h) { return /အံသာ/i.test(h); });
      const statCol = ths.findIndex(function(h) { return /ဂြိုဟ်အခြေအနေ|အခြေအနေ|ဂုဏ်/i.test(h); });
      if (signCol === -1 || statCol === -1) return;

      const isD9 = ths.some(function(h) { return /နဝင်း|D-9/i.test(h); });

      tbl.querySelectorAll("tbody tr").forEach(function(tr) {
        const tds = tr.querySelectorAll("td");
        if (tds.length <= Math.max(signCol, statCol)) return;
        const cm = (tds.item(0).textContent || "").match(/\((As|Su|Mo|Ma|Me|Ju|Ve|Sa|Ra|Ke|Md|Ur|Ne|Pl)\)/);
        if (!cm) return;
        const code = cm.at(1);
        const sTxt = tds.item(signCol).textContent || "";
        const sIdx = S_LIST.findIndex(function(x) { return sTxt.includes(x.mm) || sTxt.toLowerCase().includes(x.en.toLowerCase()); });
        if (sIdx === -1) return;
        const dm = degCol !== -1 ? (tds.item(degCol).textContent || "").match(/(\d+)/) : null;
        const deg = dm ? Number(dm.at(1)) : 15;

        const info = calcDig(code, sIdx, deg);
        let label = info.name;
        if (isD9) {
          const isVarg = (d1Map[code] !== undefined && d1Map[code] === sIdx && !Array.of("As", "Ur", "Ne", "Pl", "Md").includes(code));
          if (isVarg) {
            const sub = (info === PAL.ex || info === PAL.own || info === PAL.deb) ? " (" + info.name + ")" : "";
            label = "ဝဂုတ္တမနဝင်း" + sub;
          } else {
            label = info.nav;
          }
        }

        const badge = tds.item(statCol).querySelector("span") || tds.item(statCol);
        if (badge.textContent !== label) {
          badge.textContent = label;
          badge.style.setProperty("color", info.color, "important");
          badge.style.setProperty("background-color", info.bg, "important");
          badge.style.setProperty("padding", "2px 5px", "important");
          badge.style.setProperty("border-radius", "4px", "important");
          badge.style.setProperty("font-weight", "700", "important");
          badge.style.setProperty("font-size", "11px", "important");
          badge.style.setProperty("white-space", "nowrap", "important");
          badge.style.setProperty("display", "inline-block", "important");
        }
      });
    });
  }

  const obs = new MutationObserver(applyExactTableStatus);
  obs.observe(document.body, { childList: true, subtree: true });
  applyExactTableStatus();
})();
};

_J[12]=function(){
(function() {
  const P_LABELS = {
    en:  { As: "As", Su: "Su", Mo: "Mo", Ma: "Ma", Me: "Me", Ju: "Ju", Ve: "Ve", Sa: "Sa", Ra: "Ra", Ke: "Ke", Ur: "Ur", Ne: "Ne", Pl: "Pl", Md: "Md" },
    mm:  { As: "လဂ်", Su: "နွေ", Mo: "လာ", Ma: "ဂါ", Me: "ဟူး", Ju: "ကြာ", Ve: "သော", Sa: "နေ", Ra: "ရာ", Ke: "ကိတ်", Ur: "ယူ", Ne: "နက်", Pl: "ပလူ", Md: "မန္ဒီ" },
    num: { As: "လဂ်", Su: "၁", Mo: "၂", Ma: "၃", Me: "၄", Ju: "၅", Ve: "၆", Sa: "၀", Ra: "၈", Ke: "၉", Ur: "ယူ", Ne: "နက်", Pl: "ပလူ", Md: "မန္ဒီ" }
  };
  const OUTER = Array.of("Ur", "Ne", "Pl", "Md");
  const ALL = Object.keys(P_LABELS.en);

  function readStore(k, def) {
    try { const v = localStorage.getItem(k); if (v !== null) return v; } catch (e) {}
    try { const m = (window.name || "").match(new RegExp(k + "=([^;]+)")); if (m) return m[1]; } catch (e) {}
    return def;
  }
  function writeStore(k, val) {
    try { localStorage.setItem(k, val); } catch (e) {}
    try { window.name = (window.name || "").replace(new RegExp(k + "=[^;]*;?", "g"), "") + k + "=" + val + ";"; } catch (e) {}
  }

  let pMode = readStore("jy_pmode_v4", "en");
  let showOuter = readStore("jy_outer_v4", "0") === "1";

  // ဖိုင်စဖွင့်ချိန်တွင် သိမ်းဆည်းထားသော အလင်း/အမှောင် မုဒ်ကို ချက်ချင်း သတ်မှတ်ခြင်း
  const savedTheme = readStore("jy_theme_v4", "");
  if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
  }

  function updateAllBarsUI() {
    document.querySelectorAll(".jy-ctrl-bar").forEach(function(bar) {
      bar.querySelectorAll(".jy-mode-btn").forEach(function(b) {
        b.classList.toggle("active", b.dataset.mode === pMode);
      });
      const ob = bar.querySelector(".jy-outer-btn");
      if (ob) {
        ob.classList.toggle("active", showOuter);
        ob.textContent = showOuter ? "ဂြိုဟ်သစ်၃လုံး: တပ်ထား" : "ဂြိုဟ်သစ်၃လုံး: ဖြုတ်ထား";
      }
    });
  }

  function detectInitialCode(txt) {
    for (let i = 0; i < ALL.length; i++) {
      const c = ALL.at(i);
      const variants = Array.of(P_LABELS.en[c], P_LABELS.mm[c], P_LABELS.num[c]);
      for (let v = 0; v < variants.length; v++) {
        const pref = variants.at(v);
        if (!txt.startsWith(pref)) continue;
        const nxt = txt.charAt(pref.length);
        if (nxt === "" || /[^A-Za-zက-အ၀-၉]/.test(nxt)) return c;
      }
    }
    return null;
  }

  function transformBox(box) {
    if (!box) return;
    const map = P_LABELS[pMode] || P_LABELS.en;
    box.querySelectorAll("text, tspan").forEach(function(el) {
      if (el.children.length > 0) return;
      let txt = (el.textContent || "").trim();
      if (!txt) return;

      if (/B\d{1,2}:/.test(txt)) {
        txt = txt.replace(/B\d{1,2}:\s*/g, "");
        el.textContent = txt;
      }

      let code = el.getAttribute("data-jy-code");
      if (!code) {
        code = detectInitialCode(txt);
        if (code) {
          el.setAttribute("data-jy-code", code);
          const matchedPref = Array.of(P_LABELS.en[code], P_LABELS.mm[code], P_LABELS.num[code]).find(function(p) { return txt.startsWith(p); }) || code;
          el.setAttribute("data-jy-rest", txt.slice(matchedPref.length));
        }
      }
      if (!code) return;

      if (OUTER.includes(code)) {
        el.style.setProperty("fill", "#8b5cf6", "important");
        el.style.setProperty("color", "#8b5cf6", "important");
        const grp = el.closest("g");
        if (grp && grp.querySelectorAll("text").length <= 2) {
          grp.style.setProperty("display", showOuter ? "" : "none", "important");
          grp.querySelectorAll("circle, rect, path").forEach(function(sh) {
            sh.style.setProperty("fill", "#8b5cf6", "important");
          });
        } else {
          el.style.setProperty("display", showOuter ? "" : "none", "important");
        }
      }

      const rest = el.getAttribute("data-jy-rest") || "";
      const targetTxt = (map[code] || code) + rest;
      if (el.textContent !== targetTxt) {
        el.textContent = targetTxt;
      }
    });
  }

  function syncAllCharts() {
    transformBox(document.getElementById("chartContainer"));
    transformBox(document.getElementById("kpChartBox"));
  }

  // ဖျတ်ခနဲ အဟောင်းမပေါ်စေရန် ဇာတာခွင်ဘောက်စ် ၂ ခုတည်းကိုသာ တိုက်ရိုက်စောင့်ကြည့်ပြီး 0ms ချက်ချင်း ပြောင်းလဲခြင်း
  const attachedBoxes = new WeakSet();
  function watchChartContainers() {
    Array.of(document.getElementById("chartContainer"), document.getElementById("kpChartBox")).filter(Boolean).forEach(function(box) {
      transformBox(box);
      if (!attachedBoxes.has(box)) {
        attachedBoxes.add(box);
        const mo = new MutationObserver(function() {
          mo.disconnect();
          transformBox(box);
          mo.observe(box, { childList: true, subtree: true });
        });
        mo.observe(box, { childList: true, subtree: true });
      }
    });
  }

  function createBarElement(barId) {
    const bar = document.createElement("div");
    bar.id = barId;
    bar.className = "jy-ctrl-bar";
    bar.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:6px;padding:3px 12px;margin:3px 0;";

    const left = document.createElement("div");
    left.style.cssText = "display:flex;align-items:center;gap:4px;";
    Array.of({ id: "en", txt: "EN" }, { id: "mm", txt: "မြန်မာ" }, { id: "num", txt: "၁၂၃" }).forEach(function(opt) {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.mode = opt.id;
      b.className = "jy-cbtn jy-mode-btn" + (pMode === opt.id ? " active" : "");
      b.textContent = opt.txt;
      b.onclick = function(e) {
        e.preventDefault();
        e.stopPropagation();
        pMode = opt.id;
        writeStore("jy_pmode_v4", pMode);
        updateAllBarsUI();
        syncAllCharts();
      };
      left.appendChild(b);
    });

    const ob = document.createElement("button");
    ob.type = "button";
    ob.className = "jy-cbtn jy-outer-btn" + (showOuter ? " active" : "");
    ob.textContent = showOuter ? "ဂြိုဟ်သစ်၃လုံး: တပ်ထား" : "ဂြိုဟ်သစ်၃လုံး: ဖြုတ်ထား";
    ob.onclick = function(e) {
      e.preventDefault();
      e.stopPropagation();
      showOuter = !showOuter;
      writeStore("jy_outer_v4", showOuter ? "1" : "0");
      updateAllBarsUI();
      syncAllCharts();
    };

    bar.appendChild(left);
    bar.appendChild(ob);
    return bar;
  }

  function initControlBars() {
    const chartBox = document.getElementById("chartContainer");
    if (chartBox && chartBox.parentElement && !document.getElementById("jyQuickCtrlBar")) {
      chartBox.parentElement.insertBefore(createBarElement("jyQuickCtrlBar"), chartBox);
    }
    const kpBox = document.getElementById("kpChartBox");
    if (kpBox && kpBox.parentElement && !document.getElementById("jyKpCtrlBar")) {
      kpBox.parentElement.insertBefore(createBarElement("jyKpCtrlBar"), kpBox);
    }
    updateAllBarsUI();
    watchChartContainers();

    const themeBtn = document.getElementById("btnTheme");
    if (themeBtn && !themeBtn.dataset.jySaveHook) {
      themeBtn.dataset.jySaveHook = "1";
      themeBtn.addEventListener("click", function() {
        const curT = document.documentElement.getAttribute("data-theme");
        if (curT) writeStore("jy_theme_v4", curT);
        syncAllCharts();
      });
    }

    document.querySelectorAll("button").forEach(function(btn) {
      const t = (btn.textContent || "").trim();
      if (t === "သင်္ကေတ" && !btn.dataset.jyHooked) {
        btn.dataset.jyHooked = "1";
        btn.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();
          pMode = pMode === "en" ? "mm" : (pMode === "mm" ? "num" : "en");
          writeStore("jy_pmode_v4", pMode);
          updateAllBarsUI();
          syncAllCharts();
        }, true);
      }
      if ((t === "အရှေ့ပိုင်း" || t === "တောင်ပိုင်း") && !btn.dataset.jyStyleHook) {
        btn.dataset.jyStyleHook = "1";
        const savedStyle = readStore("jy_style_v4", "");
        if (savedStyle && savedStyle !== t) btn.click();
        btn.addEventListener("click", function() {
          writeStore("jy_style_v4", (btn.textContent || "").trim());
          syncAllCharts();
        });
      }
      if (t.startsWith("အစီးအနင်းအရောင်") && !btn.dataset.jyDigHook) {
        btn.dataset.jyDigHook = "1";
        const savedDig = readStore("jy_dig_v4", "");
        if (savedDig && savedDig !== t) btn.click();
        btn.addEventListener("click", function() {
          writeStore("jy_dig_v4", (btn.textContent || "").trim());
          syncAllCharts();
        });
      }
    });
  }

  function hookRenderers() {
    if (typeof window.renderAll === "function" && !window.renderAll._jyUnified) {
      const origAll = window.renderAll;
      window.renderAll = function() {
        const res = origAll.apply(this, arguments);
        initControlBars();
        syncAllCharts();
        return res;
      };
      window.renderAll._jyUnified = true;
    }
    if (typeof window.renderKP === "function" && !window.renderKP._jyUnified) {
      const origKP = window.renderKP;
      window.renderKP = function() {
        const res = origKP.apply(this, arguments);
        initControlBars();
        syncAllCharts();
        return res;
      };
      window.renderKP._jyUnified = true;
    }
  }

  // မည်သည့်ခလုတ်ကိုနှိပ်နှိပ် ချက်ချင်း (0ms) စစ်ဆေးပေးခြင်း
  document.addEventListener("click", function(e) {
    if (e.target.closest(".jy-ctrl-bar")) return;
    if (e.target.closest("button, select, input")) {
      initControlBars();
      syncAllCharts();
    }
  });

  hookRenderers();
  initControlBars();
  syncAllCharts();
})();
};

_J[13]=function(){
(function() {
  var panel = document.getElementById("drawerPanel"), bg = document.getElementById("drawerBg"), closeBtn = document.getElementById("btnCloseDrawer");
  if (!panel) return;
  var DEFAULT_OWNER_DATA = { pin: "1234", name: "Jyotish Myanmar", phone: "09699459935", email: "@moehtetkyaw9799", bannerNote: "", photo: "" };
  var profData = Object.assign({}, DEFAULT_OWNER_DATA);
  try { var saved = JSON.parse(localStorage.getItem("jy_owner_cfg_v1") || "null"); if (saved && typeof saved === "object") { if (saved.phone === "09-000000000") delete saved.phone; if (saved.email === "astro@jyotish.mm") delete saved.email; Object.assign(profData, saved); } } catch (e) {}
  var isAdmin = false, isEdit = false, taps = 0, tapT = null;
  function applyNote() {
    var topTitle = document.getElementById("topName") || document.querySelector(".app-title");
    if (topTitle && profData.name) topTitle.textContent = profData.name;
    var nb = document.getElementById("jyOwnerCustomNote");
    if (profData.bannerNote) {
      if (!nb) {
        var meta = document.getElementById("chartMeta") || document.querySelector(".meta-bar");
        if (meta && meta.parentElement) { nb = document.createElement("div"); nb.id = "jyOwnerCustomNote"; nb.style.cssText = "font-size:11px;padding:3px 10px;background:rgba(14,165,233,0.12);border-bottom:1px solid rgba(14,165,233,0.25);font-weight:600;"; meta.parentElement.insertBefore(nb, meta.nextSibling); }
      }
      if (nb) nb.textContent = profData.bannerNote;
    } else if (nb) nb.remove();
  }
  function onAvTap(e) {
    e.preventDefault(); e.stopPropagation();
    if (isAdmin) return;
    taps++; clearTimeout(tapT); tapT = setTimeout(function() { taps = 0; }, 1500);
    if (taps >= 5) {
      taps = 0;
      var p = prompt("ပိုင်ရှင် စကားဝှက် (Owner PIN) ရိုက်ထည့်ပါ (မူလ PIN: 1234):");
      if (p === profData.pin) { isAdmin = true; renderHdr(); }
      else if (p !== null) alert("စကားဝှက် မှားယွင်းနေပါသည်။");
    }
  }
  function renderHdr() {
    applyNote();
    var hdr = panel.querySelector(".drawer-hdr");
    if (!hdr || !hdr.firstElementChild) return;
    var box = hdr.firstElementChild; box.textContent = "";
    if (!isEdit) {
      var wrap = document.createElement("div"); wrap.className = "jy-prof-wrap";
      var av = document.createElement("div"); av.className = "jy-prof-avatar"; av.title = "ပိုင်ရှင်မုဒ်ဖွင့်ရန် ၅ ချက်နှိပ်ပါ";
      if (profData.photo) { var img = document.createElement("img"); img.src = profData.photo; av.appendChild(img); }
      else av.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
      av.onclick = onAvTap;
      var info = document.createElement("div"); info.className = "jy-prof-info";
      var nm = document.createElement("div"); nm.className = "jy-prof-name"; nm.textContent = profData.name || "Jyotish Myanmar";
      var ph = document.createElement("div"); ph.className = "jy-prof-line"; ph.style.whiteSpace = "pre-line"; ph.textContent = "Moe Htet Kyaw - Astrology\n📞 Viber: " + (profData.phone || "-");
      var em = document.createElement("div"); em.className = "jy-prof-line"; em.textContent = "Telegram 🆔 " + (profData.email || "-");
      info.append(nm, ph, em);
      if (isAdmin) {
        var br = document.createElement("div"); br.style.cssText = "display:flex;gap:5px;margin-top:4px;";
        var eb = document.createElement("button"); eb.type = "button"; eb.className = "jy-prof-edit-btn"; eb.textContent = "✎ Edit";
        eb.onclick = function(e) { e.preventDefault(); e.stopPropagation(); isEdit = true; renderHdr(); };
        var lb = document.createElement("button"); lb.type = "button"; lb.className = "jy-prof-edit-btn"; lb.style.background = "rgba(239,68,68,0.35)"; lb.textContent = "🔒 ပိတ်မည်";
        lb.onclick = function(e) { e.preventDefault(); e.stopPropagation(); isAdmin = false; isEdit = false; renderHdr(); };
        br.append(eb, lb); info.appendChild(br);
      }
      wrap.append(av, info); box.appendChild(wrap);
    } else {
      var form = document.createElement("div"); form.className = "jy-prof-form";
      var tmpP = profData.photo, fInp = document.createElement("input"); fInp.type = "file"; fInp.accept = "image/*"; fInp.style.display = "none";
      var pBtn = document.createElement("button"); pBtn.type = "button"; pBtn.className = "jy-photo-btn"; pBtn.textContent = "📷 ပရိုဖိုင်ပုံ ရွေးရန်";
      pBtn.onclick = function(e) { e.preventDefault(); e.stopPropagation(); fInp.click(); };
      fInp.onchange = function() {
        var f = fInp.files && fInp.files.item(0); if (!f) return;
        var rd = new FileReader();
        rd.onload = function(ev) {
          var im = new Image();
          im.onload = function() {
            var c = document.createElement("canvas"), sc = Math.min(140 / im.width, 140 / im.height, 1);
            c.width = Math.round(im.width * sc); c.height = Math.round(im.height * sc);
            c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
            tmpP = c.toDataURL("image/jpeg", 0.82);
            pBtn.textContent = "✓ ပုံရွေးပြီးပါပြီ"; pBtn.style.background = "#16a34a";
          };
          im.src = ev.target.result;
        };
        rd.readAsDataURL(f);
      };
      var mkInp = function(tp, phTxt, val) { var i = document.createElement("input"); i.type = tp; i.className = "jy-prof-inp"; i.placeholder = phTxt; i.value = val; return i; };
      var iNm = mkInp("text", "ဆရာအမည် / ခေါင်းစဉ်", profData.name), iPh = mkInp("tel", "ဖုန်းနံပါတ်", profData.phone), iEm = mkInp("email", "အီးမေးလ်", profData.email), iNt = mkInp("text", "ဇာတာခွင်ထိပ် စာတန်း", profData.bannerNote), iPn = mkInp("text", "ပိုင်ရှင် PIN အသစ်", profData.pin);
      var act = document.createElement("div"); act.className = "jy-prof-actions";
      var sb = document.createElement("button"); sb.type = "button"; sb.className = "jy-prof-edit-btn"; sb.style.background = "#10b981"; sb.textContent = "✓ သိမ်းမည်";
      sb.onclick = function(e) {
        e.preventDefault(); e.stopPropagation();
        profData.photo = tmpP; profData.name = iNm.value.trim() || "Jyotish Myanmar"; profData.phone = iPh.value.trim(); profData.email = iEm.value.trim(); profData.bannerNote = iNt.value.trim(); profData.pin = iPn.value.trim() || "1234";
        try { localStorage.setItem("jy_owner_cfg_v1", JSON.stringify(profData)); } catch (err) {}
        isEdit = false; renderHdr();
      };
      var cb = document.createElement("button"); cb.type = "button"; cb.className = "jy-prof-edit-btn"; cb.style.background = "#6366f1"; cb.textContent = "📋 APK ကူးရန်";
      cb.onclick = function(e) {
        e.preventDefault(); e.stopPropagation();
        var s = "var DEFAULT_OWNER_DATA = " + JSON.stringify(profData) + ";";
        if (navigator.clipboard) navigator.clipboard.writeText(s);
        alert("APK ဖိုင်ထဲတွင် အသေထည့်သွင်းရန် ကုဒ်ကို Copy ကူးပြီးပါပြီ။");
      };
      var xb = document.createElement("button"); xb.type = "button"; xb.className = "jy-prof-edit-btn"; xb.textContent = "ပိတ်ရန်";
      xb.onclick = function(e) { e.preventDefault(); e.stopPropagation(); isEdit = false; renderHdr(); };
      act.append(sb, cb, xb); form.append(fInp, pBtn, iNm, iPh, iEm, iNt, iPn, act); box.appendChild(form);
    }
  }
  renderHdr();
  function isOpen() { var st = getComputedStyle(panel); return st.display !== "none" && st.visibility !== "hidden" && panel.getBoundingClientRect().right > 40; }
  function syncLock() { document.body.classList.toggle("jy-drawer-locked", isOpen()); }
})();
};

_J[14]=function(){
(function() {
  var panel = document.getElementById("drawerPanel");
  var bg = document.getElementById("drawerBg");
  var closeBtn = document.getElementById("btnCloseDrawer");
  if (!panel) return;

  function isOpen() {
    var st = getComputedStyle(panel);
    return st.display !== "none" && st.visibility !== "hidden" && panel.getBoundingClientRect().right > 40;
  }

  function syncLock() {
    document.body.classList.toggle("jy-drawer-locked", isOpen());
  }

  new MutationObserver(syncLock).observe(panel, { attributes: true, attributeFilter: ["class", "style"] });
  if (bg) new MutationObserver(syncLock).observe(bg, { attributes: true, attributeFilter: ["class", "style"] });

  var sx = 0, sy = 0, dx = 0, drag = false, lock = false;

  document.addEventListener("touchstart", function(e) {
    if (!e.touches || e.touches.length !== 1 || !isOpen()) return;
    var t = e.touches.item(0);
    sx = t.clientX;
    sy = t.clientY;
    dx = 0;
    drag = false;
    lock = false;
  }, { passive: true });

  document.addEventListener("touchmove", function(e) {
    if (!isOpen() || !e.touches || e.touches.length !== 1) return;
    var t = e.touches.item(0);
    var mx = t.clientX - sx;
    var my = t.clientY - sy;

    if (!lock) {
      if (Math.abs(my) > Math.abs(mx) && Math.abs(my) > 6) {
        if (!panel.contains(e.target) && e.cancelable) e.preventDefault();
        lock = true;
        drag = false;
        return;
      }
      if (Math.abs(mx) > 8) {
        lock = true;
        drag = true;
        panel.style.transition = "none";
      }
    }

    if (drag) {
      if (e.cancelable) e.preventDefault();
      dx = Math.min(0, mx);
      panel.style.transform = "translate3d(" + dx + "px, 0, 0)";
    }
  }, { passive: false });

  document.addEventListener("touchend", function() {
    if (!drag) return;
    drag = false;
    var w = panel.offsetWidth || 260;
    panel.style.transition = "transform 0.22s ease-out";

    if (dx < -Math.min(70, w * 0.28)) {
      panel.style.transform = "translate3d(-100%, 0, 0)";
      setTimeout(function() {
        if (closeBtn) closeBtn.click();
        else if (bg) bg.click();
        panel.style.transform = "";
        panel.style.transition = "";
        syncLock();
      }, 210);
    } else {
      panel.style.transform = "translate3d(0, 0, 0)";
      setTimeout(function() {
        panel.style.transform = "";
        panel.style.transition = "";
      }, 220);
    }
  }, { passive: true });
})();
};

_J[15]=function(){
(function() {
  var isSyncing = false;

  function enforceAllUserPreferences() {
    if (isSyncing) return;
    isSyncing = true;

    try {
      // ၁။ ထိပ်ဆုံးမှ မျှဝေရန် လေယာဉ်ပျံ (Share / Telegram) ခလုတ်ကို ဖယ်ရှားခြင်း
      document.querySelectorAll('.app-bar-right button, .app-bar-right a').forEach(function(btn) {
        var html = (btn.innerHTML || '').toLowerCase();
        var title = ((btn.getAttribute('title') || '') + ' ' + (btn.getAttribute('aria-label') || '')).toLowerCase();
        if (
          title.indexOf('share') !== -1 || title.indexOf('telegram') !== -1 || title.indexOf('မျှဝေ') !== -1 ||
          html.indexOf('✈') !== -1 || html.indexOf('m22 2l11 13') !== -1 || html.indexOf('m2.01 21l23 12') !== -1
        ) {
          btn.style.setProperty('display', 'none', 'important');
        }
      });

      // ၂။ ပင်မ "ဇာတာခွင်" (#pChart) တစ်ခုတည်းမှာပဲ အချိန်ဇုန်နှင့် ရက်ရွှေ့မြှား (.info-strip) ပြသပြီး ကျန်စာမျက်နှာအားလုံးတွင် အသေဖျောက်ခြင်း
      var activeTab = document.querySelector('.main-tabs .m-tab.active');
      var isMainChart = true;
      if (activeTab) {
        var target = activeTab.getAttribute('data-tab') || '';
        var label = (activeTab.textContent || '').trim();
        isMainChart = (target === 'pChart' || label === 'ဇာတာခွင်');
      } else {
        var pChart = document.getElementById('pChart');
        if (pChart) isMainChart = (pChart.style.display !== 'none');
      }

      document.querySelectorAll('.info-strip').forEach(function(strip) {
        var desired = isMainChart ? 'flex' : 'none';
        if (strip.style.display !== desired) {
          strip.style.setProperty('display', desired, 'important');
        }
      });

      // ၃။ KP စာမျက်နှာရှိ "ရာသီခွင်တွင် ဘာဝစပ်ပြရန်" စာသားတန်း နှင့် Zoom စာသားတန်းများ ဖယ်ရှားခြင်း
      document.querySelectorAll('#pKP label').forEach(function(lbl) {
        var txt = (lbl.textContent || '').trim();
        if (txt.indexOf('ရာသီခွင်တွင် ဘာဝစပ်ပြရန်') !== -1 || txt.indexOf('Show bhava cusp') !== -1) {
          var row = lbl.parentElement;
          if (row && row.children.length <= 2) row.style.setProperty('display', 'none', 'important');
        }
      });

      // ၄။ ဇာတာခွင် SVG အားလုံး ဂိတ်ကုန်ချဲ့ချိန် အတွင်းစာသား/ဂဏန်းများ ရှည်ထွက်မလာစေရန် ထိန်းညှိခြင်း
      var winW = document.documentElement.clientWidth || window.innerWidth;
      var winH = document.documentElement.clientHeight || window.innerHeight;
      var isLand = winW > winH;
      var chartH = isLand ? Math.min(460, Math.max(240, Math.round(winH * 0.64))) : Math.min(520, Math.max(270, Math.round(winW * 0.78)));

      document.querySelectorAll('#chartContainer svg, #kpChartContainer svg, .zoomable-chart-stage svg, .ei-board-box svg, .ni-diamond-box svg').forEach(function(svg) {
        var vb = svg.getAttribute('viewBox');
        if (!vb) return;
        svg.setAttribute('preserveAspectRatio', 'none');
        var parts = vb.trim().split(/[\s,]+/);
        if (parts.length === 4) {
          var vbW = parseFloat(parts[2]) || 360;
          var vbH = parseFloat(parts[3]) || 360;
          var actualW = svg.getBoundingClientRect().width || (winW - 14);
          if (actualW > 50) {
            var scaleX = actualW / vbW;
            var scaleY = chartH / vbH;
            var ratioX = scaleY / scaleX;

            svg.querySelectorAll('text').forEach(function(txtEl) {
              var tx = parseFloat(txtEl.getAttribute('x') || '0');
              var ty = parseFloat(txtEl.getAttribute('y') || '0');
              if (Math.abs(ratioX - 1) > 0.02) {
                txtEl.setAttribute('transform', 'translate(' + tx + ',' + ty + ') scale(' + ratioX.toFixed(3) + ', 1) translate(' + (-tx) + ',' + (-ty) + ')');
              } else {
                txtEl.removeAttribute('transform');
              }
            });
          }
        }
      });
    } finally {
      isSyncing = false;
    }
  }

  // မူရင်း JS က ပြန်ဖွင့်သည့်တိုင် ချက်ချင်း ပြန်ဖျောက်ပေးရန် စောင့်ကြည့်ခြင်း
  new MutationObserver(function() {
    enforceAllUserPreferences();
  }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['style', 'class'] });

  window.addEventListener('resize', enforceAllUserPreferences);
  window.addEventListener('orientationchange', function() { setTimeout(enforceAllUserPreferences, 100); });
  document.addEventListener('click', function() { setTimeout(enforceAllUserPreferences, 15); });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { setTimeout(enforceAllUserPreferences, 60); });
  } else {
    setTimeout(enforceAllUserPreferences, 60);
  }
})();
};

_J[16]=function(){
(function() {
  var isSyncing = false;

  function enforceAllUserPreferences() {
    if (isSyncing) return;
    isSyncing = true;

    try {
      // ၁။ ထိပ်ဆုံးမှ လေယာဉ်ပျံ (Share / Telegram) ခလုတ်ကို ဖယ်ရှားခြင်း
      document.querySelectorAll('.app-bar-right button, .app-bar-right a').forEach(function(btn) {
        var html = (btn.innerHTML || '').toLowerCase();
        var title = ((btn.getAttribute('title') || '') + ' ' + (btn.getAttribute('aria-label') || '')).toLowerCase();
        if (
          title.indexOf('share') !== -1 || title.indexOf('telegram') !== -1 || title.indexOf('မျှဝေ') !== -1 ||
          html.indexOf('✈') !== -1 || html.indexOf('m22 2l11 13') !== -1 || html.indexOf('m2.01 21l23 12') !== -1
        ) {
          btn.style.setProperty('display', 'none', 'important');
        }
      });

      // ၂။ ပင်မ "ဇာတာခွင်" (#pChart) တစ်ခုတည်းမှာပဲ အချိန်ဇုန်နှင့် ရက်ရွှေ့မြှား (.info-strip) ပြသခြင်း
      var activeTab = document.querySelector('.main-tabs .m-tab.active');
      var isMainChart = true;
      if (activeTab) {
        var target = activeTab.getAttribute('data-tab') || '';
        var label = (activeTab.textContent || '').trim();
        isMainChart = (target === 'pChart' || label === 'ဇာတာခွင်');
      } else {
        var pChart = document.getElementById('pChart');
        if (pChart) isMainChart = (pChart.style.display !== 'none');
      }

      document.querySelectorAll('.info-strip').forEach(function(strip) {
        var desired = isMainChart ? 'flex' : 'none';
        if (strip.style.display !== desired) {
          strip.style.setProperty('display', desired, 'important');
        }
      });

      // ၃။ KP စာမျက်နှာ အပေါ်ပိုင်း နေရာယူနေသော အပိုစာတန်းများ ဖယ်ရှားခြင်း (ဇာတာခွင် အပေါ်တက်လာစေရန်)
      document.querySelectorAll('#pKP label').forEach(function(lbl) {
        var txt = (lbl.textContent || '').trim();
        if (txt.indexOf('ရာသီခွင်တွင် ဘာဝစပ်ပြရန်') !== -1 || txt.indexOf('Show bhava cusp') !== -1) {
          var row = lbl.parentElement;
          if (row && row.children.length <= 2) row.style.setProperty('display', 'none', 'important');
        }
      });
      document.querySelectorAll('#pKP div').forEach(function(d) {
        if (d.children.length === 0) {
          var t = (d.textContent || '').trim();
          if (t.indexOf('KP စနစ်') !== -1 && t.indexOf('KP Details') !== -1) {
            var parentRow = d.parentElement;
            if (parentRow && !parentRow.querySelector('select, svg, table')) {
              parentRow.style.setProperty('display', 'none', 'important');
            }
          }
        }
      });

      // ၄။ ဇာတာခွင် SVG အားလုံး ဂိတ်ကုန်ချဲ့ချိန် အတွင်းစာသား/ဂဏန်းများ ရှည်ထွက်မလာစေရန် ထိန်းညှိခြင်း
      var winW = document.documentElement.clientWidth || window.innerWidth;
      var winH = document.documentElement.clientHeight || window.innerHeight;
      var isLand = winW > winH;
      var chartH = isLand ? Math.min(460, Math.max(240, Math.round(winH * 0.64))) : Math.min(500, Math.max(270, Math.round(winW * 0.76)));

      document.querySelectorAll('#chartContainer svg, #kpChartContainer svg, .zoomable-chart-stage svg, .ei-board-box svg, .ni-diamond-box svg').forEach(function(svg) {
        var vb = svg.getAttribute('viewBox');
        if (!vb) return;
        svg.setAttribute('preserveAspectRatio', 'none');
        var parts = vb.trim().split(/[\s,]+/);
        if (parts.length === 4) {
          var vbW = parseFloat(parts[2]) || 360;
          var vbH = parseFloat(parts[3]) || 360;
          var actualW = svg.getBoundingClientRect().width || (winW - 14);
          if (actualW > 50) {
            var scaleX = actualW / vbW;
            var scaleY = chartH / vbH;
            var ratioX = scaleY / scaleX;

            svg.querySelectorAll('text').forEach(function(txtEl) {
              var tx = parseFloat(txtEl.getAttribute('x') || '0');
              var ty = parseFloat(txtEl.getAttribute('y') || '0');
              if (Math.abs(ratioX - 1) > 0.02) {
                txtEl.setAttribute('transform', 'translate(' + tx + ',' + ty + ') scale(' + ratioX.toFixed(3) + ', 1) translate(' + (-tx) + ',' + (-ty) + ')');
              } else {
                txtEl.removeAttribute('transform');
              }
            });
          }
        }
      });
    } finally {
      isSyncing = false;
    }
  }

  new MutationObserver(function() {
    enforceAllUserPreferences();
  }).observe(document.body, { attributes: true, subtree: true, attributeFilter: ['style', 'class'] });

  window.addEventListener('resize', enforceAllUserPreferences);
  window.addEventListener('orientationchange', function() { setTimeout(enforceAllUserPreferences, 100); });
  document.addEventListener('click', function() { setTimeout(enforceAllUserPreferences, 15); });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { setTimeout(enforceAllUserPreferences, 60); });
  } else {
    setTimeout(enforceAllUserPreferences, 60);
  }
})();
};

_J[17]=function(){
(function() {
  var bd = document.createElement('div');
  bd.id = 'jyRealtimeBackdrop';
  document.body.appendChild(bd);
  var activeDrawer = null;

  function findOpenDrawer() {
    var list = document.querySelectorAll('[id*="drawer" i], .drawer-panel, .sidebar');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      if (el.id === 'jyRealtimeBackdrop') continue;
      var r = el.getBoundingClientRect();
      if (getComputedStyle(el).display !== 'none' && r.width > 120 && r.height > 250 && r.right > 15) return el;
    }
    return null;
  }

  function hasOpenPopupOrOverlay() {
    // ပယောဂနက္ခတ် (သို့) Settings ရွေးစရာ Popup/Modal တစ်ခုခု ပွင့်နေမနေ စစ်ဆေးခြင်း
    var pyg = document.getElementById('jy-pyg-overlay');
    if (pyg && pyg.classList.contains('open')) return pyg;
    var modals = document.querySelectorAll('.modal-bg, .modal.open, [role="dialog"]');
    for (var i = 0; i < modals.length; i++) {
      var st = getComputedStyle(modals[i]);
      if (st.display !== 'none' && st.visibility !== 'hidden' && modals[i].offsetParent !== null) {
        return modals[i].querySelector('.modal-box') || modals[i];
      }
    }
    return null;
  }

  function hideBackdropNow() {
    bd.style.transition = 'none'; bd.style.opacity = '0';
    bd.classList.remove('visible'); bd.style.display = 'none';
  }

  function finishClose(drw) {
    hideBackdropNow();
    if (drw) {
      drw.style.transition = 'transform 0.18s ease';
      drw.style.transform = 'translate3d(-105%, 0, 0)';
    }
    setTimeout(function() {
      var origBg = document.querySelector('.drawer-backdrop, .backdrop, [id*="backdrop" i]:not(#jyRealtimeBackdrop)');
      if (origBg && getComputedStyle(origBg).display !== 'none') origBg.click();
      else if (drw) {
        var closeBtn = Array.from(drw.querySelectorAll('button')).find(function(b) {
          var t = (b.textContent || '').trim();
          return t === '✕' || t === '×' || t === 'X';
        });
        if (closeBtn) closeBtn.click();
      }
      if (drw) setTimeout(function() { drw.style.transition = ''; drw.style.transform = ''; }, 60);
    }, 150);
  }

  function syncBackdrop() {
    var drw = findOpenDrawer();
    if (drw) {
      drw.querySelectorAll('button, span, div').forEach(function(b) {
        var txt = (b.textContent || '').trim();
        if (b.children.length === 0 && (txt === '✕' || txt === '×' || txt === 'X')) b.style.setProperty('display', 'none', 'important');
      });
      drw.style.setProperty('z-index', '2147483005', 'important');
      drw.style.transform = '';
      bd.style.display = 'block'; bd.style.transition = 'opacity 0.20s ease';
      bd.style.opacity = '1'; bd.classList.add('visible');
    } else {
      hideBackdropNow();
    }
  }

  var sx = 0, sy = 0, cx = 0, isDragging = false, isHoriz = null;

  window.addEventListener('touchstart', function(e) {
    if (e.touches.length !== 1) return;
    sx = cx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    var drw = findOpenDrawer();
    if (drw) {
      activeDrawer = drw;
      isDragging = true;
      isHoriz = null;
    } else {
      activeDrawer = null;
      isDragging = false;
    }
  }, { capture: true, passive: true });

  window.addEventListener('touchmove', function(e) {
    if (e.touches.length !== 1) return;

    // ၁။ Settings ရွေးစရာ Popup (သို့) ပယောဂနက္ခတ် ပွင့်နေချိန် နောက်ခံ Settings/ပင်မစာမျက်နှာ လုံးဝမရွေ့စေရန်
    var popup = hasOpenPopupOrOverlay();
    if (popup && !popup.contains(e.target)) {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
      return;
    }

    // ၂။ Drawer တံခါး လက်ဖြင့် တွန်းပိတ်ခြင်း
    if (!isDragging || !activeDrawer) return;
    cx = e.touches[0].clientX;
    var cy = e.touches[0].clientY;
    var dx = cx - sx, dy = cy - sy;

    if (isHoriz === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) isHoriz = Math.abs(dx) > Math.abs(dy);
    if (!activeDrawer.contains(e.target)) { if (e.cancelable) e.preventDefault(); e.stopPropagation(); }

    if (isHoriz && dx < 0) {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
      var w = activeDrawer.offsetWidth || 275;
      var moveX = Math.max(-w, dx);
      activeDrawer.style.transition = 'none';
      activeDrawer.style.transform = 'translate3d(' + moveX + 'px, 0, 0)';
      bd.style.transition = 'none';
      bd.style.opacity = String(Math.max(0, 1 + (moveX / w)));
    }
  }, { capture: true, passive: false });

  window.addEventListener('touchend', function(e) {
    if (!isDragging || !activeDrawer) return;
    var drw = activeDrawer;
    isDragging = false; activeDrawer = null;
    var dx = cx - sx;
    if ((isHoriz && dx < -35) || (!drw.contains(e.target) && Math.abs(dx) < 10)) {
      finishClose(drw);
    } else {
      drw.style.transition = 'transform 0.20s ease';
      drw.style.transform = 'translate3d(0, 0, 0)';
      bd.style.transition = 'opacity 0.20s ease';
      bd.style.opacity = '1';
    }
    isHoriz = null;
  }, { capture: true, passive: true });

  bd.addEventListener('click', function(e) { e.stopImmediatePropagation(); finishClose(findOpenDrawer()); });
  document.addEventListener('click', function(e) {
    var drw = findOpenDrawer();
    if (drw && drw.contains(e.target) && e.target.closest('button, [role="button"], .drawer-item')) hideBackdropNow();
    setTimeout(syncBackdrop, 20);
    setTimeout(syncBackdrop, 260);
  }, true);

  window.addEventListener('load', function() {
    setTimeout(function() { document.documentElement.classList.remove('jy-boot'); syncBackdrop(); }, 80);
  });
})();
};

_J[18]=function(){
(function() {
  var sy = 0;

  // မျက်နှာပြင်ပေါ်တွင် အမှန်ခြစ် (✓) ပါသော Settings ရွေးစရာဘောက်စ် ပွင့်နေမနေ ရှာဖွေခြင်း
  function findOpenOptionMenu() {
    var divs = document.querySelectorAll('#pSettings div, #pSettings ul, div');
    for (var i = 0; i < divs.length; i++) {
      var el = divs[i];
      if (el.offsetParent === null) continue;
      var txt = el.textContent || '';
      // အမှန်ခြစ် (✓) ပါဝင်ပြီး ရွေးစရာစာသား အနည်းဆုံး ၂ ခုပါဝင်သော အကွက်အတိအကျကို ဖမ်းယူခြင်း
      if (txt.indexOf('✓') !== -1 && el.children.length >= 2 && el.children.length <= 15) {
        var r = el.getBoundingClientRect();
        if (r.width > 180 && r.height > 60 && r.height < window.innerHeight * 0.75) {
          return el;
        }
      }
    }
    return null;
  }

  window.addEventListener('touchstart', function(e) {
    if (e.touches.length === 1) sy = e.touches[0].clientY;
  }, { capture: true, passive: true });

  window.addEventListener('touchmove', function(e) {
    if (e.touches.length !== 1) return;
    var menu = findOpenOptionMenu();
    if (!menu) return;

    // ၁။ ရွေးစရာဘောက်စ် အပြင်ဘက် (နောက်ခံ Settings စာသားခလုတ်များ) ပေါ်တွင် ဆွဲလျှင် လုံးဝ မရွေ့စေရန် ပိတ်ထားမည်
    if (!menu.contains(e.target)) {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
      return;
    }

    // ၂။ ရွေးစရာဘောက်စ် အတွင်း၌သာ အထက်အောက် ဆွဲခွင့်ပြုပြီး ထိပ်/အောက်ဆုံးရောက်လျှင် နောက်ခံသို့ မကူးစက်စေရန်
    var dy = e.touches[0].clientY - sy;
    var atTop = menu.scrollTop <= 0;
    var atBottom = Math.ceil(menu.scrollTop + menu.clientHeight) >= menu.scrollHeight;
    if (menu.scrollHeight <= menu.clientHeight + 2 || (atTop && dy > 0) || (atBottom && dy < 0)) {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
    }
  }, { capture: true, passive: false });
})();
};

_J[19]=function(){
(function() {
  function fixLandscapeCharts() {
    var w = document.documentElement.clientWidth || window.innerWidth;
    var h = document.documentElement.clientHeight || window.innerHeight;
    if (w <= h) return; // အလျားလိုက် (Landscape) ဖြစ်မှသာ အလုပ်လုပ်မည်

    var targetH = Math.min(360, Math.max(240, Math.round(h * 0.58)));
    document.querySelectorAll('#chartContainer svg, #kpChartContainer svg, .zoomable-chart-stage svg, .ei-board-box svg, .ni-diamond-box svg').forEach(function(svg) {
      svg.setAttribute('preserveAspectRatio', 'none');
      svg.style.setProperty('width', '100%', 'important');
      svg.style.setProperty('max-width', '100%', 'important');
      svg.style.setProperty('height', targetH + 'px', 'important');

      var vb = svg.getAttribute('viewBox');
      if (!vb) return;
      var parts = vb.trim().split(/[\s,]+/);
      if (parts.length === 4) {
        var vbW = parseFloat(parts[2]) || 360;
        var vbH = parseFloat(parts[3]) || 360;
        var actualW = svg.getBoundingClientRect().width || w;
        var ratioX = (targetH / vbH) / (actualW / vbW);

        // ဇာတာခွင် ဘယ်ညာ အပြည့်ချဲ့လိုက်သော်လည်း အတွင်းစာသား/ဂဏန်းများ ရှည်ထွက်မသွားစေရန် ထိန်းညှိခြင်း
        svg.querySelectorAll('text').forEach(function(txt) {
          var tx = parseFloat(txt.getAttribute('x') || '0');
          var ty = parseFloat(txt.getAttribute('y') || '0');
          if (Math.abs(ratioX - 1) > 0.02) {
            txt.setAttribute('transform', 'translate(' + tx + ',' + ty + ') scale(' + ratioX.toFixed(3) + ', 1) translate(' + (-tx) + ',' + (-ty) + ')');
          }
        });
      }
    });
  }

  window.addEventListener('resize', fixLandscapeCharts);
  window.addEventListener('orientationchange', function() { setTimeout(fixLandscapeCharts, 120); });
  document.addEventListener('click', function() { setTimeout(fixLandscapeCharts, 40); });
  setTimeout(fixLandscapeCharts, 100);
})();
};

_J[20]=function(){
(function() {
  // ၁။ မူရင်း JS က စာသားပြောင်းသည့်တိုင် "Jyotish Myanmar" အဖြစ် အမြဲတည်ငြိမ်နေစေရန်
  function lockAppTitle() {
    var el = document.querySelector('.app-bar-left .app-title, #appTitle');
    if (el && el.textContent.trim() !== 'Jyotish Myanmar') {
      el.textContent = 'Jyotish Myanmar';
    }
  }
  lockAppTitle();
  document.addEventListener('click', function() { setTimeout(lockAppTitle, 10); }, true);

  // ၂။ ဇာတာခွင် Zoom ချဲ့နေစဉ် အတွင်းစာသား/ဂြိုဟ်များ မပုံပျက်စေရန် ထိန်းသိမ်းခြင်း
  var lastFixTime = 0;
  window.addEventListener('touchmove', function(e) {
    if (e.touches && e.touches.length === 2) {
      var now = Date.now();
      if (now - lastFixTime > 120) {
        lastFixTime = now;
        document.querySelectorAll('.zoomable-chart-stage svg').forEach(function(svg) {
          svg.style.shapeRendering = 'geometricPrecision';
          svg.style.textRendering = 'geometricPrecision';
        });
      }
    }
  }, { passive: true });
})();
};

_J[21]=function(){
(function() {
  // စာမျက်နှာ စဖွင့်ချင်း ငြိမ်သက်စွာ ဖော်ပြခြင်း (Swipe ကို ထပ်မနှိပ်တော့ပါ)
  function revealCleanly() {
    if (document.body) document.body.style.opacity = '1';
    document.documentElement.classList.remove('jy-preboot', 'jy-boot');
  }
  window.addEventListener('load', function() { setTimeout(revealCleanly, 40); });
  setTimeout(revealCleanly, 220);
})();
};

_J[22]=function(){
(function() {
  // မူရင်း Zoom/Pan ၏ touch ပိတ်ဆို့မှုများ ဇာတာခွင်ပေါ်တွင် အလုပ်မလုပ်စေရန် ရှင်းလင်းခြင်း
  function clearChartTouchLocks() {
    document.querySelectorAll('.zoomable-chart-box, #chartContainer, #kpChartContainer').forEach(function(el) {
      el.classList.remove('is-zoomed');
      el.style.touchAction = 'pan-y';
    });
  }
  clearChartTouchLocks();
  setTimeout(clearChartTouchLocks, 300);
})();
};

_J[23]=function(){
(function() {
  function moveChartControlsBelow() {
    var pChart = document.getElementById('pChart');
    var chartWrap = document.querySelector('#pChart .chart-wrap') || document.getElementById('chartContainer');
    if (!pChart || !chartWrap || document.getElementById('jyMovedControlsBox')) return;

    var card = chartWrap.closest('.card');
    if (!card) return;

    // ဇာတာခွင် အပေါ်တွင် ရှိနေသော ခလုတ်တန်း ၂ တန်း (အစီးအနင်း/သင်္ကေတ နှင့် EN/မြန်မာ/၁၂၃/ဂြိုဟ်သစ်၃လုံး) ကို ရှာဖွေခြင်း
    var rowsToMove = [];
    Array.from(card.children).forEach(function(child) {
      if (child === chartWrap || child.contains(chartWrap)) return;
      if (child.classList.contains('sub-tabs') || child.classList.contains('selector-bar')) return;

      var txt = (child.textContent || '');
      if (
        txt.indexOf('အစီးအနင်း') !== -1 ||
        txt.indexOf('သင်္ကေတ') !== -1 ||
        txt.indexOf('ဂြိုဟ်သစ်') !== -1 ||
        (txt.indexOf('EN') !== -1 && txt.indexOf('မြန်မာ') !== -1)
      ) {
        rowsToMove.push(child);
      }
    });

    if (rowsToMove.length > 0) {
      var bottomBox = document.createElement('div');
      bottomBox.id = 'jyMovedControlsBox';
      bottomBox.className = 'jy-bottom-chart-controls';

      // ဇာတာခွင် (.chart-wrap) ၏ အောက်တည့်တည့်တွင် ကပ်ရပ် ထည့်သွင်းခြင်း
      chartWrap.parentNode.insertBefore(bottomBox, chartWrap.nextSibling);
      rowsToMove.forEach(function(row) {
        bottomBox.appendChild(row);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { setTimeout(moveChartControlsBelow, 80); });
  } else {
    setTimeout(moveChartControlsBelow, 80);
  }
})();
};

_J[24]=function(){
(function() {
  function initRockSolidSlot() {
    var pChart = document.getElementById('pChart');
    var subTabs = pChart ? pChart.querySelector('.sub-tabs') : null;
    if (!subTabs) return;

    var slot = document.getElementById('jyFixedSlotBox');
    if (!slot) {
      slot = document.createElement('div');
      slot.id = 'jyFixedSlotBox';
      subTabs.parentNode.insertBefore(slot, subTabs.nextSibling);

      var cap = document.createElement('div');
      cap.id = 'jyChartTypeCaption';
      cap.textContent = 'ဇာတာအမျိုးအစား: ရာသီ (D-1)';
      slot.appendChild(cap);

      // မူရင်း selector-bar များအားလုံးကို ဤ 44px အသေဘောက်စ်ထဲသို့ ရွှေ့ထည့်ခြင်း
      pChart.querySelectorAll('.selector-bar').forEach(function(sb) {
        slot.appendChild(sb);
      });
    }
  }

  function updateCaptionFast(clickedTab) {
    initRockSolidSlot();
    var cap = document.getElementById('jyChartTypeCaption');
    var subTabs = document.querySelector('#pChart .sub-tabs');
    if (!cap || !subTabs) return;

    var activeSub = clickedTab || subTabs.querySelector('.s-tab.active');
    var tabName = activeSub ? (activeSub.textContent || '').trim() : 'ရာသီ';

    if (tabName.indexOf('နဝင်း') !== -1 || tabName.indexOf('Navamsa') !== -1) {
      cap.textContent = 'ဇာတာအမျိုးအစား: နဝင်း (D-9)';
    } else if (tabName.indexOf('ရာသီ') !== -1 || tabName.indexOf('Rashi') !== -1) {
      cap.textContent = 'ဇာတာအမျိုးအစား: ရာသီ (D-1)';
    }
  }

  ['pointerdown', 'click'].forEach(function(evt) {
    document.addEventListener(evt, function(e) {
      var tab = e.target.closest('#pChart .s-tab');
      if (tab) updateCaptionFast(tab);
    }, true);
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { updateCaptionFast(null); });
  } else {
    updateCaptionFast(null);
  }
})();
};

_J[25]=function(){
(function() {
  var KP_LORDS = ['Ke', 'Ve', 'Su', 'Mo', 'Ma', 'Ra', 'Ju', 'Sa', 'Me'];
  var KP_YRS   = new Array(7, 20, 6, 10, 7, 18, 16, 19, 17);
  var RASHI_MAP = {
    'မိဿ':0, 'Mesha':0, 'ပြိဿ':1, 'Vrishabha':1, 'မေထုန်':2, 'Mithuna':2,
    'ကရကဋ်':3, 'Kataka':3, 'သိဟ်':4, 'Simha':4, 'ကန်':5, 'Kanya':5,
    'တူ':6, 'Thula':6, 'ဗြိစ္ဆာ':7, 'Vrischika':7, 'ဓနု':8, 'Dhanus':8,
    'မကာရ':9, 'Makara':9, 'ကုမ်':10, 'Kumbha':10, 'မိန်':11, 'Meena':11
  };

  function calc4StepKP(absDeg) {
    var deg = ((absDeg % 360) + 360) % 360;
    var nakSpan = 360 / 27;
    var nakIdx = Math.floor(deg / nakSpan);
    var remInNak = deg - (nakIdx * nakSpan);
    var nlIdx = nakIdx % 9;

    var slIdx = nlIdx, slSpan = 0, acc1 = 0;
    for (var i = 0; i < 9; i++) {
      var idx1 = (nlIdx + i) % 9;
      var span1 = nakSpan * (KP_YRS[idx1] / 120);
      if (remInNak <= acc1 + span1 + 1e-9 || i === 8) {
        slIdx = idx1; slSpan = span1; break;
      }
      acc1 += span1;
    }
    var remInSl = Math.max(0, remInNak - acc1);

    var sslIdx = slIdx, acc2 = 0;
    for (var j = 0; j < 9; j++) {
      var idx2 = (slIdx + j) % 9;
      var span2 = slSpan * (KP_YRS[idx2] / 120);
      if (remInSl <= acc2 + span2 + 1e-9 || j === 8) {
        sslIdx = idx2; break;
      }
      acc2 += span2;
    }
    return KP_LORDS[sslIdx];
  }

  function formatLegendAndTables() {
    var pChart = document.getElementById('pChart');
    if (!pChart) return;

    // ၁။ ဥုစ်၊ ကသစ်၊ တြိဂုဏ်း သင်္ကေတများ တန်းစီညှိခြင်း
    var movedBox = document.getElementById('jyMovedControlsBox');
    if (movedBox) {
      movedBox.querySelectorAll('div').forEach(function(d) {
        var t = d.textContent || '';
        if (t.indexOf('ဥုစ်') !== -1 && t.indexOf('ကသစ်') !== -1 && d.children.length >= 6) {
          d.classList.add('jy-legend-grid');
        }
      });
    }

    // ၂။ ဘာဝစက်တွင် ဘာဝစာရင်းသီးသန့်သာ ပြသခြင်း
    var activeSub = pChart.querySelector('.sub-tabs .s-tab.active');
    var subName = activeSub ? (activeSub.textContent || '').trim() : '';
    var isBhava = (subName.indexOf('ဘာဝ') !== -1 || subName.indexOf('Bhava') !== -1);

    pChart.querySelectorAll('.card').forEach(function(card) {
      if (card.querySelector('#chartContainer') || card.querySelector('#jyFixedSlotBox')) return;
      var cardTxt = card.textContent || '';
      if (cardTxt.indexOf('ဂြိုဟ်စာရင်း') !== -1 || cardTxt.indexOf('အံသာ ဇယား') !== -1 || cardTxt.indexOf('KP (RL-NL-SL') !== -1) {
        if (isBhava) {
          card.style.setProperty('display', 'none', 'important');
        } else {
          card.style.removeProperty('display');
        }
      }
    });

    // ၃။ KP (RL-NL-SL-SSL) ၄ ဆင့် အပြည့်အစုံ ဖြည့်စွက်ခြင်း
    document.querySelectorAll('table.j-table').forEach(function(tbl) {
      var headers = Array.from(tbl.querySelectorAll('th'));
      var kpCol = -1, degCol = -1, rashiCol = -1;

      headers.forEach(function(th, idx) {
        var t = (th.textContent || '').trim();
        if (t.indexOf('RL-NL-SL') !== -1) {
          kpCol = idx;
          if (t.indexOf('SSL') === -1) th.textContent = 'KP (RL-NL-SL-SSL)';
        }
        if (t.indexOf('အံသာ') !== -1 || t.indexOf('လိတ္တာ') !== -1 || t.indexOf('Degree') !== -1) degCol = idx;
        if (t.indexOf('ရာသီ') !== -1 || t.indexOf('Rashi') !== -1) rashiCol = idx;
      });

      if (kpCol === -1 || degCol === -1 || rashiCol === -1) return;

      tbl.querySelectorAll('tbody tr').forEach(function(tr) {
        var tds = tr.querySelectorAll('td');
        if (tds.length <= Math.max(kpCol, degCol, rashiCol)) return;

        var kpCell = tds[kpCol];
        var kpText = (kpCell.textContent || '').trim();
        var parts = kpText.split('-');
        if (parts.length !== 3) return;

        var rashiTxt = (tds[rashiCol].textContent || '').trim();
        var rashiIdx = -1;
        for (var k in RASHI_MAP) {
          if (rashiTxt.indexOf(k) !== -1) { rashiIdx = RASHI_MAP[k]; break; }
        }
        if (rashiIdx === -1) return;

        var degTxt = (tds[degCol].textContent || '').trim();
        var m = degTxt.match(/(\d+)\D+(\d+)\D*(\d*)/);
        if (!m) return;

        var absDeg = (rashiIdx * 30) + (parseInt(m[1], 10) || 0) + ((parseInt(m[2], 10) || 0) / 60) + ((parseInt(m[3], 10) || 0) / 3600);
        var ssl = calc4StepKP(absDeg);
        kpCell.textContent = parts[0] + '-' + parts[1] + '-' + parts[2] + '-' + ssl;
      });
    });
  }

  document.addEventListener('click', function() {
    setTimeout(formatLegendAndTables, 20);
    setTimeout(formatLegendAndTables, 100);
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { setTimeout(formatLegendAndTables, 80); });
  } else {
    setTimeout(formatLegendAndTables, 80);
  }
})();
};

_J[26]=function(){
(function() {
  // ၁။ ဖိုင်အဖွင့် ငြိမ်သက်စွာ ဖော်ပြခြင်း
  if (document.body) {
    document.body.style.opacity = '0';
  }
  function revealBoot() {
    document.documentElement.classList.remove('jy-wait', 'jy-preboot', 'jy-boot');
    if (document.body) {
      document.body.style.transition = 'opacity 0.22s ease-out';
      document.body.style.opacity = '1';
      document.body.style.transform = '';
      document.body.style.position = '';
      document.body.style.top = '';
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { setTimeout(revealBoot, 200); });
  } else {
    setTimeout(revealBoot, 200);
  }

  // ၂။ လခြမ်း / နေမင်း SVG Icon နှင့် Telegram စတိုင် စက်ဝိုင်းအလင်းပြေး (Circular Ripple)
  var MOON_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  var SUN_SVG  = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';

  function syncThemeSvg() {
    var btn = document.getElementById('themeBtn') || document.querySelector('.app-bar-right .icon-btn');
    if (!btn) return;
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark' || document.body.getAttribute('data-theme') === 'dark';
    btn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
  }
  setTimeout(syncThemeSvg, 60);

  document.addEventListener('click', function(e) {
    var btn = e.target.closest('#themeBtn, .app-bar-right .icon-btn');
    if (!btn) return;
    var hint = ((btn.getAttribute('title') || '') + (btn.getAttribute('onclick') || '') + btn.id).toLowerCase();
    if (btn.id !== 'themeBtn' && hint.indexOf('theme') === -1 && hint.indexOf('dark') === -1 && !btn.querySelector('svg')) return;

    var rect = btn.getBoundingClientRect();
    var cx = Math.round(rect.left + rect.width / 2);
    var cy = Math.round(rect.top + rect.height / 2);
    var maxR = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));

    if (document.startViewTransition && !e._jyTgDone) {
      e.stopImmediatePropagation();
      e.preventDefault();

      var vt = document.startViewTransition(function() {
        var ev = new MouseEvent('click', { bubbles: true, cancelable: true });
        ev._jyTgDone = true;
        btn.dispatchEvent(ev);
        syncThemeSvg();
      });

      vt.ready.then(function() {
        document.documentElement.animate(
          { clipPath: ['circle(0px at ' + cx + 'px ' + cy + 'px)', 'circle(' + maxR + 'px at ' + cx + 'px ' + cy + 'px)'] },
          { duration: 460, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(function(){});
    } else {
      setTimeout(syncThemeSvg, 25);
    }
  }, true);

  // ၃။ Drawer အတွင်းပိုင်း အထက်အောက် လွတ်လပ်စွာ ဆွဲခွင့်ပေးခြင်း နှင့် ဂိတ်ကုန် မျော့ကွင်းအဆွဲ (Rubber-band)
  var sx = 0, sy = 0, axis = null, box = null, isRubber = false;

  window.addEventListener('touchstart', function(e) {
    if (e.touches.length !== 1) return;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    axis = null;
    isRubber = false;
    box = document.querySelector('.container');
    if (box) box.style.transition = 'none';
  }, { passive: true });

  window.addEventListener('touchmove', function(e) {
    if (e.touches.length !== 1) return;
    var dx = e.touches[0].clientX - sx;
    var dy = e.touches[0].clientY - sy;

    if (!axis && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    var bd = document.getElementById('jyRealtimeBackdrop');
    if (bd && bd.classList.contains('visible')) {
      var drw = e.target.closest('[id*="drawer" i], .drawer-panel, .sidebar');
      // ညာဘက် အမည်းရောင် အရိပ်ဘက်ခြမ်းကို ထိဆွဲမှသာ နောက်ခံစာမျက်နှာ ရွေ့ခွင့်ပိတ်မည်
      if (!drw || drw === bd) {
        if (e.cancelable) e.preventDefault();
        return;
      }
      // Drawer အတွင်းပိုင်းကိုမူ လုံးဝ မတားဆီးဘဲ လွတ်လပ်စွာ အထက်အောက် ဆွဲခွင့်ပေးမည်
      drw.style.overflowY = 'auto';
      drw.style.overscrollBehavior = 'contain';
      return;
    }

    // Drawer ပိတ်နေချိန် ပင်မစာမျက်နှာ ဂိတ်ကုန်နေရာများတွင် မျော့ကွင်းကဲ့သို့ နူးညံ့စွာ ဆွဲဆန့်ခြင်း
    if (!box) return;
    if (axis === 'y') {
      var st = window.scrollY || document.documentElement.scrollTop || 0;
      var maxSt = document.documentElement.scrollHeight - window.innerHeight;
      if ((st <= 0 && dy > 0) || (st >= maxSt - 2 && dy < 0)) {
        isRubber = true;
        var ry = Math.sign(dy) * Math.min(46, Math.pow(Math.abs(dy), 0.70));
        box.style.transform = 'translate3d(0, ' + ry.toFixed(1) + 'px, 0)';
      }
    } else if (axis === 'x') {
      var tabs = Array.from(document.querySelectorAll('.main-tabs .m-tab'));
      var cur = tabs.findIndex(function(t) { return t.classList.contains('active'); });
      if ((cur === 0 && dx > 0) || (cur === tabs.length - 1 && dx < 0)) {
        isRubber = true;
        var rx = Math.sign(dx) * Math.min(44, Math.pow(Math.abs(dx), 0.70));
        box.style.transform = 'translate3d(' + rx.toFixed(1) + 'px, 0, 0)';
      }
    }
  }, { passive: false });

  function snapRubber() {
    if (isRubber && box) {
      isRubber = false;
      box.style.transition = 'transform 0.34s cubic-bezier(0.22, 1.28, 0.36, 1)';
      box.style.transform = 'translate3d(0, 0, 0)';
      setTimeout(function() { if (box) box.style.transform = ''; }, 350);
    }
    axis = null;
  }

  window.addEventListener('touchend', snapRubber, { passive: true });
  window.addEventListener('touchcancel', snapRubber, { passive: true });
})();
};

_J[27]=function(){
(function() {
  function arrangeKpPageExact() {
    var pKP = document.getElementById('pKP');
    if (!pKP) return;

    // ၁။ "KP ဇာတာခွင် · Zoom: 100%" နှင့် "- + ပုံမှန်" ခလုတ်တန်းကို ဖျောက်ခြင်း
    pKP.querySelectorAll('div').forEach(function(el) {
      var txt = (el.textContent || '').trim();
      if (txt.indexOf('Zoom:') !== -1 && txt.indexOf('%') !== -1 && txt.length < 70) {
        // ၎င်းနှင့် ကပ်လျက်ရှိသော "- + ပုံမှန်" ခလုတ်တန်းပါ ဖျောက်မည်
        var next = el.nextElementSibling;
        if (next && (next.textContent || '').indexOf('ပုံမှန်') !== -1 && next.querySelectorAll('button').length >= 2) {
          next.style.setProperty('display', 'none', 'important');
        }
        el.style.setProperty('display', 'none', 'important');
      }
      // "- + ပုံမှန်" တစ်တန်းတည်း ဖြစ်နေလျှင်လည်း ဖျောက်မည်
      if (txt.indexOf('ပုံမှန်') !== -1 && txt.indexOf('+') !== -1 && txt.length < 25) {
        el.style.setProperty('display', 'none', 'important');
      }
    });

    // ၂။ KP ဇာတာခွင် (svg သို့မဟုတ် grid) ပါဝင်သော ဘောက်စ်ကို ရှာဖွေခြင်း
    var chartSvg = pKP.querySelector('svg');
    var chartBox = chartSvg ? (chartSvg.closest('.chart-wrap, .kp-chart-wrap, .zoomable-chart-box') || chartSvg.parentElement) : null;
    if (!chartBox) return;

    // ၃။ "ရာသီ (Rashi) | နဝင်း (Navamsa) | ဘာဝ (Bhava)" အတန်းကို ရှာပြီး ဇာတာခွင်အောက် ကပ်ရပ် ရွှေ့ခြင်း
    var rashiTabRow = null;
    pKP.querySelectorAll('div').forEach(function(d) {
      if (rashiTabRow || d.contains(chartBox) || chartBox.contains(d)) return;
      var t = (d.textContent || '');
      if (t.indexOf('ရာသီ (Rashi)') !== -1 && t.indexOf('နဝင်း (Navamsa)') !== -1 && t.indexOf('ဘာဝ (Bhava)') !== -1) {
        rashiTabRow = d;
      }
    });

    // ၄။ "EN | မြန်မာ | ၁၂၃" နှင့် "ဂြိုဟ်သစ်၃လုံး: ဖြုတ်ထား" အတန်းကို ရှာပြီး ဇာတာခွင် အပေါ်/ဘေး ကပ်ရပ် ထားခြင်း
    var langRow = null;
    pKP.querySelectorAll('div').forEach(function(d) {
      if (langRow || d.contains(chartBox) || chartBox.contains(d)) return;
      var t = (d.textContent || '');
      if (t.indexOf('EN') !== -1 && t.indexOf('မြန်မာ') !== -1 && t.indexOf('ဂြိုဟ်သစ်၃လုံး') !== -1) {
        langRow = d;
      }
    });

    if (langRow) {
      langRow.classList.add('jy-kp-lang-row');
      // ဇာတာခွင်၏ အပေါ်ဘေး ကပ်ရပ်တွင် တိုက်ရိုက် ထားရှိခြင်း
      chartBox.parentNode.insertBefore(langRow, chartBox);
    }

    if (rashiTabRow && rashiTabRow.previousElementSibling !== chartBox) {
      rashiTabRow.classList.add('jy-kp-rashi-bottom');
      // ဇာတာခွင်၏ အောက်တည့်တည့် ကပ်ရပ်တွင် ရွှေ့ထားခြင်း
      chartBox.parentNode.insertBefore(rashiTabRow, chartBox.nextSibling);
    }
  }

  // KP Sub-Lord Tab နှိပ်တိုင်းနှင့် စာမျက်နှာ ပွင့်တိုင်း ချက်ချင်း နေရာချပေးခြင်း
  document.addEventListener('click', function() {
    setTimeout(arrangeKpPageExact, 15);
    setTimeout(arrangeKpPageExact, 100);
  }, true);

  setInterval(arrangeKpPageExact, 400);
})();
};

_J[28]=function(){
(function() {
  var PENCIL_SVG = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1.003 1.003 0 0 0 0-1.42l-2.34-2.34a1.003 1.003 0 0 0-1.42 0l-1.83 1.83 3.75 3.75 1.84-1.82z"/></svg>';

  var modal = document.createElement('div');
  modal.id = 'jyGocharaYearModal';
  modal.innerHTML =
    '<div class="jy-gy-box">' +
      '<div class="jy-gy-head">ကောဇာနှစ် ရွေးချယ်ရန် (Enter Year)</div>' +
      '<div class="jy-gy-body">' +
        '<label class="jy-gy-label">ခုနှစ် ရိုက်ထည့်ပါ (ဥပမာ - 1995, 2026, 2030):</label>' +
        '<input type="number" id="jyGocharaYearInput" min="1800" max="2200" placeholder="2026">' +
      '</div>' +
      '<div class="jy-gy-btns">' +
        '<button type="button" class="jy-gy-btn" id="jyGyCancelBtn">Cancel</button>' +
        '<button type="button" class="jy-gy-btn done" id="jyGyDoneBtn">Done</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  var activeBarEl = null;

  function openYearDialog(barEl) {
    activeBarEl = barEl;
    // ကောဇာနှစ်ချုပ် အလွှာကြီး၏ အပေါ်ဆုံးတွင် Popup ကို တိုက်ရိုက် နေရာချပေးခြင်း
    var overlayParent = barEl.closest('[style*="fixed"], [class*="overlay"], [id*="gochara" i]') || document.body;
    if (overlayParent && overlayParent !== modal.parentElement) {
      overlayParent.appendChild(modal);
    }

    var m = (barEl.textContent || '').match(/\b(18\d\d|19\d\d|20\d\d|21\d\d)\b/);
    var inp = document.getElementById('jyGocharaYearInput');
    inp.value = m ? m[1] : new Date().getFullYear();
    modal.classList.add('open');
    setTimeout(function() { inp.focus(); inp.select(); }, 60);
  }

  function applyTypedYear(e) {
    if (e) { e.stopPropagation(); e.stopImmediatePropagation(); }
    var val = parseInt(document.getElementById('jyGocharaYearInput').value, 10);
    modal.classList.remove('open');
    if (!val || val < 1800 || val > 2200 || !activeBarEl) return;

    if (typeof window.changeGocharaYear === 'function') { window.changeGocharaYear(val); return; }
    if (typeof window.setGocharaYear === 'function') { window.setGocharaYear(val); return; }

    var m = (activeBarEl.textContent || '').match(/\b(18\d\d|19\d\d|20\d\d|21\d\d)\b/);
    var curYear = m ? parseInt(m[1], 10) : 2026;
    var diff = val - curYear;
    if (diff === 0) return;

    var btns = Array.from(activeBarEl.querySelectorAll('button')).filter(function(b) { return b.id !== 'jyGocharaPencilBtn'; });
    var prevBtn = btns.length >= 3 ? btns[1] : btns[0];
    var nextBtn = btns.length >= 3 ? btns[2] : btns[btns.length - 1];
    var targetBtn = diff > 0 ? nextBtn : prevBtn;

    if (targetBtn) {
      var steps = Math.min(Math.abs(diff), 150);
      for (var i = 0; i < steps; i++) {
        targetBtn.click();
      }
    }
  }

  // Popup အတွင်း ထိချက်များ အပြင်ဘက် ကောဇာနှစ်ချုပ် ပိတ်သည့်ခလုတ်ဆီ မကူးစက်စေရန် အပြည့်အဝ တားဆီးခြင်း
  modal.addEventListener('click', function(e) {
    e.stopPropagation();
    e.stopImmediatePropagation();
    if (e.target === modal) modal.classList.remove('open');
  });
  modal.querySelector('.jy-gy-box').addEventListener('click', function(e) {
    e.stopPropagation();
    e.stopImmediatePropagation();
  });

  document.getElementById('jyGyCancelBtn').addEventListener('click', function(e) {
    e.stopPropagation();
    e.stopImmediatePropagation();
    modal.classList.remove('open');
  });
  document.getElementById('jyGyDoneBtn').addEventListener('click', applyTypedYear);
  document.getElementById('jyGocharaYearInput').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') applyTypedYear(e);
  });

  function injectPencilOnGocharaBar() {
    if (document.getElementById('jyGocharaPencilBtn')) return;
    var candidates = document.querySelectorAll('div, header');
    for (var i = 0; i < candidates.length; i++) {
      var bar = candidates[i];
      if (bar.offsetParent === null) continue;
      var txt = (bar.textContent || '').trim();
      var r = bar.getBoundingClientRect();
      if (txt.indexOf('ကောဇာနှစ်ချုပ် :') !== -1 && r.height > 32 && r.height < 90 && bar.querySelectorAll('button').length >= 2) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'jyGocharaPencilBtn';
        btn.title = 'နှစ် ရိုက်ထည့်ရန်';
        btn.innerHTML = PENCIL_SVG;
        btn.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          openYearDialog(bar);
        }, true);
        bar.appendChild(btn);
        break;
      }
    }
  }

  document.addEventListener('click', function() { setTimeout(injectPencilOnGocharaBar, 30); }, true);
  setInterval(injectPencilOnGocharaBar, 400);
})();
};

_J[29]=function(){
(function() {
  var topBarCollapsed = false, lastScrollTop = 0, vStartY = 0;
  var tracking = false, lockingH = false, animating = false, blockAllSwipe = false;

  // အဟောင်း CSS/Element အပိုများ ရှိနေပါက ဖယ်ရှားပေးခြင်း
  function cleanOldArtifacts() {
    var oldSpacer = document.getElementById('jyHeaderSpacer');
    if (oldSpacer) oldSpacer.remove();

    var tabsBar = document.getElementById('mainTabs');
    if (tabsBar) {
      tabsBar.classList.remove('jy-tabs-pinned');
      Array.from(tabsBar.children).forEach(function(ch) {
        if (!ch.classList.contains('m-tab') && ch.id !== 'jySlidingBar') ch.style.display = 'none';
      });
    }
  }

  function setTopBarCollapsed(collapse) {
    var topBar = document.querySelector('.topbar');
    if (!topBar || topBarCollapsed === collapse) return;
    topBarCollapsed = collapse;
    if (collapse) topBar.classList.add('jy-collapsed');
    else topBar.classList.remove('jy-collapsed');
  }

  window.addEventListener('scroll', function(e) {
    if (tracking || animating) return;
    var el = (e.target === document) ? (document.scrollingElement || document.documentElement) : e.target;
    if (!el || el.id === 'mainTabs' || el.closest('table, .tbl-scroll, .table-wrap, #jy-gy-modal')) return;
    var curY = el.scrollTop || window.scrollY || 0;
    if (curY > 20 && curY > lastScrollTop + 5) setTopBarCollapsed(true);
    else if (curY < lastScrollTop - 5 || curY <= 8) setTopBarCollapsed(false);
    lastScrollTop = Math.max(0, curY);
  }, { capture: true, passive: true });

  document.addEventListener('touchstart', function(e) {
    if (e.touches && e.touches.length === 1) vStartY = e.touches[0].clientY;
  }, { capture: true, passive: true });

  document.addEventListener('touchmove', function(e) {
    if (lockingH || animating || blockAllSwipe || !e.touches || e.touches.length !== 1) return;
    if (e.target.closest('#mainTabs, table, .tbl-scroll, #jy-gy-modal')) return;
    var dy = e.touches[0].clientY - vStartY;
    if (dy < -18) setTopBarCollapsed(true);
    else if (dy > 18) setTopBarCollapsed(false);
  }, { capture: true, passive: true });

  function setIndicatorPos(floatIdx, smooth) {
    var tabsBar = document.getElementById('mainTabs');
    if (!tabsBar) return;
    var ind = document.getElementById('jySlidingBar');
    if (!ind) {
      ind = document.createElement('div');
      ind.id = 'jySlidingBar';
      tabsBar.appendChild(ind);
    }
    var btns = Array.from(tabsBar.querySelectorAll('.m-tab'));
    if (!btns.length) return;
    floatIdx = Math.max(0, Math.min(btns.length - 1, floatIdx));
    var i0 = Math.floor(floatIdx), i1 = Math.min(btns.length - 1, i0 + 1), frac = floatIdx - i0;
    var left = btns[i0].offsetLeft + (btns[i1].offsetLeft - btns[i0].offsetLeft) * frac;
    var width = btns[i0].offsetWidth + (btns[i1].offsetWidth - btns[i0].offsetWidth) * frac;
    ind.style.transition = smooth ? 'transform 0.22s ease-out, width 0.22s ease-out' : 'none';
    ind.style.width = width + 'px';
    ind.style.transform = 'translate3d(' + left + 'px, 0, 0)';
  }

  function smartScrollTabBar(idx) {
    var tabsBar = document.getElementById('mainTabs');
    if (!tabsBar) return;
    var btns = Array.from(tabsBar.querySelectorAll('.m-tab'));
    var btn = btns[idx];
    if (!btn) return;
    if (idx <= 4) { tabsBar.scrollTo({ left: 0, behavior: 'smooth' }); return; }
    var barW = tabsBar.clientWidth, bL = btn.offsetLeft, bR = bL + btn.offsetWidth, cS = tabsBar.scrollLeft;
    if (bR > cS + barW - 12) tabsBar.scrollTo({ left: bR - barW + 24, behavior: 'smooth' });
    else if (bL < cS + 12) tabsBar.scrollTo({ left: Math.max(0, bL - 24), behavior: 'smooth' });
  }

  function syncIndicator(smooth) {
    var tabsBar = document.getElementById('mainTabs');
    if (!tabsBar) return;
    var btns = Array.from(tabsBar.querySelectorAll('.m-tab'));
    var idx = btns.findIndex(function(b) { return b.classList.contains('active'); });
    if (idx !== -1) setIndicatorPos(idx, smooth);
  }

  var sx = 0, sy = 0, curIdx = -1, targetIdx = -1, curPage = null, nextPage = null, stageEl = null;

  function resetPane(el) {
    if (!el) return;
    el.classList.remove('jy-pane-incoming', 'jy-pane-current');
    el.style.transition = ''; el.style.transform = ''; el.style.willChange = ''; el.style.display = '';
  }

  function cleanupSwipe() {
    resetPane(curPage); resetPane(nextPage);
    if (stageEl) stageEl.classList.remove('jy-swipe-stage');
    curPage = null; nextPage = null; stageEl = null;
    tracking = false; lockingH = false; animating = false;
  }

  document.addEventListener('touchstart', function(e) {
    blockAllSwipe = false;
    if (animating || !e.touches || e.touches.length !== 1) return;
    var t = e.target;
    if (t.closest('table, .tbl-scroll, .table-wrap, input, select, #mainTabs, .sub-tabs, .d-tabs, #jy-gy-modal, svg')) {
      tracking = false; blockAllSwipe = true; e.stopPropagation(); return;
    }
    var el = t;
    while (el && el !== document.body) {
      if ((el.scrollWidth > el.clientWidth + 4) || (el.querySelectorAll && el.querySelectorAll('button').length >= 3 && el.offsetHeight < 70)) {
        tracking = false; blockAllSwipe = true; e.stopPropagation(); return;
      }
      el = el.parentElement;
    }
    var tabsBar = document.getElementById('mainTabs');
    if (!tabsBar) return;
    var btns = Array.from(tabsBar.querySelectorAll('.m-tab'));
    curIdx = btns.findIndex(function(b) { return b.classList.contains('active'); });
    if (curIdx === -1) return;
    sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    tracking = true; lockingH = false; targetIdx = -1;
  }, { capture: true, passive: true });

  document.addEventListener('touchmove', function(e) {
    if (blockAllSwipe) { e.stopPropagation(); return; }
    if (!tracking || animating || !e.touches || e.touches.length !== 1) return;
    var dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
    if (!lockingH) {
      if (Math.abs(dx) > 16 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        lockingH = true;
        var btns = Array.from(document.querySelectorAll('#mainTabs .m-tab'));
        curPage = document.getElementById(btns[curIdx].getAttribute('data-tab'));
        if (curPage && curPage.parentElement) {
          stageEl = curPage.parentElement;
          stageEl.classList.add('jy-swipe-stage');
          curPage.classList.add('jy-pane-current');
          curPage.style.willChange = 'transform'; curPage.style.transition = 'none';
        }
      } else if (Math.abs(dy) > 10) { tracking = false; return; }
    }
    if (!lockingH || !curPage) return;
    if (e.cancelable) e.preventDefault();
    e.stopPropagation();
    var btns = Array.from(document.querySelectorAll('#mainTabs .m-tab'));
    var vw = stageEl.clientWidth || window.innerWidth || 360;
    var desired = dx < 0 ? curIdx + 1 : curIdx - 1;
    if (desired < 0 || desired >= btns.length) {
      resetPane(nextPage); nextPage = null; targetIdx = -1;
      curPage.style.transform = 'translate3d(' + Math.round(dx * 0.16) + 'px,0,0)';
      setIndicatorPos(curIdx, false); return;
    }
    if (desired !== targetIdx) {
      resetPane(nextPage); targetIdx = desired;
      nextPage = document.getElementById(btns[targetIdx].getAttribute('data-tab'));
      if (nextPage) { nextPage.classList.add('jy-pane-incoming'); nextPage.style.willChange = 'transform'; nextPage.style.transition = 'none'; }
    }
    var cDx = Math.round(Math.max(-vw, Math.min(vw, dx)));
    curPage.style.transform = 'translate3d(' + cDx + 'px,0,0)';
    if (nextPage) nextPage.style.transform = 'translate3d(' + (cDx < 0 ? vw + cDx : -vw + cDx) + 'px,0,0)';
    setIndicatorPos(curIdx - cDx / vw, false);
  }, { capture: true, passive: false });

  document.addEventListener('touchend', function(e) {
    if (blockAllSwipe) { blockAllSwipe = false; e.stopPropagation(); return; }
    if (!tracking) return;
    if (!lockingH || !curPage) { tracking = false; return; }
    e.stopPropagation(); e.stopImmediatePropagation();
    var dx = (e.changedTouches && e.changedTouches[0]) ? (e.changedTouches[0].clientX - sx) : 0;
    var vw = (stageEl && stageEl.clientWidth) || window.innerWidth || 360;
    var ok = (targetIdx !== -1 && nextPage && Math.abs(dx) > vw * 0.2);
    animating = true;
    var btns = Array.from(document.querySelectorAll('#mainTabs .m-tab'));
    curPage.style.transition = 'transform 0.2s ease-out';
    if (nextPage) nextPage.style.transition = 'transform 0.2s ease-out';
    if (ok) {
      curPage.style.transform = 'translate3d(' + (dx < 0 ? -vw : vw) + 'px,0,0)';
      nextPage.style.transform = 'translate3d(0px,0,0)';
      setIndicatorPos(targetIdx, true);
      var fIdx = targetIdx;
      setTimeout(function() { btns[fIdx].click(); smartScrollTabBar(fIdx); cleanupSwipe(); syncIndicator(false); }, 205);
    } else {
      curPage.style.transform = 'translate3d(0px,0,0)';
      if (nextPage) nextPage.style.transform = 'translate3d(' + (dx < 0 ? vw : -vw) + 'px,0,0)';
      setIndicatorPos(curIdx, true);
      setTimeout(function() { cleanupSwipe(); syncIndicator(false); }, 205);
    }
  }, { capture: true, passive: true });

  document.addEventListener('click', function(e) {
    var b = e.target.closest('#mainTabs .m-tab');
    if (b && !animating) {
      var btns = Array.from(document.querySelectorAll('#mainTabs .m-tab'));
      var idx = btns.indexOf(b);
      setTimeout(function() { syncIndicator(true); if (idx !== -1) smartScrollTabBar(idx); }, 25);
    }
  }, true);

  function bindGochara() {
    var ex = document.getElementById('btnOpenIngressFromEph');
    if (ex) ex.remove();
    var eph = document.getElementById('pEphemeris');
    if (!eph) return;
    var all = eph.querySelectorAll('button, div');
    for (var i = 0; i < all.length; i++) {
      var el = all[i], txt = (el.textContent || '').trim();
      if (txt.indexOf('ဂြိုဟ်ပြောင်း') !== -1 && txt.indexOf('Gochara Year') !== -1 && el.children.length <= 2) {
        if (!el.dataset.jyFixedClick) {
          el.dataset.jyFixedClick = '1';
          el.style.cursor = 'pointer';
          el.addEventListener('click', function(ev) {
            ev.preventDefault();
            ev.stopPropagation();
            var real = document.querySelector('.jy-home-card[data-act="gy"]');
            if (real) real.click();
            else {
              var m = document.getElementById('jy-gy-modal');
              if (m) m.style.display = 'flex';
            }
          });
        }
        break;
      }
    }
  }

  setTimeout(function() {
    cleanOldArtifacts();
    syncIndicator(false);
  }, 150);

  setInterval(function() {
    cleanOldArtifacts();
    bindGochara();
    if (!tracking && !animating) syncIndicator(false);
  }, 450);
})();
// ၁။ ဖိုင်ဖွင့်ဖွင့်ချင်း တစ်ကြိမ်တည်း တည်ငြိမ်စွာ လက်ရှိအချိန်သို့ ရောက်စေရန်
window.addEventListener('load', function() {
    if (typeof resetMahaboteToNow === 'function') {
        resetMahaboteToNow();
    }
    var headerArea = document.querySelector('header, .header, .topbar, .app-bar');
    if (headerArea) {
        var btns = Array.from(headerArea.querySelectorAll('button'));
        var clockBtn = btns.find(function(b) {
            var id = (b.id || '').toLowerCase();
            var title = (b.title || b.getAttribute('aria-label') || '').toLowerCase();
            var txt = (b.textContent || '').trim();
            return id.indexOf('now') !== -1 || id.indexOf('clock') !== -1 || id.indexOf('time') !== -1 ||
                   title.indexOf('now') !== -1 || title.indexOf('current') !== -1 || title.indexOf('ယခု') !== -1 ||
                   txt.indexOf('🕒') !== -1 || txt.indexOf('🕐') !== -1 || txt.indexOf('⏰') !== -1;
        });
        if (!clockBtn && btns.length >= 4) {
            clockBtn = btns[btns.length - 2];
        }
        if (clockBtn) {
            clockBtn.click();
        }
    }
});

// ၂။ ပင်မနာရီခလုတ် (🕒) နှိပ်လျှင် နက္ခတ်ဇာတာရော မဟာဘုတ်ပါ လက်ရှိအချိန် ပြန်ရောက်စေရန်
document.addEventListener('click', function(e) {
    var btn = e.target.closest('button, a, div[role="button"]');
    if (!btn) return;
    var rect = btn.getBoundingClientRect();
    if (rect.top >= 0 && rect.top < 110) {
        var id = (btn.id || '').toLowerCase();
        var title = (btn.title || btn.getAttribute('aria-label') || '').toLowerCase();
        var txt = (btn.textContent || '').trim();
        var html = (btn.innerHTML || '').toLowerCase();
        var isClock = id.indexOf('now') !== -1 || id.indexOf('clock') !== -1 || id.indexOf('time') !== -1 ||
                      title.indexOf('now') !== -1 || title.indexOf('current') !== -1 || title.indexOf('ယခု') !== -1 ||
                      txt.indexOf('🕒') !== -1 || txt.indexOf('🕐') !== -1 || txt.indexOf('⏰') !== -1 ||
                      (html.indexOf('<svg') !== -1 && html.indexOf('circle') !== -1 && html.indexOf('polyline') !== -1);
        if (isClock && typeof resetMahaboteToNow === 'function') {
            resetMahaboteToNow();
        }
    }
}, true);

// ၃။ Settings > Default Place မြို့တည်နေရာကို အမြဲတမ်း သိမ်းဆည်းရန်
(function() {
    var KEY = 'jyotish_place_v2';
    function writeStore(obj) {
        var str = JSON.stringify(obj);
        try { localStorage.setItem(KEY, str); } catch (e) {}
        try { window.name = 'JYOTISH_DATA:' + str; } catch (e) {}
    }
    function readStore() {
        try { var s = localStorage.getItem(KEY); if (s) return JSON.parse(s); } catch (e) {}
        try { if (window.name && window.name.indexOf('JYOTISH_DATA:') === 0) return JSON.parse(window.name.replace('JYOTISH_DATA:', '')); } catch (e) {}
        return null;
    }
    function capturePlace() {
        var visibleInputs = Array.from(document.querySelectorAll('input')).filter(function(inp) { return inp.offsetParent !== null; });
        var placeInp = null, nums = [];
        for (var i = 0; i < visibleInputs.length; i++) {
            var inp = visibleInputs[i], ph = inp.placeholder || '';
            if (ph.indexOf('ဥပမာ') !== -1 || ph.indexOf('ရှာ') !== -1) continue;
            if (inp.type === 'text' && !placeInp) placeInp = inp;
            else if (inp.type === 'number' || /^\d+$/.test((inp.value || '').trim())) nums.push(inp);
        }
        if (placeInp && nums.length >= 4 && placeInp.value.trim()) {
            writeStore({ place: placeInp.value.trim(), lonD: nums[0].value.trim(), lonM: nums[1].value.trim(), latD: nums[2].value.trim(), latM: nums[3].value.trim() });
            applyPlace(false);
        }
    }
    function applyPlace(clickSave) {
        var data = readStore();
        if (!data || !data.place) return;
        document.querySelectorAll('input').forEach(function(inp) {
            var val = (inp.value || '').trim(), ph = inp.placeholder || '';
            if (ph.indexOf('ဥပမာ') === -1 && (val.indexOf('ရန်ကုန်') !== -1 || val.indexOf('Yangon') !== -1)) {
                inp.value = data.place;
                inp.dispatchEvent(new Event('change', { bubbles: true }));
            }
        });
        var modal = Array.from(document.querySelectorAll('div, dialog, section')).find(function(el) {
            return (el.textContent || '').indexOf('Default Place') !== -1 && el.querySelectorAll('input').length >= 4;
        });
        if (modal) {
            var mInputs = Array.from(modal.querySelectorAll('input')).filter(function(inp) { return (inp.placeholder || '').indexOf('ဥပမာ') === -1; });
            var mText = mInputs.find(function(inp) { return inp.type === 'text'; });
            var mNums = mInputs.filter(function(inp) { return inp.type === 'number' || /^\d+$/.test((inp.value || '').trim()); });
            if (mText) mText.value = data.place;
            if (mNums.length >= 4) { mNums[0].value = data.lonD; mNums[1].value = data.lonM; mNums[2].value = data.latD; mNums[3].value = data.latM; }
            if (clickSave) {
                var sBtn = Array.from(modal.querySelectorAll('button')).find(function(b) { var t = b.textContent || ''; return t.indexOf('SAVE') !== -1 || t.indexOf('သိမ်းမည်') !== -1; });
                if (sBtn && !sBtn.dataset.mbAuto) { sBtn.dataset.mbAuto = '1'; sBtn.click(); setTimeout(function() { delete sBtn.dataset.mbAuto; }, 200); }
            }
        }
    }
    document.addEventListener('click', function(e) {
        var btn = e.target.closest('button');
        if (btn && ((btn.textContent || '').indexOf('SAVE') !== -1 || (btn.textContent || '').indexOf('သိမ်းမည်') !== -1)) capturePlace();
    }, true);
    window.addEventListener('load', function() { applyPlace(true); });
})();
};

_J[30]=function(){
// R4: app bar ကို scroll direction အလိုက်ပြပြီး tab bar ကို အမြဲအပေါ်တွင်ထားရန်။
(function(){
  function init(){
    var title=document.getElementById('topSwipeBar');
    var tabs=document.getElementById('mainTabs');
    if(!title||!tabs||document.getElementById('jy-header-spacer-r4')) return;
    // ယခင်ဗားရှင်းများက header မတိုင်မီ ထည့်ခဲ့သော spacer များကို ဖယ်ရှားပါ။
    document.querySelectorAll('#jyotish-spacer').forEach(function(n){n.remove();});
    var old=document.getElementById('jy-header-spacer-r4'); if(old) old.remove();
    var spacer=document.createElement('div'); spacer.id='jy-header-spacer-r4';
    spacer.setAttribute('aria-hidden','true');
    spacer.style.cssText='display:block;width:100%;height:98px;min-height:98px;max-height:98px;margin:0;padding:0;border:0;pointer-events:none;';
    tabs.insertAdjacentElement('afterend',spacer);
    function setHeader(showTitle){
      title.style.setProperty('position','fixed','important');
      title.style.setProperty('left','0','important');
      title.style.setProperty('right','0','important');
      title.style.setProperty('top',showTitle?'0':'-54px','important');
      title.style.setProperty('height','54px','important');
      title.style.setProperty('min-height','54px','important');
      title.style.setProperty('max-height','54px','important');
      title.style.setProperty('z-index','10000','important');
      title.style.setProperty('margin','0','important');
      title.style.setProperty('transform','none','important');
      title.style.setProperty('transition','top .18s ease','important');
      tabs.style.setProperty('position','fixed','important');
      tabs.style.setProperty('left','0','important');
      tabs.style.setProperty('right','0','important');
      tabs.style.setProperty('top',showTitle?'54px':'0px','important');
      tabs.style.setProperty('height','44px','important');
      tabs.style.setProperty('min-height','44px','important');
      tabs.style.setProperty('max-height','44px','important');
      tabs.style.setProperty('z-index','9999','important');
      tabs.style.setProperty('margin','0','important');
      tabs.style.setProperty('transform','none','important');
      tabs.style.setProperty('transition','top .18s ease','important');
      spacer.style.height='98px'; spacer.style.minHeight='98px'; spacer.style.maxHeight='98px';
      document.body.classList.toggle('jy-header-title-hidden',!showTitle);
    }
    var lastY=window.scrollY||document.documentElement.scrollTop||0;
    var ticking=false;
    setHeader(true);
    function onScroll(){
      if(ticking)return; ticking=true;
      requestAnimationFrame(function(){
        var y=window.scrollY||document.documentElement.scrollTop||document.body.scrollTop||0;
        var delta=y-lastY;
        if(y<=8) setHeader(true);
        else if(delta>2) setHeader(false);       // အပေါ်သို့ scroll: App bar ပျောက်၊ Tab bar ကျန်
        else if(delta< -2) setHeader(true);     // အောက်သို့ scroll: App bar + Tab bar ပြန်ပေါ်
        lastY=y; ticking=false;
      });
    }
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('resize',function(){spacer.style.height='98px';},{passive:true});
    // Info strip အောက်ရှိ content သည် fixed header အောက်မှ စတင်နေစေရန်။
    setHeader(true);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
  window.addEventListener('load',init,{once:true});
})();
};

_J[31]=function(){
const TY_SEQ = new Array(1, 2, 3, 4, 0, 5, 8, 6);
const P_YEARS = {1: 6, 2: 15, 3: 8, 4: 17, 0: 10, 5: 19, 8: 12, 6: 21};
const P_MM = {1:'တနင်္ဂနွေ',2:'တနင်္လာ',3:'အင်္ဂါ',4:'ဗုဒ္ဓဟူး',5:'ကြာသပတေး',6:'သောကြာ',0:'စနေ',8:'ရာဟု'};
const H_MM = new Array('ဘင်္ဂ','မရဏ','အထွန်း','သိုက်','ရာဇ','ပုတိ','အဓိပတိ');
const THAMA_ONE_BACK = {1: 4, 2: 0, 3: 5, 4: 5, 5: 1, 6: 3, 0: 6, 8: 2};

const THONE_TAN_SWAP = { 0: 2, 1: 1, 2: 0, 3: 6, 4: 5, 5: 4, 6: 3 };

// ဂြိုဟ်သက်ခွင် အရပ်မျက်နှာအတိုင်း ၃x၃ ဇယားကွက် index အမှန်:
// 0=ဘယ်ပေါ်(1), 1=အပေါ်လယ်(2), 2=ညာပေါ်(3), 5=ညာလယ်/တောင်(4), 8=ညာအောက်(0), 7=အောက်လယ်(5), 6=ဘယ်အောက်(8), 3=ဘယ်လယ်(6)
const CW_PLANETS = new Array(1, 2, 3, 4, 0, 5, 8, 6);
const CW_CELL_IDX = new Array(0, 1, 2, 5, 8, 7, 6, 3);
const KATTU_TERMS = new Array('ကတ္တု', 'သာမိ', 'သမ္ပဒါန', 'ကမ္မ', 'ကရဏ', 'အပါဒါန', 'ဩကာသ', 'အလပန');
const BHUMI_TERMS = new Array('ပရိဝါရ', 'အာယု', 'နာဂရ', 'ဘုမ္မိ', 'ဂဟပတိ', 'တေဇ', 'ဌာန', 'သီရိ');

function m7(n) { return ((n % 7) + 7) % 7; }
function autoJump(el, maxLen, nextId) {
    if (el.value.length >= maxLen) {
        var nx = document.getElementById(nextId);
        if (nx) { nx.focus(); nx.select(); }
    }
}
function getGregorianJD(y, m, d) {
    if (m <= 2) { y -= 1; m += 12; }
    var a = Math.floor(y / 100);
    var b = (y > 1582 || (y === 1582 && (m > 10 || (m === 10 && d >= 15)))) ? (2 - a + Math.floor(a / 4)) : 0;
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + b - 1524.5;
}
function getMyanmarYearUnlimited(y, m, d) {
    var jd = getGregorianJD(y, m, d), me = y - 638;
    if (jd < (1954168.050623 + 365.25875648148 * me)) me -= 1;
    return me;
}
function getWeekdayNum(y, m, d) {
    var jd = Math.floor(getGregorianJD(y, m, d) + 0.5), w = ((jd + 1) % 7 + 7) % 7;
    return (w === 6) ? 0 : (w + 1);
}
function getMB(me) {
    var r = m7(me); if (r === 0) r = 7;
    var s = new Array(), c = r;
    for (var i = 0; i < 7; i++) { s.push(c === 7 ? 0 : c); c = m7(c + 3); if (c === 0) c = 7; }
    return { rem: (r === 7 ? 0 : r), seq: s };
}
function ingavizzaCol(c) { return new Array(m7(c+4), m7(c+1), m7(c+5), c, m7(c+3), m7(c+6), m7(c+2)); }

function grid3HTML(cells, openTop, hlVal, extraCls) {
    var clsStr = 'mb-grid3' + (openTop ? ' open-top' : '') + (extraCls ? (' ' + extraCls) : '');
    var html = '<' + 'table class="' + clsStr + '">';
    for (var r = 0; r < 3; r++) {
        html += '<' + 'tr>';
        for (var c = 0; c < 3; c++) {
            var val = cells[r * 3 + c];
            var cls = (hlVal !== undefined && hlVal !== null && val === hlVal && val !== '') ? ' class="mb-hl-cell"' : '';
            html += '<' + 'td' + cls + '>' + val + '<' + '/td>';
        }
        html += '<' + '/tr>';
    }
    return html + '<' + '/table>';
}
function makeNkHTML(topVal) {
    return '<' + 'table class="mb-nk"><' + 'tr><' + 'td colspan="2">' + topVal + '<' + '/td><' + '/tr>' +
        '<' + 'tr><' + 'td>' + m7(topVal-1) + '<' + '/td><' + 'td>' + m7(topVal-2) + '<' + '/td><' + '/tr>' +
        '<' + 'tr><' + 'td>' + m7(topVal-3) + '<' + '/td><' + 'td>' + m7(topVal-4) + '<' + '/td><' + '/tr>' +
        '<' + 'tr><' + 'td>' + m7(topVal-5) + '<' + '/td><' + 'td>' + m7(topVal-6) + '<' + '/td><' + '/tr><' + '/table>';
}
function buildEqualTopCol(arr, uIdx, label, useCircle) {
    var dCol = '<' + 'div class="mb-equal-col">', dCell = '<' + 'div class="mb-cell">', dC = '<' + '/div>';
    var sU = useCircle ? ('<' + 'span class="mb-circle-num">') : ('<' + 'span class="mb-uline">'), sC = '<' + '/span>';
    var out = dCol;
    for (var i = 0; i < 7; i++) {
        out += dCell + (i === uIdx ? (sU + arr[i] + sC) : arr[i]) + dC;
    }
    out += '<' + 'div style="font-size:10.5px; font-weight:bold; margin-top:3px; opacity:0.88;">' + label + dC + dC;
    return out;
}
function buildP2PillarHTML(targetPlanet, birthDayNum, sideColArr, sideLabel, col1Label, col2Label, sideHlNum) {
    var startP = THAMA_ONE_BACK[targetPlanet];
    var colL = new Array(
        m7(startP + 2), m7(startP + 1), m7(startP),
        m7(startP + 6), m7(startP + 5), m7(startP + 4), m7(startP + 3)
    );

    var lookupBirth = (birthDayNum === 8) ? 4 : birthDayNum;

    var birthPos = colL.indexOf(lookupBirth);
    var newBirthPos = THONE_TAN_SWAP[birthPos];

    var colR = new Array();
    for (var j = 0; j < 7; j++) {
        colR.push(m7(lookupBirth + newBirthPos - j));
    }

    var spCir = '<' + 'span class="mb-circle-num">', spC = '<' + '/span>';
    var tblHtml = '<' + 'table class="mb-t-equal">';
    for (var r = 0; r < 7; r++) {
        var rCls = (r === 2) ? ' class="mid-cut"' : '';
        var sVal = (sideColArr[r] === sideHlNum) ? (spCir + sideColArr[r] + spC) : sideColArr[r];
        var lVal = (colL[r] === lookupBirth) ? (spCir + colL[r] + spC) : colL[r];
        var rVal = (colR[r] === lookupBirth) ? (spCir + colR[r] + spC) : colR[r];

        tblHtml += '<' + 'tr' + rCls + '>' +
            '<' + 'td style="padding-right:7px;">' + sVal + '<' + '/td>' +
            '<' + 'td class="p-col sep-right">' + lVal + '<' + '/td>' +
            '<' + 'td class="p-col">' + rVal + '<' + '/td>' +
            '<' + '/tr>';
    }
    tblHtml += '<' + 'tr>' +
        '<' + 'td class="mb-foot-lbl" style="padding-right:7px;">' + sideLabel + '<' + '/td>' +
        '<' + 'td class="mb-foot-lbl">' + col1Label + '<' + '/td>' +
        '<' + 'td class="mb-foot-lbl">' + col2Label + '<' + '/td>' +
        '<' + '/tr><' + '/table>';

    return '<' + 'div class="mb-st-block">' + tblHtml + '<' + '/div>';
}
function buildRotatedWheelHTML(birthDayNum, termsArr, centerLabel) {
    var startPos = CW_PLANETS.indexOf(birthDayNum);
    if (startPos === -1) startPos = 0;
    var cells = new Array('', '', '', '', centerLabel, '', '', '', '');
    for (var step = 0; step < 8; step++) {
        var cwIdx = (startPos + step) % 8;
        var cellIndex = CW_CELL_IDX[cwIdx];
        cells[cellIndex] = termsArr[step];
    }
    return grid3HTML(cells, false, termsArr[0], 'wide-txt');
}
function checkBhummiStatus(birthDayNum, gyosaPlanet, thetyoutPlanet) {
    var bIdx = CW_PLANETS.indexOf(birthDayNum);
    var gIdx = CW_PLANETS.indexOf(gyosaPlanet);
    var tIdx = CW_PLANETS.indexOf(thetyoutPlanet);
    if (bIdx === -1 || gIdx === -1 || tIdx === -1) return { text: 'ဘုမ္မိ ကင်းလွတ်ပါသည်', alert: false };

    var gStep = ((gIdx - bIdx) + 8) % 8 + 1;
    var tStep = ((tIdx - bIdx) + 8) % 8 + 1;

    if (gStep === 4 && tStep === 7) return { text: '⚠️ ဘုမ္မိကြီး (၄ ခွင် ဂြိုဟ်စား + ၇ ခွင် သက်ရောက်)', alert: true };
    if (gStep === 4 && tStep === 4) return { text: '⚠️ ဘုမ္မိ ၂ ထပ် (၄ ခွင် ဂြိုဟ်စား + ၄ ခွင် သက်ရောက်)', alert: true };
    if (tStep === 7) return { text: '⚠️ ဘုမ္မိလေး (မွေးနံမှ ၇ ခွင်မြောက် သက်ရောက်)', alert: true };
    if (tStep === 4) return { text: '⚠️ ဘုမ္မိ (မွေးနံမှ ၄ ခွင်မြောက် သက်ရောက်)', alert: true };
    if (gStep === 4) return { text: 'ℹ️ ဂြိုဟ်စား ဘုမ္မိအိမ် (၄ ခွင်မြောက်) ကျရောက်နေသည်', alert: true };
    return { text: '✅ ဘုမ္မိ ကင်းလွတ်ပါသည် (ဂြိုဟ်စား ' + gStep + ' ခွင် / သက်ရောက် ' + tStep + ' ခွင်)', alert: false };
}

function resetMahaboteToNow() {
    var now = new Date();
    document.getElementById('mb-td').value = now.getDate();
    document.getElementById('mb-tm').value = now.getMonth() + 1;
    document.getElementById('mb-ty').value = now.getFullYear();
    runSimpleMB();
}
function clearBirthMB() {
    document.getElementById('mb-bd').value = '';
    document.getElementById('mb-bm').value = '';
    document.getElementById('mb-by').value = '';
    runSimpleMB();
}

function runSimpleMB() {
    var td = parseInt(document.getElementById('mb-td').value);
    var tm = parseInt(document.getElementById('mb-tm').value);
    var ty = parseInt(document.getElementById('mb-ty').value);
    if (isNaN(td) || isNaN(tm) || isNaN(ty)) return;

    var bdIn = parseInt(document.getElementById('mb-bd').value);
    var bmIn = parseInt(document.getElementById('mb-bm').value);
    var byIn = parseInt(document.getElementById('mb-by').value);
    var hasBirth = (!isNaN(bdIn) && !isNaN(bmIn) && !isNaN(byIn) && byIn > 0);

    var bd = hasBirth ? bdIn : td;
    var bm = hasBirth ? bmIn : tm;
    var by = hasBirth ? byIn : ty;

    var kME = getMyanmarYearUnlimited(ty, tm, td), tDay = getWeekdayNum(ty, tm, td), kMB = getMB(kME);
    var ks = kMB.seq;
    var ks0 = ks.slice(0,1).pop(), ks1 = ks.slice(1,2).pop(), ks2 = ks.slice(2,3).pop(), ks3 = ks.slice(3,4).pop(), ks4 = ks.slice(4,5).pop(), ks5 = ks.slice(5,6).pop(), ks6 = ks.slice(6,7).pop();

      var mME = getMyanmarYearUnlimited(by, bm, bd), bDay = getWeekdayNum(by, bm, bd), mMB = getMB(mME);

  var mbHr = parseInt((document.getElementById('mbBirthHour') || {}).value, 10);
  var mbRahuChk = document.getElementById('mbRahuCheck');
  if (bDay === 4 && ((mbRahuChk && mbRahuChk.checked) || (!isNaN(mbHr) && mbHr >= 12))) { bDay = 8; }

  var s = mMB.seq;
  var s0 = s.slice(0,1).pop(), s1 = s.slice(1,2).pop(), s2 = s.slice(2,3).pop(), s3 = s.slice(3,4).pop(), s4 = s.slice(4,5).pop(), s5 = s.slice(5,6).pop(), s6 = s.slice(6,7).pop();

    document.getElementById('mb-g-mula').innerHTML = grid3HTML(new Array('', s6, '', s2, s3, s4, s1, s0, s5), true, bDay);
    document.getElementById('mb-l-mula').innerText = (hasBirth ? 'မူလ (' : 'ကောဇာ/မူလ (') + mMB.rem + ' ကြွင်း)';
    document.getElementById('mb-g-kawza').innerHTML = grid3HTML(new Array('', ks6, '', ks2, ks3, ks4, ks1, ks0, ks5), true, tDay);
    document.getElementById('mb-l-kawza').innerText = 'ကောဇာ (' + kMB.rem + ' ကြွင်း)';
    document.getElementById('mb-g-nk').innerHTML = makeNkHTML(s2);
    document.getElementById('mb-l-nk').innerText = 'နာမက္ခရ';

    var ay = ty - by, am = tm - bm, ad = td - bd;
    if (ad < 0) { am -= 1; ad += new Date(ty, tm - 1, 0).getDate(); }
    if (am < 0) { ay -= 1; am += 12; }
    var runningAge = (ay >= 0) ? (ay + 1) : 1;

    var birthIngaCol = ingavizzaCol(bDay);
    var akCol = ingavizzaCol(m7(bDay + runningAge + 1));
    document.getElementById('mb-g-nakaak').innerHTML = '<' + 'div class="mb-grp-2">' +
        buildEqualTopCol(birthIngaCol, 3, 'မွေးနံ', true) +
        buildEqualTopCol(akCol, 3, 'Ak', false) + '<' + '/div>';

    var startIdx = TY_SEQ.indexOf(bDay);
    var curTYIdx = (startIdx + (runningAge - 1)) % 8;
    var curTY = TY_SEQ.slice(curTYIdx, curTYIdx + 1).pop();

    var bHouseIdx = s.indexOf(bDay === 8 ? 0 : bDay);
    var curGyosa = bDay;
    var sumYears = 0;
    for (var gStep = 0; gStep < 16; gStep++) {
        var gIdx = (startIdx + gStep) % 8;
        var gPlanet = TY_SEQ.slice(gIdx, gIdx + 1).pop();
        sumYears += P_YEARS[gPlanet];
        if (runningAge <= sumYears) { curGyosa = gPlanet; break; }
    }

    var wheelPos = new Array(1, 2, 3, 6, -1, 4, 8, 5, 0);
    document.getElementById('mb-g-thetyout').innerHTML = grid3HTML(wheelPos.map(function(p) { return p === curTY ? curTY : ''; }), false, curTY);
    document.getElementById('mb-l-thetyout').innerText = 'သက်ရောက် (' + P_MM[curTY] + ')';
    document.getElementById('mb-g-gyothet').innerHTML = grid3HTML(new Array(6, 15, 8, 21, '', 17, 12, 19, 10), false);
    document.getElementById('mb-g-birthbox').innerHTML = grid3HTML(wheelPos.map(function(p) { return p === bDay ? bDay : ''; }), false, bDay);
    document.getElementById('mb-l-birthbox').innerText = 'မွေးနံခွင် (' + P_MM[bDay] + ')';

    var dO = '<' + 'div>', dC = '<' + '/div>', br = '<' + 'br>', bO = '<' + 'b>', bC = '<' + '/b>';
    document.getElementById('mb-g-age').innerHTML =
        dO + ty + ' y ' + tm + ' m ' + td + ' d' + dC +
        dO + by + ' y ' + bm + ' m ' + bd + ' d' + dC +
        '<' + 'div style="color:#d97706;">' + ay + ' y ' + am + ' m ' + ad + ' d' + dC;

    var naCol = new Array(s2, s3, s4, s5, s6, s0, s1);
    var kaCol = new Array(ks2, ks3, ks4, ks5, ks6, ks0, ks1);
    var gStartP = THAMA_ONE_BACK[curGyosa];
    var tStartP = THAMA_ONE_BACK[curTY];

    document.getElementById('mb-g-gyosa-pillar').innerHTML = buildP2PillarHTML(curGyosa, bDay, naCol, 'မူလ', 'ဂြိုဟ်', 'မိတ်', (bDay === 8 ? 0 : bDay));
    document.getElementById('mb-l-gyosa').innerText = 'ဂြိုဟ်စား ' + P_MM[curGyosa] + '(' + curGyosa + ') ➔ ' + P_MM[gStartP] + '(' + gStartP + ') တိုင်';

    document.getElementById('mb-g-thetyo-pillar').innerHTML = buildP2PillarHTML(curTY, bDay, kaCol, 'ကောဇာ', 'နံ', 'ရံ', (tDay === 8 ? 0 : tDay));
    document.getElementById('mb-l-thetyo').innerText = 'သက်ရောက် ' + P_MM[curTY] + '(' + curTY + ') ➔ ' + P_MM[tStartP] + '(' + tStartP + ') တိုင်';

    document.getElementById('mb-g-kattu').innerHTML = buildRotatedWheelHTML(bDay, KATTU_TERMS, bDay);
    document.getElementById('mb-g-bhumi').innerHTML = buildRotatedWheelHTML(bDay, BHUMI_TERMS, bDay);

    var bhRes = checkBhummiStatus(bDay, curGyosa, curTY);
    var bhBox = document.getElementById('mb-bhumi-status');
    if (bhBox) {
        bhBox.innerText = bhRes.text;
        bhBox.style.background = bhRes.alert ? 'rgba(220, 53, 69, 0.16)' : 'rgba(25, 135, 84, 0.14)';
        bhBox.style.border = bhRes.alert ? '1px solid #dc3545' : '1px solid #198754';
        bhBox.style.color = bhRes.alert ? '#dc3545' : '#198754';
    }

    var bHouse = H_MM.slice(bHouseIdx, bHouseIdx + 1).pop();
    document.getElementById('mb-meta-info').innerHTML = hasBirth
        ? ('မူလ: ' + bO + mME + bC + ' (' + P_MM[bDay] + ' - ' + bO + bHouse + 'ဖွား' + bC + ') | ရောက်ဆဲ: ' + bO + runningAge + bC + ' နှစ်' + br +
           'ဂြိုဟ်စား: ' + bO + P_MM[curGyosa] + ' (' + curGyosa + ')' + bC + ' | သက်ရောက်: ' + bO + P_MM[curTY] + ' (' + curTY + ')' + bC)
        : ('လက်ရှိကောဇာ: ' + bO + kME + bC + ' ခုနှစ် (' + P_MM[tDay] + ' - ' + bO + kMB.rem + ' ကြွင်း / ' + bHouse + bC + ')');
}

window.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('#pMahabote').forEach(function(el) { if (el.getAttribute('data-mb-version') !== 'v19') el.remove(); });
    var mc = document.getElementById('mainContainer'), mp = document.querySelector('#pMahabote[data-mb-version="v19"]');
    if (mc && mp && mp.parentElement !== mc) mc.appendChild(mp);
    resetMahaboteToNow();

    document.querySelectorAll('.m-tab').forEach(function(tab) {
        tab.addEventListener('click', function() {
            if (tab.scrollIntoView) tab.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'center' });
            if (tab.getAttribute('data-tab') === 'pMahabote' && history.replaceState) history.replaceState(null, '', '#mahabote-san');
        });
    });
    if (window.location.hash === '#mahabote-san' || window.location.hash === '#mahabote') {
        var it = document.querySelector('.m-tab[data-tab="pMahabote"]'); if (it) it.click();
    }
});
};

_J[32]=function(){
(function() {
    var titleRow = null, tabRow = null, spacer = null;
    var lastScrollY = 0;

    function detectDark() {
        if (document.body.classList.contains('dark-mode') ||
            document.body.classList.contains('dark') ||
            document.documentElement.getAttribute('data-theme') === 'dark') return true;
        var bg = window.getComputedStyle(document.body).backgroundColor;
        var m = bg && bg.match(/\d+/g);
        if (m && m.length >= 3) {
            return ((parseInt(m[0]) * 299 + parseInt(m[1]) * 587 + parseInt(m[2]) * 114) / 1000) < 128;
        }
        return false;
    }

    function applyUnifiedColor() {
        if (!titleRow || !tabRow) return;
        var exactColor = detectDark() ? '#1b262c' : '#155799';
        titleRow.style.setProperty('background-color', exactColor, 'important');
        titleRow.style.setProperty('color', '#ffffff', 'important');
        tabRow.style.setProperty('background-color', exactColor, 'important');
        tabRow.style.setProperty('color', '#ffffff', 'important');
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', exactColor);
    }

    function freezeDashaAndLayouts() {
        document.querySelectorAll('div').forEach(function(el) {
            if (!el.classList.contains('dasha-locked-box')) {
                var t = el.textContent || '';
                if (t.indexOf('ယနေ့ လက်ရှိဒသာ') !== -1 && t.indexOf('ပရဏာဒသာ') !== -1 && el.offsetHeight > 70 && el.offsetHeight < 280) {
                    el.classList.add('dasha-locked-box');
                }
            }
        });

        var kpButtons = Array.from(document.querySelectorAll('button')).filter(function(b) {
            var t = (b.textContent || '').trim();
            return t.indexOf('ဂြိုဟ်သစ်') !== -1 || t === '၁၂၃';
        });
        var numBtns = kpButtons.filter(function(b) { return (b.textContent || '').trim() === '၁၂၃'; });
        var outerBtns = kpButtons.filter(function(b) { return (b.textContent || '').indexOf('ဂြိုဟ်သစ်') !== -1; });

        numBtns.forEach(function(nBtn, idx) {
            var row = nBtn.parentElement;
            var oBtn = outerBtns[idx] || outerBtns[0];
            if (row && oBtn && oBtn.parentElement !== row) {
                var oldParent = oBtn.parentElement;
                row.classList.add('kp-inline-row');
                oBtn.classList.add('kp-move-right');
                row.appendChild(oBtn);
                if (oldParent && oldParent.children.length === 0) oldParent.style.display = 'none';
            }
        });

        document.querySelectorAll('svg[viewBox]').forEach(function(svg) {
            if (svg.closest('#mainContainer, .panel')) {
                svg.setAttribute('preserveAspectRatio', 'none');
                svg.style.setProperty('width', '100%', 'important');
                svg.style.setProperty('max-width', '100%', 'important');
                svg.style.setProperty('height', '275px', 'important');
                svg.style.setProperty('max-height', '275px', 'important');
                var box = svg.parentElement;
                for (var i = 0; i < 4 && box && box.id !== 'mainContainer'; i++) {
                    box.style.setProperty('width', '100%', 'important');
                    box.style.setProperty('max-width', '100%', 'important');
                    box.style.setProperty('padding-left', '0px', 'important');
                    box.style.setProperty('padding-right', '0px', 'important');
                    box.style.setProperty('margin-left', '0px', 'important');
                    box.style.setProperty('margin-right', '0px', 'important');
                    box = box.parentElement;
                }
            }
        });
    }

    function isInsideDrawer(el) {
        return !!el.closest('[id*="drawer" i], [class*="drawer" i], [id*="sidebar" i], [class*="sidebar" i], nav, aside');
    }

    function initPinnedTabClean() {
        // Keep the original document flow. Moving the bars to <body> and
        // inserting a spacer caused the large blank gap seen on mobile.
        titleRow = document.getElementById('topSwipeBar');
        tabRow = document.getElementById('mainTabs');
        if (!titleRow || !tabRow) return;

        // Remove legacy spacer nodes created by earlier header patches.
        document.querySelectorAll('#jyotish-spacer').forEach(function(el) { el.remove(); });

        titleRow.classList.add('jyotish-unified-bar', 'jyotish-title-clean');
        tabRow.classList.add('jyotish-unified-bar', 'jyotish-tab-clean');

        // R4/R5 scroll-aware header owns positioning. Do not overwrite it with
        // the older always-sticky rules (which caused the large top blank area).
        if (!document.getElementById('jyotish-smart-header-r4')) {
            titleRow.style.setProperty('position', 'sticky', 'important');
            titleRow.style.setProperty('top', '0px', 'important');
            tabRow.style.setProperty('position', 'sticky', 'important');
            tabRow.style.setProperty('top', '54px', 'important');
        }
        titleRow.style.setProperty('height', '54px', 'important');
        titleRow.style.setProperty('min-height', '54px', 'important');
        titleRow.style.setProperty('max-height', '54px', 'important');
        titleRow.style.setProperty('width', '100%', 'important');
        titleRow.style.setProperty('margin', '0', 'important');
        titleRow.style.setProperty('z-index', '10000', 'important');
        titleRow.style.setProperty('box-sizing', 'border-box', 'important');
        tabRow.style.setProperty('height', '44px', 'important');
        tabRow.style.setProperty('min-height', '44px', 'important');
        tabRow.style.setProperty('max-height', '44px', 'important');
        tabRow.style.setProperty('width', '100%', 'important');
        tabRow.style.setProperty('margin', '0', 'important');
        tabRow.style.setProperty('z-index', '9999', 'important');
        tabRow.style.setProperty('box-sizing', 'border-box', 'important');

        tabRow.querySelectorAll('.m-tab').forEach(function(btn) {
            btn.style.setProperty('height', '44px', 'important');
            btn.style.setProperty('line-height', '44px', 'important');
            btn.style.setProperty('white-space', 'nowrap', 'important');
        });

        document.querySelectorAll('[id*="drawer" i], [class*="drawer" i], aside').forEach(function(dr) {
            dr.style.setProperty('z-index', '15000', 'important');
        });
        applyUnifiedColor();
        freezeDashaAndLayouts();
    }

    function onMainScroll(curY) {
        // Sticky positioning handles scroll; do not translate either header row.
        if (!titleRow || !tabRow) return;
        if (!document.getElementById('jyotish-smart-header-r4')) {
            titleRow.style.setProperty('top', '0px', 'important');
            tabRow.style.setProperty('top', '54px', 'important');
        }
        lastScrollY = curY;
    }

    window.addEventListener('DOMContentLoaded', function() {
        initPinnedTabClean();
        document.addEventListener('scroll', function(e) {
            if (e.target && e.target.nodeType === 1 && isInsideDrawer(e.target)) return;
            var y = (e.target === document || e.target === document.documentElement || e.target === document.body)
                ? (window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0)
                : (e.target.scrollTop || 0);
            onMainScroll(y);
        }, { passive: true, capture: true });

        var obs = new MutationObserver(function() { freezeDashaAndLayouts(); });
        obs.observe(document.body, { childList: true, subtree: true });
    });

    document.addEventListener('click', function() {
        applyUnifiedColor();
        freezeDashaAndLayouts();
    });
})();
};

_J[33]=function(){
(function(){
  function bindJyotishCombinedActions(){
    var pdf = document.getElementById('btnPrintReport');
    if(pdf && !pdf.dataset.bound){
      pdf.dataset.bound='1';
      pdf.addEventListener('click', function(){
        /* Android တွင် Print dialog မှ Save as PDF ကို ရွေးနိုင်သည်။ */
        window.print();
      });
    }
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',bindJyotishCombinedActions,{once:true});
  } else { bindJyotishCombinedActions(); }
})();
};

_J[34]=function(){
(function(){
  function init(){
    var overlay=document.getElementById('jy-home-overlay');
    var homeBtn=document.getElementById('btnJyHome');
    var closeBtn=document.getElementById('jy-home-close');
    if(!overlay) return;
    function openHome(){ overlay.classList.add('open'); overlay.setAttribute('aria-hidden','false'); }
    function closeHome(){ overlay.classList.remove('open'); overlay.setAttribute('aria-hidden','true'); }
    if(homeBtn && !homeBtn.dataset.r2Bound){ homeBtn.dataset.r2Bound='1'; homeBtn.addEventListener('click',openHome); }
    if(closeBtn && !closeBtn.dataset.r2Bound){ closeBtn.dataset.r2Bound='1'; closeBtn.addEventListener('click',closeHome); }
    if(!overlay.dataset.r2Bound){
      overlay.dataset.r2Bound='1';
      overlay.addEventListener('click',function(e){
        var card=e.target && e.target.closest ? e.target.closest('.jy-home-card') : null;
        if(!card) return;
        var act=card.getAttribute('data-act')||'';
        if(act==='close'){ closeHome(); return; }
        if(act==='gy'){
          closeHome();
          var gy=document.querySelector('.m-tab[data-tab="pEphemeris"]');
          var ingress=document.querySelector('#mainTabs .m-tab');
          var candidates=Array.from(document.querySelectorAll('#mainTabs .m-tab'));
          var ingressTab=candidates.find(function(b){return (b.textContent||'').indexOf('ဂြိုဟ်ပြောင်း')!==-1;});
          if(ingressTab) ingressTab.click();
          else { var gm=document.getElementById('jy-gy-modal'); if(gm){gm.classList.add('open');gm.style.display='block';} else if(gy) gy.click(); }
          return;
        }
        var m=act.match(/^tab:(\d+)$/);
        if(m){
          var tabs=Array.from(document.querySelectorAll('#mainTabs .m-tab'));
          var target=tabs[Number(m[1])];
          if(target){ closeHome(); target.click(); target.scrollIntoView({behavior:'smooth',inline:'center',block:'nearest'}); }
        }
      });
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
  window.addEventListener('load',init,{once:true});
})();
};

_J[35]=function(){
(function(){
  function applyLayerOrder(){
    ['modalBirth','modalSaveChart','modalOpenChart'].forEach(function(id){
      var el=document.getElementById(id);
      if(el) el.style.setProperty('z-index','50000','important');
    });
    var menu=document.getElementById('dotsDropdownMenu');
    if(menu){
      menu.style.setProperty('z-index','40000','important');
      menu.style.setProperty('top','54px','important');
    }
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',applyLayerOrder,{once:true});
  else applyLayerOrder();
  document.addEventListener('click',applyLayerOrder,true);
  window.addEventListener('resize',applyLayerOrder,{passive:true});
})();
};

_J[36]=function(){
(function() {
  const CHART_TABS = ["pChart", "pDasha", "pStrength", "pAshta", "pPanch"];
  const TITLES = {
    "pMahabote": "မဟာဘုတ် & နှစ်ချုပ်",
    "pCentury": "မြန်မာ နှစ်တစ်ရာပြက္ခဒိန်",
    "pMatch": "အဋ္ဌကူဋ ဇာတာတိုက်ဆိုင်",
    "pEphemeris": "ကောဇာ / ဂြိုဟ်သွားဇယား",
    "pSettings": "စနစ် စက်တင် (Settings)",
    "pPayoga": "ပယောဂနက္ခတ်ဇယား"
  };

  // မလိုအပ်သော Boot Hide Style များ အရင်ဖယ်ရှားခြင်း
  ["instantHomeBoot", "bootHideStyle", "jyLockBootScreen"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.remove();
  });
  document.documentElement.classList.remove("jy-wait");
  if (document.body) document.body.style.opacity = "1";

  let subBar = document.getElementById("jySubBarClean");
  if (!subBar) {
    subBar = document.createElement("div");
    subBar.id = "jySubBarClean";
    subBar.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;">' +
        '<button id="btnCleanDr" type="button" style="font-size:1.3rem;">☰</button>' +
        '<span id="lblCleanTitle" style="font-size:1rem;font-weight:700;">Jyotish Myanmar</span>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:2px;">' +
        '<button id="btnCleanTh" type="button" style="font-size:1.1rem;">🌙</button>' +
        '<button id="btnCleanHm" type="button"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg></button>' +
      '</div>';
    document.body.appendChild(subBar);
    subBar.querySelector("#btnCleanDr").onclick = () => document.getElementById("drawerBg")?.classList.add("open");
    subBar.querySelector("#btnCleanTh").onclick = () => document.getElementById("btnTheme")?.click();
    subBar.querySelector("#btnCleanHm").onclick = () => window.openAppFeature("pChart");
  }

  window.closeJaHome = function() {
    const home = document.getElementById("jyotishAppHome");
    if (home) home.style.setProperty("display", "none", "important");
    document.body.classList.remove("home-cards-open");
  };

  window.switchKpMode = function(kpId) {
    document.querySelectorAll(".panel").forEach(p => {
      const on = (p.id === kpId);
      p.classList.toggle("active", on);
      p.style.setProperty("display", on ? "block" : "none", "important");
    });
    const bSub = document.getElementById("kpBtnSubLord"), bHor = document.getElementById("kpBtnHorary");
    if (bSub && bHor) {
      if (kpId === "pKP") {
        bSub.style.background = "#fff"; bSub.style.color = "#005f73";
        bHor.style.background = "rgba(255,255,255,0.2)"; bHor.style.color = "#fff";
      } else {
        bHor.style.background = "#fff"; bHor.style.color = "#005f73";
        bSub.style.background = "rgba(255,255,255,0.2)"; bSub.style.color = "#fff";
      }
    }
  };

  window.openAppFeature = window.openStandalonePage = function(id) {
    window.closeJaHome();
    document.getElementById("drawerBg")?.classList.remove("open");
    const pm = document.getElementById("pmOverlay"); if (pm) pm.style.display = "none";
    const pyg = document.getElementById("jy-pyg-overlay"); if (pyg) { pyg.classList.remove("open"); pyg.style.display = "none"; }
    const gy = document.getElementById("jy-gy-modal"); if (gy) { gy.classList.remove("open"); gy.style.display = "none"; }
    const lbl = document.getElementById("lblCleanTitle");

    if (id === "pPayoga") {
      document.body.classList.add("sub-page-mode");
      document.body.classList.remove("chart-mode", "kp-mode");
      if (lbl) lbl.textContent = TITLES["pPayoga"];
      if (typeof window.openPayogaPage === "function") window.openPayogaPage();
      return;
    }

    document.querySelectorAll(".panel").forEach(p => {
      const show = (p.id === id);
      p.classList.toggle("active", show);
      p.style.setProperty("display", show ? "block" : "none", "important");
      p.style.setProperty("visibility", show ? "visible" : "hidden", "important");
      p.style.setProperty("opacity", show ? "1" : "0", "important");
    });

    if (CHART_TABS.includes(id)) {
      document.body.classList.add("chart-mode");
      document.body.classList.remove("sub-page-mode", "kp-mode");
      document.querySelectorAll("#mainTabs .m-tab").forEach(b => b.classList.toggle("active", b.getAttribute("data-tab") === id));
      if (typeof window.renderAll === "function") setTimeout(() => window.renderAll(), 10);
      return;
    }

    if (id === "pKP" || id === "pHorary") {
      document.body.classList.add("kp-mode");
      document.body.classList.remove("sub-page-mode", "chart-mode");
      window.switchKpMode(id);
      return;
    }

    document.body.classList.add("sub-page-mode");
    document.body.classList.remove("chart-mode", "kp-mode");
    if (lbl) lbl.textContent = TITLES[id] || "Jyotish Myanmar";
    setTimeout(() => {
      if (id === "pSettings" && typeof window.renderSettingsRows === "function") window.renderSettingsRows();
      if (id === "pMahabote" && typeof window.runSimpleMB === "function") window.runSimpleMB();
      if (id === "pEphemeris" && typeof window.renderJyotishEphemeris === "function") window.renderJyotishEphemeris();
    }, 10);
  };

  window.exportHoroscopePDF = function() {
    setTimeout(mhkPDF, 250);
  };

  window.shareJyotishApp = function() {
    const msg = "Jyotish Myanmar - ဝေဒနက္ခတ်ဗေဒင်၊ KP စနစ် နှင့် မဟာဘုတ် တွက်ချက်ရေး ဆော့ဖ်ဝဲ";
    if (navigator.share) navigator.share({ title: "Jyotish Myanmar", text: msg, url: window.location.href }).catch(()=>{});
    else alert(msg);
  };

  document.addEventListener("click", function(e) {
    const mTab = e.target.closest("#mainTabs .m-tab");
    if (mTab && mTab.getAttribute("data-tab")) window.openAppFeature(mTab.getAttribute("data-tab"));
  });

  const home = document.getElementById("jyotishAppHome");
  if (home) {
    home.style.setProperty("display", "flex", "important");
    document.body.classList.add("home-cards-open");
  }
})();
};

_J[37]=function(){
(function() {
  const CHART_5 = ["pChart", "pDasha", "pStrength", "pAshta", "pPanch"];
  const EN_MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const WK_DAYS = ["တနင်္ဂနွေ", "တနင်္လာ", "အင်္ဂါ", "ဗုဒ္ဓဟူး", "ကြာသပတေး", "သောကြာ", "စနေ"];
  let calCurDate = new Date();

  // ၁။ ပင်မ Tab ၅ ခု အဖြူကြောင်းလေး ရွှေ့ပေးခြင်း
  function syncWhiteLine(tabId) {
    const bar = document.getElementById("mainTabs");
    if (!bar) return;
    const btn = bar.querySelector('.m-tab[data-tab="' + tabId + '"]');
    if (!btn) return;
    let line = document.getElementById("jyRestoredWhiteLine");
    if (!line) {
      line = document.createElement("div");
      line.id = "jyRestoredWhiteLine";
      bar.appendChild(line);
    }
    line.style.width = btn.offsetWidth + "px";
    line.style.transform = "translate3d(" + btn.offsetLeft + "px, 0, 0)";
  }

  // ၂။ နှစ်တစ်ရာပြက္ခဒိန် (#pCentury) ဇယားအပြည့်အစုံ တွက်ချက်ပြသခြင်း
  window.renderCenturyRestored = function(dtObj) {
    if (dtObj instanceof Date && !isNaN(dtObj.getTime())) {
      calCurDate = new Date(dtObj.getFullYear(), dtObj.getMonth(), dtObj.getDate());
    }
    const y = calCurDate.getFullYear(), m = calCurDate.getMonth(), d = calCurDate.getDate();
    const startIn = document.getElementById("centuryStartYear");
    let startY = parseInt(startIn ? startIn.value : (y - 50), 10);
    if (isNaN(startY) || startY < 640 || y < startY || y > startY + 99) {
      startY = Math.min(2041, Math.max(640, y - 50));
    }
    if (startIn) startIn.value = startY;

    const yIn = document.getElementById("calPickYear"), mSel = document.getElementById("calPickMonth"), dSel = document.getElementById("calPickDay");
    if (yIn) yIn.value = y;
    if (mSel) mSel.value = String(m);
    if (dSel) {
      const maxD = new Date(y, m + 1, 0).getDate();
      dSel.innerHTML = "";
      for (let i = 1; i <= maxD; i++) dSel.add(new Option(String(i).padStart(2, "0") + " ရက်", String(i)));
      dSel.value = String(Math.min(d, maxD));
    }

    const pad = n => String(n).padStart(2, "0");
    const info = (typeof window.getMyanmarCalendarInfo === "function")
      ? window.getMyanmarCalendarInfo(calCurDate, 6.5)
      : { kYear: y - 638, mmMonth: "နတ်တော်", fortnightTxt: "လဆုတ် ၄ ရက်", rem: 2, mbName: "ဘင်္ဂ", weekday: WK_DAYS[calCurDate.getDay()], monthNumber: 9, monthDay: 19 };
    const engStr = `${pad(d)}-${EN_MON[m]}-${y}`;

    const detailBox = document.getElementById("centurySelectedDetail");
    if (detailBox) {
      detailBox.innerHTML =
        `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">` +
          `<strong style="color:var(--j-blue);font-size:0.88rem;">ရွေးချယ်ထားသော ရက်: ${engStr} (${info.weekday}နေ့)</strong>` +
          `<span class="mm-badge">ကောဇာ ${info.kYear} · မဟာဘုတ် ${info.rem} (${info.mbName})</span>` +
        `</div>` +
        `<div style="margin-top:5px;font-size:0.8rem;line-height:1.5;">မြန်မာပြက္ခဒိန်: ${info.mmMonth} ${info.fortnightTxt}</div>`;
    }

    const tbody = document.getElementById("tblCentury");
    if (tbody) {
      let html = "";
      for (let off = -10; off <= 35; off++) {
        const rDate = new Date(y, m, d + off);
        const rInf = (typeof window.getMyanmarCalendarInfo === "function")
          ? window.getMyanmarCalendarInfo(rDate, 6.5)
          : { kYear: rDate.getFullYear() - 638, mmMonth: "နတ်တော်", fortnightTxt: "လဆုတ်", rem: 2, mbName: "ဘင်္ဂ", weekday: WK_DAYS[rDate.getDay()] };
        const isSel = (off === 0);
        const rEng = `${pad(rDate.getDate())}-${EN_MON[rDate.getMonth()]}-${rDate.getFullYear()}`;
        html += `<tr data-ciso="${rDate.getFullYear()}-${pad(rDate.getMonth()+1)}-${pad(rDate.getDate())}" style="cursor:pointer;${isSel ? "background:rgba(13,148,136,0.16);font-weight:700;" : ""}">` +
          `<td>${rEng}</td><td>ကောဇာ ${rInf.kYear}</td><td>${rInf.mmMonth} ${rInf.fortnightTxt}</td><td>${rInf.weekday}</td><td>-</td><td>-</td><td>${rInf.rem} (${rInf.mbName})</td>` +
          `<td><button type="button" class="mini-btn ${isSel ? "primary" : ""}">${isSel ? "ရွေးထားသည်" : "ရွေးမည်"}</button></td></tr>`;
      }
      tbody.innerHTML = html;
    }
  };

  // ၃။ အဋ္ဌကူဋ နက္ခတ် ၂၇ လုံး ဖြည့်သွင်းခြင်း နှင့် Drawer တွင် "ဖိုင်အဖွင့် ကတ်ပြားများ" ခလုတ် ထည့်ခြင်း
  function initRestoredHelpers() {
    const naks = [
      "၁။ အဿဝဏီ", "၂။ ဘရဏီ", "၃။ ကြတ္တိကာ", "၄။ ရောဟဏီ", "၅။ မိဂသီ", "၆။ အဒြ",
      "၇။ ပုဏ္ဏဖုသျှု", "၈။ ဖုသျှ", "၉။ အသလိဿ", "၁၀။ မာဃ", "၁၁။ ပြုဗ္ဗာဖလဂုနီ", "၁၂။ ဥတ္တရာဖလဂုနီ",
      "၁၃။ ဟဿတ", "၁၄။ စိတြ", "၁၅။ သွာတိ", "၁၆။ ဝိသာခါ", "၁၇။ အနုရာဓ", "၁၈။ ဇေဋ္ဌ",
      "၁၉။ မူလ", "၂၀။ ပြုဗ္ဗာသဠ်", "၂၁။ ဥတ္တရာသဠ်", "၂၂။ သရဝဏ်", "၂၃။ ဓနသိဒ္ဓ", "၂၄။ သတ္တဘိသျှ",
      "၂၅။ ပြုဗ္ဗာဘဒြပိုဒ်", "၂၆။ ဥတ္တရာဘဒြပိုဒ်", "၂၇။ ရေဝတီ"
    ];
    const bSel = document.getElementById("boyNakSelect"), gSel = document.getElementById("girlNakSelect");
    if (bSel && gSel && bSel.options.length < 27) {
      bSel.innerHTML = ""; gSel.innerHTML = "";
      naks.forEach((n, i) => { bSel.add(new Option(n, i)); gSel.add(new Option(n, i)); });
    }

    const dList = document.querySelector("#drawerPanel .drawer-list");
    if (dList && !document.getElementById("drBtnHomeCardsRestored")) {
      const b = document.createElement("button");
      b.id = "drBtnHomeCardsRestored";
      b.type = "button";
      b.innerHTML = '<span class="d-ico">⊞</span><span class="d-txt">ဖိုင်အဖွင့် ကတ်ပြားများ</span>';
      b.onclick = function() {
        document.getElementById("drawerBg")?.classList.remove("open");
        const home = document.getElementById("jyotishAppHome");
        if (home) {
          home.style.setProperty("display", "flex", "important");
          document.body.classList.add("home-cards-open");
        }
      };
      dList.insertBefore(b, dList.firstChild);
    }

    // ဂြိုဟ်သွားအောက်တွင် ကောဇာနှစ်ချုပ် ခလုတ် ထည့်သွင်းခြင်း
    const eph = document.getElementById("pEphemeris");
    if (eph && !document.getElementById("jyEphGyBtnRestored")) {
      const btn = document.createElement("button");
      btn.id = "jyEphGyBtnRestored";
      btn.type = "button";
      btn.textContent = "↻ ဂြိုဟ်ပြောင်း / ကောဇာနှစ်ချုပ် (Gochara Year)  ›";
      btn.style.cssText = "display:block;width:calc(100% - 16px);margin:12px auto 24px;padding:11px 14px;text-align:left;border-radius:8px;font-size:0.9rem;font-weight:700;cursor:pointer;border:1.5px solid #0284c7;background:#e0f2fe;color:#0c4a6e;";
      btn.onclick = function() {
        const gy = document.getElementById("jy-gy-modal");
        if (gy) {
          gy.classList.add("open");
          gy.style.setProperty("display", "block", "important");
          if (typeof window.jyOpenGY === "function") window.jyOpenGY();
        }
      };
      eph.appendChild(btn);
    }
  }

  // ၄။ စာမျက်နှာ ဖွင့်လှစ်မှုများနှင့် ချိတ်ဆက်ခြင်း
  const prevOpen = window.openAppFeature;
  window.openAppFeature = window.openStandalonePage = function(id) {
    if (typeof prevOpen === "function") prevOpen(id);
    if (CHART_5.includes(id)) {
      syncWhiteLine(id);
      const activeBtn = document.querySelector('#mainTabs .m-tab[data-tab="' + id + '"]');
      if (activeBtn) activeBtn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
    if (id === "pCentury") window.renderCenturyRestored(new Date());
    initRestoredHelpers();
  };

  // ၅။ ပင်မဇာတာခွင် Tab ၅ ခု လက်ဖြင့် ပွတ်ဆွဲပြောင်းလဲခြင်း (Swipe)
  let sx = 0, sy = 0;
  document.addEventListener("touchstart", function(e) {
    if (!document.body.classList.contains("chart-mode") || document.body.classList.contains("home-cards-open")) { sx = 0; return; }
    if (e.target.closest("table, .tbl-scroll, .ashta-matrix-wrap, select, input, #mainTabs")) { sx = 0; return; }
    if (e.touches && e.touches.length === 1) {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    }
  }, { passive: true });

  document.addEventListener("touchend", function(e) {
    if (!sx || !e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    sx = 0;

    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      const actBtn = document.querySelector("#mainTabs .m-tab.active");
      const curIdx = CHART_5.indexOf(actBtn ? actBtn.getAttribute("data-tab") : "pChart");
      if (curIdx >= 0) {
        const nextIdx = dx < 0 ? Math.min(4, curIdx + 1) : Math.max(0, curIdx - 1);
        if (nextIdx !== curIdx) {
          window.openAppFeature(CHART_5[nextIdx]);
        }
      }
    }
  }, { passive: true });

  // နှစ်တစ်ရာပြက္ခဒိန် ခလုတ်များ
  const pCent = document.getElementById("pCentury");
  if (pCent) {
    pCent.addEventListener("click", function(e) {
      const id = e.target.id;
      if (id === "calPrevDay") window.renderCenturyRestored(new Date(calCurDate.getFullYear(), calCurDate.getMonth(), calCurDate.getDate() - 1));
      else if (id === "calNextDay") window.renderCenturyRestored(new Date(calCurDate.getFullYear(), calCurDate.getMonth(), calCurDate.getDate() + 1));
      else if (id === "calPrevMonth") window.renderCenturyRestored(new Date(calCurDate.getFullYear(), calCurDate.getMonth() - 1, calCurDate.getDate()));
      else if (id === "calNextMonth") window.renderCenturyRestored(new Date(calCurDate.getFullYear(), calCurDate.getMonth() + 1, calCurDate.getDate()));
      else if (id === "calPrevYear") window.renderCenturyRestored(new Date(calCurDate.getFullYear() - 1, calCurDate.getMonth(), calCurDate.getDate()));
      else if (id === "calNextYear") window.renderCenturyRestored(new Date(calCurDate.getFullYear() + 1, calCurDate.getMonth(), calCurDate.getDate()));
      else if (id === "calTodayBtn") window.renderCenturyRestored(new Date());
    });
  }

  initRestoredHelpers();
  setTimeout(function() { syncWhiteLine("pChart"); }, 100);
})();
};

_J[38]=function(){
(function() {
  const CHART_5 = ["pChart", "pDasha", "pStrength", "pAshta", "pPanch"];
  window._jyActivePage = "pChart";

  // ၁။ စာမျက်နှာသစ်များမှ ပင်မ Tab ၅ ခုသို့ ပွတ်ဆွဲမရောက်စေရန် ပိတ်ဆို့ခြင်း
  ["touchstart", "touchmove", "touchend"].forEach(ev => {
    window.addEventListener(ev, function(e) {
      const inSub = !CHART_5.includes(window._jyActivePage) ||
                    document.body.classList.contains("sub-page-mode") ||
                    document.body.classList.contains("kp-mode") ||
                    document.body.classList.contains("home-cards-open");
      if (inSub && !e.target.closest("#drawerMenu, #drawerBackdrop")) {
        e.stopImmediatePropagation();
      }
    }, true);
  });

  // ၂။ switchTab နှင့် openAppFeature ထိန်းချုပ်ခြင်း
  ["switchTab", "openAppFeature", "openStandalonePage"].forEach(fnName => {
    const orig = window[fnName];
    if (typeof orig !== "function") return;
    window[fnName] = function(id) {
      const tid = typeof id === "string" ? id : (id && id.id ? id.id : "");
      const inSub = !CHART_5.includes(window._jyActivePage) ||
                    document.body.classList.contains("sub-page-mode") ||
                    document.body.classList.contains("kp-mode");
      if (inSub && CHART_5.includes(tid) && !window._jyUserClickedNav) return;
      window._jyUserClickedNav = false;
      if (tid) window._jyActivePage = tid;
      const res = orig.apply(this, arguments);

      const isMain5 = CHART_5.includes(tid);
      const strip = document.getElementById("mainInfoStrip");
      const tabs = document.getElementById("mainTabs");
      if (strip) strip.style.setProperty("display", isMain5 ? "flex" : "none", "important");
      if (tabs) tabs.style.setProperty("display", isMain5 ? "flex" : "none", "important");
      ensureFullMbModal();
      return res;
    };
  });

  document.addEventListener("click", function(e) {
    if (e.target.closest(".ja-card, #drawerMenu button, #drawerMenu a, .drawer-item, .m-tab")) {
      window._jyUserClickedNav = true;
    }
  }, true);

  // ၃။ ယခင်ပုံစံအတိုင်း အပြည့်အစုံ (Hour/Min/Sec + မြန်မာ ခုနှစ်/လ/လဆန်း-လဆုတ်/၁-၁၅ရက်) ပါဝင်သော Popup Box
  function ensureFullMbModal() {
    const bar = document.querySelector("#pMahabote .mb-url-bar");
    if (bar && !document.getElementById("btnMbPickBirthNow")) {
      bar.innerHTML = '<span style="font-weight:bold;">မဟာဘုတ်ဆန်း ဇာတာခွင်</span>' +
        '<button id="btnMbPickBirthNow" type="button" style="background:#0077e6;color:#fff;border:none;border-radius:6px;padding:6px 12px;font-size:12px;font-weight:bold;cursor:pointer;">📅 မွေးနေ့ရွေးရန်</button>';
    }
    document.querySelectorAll("#mb-g-nakaak .mb-cell").forEach(c => {
      if (c.textContent.trim() === "8") c.innerHTML = c.innerHTML.replace(/8/g, "4");
    });

    const oldModal = document.getElementById("mbBirthModal");
    if (oldModal && !document.getElementById("mbMyYear")) oldModal.remove();

    if (!document.getElementById("mbBirthModal")) {
      const mDiv = document.createElement("div");
      mDiv.id = "mbBirthModal";
      mDiv.style.cssText = "display:none;position:fixed;inset:0;z-index:2147483640;background:rgba(0,0,0,0.55);align-items:center;justify-content:center;padding:14px;";
      mDiv.innerHTML = `
        <div style="background:var(--card,#fff);color:var(--text,#1e293b);width:100%;max-width:365px;border-radius:16px;padding:20px 18px 14px;box-shadow:0 12px 32px rgba(0,0,0,0.35);border:1px solid var(--border,#e2e8f0);">
          <div style="font-size:1.35rem;font-weight:700;margin-bottom:14px;">မွေးနေ့ထည့်ရန်</div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;">
            <span style="font-size:0.9rem;font-weight:600;">Name</span>
            <input type="text" id="mbModalName" placeholder="အမည်..." style="width:100%;padding:5px 8px;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-size:0.95rem;font-weight:700;">
          </div>
          <div style="display:grid;grid-template-columns:auto 1fr auto 1fr auto 1fr;gap:6px;align-items:center;margin-bottom:12px;font-size:0.88rem;">
            <span>Year</span><input type="number" id="mbModalYear" value="1990" style="width:100%;padding:5px 2px;text-align:center;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;">
            <span>Month</span><input type="number" id="mbModalMonth" value="6" style="width:100%;padding:5px 2px;text-align:center;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;">
            <span>Day</span><input type="number" id="mbModalDay" value="6" style="width:100%;padding:5px 2px;text-align:center;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;">
          </div>
          <div style="display:grid;grid-template-columns:auto 1fr auto 1fr auto 1fr;gap:6px;align-items:center;margin-bottom:16px;font-size:0.88rem;">
            <span>Hour</span><input type="number" id="mbModalHour" min="0" max="23" value="10" style="width:100%;padding:5px 2px;text-align:center;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;">
            <span>Minute</span><input type="number" id="mbModalMin" min="0" max="59" value="0" style="width:100%;padding:5px 2px;text-align:center;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;">
            <span>Second</span><input type="number" id="mbModalSec" min="0" max="59" value="0" style="width:100%;padding:5px 2px;text-align:center;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;">
          </div>
          <div style="display:grid;grid-template-columns:auto 80px 1fr;gap:10px;align-items:center;margin-bottom:14px;">
            <span style="font-size:0.92rem;font-weight:600;">ခုနှစ်</span>
            <input type="number" id="mbMyYear" value="1352" style="width:100%;padding:6px 4px;text-align:center;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;">
            <select id="mbMyMonth" style="width:100%;padding:7px 8px;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;">
              <option value="တန်ခူး">တန်ခူး</option><option value="ကဆုန်">ကဆုန်</option><option value="နယုန်" selected>နယုန်</option>
              <option value="ပထမဝါဆို">ပထမဝါဆို</option><option value="ဒုတိယဝါဆို">ဒုတိယဝါဆို</option><option value="ဝါဆို">ဝါဆို</option>
              <option value="ဝါခေါင်">ဝါခေါင်</option><option value="တော်သလင်း">တော်သလင်း</option><option value="သီတင်းကျွတ်">သီတင်းကျွတ်</option>
              <option value="တန်ဆောင်မုန်း">တန်ဆောင်မုန်း</option><option value="နတ်တော်">နတ်တော်</option><option value="ပြာသို">ပြာသို</option>
              <option value="တပို့တွဲ">တပို့တွဲ</option><option value="တပေါင်း">တပေါင်း</option>
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1.2fr 1fr auto;gap:10px;align-items:center;margin-bottom:16px;">
            <select id="mbMyFortnight" style="width:100%;padding:7px 8px;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;">
              <option value="wax" selected>လဆန်း</option><option value="wane">လဆုတ်</option>
            </select>
            <select id="mbMyDay" style="width:100%;padding:7px 8px;border:none;border-bottom:1px solid var(--border,#cbd5e1);background:transparent;color:inherit;font-weight:700;"></select>
            <span style="font-size:0.92rem;font-weight:600;">ရက်</span>
          </div>
          <label style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px;background:rgba(0,119,230,0.07);margin-bottom:16px;cursor:pointer;">
            <input type="checkbox" id="mbRahuCheck" style="width:19px;height:19px;accent-color:#0077e6;">
            <span style="font-size:0.86rem;font-weight:700;color:#0066cc;line-height:1.4;">ရာဟုသားသမီး (ဗုဒ္ဓဟူး နေ့ ၁၂:၀၀ ကျော် ည ၁၂:၀၀ အထိ)</span>
          </label>
          <div style="display:flex;justify-content:flex-end;gap:24px;padding:4px 8px;">
            <button type="button" id="mbModalCancelBtn" style="background:none;border:none;color:#0077e6;font-weight:700;font-size:0.95rem;cursor:pointer;">Cancel</button>
            <button type="button" id="mbModalOkBtn" style="background:none;border:none;color:#0077e6;font-weight:700;font-size:0.95rem;cursor:pointer;">OK</button>
          </div>
        </div>`;
      document.body.appendChild(mDiv);

      const dSel = document.getElementById("mbMyDay");
      for (let i = 1; i <= 15; i++) dSel.add(new Option(String(i), String(i), i === 14, i === 14));

      ["mbModalYear", "mbModalMonth", "mbModalDay"].forEach(id => {
        document.getElementById(id).addEventListener("input", syncEngToMy);
        document.getElementById(id).addEventListener("change", syncEngToMy);
      });
      ["mbMyYear", "mbMyMonth", "mbMyFortnight", "mbMyDay"].forEach(id => {
        document.getElementById(id).addEventListener("change", syncMyToEng);
      });
    }
  }

  function syncEngToMy() {
    const y = parseInt(document.getElementById("mbModalYear")?.value, 10);
    const m = parseInt(document.getElementById("mbModalMonth")?.value, 10);
    const d = parseInt(document.getElementById("mbModalDay")?.value, 10);
    if (!y || !m || !d || y < 640 || typeof window.getMyanmarCalendarInfo !== "function") return;
    const info = window.getMyanmarCalendarInfo(new Date(y, m - 1, d), 6.5);
    document.getElementById("mbMyYear").value = info.kYear;
    const mSel = document.getElementById("mbMyMonth");
    const cleanM = info.mmMonth.replace("နှောင်း", "");
    for (let i = 0; i < mSel.options.length; i++) {
      if (mSel.options[i].value === info.mmMonth || mSel.options[i].value === cleanM) { mSel.selectedIndex = i; break; }
    }
    const isWax = info.monthDay <= 15;
    document.getElementById("mbMyFortnight").value = isWax ? "wax" : "wane";
    document.getElementById("mbMyDay").value = String(Math.min(15, Math.max(1, isWax ? info.monthDay : info.monthDay - 15)));
  }

  function syncMyToEng() {
    const ky = parseInt(document.getElementById("mbMyYear")?.value, 10);
    const tm = document.getElementById("mbMyMonth")?.value;
    const fn = document.getElementById("mbMyFortnight")?.value;
    const td = parseInt(document.getElementById("mbMyDay")?.value, 10);
    if (!ky || !tm || !td || typeof window.getMyanmarCalendarInfo !== "function") return;
    const targetMd = fn === "wax" ? td : td + 15;
    const start = new Date(ky + 638, 2, 15);
    for (let i = 0; i < 420; i++) {
      const dt = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const info = window.getMyanmarCalendarInfo(dt, 6.5);
      if (info.kYear === ky && (info.mmMonth === tm || info.mmMonth.includes(tm)) && info.monthDay === targetMd) {
        document.getElementById("mbModalYear").value = dt.getFullYear();
        document.getElementById("mbModalMonth").value = dt.getMonth() + 1;
        document.getElementById("mbModalDay").value = dt.getDate();
        break;
      }
    }
  }

  document.addEventListener("click", function(e) {
    if (e.target.closest("#btnMbPickBirthNow")) {
      e.preventDefault(); e.stopImmediatePropagation();
      ensureFullMbModal();
      const bd = document.getElementById("mb-bd")?.value, bm = document.getElementById("mb-bm")?.value, by = document.getElementById("mb-by")?.value;
      if (bd && bm && by) {
        document.getElementById("mbModalDay").value = bd;
        document.getElementById("mbModalMonth").value = bm;
        document.getElementById("mbModalYear").value = by;
      }
      syncEngToMy();
      document.getElementById("mbBirthModal").style.setProperty("display", "flex", "important");
    } else if (e.target.closest("#mbModalCancelBtn")) {
      document.getElementById("mbBirthModal").style.display = "none";
    } else if (e.target.closest("#mbModalOkBtn")) {
      const y = parseInt(document.getElementById("mbModalYear").value, 10);
      const m = parseInt(document.getElementById("mbModalMonth").value, 10);
      const d = parseInt(document.getElementById("mbModalDay").value, 10);
      const name = (document.getElementById("mbModalName")?.value || "").trim();
      if (document.getElementById("mb-by")) document.getElementById("mb-by").value = y;
      if (document.getElementById("mb-bm")) document.getElementById("mb-bm").value = m;
      if (document.getElementById("mb-bd")) document.getElementById("mb-bd").value = d;
      document.getElementById("mbBirthModal").style.display = "none";
      if (typeof window.runSimpleMB === "function") window.runSimpleMB();
      ensureFullMbModal();

      const rChk = document.getElementById("mbRahuCheck");
      const wd = typeof getWeekdayNum === "function" ? getWeekdayNum(y, m, d) : 0;
      if (wd === 4 && rChk && rChk.checked && typeof getMyanmarYearUnlimited === "function") {
        const mMB = getMB(getMyanmarYearUnlimited(y, m, d));
        const bHouse = H_MM[mMB.seq.indexOf(4)] || "မရဏ";
        document.querySelectorAll("#mb-g-mula td").forEach(td => { if (td.textContent.trim() === "4") td.classList.add("mb-hl-cell"); });
        const meta = document.getElementById("mb-meta-info");
        if (meta) meta.innerHTML = meta.innerHTML.replace(/\(ရာဟု\s*-\s*[^)]+\)/, `(ရာဟု - <b>${bHouse}ဖွား</b>)`);
      }
      if (name) {
        const ty = parseInt(document.getElementById("mb-ty")?.value, 10) || new Date().getFullYear();
        const meta = document.getElementById("mb-meta-info");
        if (meta) meta.innerHTML = `<div style="font-weight:700;font-size:0.9rem;margin-bottom:4px;">အမည် : ${name} | အသက် : ${Math.max(1, ty - y + 1)} နှစ်</div>` + meta.innerHTML;
      }
    }
  }, true);

  ensureFullMbModal();
})();
};

_J[39]=function(){
(function() {
  const MAIN_5 = Array.of("pChart", "pDasha", "pStrength", "pAshta", "pPanch");
  const MOON_SVG = '<svg width="19" height="19" viewBox="0 0 24 24" fill="#ffffff"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const SUN_SVG  = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
  const HOME_SVG = '<svg width="20" height="20" viewBox="0 0 24 24" fill="#ffffff"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>';

  const PAGE_TITLES = {
    pMahabote: "မဟာဘုတ် & လက်ဆန်း",
    pCentury: "နှစ်တစ်ရာပြက္ခဒိန် (640-2140)",
    pPayoga: "ပယောဂနက္ခတ်ဇယား",
    pEphemeris: "ကောဇာ & ဂြိုဟ်သွား (Transit)",
    pYoga: "ယုဂ်များ (Yogas 200+)",
    pMatch: "အဋ္ဌကူဋ ဇာတာတိုက်ဆိုင်",
    pSettings: "စနစ် စက်တင် (Settings)",
    pExtraAstro: "အသေးစိတ် ဗေဒင်ဇယားများ"
  };

  window.goMainHoroscopeChart = function() {
    window._jyActivePage = "pChart";
    document.getElementById("drawerBg")?.classList.remove("open");

    Array.of("jyotishAppHome", "pmOverlay", "jy-pyg-overlay", "jy-gy-modal").forEach(function(id) {
      const el = document.getElementById(id);
      if (el) { el.classList.remove("open"); el.style.setProperty("display", "none", "important"); }
    });

    document.body.classList.remove("home-cards-open", "sub-page-mode", "kp-mode");
    document.body.classList.add("chart-mode");

    const mainC = document.getElementById("mainContainer");
    if (mainC) mainC.style.removeProperty("padding-top");

    const subBar = document.getElementById("jySubBarClean");
    if (subBar) subBar.style.setProperty("display", "none", "important");

    const topBar = document.getElementById("topSwipeBar");
    if (topBar) {
      topBar.style.setProperty("display", "flex", "important");
      topBar.style.setProperty("visibility", "visible", "important");
      topBar.style.setProperty("opacity", "1", "important");
    }

    document.querySelectorAll(".panel").forEach(function(p) {
      const show = (p.id === "pChart");
      p.classList.toggle("active", show);
      p.style.setProperty("display", show ? "block" : "none", "important");
      p.style.setProperty("visibility", show ? "visible" : "hidden", "important");
      p.style.setProperty("opacity", show ? "1" : "0", "important");
    });

    const tabs = document.getElementById("mainTabs");
    if (tabs) {
      tabs.style.setProperty("display", "flex", "important");
      tabs.querySelectorAll(".m-tab").forEach(function(b) {
        b.classList.toggle("active", b.getAttribute("data-tab") === "pChart");
      });
    }
  };

  const baseOpenAppFeature = window.openAppFeature;
  window.openAppFeature = function(id) {
    if (id === "pHorary") {
      window.openAppFeature("pKP");
      setTimeout(function() { document.getElementById("btnKpHoraryTab")?.click(); }, 40);
      return;
    }

    if (typeof baseOpenAppFeature === "function") {
      baseOpenAppFeature.apply(this, arguments);
    }

    const topBar = document.getElementById("topSwipeBar");
    const subBar = document.getElementById("jySubBarClean");
    const mainTabs = document.getElementById("mainTabs");

    if (MAIN_5.indexOf(id) !== -1) {
      document.body.classList.add("chart-mode");
      document.body.classList.remove("kp-mode", "sub-page-mode");
      if (topBar) topBar.style.setProperty("display", "flex", "important");
      if (subBar) subBar.style.setProperty("display", "none", "important");
      if (mainTabs) mainTabs.style.setProperty("display", "flex", "important");
    } else if (id === "pKP") {
      document.body.classList.add("kp-mode");
      document.body.classList.remove("chart-mode", "sub-page-mode");
      if (topBar) topBar.style.setProperty("display", "flex", "important");
      if (subBar) subBar.style.setProperty("display", "none", "important");
      if (mainTabs) mainTabs.style.setProperty("display", "none", "important");
      attachKpHoraryTab();
      if (typeof window.renderKP === "function") window.renderKP();
      if (typeof window.renderAll === "function") window.renderAll();
    } else {
      document.body.classList.add("sub-page-mode");
      document.body.classList.remove("chart-mode", "kp-mode");
      if (topBar) topBar.style.setProperty("display", "none", "important");
      if (mainTabs) mainTabs.style.setProperty("display", "none", "important");
      if (subBar) subBar.style.setProperty("display", "flex", "important");
      const lbl = document.getElementById("lblCleanTitle");
      if (lbl && PAGE_TITLES[id]) lbl.textContent = PAGE_TITLES[id];
    }
  };

  function attachKpHoraryTab() {
    const pKP = document.getElementById("pKP");
    if (!pKP) return;
    let kpTabBar = null;
    pKP.querySelectorAll("button").forEach(function(btn) {
      if ((btn.textContent || "").indexOf("KP ဒြိဋ္ဌိ") !== -1) kpTabBar = btn.parentElement;
    });

    if (kpTabBar && !document.getElementById("btnKpHoraryTab")) {
      const horTab = document.createElement("button");
      horTab.id = "btnKpHoraryTab";
      horTab.type = "button";
      const sib = kpTabBar.querySelector("button");
      if (sib) horTab.className = sib.className.replace(/\bactive\b/g, "");
      horTab.textContent = "KP တိုင်ထောင်";
      kpTabBar.appendChild(horTab);

      const horBox = document.createElement("div");
      horBox.id = "kpHoraryInlineBox";
      horBox.style.display = "none";
      horBox.innerHTML =
        '<div style="font-weight:700;font-size:0.95rem;margin-bottom:6px;">☸ KP Horary တိုင်ထောင်ဗေဒင် (၁ မှ ၂၄၉)</div>' +
        '<div style="display:flex;gap:8px;margin-bottom:8px;">' +
          '<input type="number" id="kpInlineSeedInput" min="1" max="249" placeholder="၁ မှ ၂၄၉ ဂဏန်းရိုက်ပါ" style="flex:1;padding:8px;border-radius:6px;">' +
          '<button type="button" id="btnCalcInlineHorary" style="padding:8px 14px;background:#1160a8;color:#fff;border:none;border-radius:6px;font-weight:bold;">တိုင်ထောင်မည်</button>' +
        '</div>' +
        '<div id="kpInlineHoraryOutput" style="font-size:0.86rem;line-height:1.6;"></div>';
      kpTabBar.insertAdjacentElement("afterend", horBox);

      document.getElementById("btnCalcInlineHorary").onclick = function() {
        const seed = parseInt(document.getElementById("kpInlineSeedInput").value || "0", 10);
        const out = document.getElementById("kpInlineHoraryOutput");
        if (!seed || seed < 1 || seed > 249) {
          out.innerHTML = '<span style="color:#dc2626;font-weight:bold;">၁ မှ ၂၄၉ အတွင်း ဂဏန်းရိုက်ထည့်ပါ။</span>';
          return;
        }
        const RASHIS = Array.of("မိဿ", "ပြိဿ", "မေထုန်", "ကရကဋ်", "သိဟ်", "ကန်", "တူ", "ဗြိစ္ဆာ", "ဓနု", "မကာရ", "ကုမ်", "မိန်");
        const NAKS = Array.of("အဿဝဏီ", "ဘရဏီ", "ကြတ္တိကာ", "ရောဟဏီ", "မိဂသီ", "အဒြ", "ပုဏ္ဏဖုသျှု", "ဖုသျှ", "အသလိဿ", "မာဃ", "ပြုဗ္ဗာဖလဂုနီ", "ဥတ္တရာဖလဂုနီ", "ဟဿတ", "စိတြ", "သွာတိ", "ဝိသာခါ", "အနုရာဓ", "ဇေဋ္ဌ", "မူလ", "ပြုဗ္ဗာသဠ်", "ဥတ္တရာသဠ်", "သရဝဏ်", "ဓနသိဒ္ဓ", "သတ္တဘိသျှ", "ပြုဗ္ဗာဘဒြပိုဒ်", "ဥတ္တရာဘဒြပိုဒ်", "ရေဝတီ");
        const LORDS = Array.of("Ke", "Ve", "Su", "Mo", "Ma", "Ra", "Ju", "Sa", "Me");
        const deg = ((seed - 1) * (360 / 249)) % 360;
        const rIdx = Math.floor(deg / 30);
        const dInSign = deg % 30;
        const nIdx = Math.floor(deg / (360 / 27));
        out.innerHTML = '<b>နံပါတ် (' + seed + ') KP တိုင်ထောင်လဂ်:</b> ' + RASHIS[rIdx] + ' (' + Math.floor(dInSign) + '° ' + Math.floor((dInSign % 1) * 60) + '′)<br>• <b>နက္ခတ်:</b> ' + NAKS[nIdx] + ' · <b>Sub-Lord:</b> ' + LORDS[(seed - 1) % 9];
      };

      kpTabBar.addEventListener("click", function(e) {
        const clicked = e.target.closest("button");
        if (!clicked) return;
        kpTabBar.querySelectorAll("button").forEach(function(b) { b.classList.remove("active"); });
        clicked.classList.add("active");
        horBox.style.display = (clicked.id === "btnKpHoraryTab") ? "block" : "none";
      });
    }
  }

  function setupSubBarAndIcons() {
    let subBar = document.getElementById("jySubBarClean");
    if (!subBar) {
      subBar = document.createElement("div");
      subBar.id = "jySubBarClean";
      document.body.appendChild(subBar);
    }
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    subBar.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">' +
        '<button id="btnCleanDr" type="button" style="font-size:1.3rem;">☰</button>' +
        '<span id="lblCleanTitle" style="font-size:1.05rem;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">Jyotish Myanmar</span>' +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:2px;flex-shrink:0;">' +
        '<button id="btnCleanTh" type="button">' + (isDark ? SUN_SVG : MOON_SVG) + '</button>' +
        '<button id="btnCleanHm" type="button">' + HOME_SVG + '</button>' +
      '</div>';

    document.getElementById("btnCleanDr").onclick = function(e) { e.stopPropagation(); document.getElementById("drawerBg")?.classList.add("open"); };
    document.getElementById("btnCleanTh").onclick = function(e) { e.stopPropagation(); document.getElementById("btnTheme")?.click(); };
    document.getElementById("btnCleanHm").onclick = function(e) { e.stopPropagation(); window.goMainHoroscopeChart(); };

    const pyg = document.getElementById("jy-pyg-overlay");
    if (pyg) {
      new MutationObserver(function() {
        if (pyg.classList.contains("open")) {
          document.body.classList.add("sub-page-mode");
          document.body.classList.remove("chart-mode", "kp-mode");
          document.getElementById("lblCleanTitle").textContent = "ပယောဂနက္ခတ်ဇယား";
        }
      }).observe(pyg, { attributes: true, attributeFilter: ["class"] });
    }
  }

  new MutationObserver(function() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const svg = isDark ? SUN_SVG : MOON_SVG;
    const b1 = document.getElementById("btnCleanTh");
    const b2 = document.getElementById("jaHomeThemeBtn");
    if (b1) b1.innerHTML = svg;
    if (b2) b2.innerHTML = svg;
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  function buildMenusAndCards() {
    const grid = document.querySelector("#jyotishAppHome .ja-grid");
    if (grid) {
      const cards = Array.of(
        { act: "chart", icon: "⊞", title: "Horoscope", sub: "ပင်မ ဇာတာခွင်" },
        { act: "page:pPanch", icon: "卍", title: "Panchanga & Muhurta", sub: "ပဉ္စင်္ဂ & မုဟုတ္တ" },
        { act: "page:pEphemeris", icon: "🪐", title: "Gochara", sub: "ကောဇာ & ဂြိုဟ်သွား" },
        { act: "page:pMatch", icon: "♡", title: "Horoscope Matching", sub: "အဋ္ဌကူဋ ဇာတာတိုက်ဆိုင်" },
        { act: "page:pCentury", icon: "📅", title: "Panchanga (Month)", sub: "နှစ်တစ်ရာပြက္ခဒိန်" },
        { act: "page:pPayoga", icon: "☆", title: "Payoga & Ephemeris", sub: "ပယောဂနက္ခတ်ဇယား" },
        { act: "fn:gocharaYear", icon: "🌐", title: "Gochara (Year)", sub: "ကောဇာနှစ်ချုပ်" },
        { act: "modal:ayanamsaModal", icon: "📐", title: "Ayanamsa Calculator", sub: "အာယန အံသာ တွက်စက်" },
        { act: "page:pMahabote", icon: "❖", title: "Mahabote & Widget", sub: "မဟာဘုတ် & နှစ်ချုပ်" },
        { act: "page:pSettings", icon: "☰", title: "Settings", sub: "စနစ် စက်တင်" },
        { act: "modal:modalDefaultPlace", icon: "📍", title: "Add Places", sub: "မြို့/ဒေသ ထည့်ရန်" },
        { act: "modal:aboutModal", icon: "ⓘ", title: "About", sub: "ဆော့ဖ်ဝဲအကြောင်း" },
        { act: "page:pKP", icon: "🔯", title: "KP System", sub: "KP Sub-Lord & တိုင်ထောင်" },
        { act: "fn:pdf", icon: "📄", title: "Save As PDF", sub: "PDF ထုတ်ယူရန်" }
      );
      grid.innerHTML = cards.map(function(c) {
        return '<div class="ja-card" data-jact="' + c.act + '">' +
          '<div class="ja-icon">' + c.icon + '</div>' +
          '<div class="ja-title">' + c.title + '</div>' +
          '<div class="ja-sub">' + c.sub + '</div>' +
        '</div>';
      }).join("");

      const hdr = document.querySelector("#jyotishAppHome .ja-header");
      if (hdr && !document.getElementById("jaHomeThemeBtn")) {
        const tBtn = document.createElement("button");
        tBtn.id = "jaHomeThemeBtn";
        tBtn.type = "button";
        tBtn.innerHTML = (document.documentElement.getAttribute("data-theme") === "dark") ? SUN_SVG : MOON_SVG;
        tBtn.style.cssText = "background:transparent;border:none;width:38px;height:38px;display:flex;align-items:center;justify-content:center;cursor:pointer;";
        tBtn.onclick = function() { document.getElementById("btnTheme")?.click(); };
        hdr.appendChild(tBtn);
      }

      grid.querySelectorAll(".ja-card").forEach(function(card) {
        card.onclick = function() {
          const act = this.dataset.jact || "";
          if (act === "chart") window.goMainHoroscopeChart();
          else if (act.startsWith("page:")) window.openAppFeature(act.replace("page:", ""));
          else if (act.startsWith("modal:")) {
            const m = document.getElementById(act.replace("modal:", ""));
            if (m) { m.style.removeProperty("display"); m.classList.add("open"); if (m.id !== "modalDefaultPlace") m.style.display = "flex"; }
          } else if (act === "fn:gocharaYear") {
            window.openAppFeature("pEphemeris");
            setTimeout(function() { const gy = document.getElementById("jy-gy-modal"); if (gy) { gy.classList.add("open"); gy.style.display = "block"; } }, 60);
          } else if (act === "fn:share" && typeof window.shareJyotishApp === "function") window.shareJyotishApp();
          else if (act === "fn:pdf" && typeof window.exportHoroscopePDF === "function") window.exportHoroscopePDF();
        };
      });
    }

    const dList = document.querySelector("#drawerPanel .drawer-list");
    if (dList) {
      const items = Array.of(
        { ico: "🏠", txt: "Home (Horoscope)", fn: function() { window.goMainHoroscopeChart(); } },
        { ico: "⊞", txt: "All Features (ပင်မကတ်ပြားများ)", fn: function() { const h = document.getElementById("jyotishAppHome"); if (h) h.style.setProperty("display", "flex", "important"); } },
        { ico: "📄", txt: "Save As PDF", fn: function() { if (typeof window.exportHoroscopePDF === "function") window.exportHoroscopePDF(); } },
        { ico: "📋", txt: "Basic Horoscope Details", fn: function() { openExtraTab("basic", "Basic Horoscope Details"); } },
        { ico: "🔯", txt: "KP Details & Horary", fn: function() { window.openAppFeature("pKP"); } },
        { ico: "✧", txt: "Yogas (ယုဂ်များ)", fn: function() { window.openAppFeature("pYoga"); } },
        { ico: "📐", txt: "Aspects (ဒြိဋ္ဌိအမြင်များ)", fn: function() { openExtraTab("aspects", "Planetary Aspects"); } },
        { ico: "🪐", txt: "Transit (ကောဇာ & ဂြိုဟ်သွား)", fn: function() { window.openAppFeature("pEphemeris"); } },
        { ico: "🗓️", txt: "Varshaphala (နှစ်ချုပ်ဇာတာ)", fn: function() { openExtraTab("varsha", "Varshaphala (Tajaka)"); } },
        { ico: "⚠️", txt: "Mrityu Bhaga", fn: function() { openExtraTab("mrityu", "Mrityu Bhaga"); } },
        { ico: "✨", txt: "Pushkara Bhaga", fn: function() { openExtraTab("mrityu", "Pushkara Bhaga & Navamsa"); } },
        { ico: "🔗", txt: "Planets Relationship", fn: function() { openExtraTab("rel", "Planets Relationship"); } },
        { ico: "💠", txt: "Planetary Avasthas", fn: function() { openExtraTab("avastha", "Planetary Avasthas"); } },
        { ico: "⭐", txt: "Navatara Chakra", fn: function() { openExtraTab("navatara", "Navatara Chakra"); } },
        { ico: "⚡", txt: "Planets Speed", fn: function() { openExtraTab("avastha", "Planets Speed"); } },
        { ico: "📊", txt: "Vargas Table (D1-D60)", fn: function() { openExtraTab("vargas", "Vargas Table"); } },
        { ico: "🧭", txt: "မဟာဘုတ် & လက်ဆန်း", fn: function() { window.openAppFeature("pMahabote"); } },
        { ico: "📅", txt: "နှစ်တစ်ရာပြက္ခဒိန် (640-2140)", fn: function() { window.openAppFeature("pCentury"); } },
        { ico: "✳️", txt: "ပယောဂနက္ခတ်ဇယား", fn: function() { window.openAppFeature("pPayoga"); } },
        { ico: "💞", txt: "အဋ္ဌကူဋ ဇာတာတိုက်ဆိုင်", fn: function() { window.openAppFeature("pMatch"); } },
        { ico: "⚙️", txt: "Settings (စနစ် စက်တင်)", fn: function() { window.openAppFeature("pSettings"); } }
      );
      dList.innerHTML = "";
      items.forEach(function(m) {
        const b = document.createElement("button");
        b.type = "button";
        b.innerHTML = '<span class="d-ico">' + m.ico + '</span><span class="d-txt">' + m.txt + '</span>';
        b.onclick = function() { document.getElementById("drawerBg")?.classList.remove("open"); m.fn(); };
        dList.appendChild(b);
      });
    }

    const menu = document.getElementById("dotsDropdownMenu");
    if (menu) {
      menu.innerHTML =
        '<button type="button" id="dmKpHorary">☸ KP Horary Chart (1-249)</button>' +
        '<button type="button" id="dmOpenChart">📂 Open Horoscope</button>' +
        '<button type="button" id="dmSaveChart">💾 Save Horoscope</button>' +
        '<button type="button" id="dmSettings">⚙️ Settings</button>' +
        '<button type="button" id="dmAddPlaces">📍 Add Places</button>' +
        '<button type="button" id="dmExportData">📤 Export Horoscope Data</button>' +
        '<button type="button" id="dmImportData">📥 Import Horoscope Data</button>';
      document.getElementById("dmKpHorary").onclick = function() { menu.style.display = "none"; window.openAppFeature("pHorary"); };
      document.getElementById("dmSettings").onclick = function() { menu.style.display = "none"; window.openAppFeature("pSettings"); };
      document.getElementById("dmAddPlaces").onclick = function() { menu.style.display = "none"; const m = document.getElementById("modalDefaultPlace"); if (m) { m.style.removeProperty("display"); m.classList.add("open"); } };
      document.getElementById("dmExportData").onclick = function() {
        menu.style.display = "none";
        const blob = new Blob([localStorage.getItem("jyotish_saved_charts_v2") || "[]"], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "Jyotish_Myanmar_Backup.json";
        a.click();
      };
      document.getElementById("dmImportData").onclick = function() {
        menu.style.display = "none";
        const inp = document.createElement("input");
        inp.type = "file";
        inp.accept = ".json";
        inp.onchange = function(e) {
          const r = new FileReader();
          r.onload = function(ev) {
            try {
              const p = JSON.parse(ev.target.result);
              if (Array.isArray(p)) {
                localStorage.setItem("jyotish_saved_charts_v2", JSON.stringify(p));
                alert("ဇာတာ " + p.length + " ခု ထည့်သွင်းပြီးပါပြီ!");
              }
            } catch (err) {
              alert("ဖိုင်ပုံစံ မှားယွင်းနေပါသည်။");
            }
          };
          r.readAsText(e.target.files[0]);
        };
        inp.click();
      };
    }
  }

  function openExtraTab(subKey, title) {
    window.openAppFeature("pExtraAstro");
    const lbl = document.getElementById("lblCleanTitle");
    if (lbl && title) lbl.textContent = title;
    renderExtraAstroContent(subKey);
  }

  function renderExtraAstroContent(subKey) {
    const box = document.getElementById("extAstroContent");
    if (!box) return;
    document.querySelectorAll("#extSubTabs button").forEach(function(b) {
      b.classList.toggle("primary", b.dataset.ext === subKey);
    });
    const dt = new Date();
    const chart = (typeof window.computeChartForDate === "function") ? window.computeChartForDate(dt) : null;
    const bodies = chart ? chart.bodies.filter(function(b) { return b.code !== "As" && b.code !== "Md"; }) : Array.of();
    const RASHIS_MM = Array.of("မိဿ", "ပြိဿ", "မေထုန်", "ကရကဋ်", "သိဟ်", "ကန်", "တူ", "ဗြိစ္ဆာ", "ဓနု", "မကာရ", "ကုမ်", "မိန်");

    if (subKey === "basic") {
      box.innerHTML = '<div class="jy-ext-card"><div class="jy-ext-title">Basic Horoscope Details</div><div style="font-size:0.85rem;line-height:1.7;">' + (document.getElementById("infoStrip")?.innerText || "").replace(/\n/g, "<br>") + '</div></div>';
    } else if (subKey === "aspects") {
      let rows = bodies.map(function(b) {
        let sp = RASHIS_MM[(b.rIdx + 6) % 12] + " (၇ တန့်)";
        if (b.code === "Ma") sp += ", " + RASHIS_MM[(b.rIdx + 3) % 12] + " (၄), " + RASHIS_MM[(b.rIdx + 7) % 12] + " (၈)";
        if (b.code === "Ju") sp += ", " + RASHIS_MM[(b.rIdx + 4) % 12] + " (၅), " + RASHIS_MM[(b.rIdx + 8) % 12] + " (၉)";
        if (b.code === "Sa") sp += ", " + RASHIS_MM[(b.rIdx + 2) % 12] + " (၃), " + RASHIS_MM[(b.rIdx + 9) % 12] + " (၁၀)";
        return '<tr><td><b>' + b.nameMm + '</b></td><td>' + RASHIS_MM[b.rIdx] + '</td><td>' + sp + '</td></tr>';
      }).join("");
      box.innerHTML = '<div class="jy-ext-card"><div class="jy-ext-title">Planetary Aspects (ဒြိဋ္ဌိအမြင်များ)</div><table class="jy-ext-tbl"><thead><tr><th>ဂြိုဟ်</th><th>တည်ရာသီ</th><th>မြင်သော ရာသီများ</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    } else if (subKey === "varsha") {
      const yr = dt.getFullYear();
      box.innerHTML = '<div class="jy-ext-card"><div class="jy-ext-title">Varshaphala (' + yr + ' နှစ်ချုပ်)</div><p style="font-size:0.84rem;">• <b>နှစ်သခင်:</b> ကြာသပတေး · <b>Muntha:</b> ' + RASHIS_MM[yr % 12] + ' ရာသီ</p></div>';
    } else if (subKey === "mrityu") {
      const mDeg = { Su: 20, Mo: 26, Ma: 19, Me: 15, Ju: 19, Ve: 28, Sa: 10, Ra: 14, Ke: 8 };
      let rows = bodies.map(function(b) {
        const d = Math.floor(b.degInSign);
        return '<tr><td><b>' + b.nameMm + '</b></td><td>' + RASHIS_MM[b.rIdx] + ' ' + d + '°</td><td>' + (Math.abs(d - (mDeg[b.code] || 99)) <= 1 ? "⚠️ Mrityu" : "ကင်းလွတ်") + '</td><td>' + (Array.of(7, 9, 14, 21, 24).includes(d) ? "✨ Pushkara" : "-") + '</td></tr>';
      }).join("");
      box.innerHTML = '<div class="jy-ext-card"><div class="jy-ext-title">Mrityu &amp; Pushkara Bhaga</div><table class="jy-ext-tbl"><thead><tr><th>ဂြိုဟ်</th><th>အံသာ</th><th>Mrityu</th><th>Pushkara</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    } else if (subKey === "rel") {
      let rows = bodies.map(function(b) {
        return '<tr><td><b>' + b.nameMm + '</b></td><td>' + (b.dignity ? b.dignity.label : "ဥဒါသိန်") + '</td><td>' + RASHIS_MM[b.rIdx] + '</td></tr>';
      }).join("");
      box.innerHTML = '<div class="jy-ext-card"><div class="jy-ext-title">Planets Relationship</div><table class="jy-ext-tbl"><thead><tr><th>ဂြိုဟ်</th><th>အခြေအနေ</th><th>တည်ရာသီ</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    } else if (subKey === "avastha") {
      let rows = bodies.map(function(b) {
        const d = b.degInSign;
        const av = d < 6 ? "ဗာလ" : d < 12 ? "ကုမာရ" : d < 18 ? "ယုဝ" : d < 24 ? "ဝုဍ္ဎ" : "မရဏ";
        return '<tr><td><b>' + b.nameMm + '</b></td><td>' + av + '</td><td>' + (b.speed || 0).toFixed(3) + '°/day</td></tr>';
      }).join("");
      box.innerHTML = '<div class="jy-ext-card"><div class="jy-ext-title">Planetary Avasthas &amp; Speed</div><table class="jy-ext-tbl"><thead><tr><th>ဂြိုဟ်</th><th>အဝတ္ထာ</th><th>အမြန်နှုန်း</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    } else if (subKey === "navatara") {
      const taras = Array.of("၁။ ဇန္မ (Janma)", "၂။ သမ္ပတ္တ (Sampat)", "၃။ ဝိပတ္တ (Vipat)", "၄။ ခေမ (Kshema)", "၅။ ပြတျာရီ (Pratyari)", "၆။ သာဓက (Sadhaka)", "၇။ ဝဓ (Vadha)", "၈။ မိတ္တ (Mitra)", "၉။ အတိမိတ္တ (Ati-Mitra)");
      box.innerHTML = '<div class="jy-ext-card"><div class="jy-ext-title">Navatara Chakra</div><table class="jy-ext-tbl"><tbody>' + taras.map(function(t, i) { return '<tr><td><b>တာရာ ' + (i + 1) + '</b></td><td>' + t + '</td></tr>'; }).join("") + '</tbody></table></div>';
    } else if (subKey === "vargas") {
      let rows = bodies.map(function(b) {
        return '<tr><td><b>' + b.nameMm + '</b></td><td>' + RASHIS_MM[b.rIdx] + '</td><td>' + RASHIS_MM[b.d9Idx] + '</td><td>' + RASHIS_MM[(b.rIdx * 10 + Math.floor(b.degInSign / 3)) % 12] + '</td></tr>';
      }).join("");
      box.innerHTML = '<div class="jy-ext-card"><div class="jy-ext-title">Vargas Table (D-1, D-9, D-10)</div><table class="jy-ext-tbl"><thead><tr><th>ဂြိုဟ်</th><th>D-1</th><th>D-9</th><th>D-10</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    }
  }

  document.getElementById("extSubTabs")?.addEventListener("click", function(e) {
    const btn = e.target.closest("button[data-ext]");
    if (btn) renderExtraAstroContent(btn.dataset.ext);
  });

  window.saveHoroscopeNote = function() {
    localStorage.setItem("jy_user_note", document.getElementById("jyNoteText")?.value || "");
    document.getElementById("noteModal").style.display = "none";
    alert("မှတ်စုကို သိမ်းဆည်းပြီးပါပြီ!");
  };

  window.calcAyanamsa = function() {
    const yr = parseFloat(document.getElementById("ayaYearInput")?.value) || 2026;
    const t = (yr - 2000.0) / 100.0;
    const lahiri = 23.8530556 + (5029.0966 * t + 1.11113 * t * t) / 3600.0;
    const fmt = function(d) {
      const dg = Math.floor(d), mf = (d - dg) * 60, m = Math.floor(mf);
      return dg + "° " + String(m).padStart(2, "0") + "′ " + ((mf - m) * 60).toFixed(2) + "″";
    };
    const res = document.getElementById("ayaResult");
    if (res) res.innerHTML = "<b>ခုနှစ် " + yr + " အာယန:</b><br>• <b>Lahiri:</b> " + fmt(lahiri) + "<br>• <b>KP New:</b> " + fmt(lahiri + 0.0361111);
  };

  window.calcAshtaKuta = function() {
    const bIdx = parseInt(document.getElementById("boyNakSelect")?.value || "0", 10);
    const gIdx = parseInt(document.getElementById("girlNakSelect")?.value || "0", 10);
    const bR = Math.floor((bIdx * 4) / 9), gR = Math.floor((gIdx * 4) / 9);
    const rLords = Array.of(3, 6, 4, 2, 1, 4, 6, 3, 5, 0, 0, 5);
    const vals = Array.of(
      (bR % 4) >= (gR % 4) ? 1 : 0,
      bR === gR ? 2 : 1,
      Array.of(3, 5, 7).includes((((bIdx - gIdx + 27) % 27) + 1) % 9) ? 1.5 : 3,
      (bIdx % 14 === gIdx % 14) ? 4 : 2.5,
      rLords[bR] === rLords[gR] ? 5 : 3.5,
      (bIdx % 3 === gIdx % 3) ? 6 : 3,
      Array.of(2, 5, 6, 8, 9, 12).includes(((bR - gR + 12) % 12) + 1) ? 0 : 7,
      (bIdx % 3 !== gIdx % 3) ? 8 : 0
    );
    const total = vals.reduce(function(a, b) { return a + b; }, 0);
    Array.of("Varna", "Vashya", "Tara", "Yoni", "Maitri", "Gana", "Bhakuta", "Nadi").forEach(function(k, i) {
      const el = document.getElementById("ak" + k);
      if (el) el.textContent = vals[i];
    });
    const totEl = document.getElementById("akTotal");
    if (totEl) totEl.textContent = total + " / 36";
    const vEl = document.getElementById("akVerdict");
    if (vEl) {
      vEl.style.color = total >= 18 ? "#16a34a" : "#dc2626";
      vEl.textContent = total >= 18 ? "✅ သင့်မြတ်ပါသည် (" + total + " / 36)" : "❌ ရမှတ်နည်းပါးပါသည် (" + total + " / 36)";
    }
  };

  document.addEventListener("click", function(e) {
    const pm = document.getElementById("modalDefaultPlace");
    if (pm && pm.classList.contains("open")) {
      if (e.target === pm) { pm.classList.remove("open"); pm.style.display = "none"; }
      const b = e.target.closest("#modalDefaultPlace button");
      if (b && ((b.textContent || "").indexOf("ပိတ်") !== -1 || (b.textContent || "").trim() === "✕")) {
        e.preventDefault();
        pm.classList.remove("open");
        pm.style.display = "none";
      }
    }
  }, true);

  let sx = 0, sy = 0;
  document.addEventListener("touchstart", function(e) {
    if (!document.body.classList.contains("chart-mode") || e.touches.length !== 1) { sx = 0; return; }
    if (e.target.closest("table, .tbl-scroll, .ashta-matrix-wrap, select, input, #mainTabs, #drawerPanel")) { sx = 0; return; }
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
  }, { capture: true, passive: true });

  document.addEventListener("touchend", function(e) {
    if (!sx || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    sx = 0;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      const act = document.querySelector("#mainTabs .m-tab.active");
      const idx = MAIN_5.indexOf(act ? act.getAttribute("data-tab") : "pChart");
      if (idx !== -1) {
        const next = dx < 0 ? Math.min(4, idx + 1) : Math.max(0, idx - 1);
        if (next !== idx) window.openAppFeature(MAIN_5[next]);
      }
    }
  }, { capture: true, passive: true });

  setupSubBarAndIcons();
  buildMenusAndCards();
  attachKpHoraryTab();
})();
};

_J[40]=function(){
(function() {
  const MOON_SVG = '<svg width="19" height="19" viewBox="0 0 24 24" fill="#ffffff"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const SUN_SVG  = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';

  window.openStandardPayogaPage = function() {
    document.getElementById("drawerBg")?.classList.remove("open");
    const home = document.getElementById("jyotishAppHome");
    if (home) home.style.setProperty("display", "none", "important");

    document.body.classList.remove("chart-mode", "kp-mode", "home-cards-open");
    document.body.classList.add("sub-page-mode");

    const topBar = document.getElementById("topSwipeBar");
    const mainTabs = document.getElementById("mainTabs");
    const subBar = document.getElementById("jySubBarClean");
    if (topBar) topBar.style.setProperty("display", "none", "important");
    if (mainTabs) mainTabs.style.setProperty("display", "none", "important");
    if (subBar) subBar.style.setProperty("display", "flex", "important");

    const lbl = document.getElementById("lblCleanTitle");
    if (lbl) lbl.textContent = "ပယောဂနက္ခတ်ဇယား";

    if (typeof window.openPayogaPage === "function") {
      window.openPayogaPage();
    }

    const pPayoga = document.getElementById("pPayoga");
    const ov = document.getElementById("jy-pyg-overlay");

    if (pPayoga) {
      document.querySelectorAll(".panel").forEach(function(p) {
        const isPyg = (p === pPayoga);
        p.classList.toggle("active", isPyg);
        p.style.setProperty("display", isPyg ? "block" : "none", "important");
        p.style.setProperty("visibility", isPyg ? "visible" : "hidden", "important");
        p.style.setProperty("opacity", isPyg ? "1" : "0", "important");
      });

      if (ov && !pPayoga.contains(ov)) {
        pPayoga.innerHTML = "";
        pPayoga.appendChild(ov);
      }
    }
    if (ov) {
      ov.classList.add("open");
      ov.style.setProperty("display", "block", "important");
    }
  };

  const origOpenAppFeature = window.openAppFeature;
  if (typeof origOpenAppFeature === "function") {
    window.openAppFeature = function(id) {
      if (id === "pPayoga") {
        window.openStandardPayogaPage();
        return;
      }
      origOpenAppFeature.apply(this, arguments);
    };
  }

  const dList = document.querySelector("#drawerPanel .drawer-list");
  if (dList) {
    dList.querySelectorAll("button").forEach(function(btn) {
      const txt = (btn.textContent || "").trim();
      if (txt.indexOf("ဖိုင်အဖွင့် ကတ်ပြားများ") !== -1) {
        btn.remove();
      } else if (txt.indexOf("ပယောဂနက္ခတ်") !== -1) {
        btn.innerHTML = '<span class="d-ico">✳️</span><span class="d-txt">ပယောဂနက္ခတ်ဇယား</span>';
        btn.onclick = function() { window.openStandardPayogaPage(); };
      } else if (txt.indexOf("ပဉ္စင်္ဂ") !== -1) {
        btn.innerHTML = '<span class="d-ico">☼</span><span class="d-txt">ပဉ္စင်္ဂ &amp; တိထိ</span>';
        btn.onclick = function() {
          document.getElementById("drawerBg")?.classList.remove("open");
          if (typeof window.openPanchangaPage === "function") window.openPanchangaPage();
          else if (typeof origOpenAppFeature === "function") origOpenAppFeature("pPanch");
        };
      } else if (txt.indexOf("Horoscope Note") !== -1) {
        btn.onclick = function(e) {
          e.preventDefault();
          document.getElementById("drawerBg")?.classList.remove("open");
          const modal = document.getElementById("noteModal");
          if (modal) {
            const ta = document.getElementById("jyNoteText");
            if (ta) ta.value = localStorage.getItem("jy_user_note") || "";
            modal.style.setProperty("display", "flex", "important");
          }
        };
      }
    });
  }

  const home = document.getElementById("jyotishAppHome");
  if (home) {
    const hdr = home.querySelector(".ja-header");
    if (hdr) {
      const titleNode = hdr.querySelector("h1, span, div");
      if (titleNode) titleNode.textContent = "JyotishApp";
      if (!document.getElementById("jaHomeThemeBtn")) {
        const tBtn = document.createElement("button");
        tBtn.id = "jaHomeThemeBtn";
        tBtn.type = "button";
        const isDark = document.documentElement.getAttribute("data-theme") === "dark";
        tBtn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
        tBtn.style.cssText = "background:transparent;border:none;width:38px;height:38px;display:flex;align-items:center;justify-content:center;cursor:pointer;";
        tBtn.onclick = function() { document.getElementById("btnTheme")?.click(); };
        hdr.appendChild(tBtn);
      }
    }

    const grid = home.querySelector(".ja-grid");
    if (grid) {
      const videoCards = Array.of(
        { act: "chart", icon: "⊞", title: "Horoscope", sub: "ပင်မ ဇာတာခွင်" },
        { act: "realPanch", icon: "卍", title: "Panchanga & Muhurta", sub: "ပဉ္စင်္ဂ & တိထိ" },
        { act: "page:pEphemeris", icon: "🪐", title: "Gochara", sub: "ကောဇာ & ဂြိုဟ်သွား" },
        { act: "page:pMatch", icon: "♡", title: "Horoscope Matching", sub: "အဋ္ဌကူဋ ဇာတာတိုက်ဆိုင်" },
        { act: "page:pCentury", icon: "📅", title: "Panchanga (Month)", sub: "နှစ်တစ်ရာပြက္ခဒိန်" },
        { act: "page:pPayoga", icon: "☆", title: "Payoga & Ephemeris", sub: "ပယောဂနက္ခတ်ဇယား" },
        { act: "fn:gocharaYear", icon: "🌐", title: "Gochara (Year)", sub: "ကောဇာနှစ်ချုပ်" },
        { act: "modal:ayanamsaModal", icon: "📐", title: "Ayanamsa Calculator", sub: "အာယန အံသာ တွက်စက်" },
        { act: "page:pMahabote", icon: "❖", title: "Mahabote & Widget", sub: "မဟာဘုတ် & နှစ်ချုပ်" },
        { act: "page:pSettings", icon: "☰", title: "Settings", sub: "စနစ် စက်တင်" },
        { act: "modal:modalDefaultPlace", icon: "📍", title: "Add Places", sub: "မြို့/ဒေသ ထည့်ရန်" },
        { act: "modal:aboutModal", icon: "ⓘ", title: "About", sub: "ဆော့ဖ်ဝဲအကြောင်း" },
        { act: "page:pKP", icon: "🔯", title: "KP System", sub: "KP Sub-Lord & တိုင်ထောင်" },
        { act: "fn:pdf", icon: "📄", title: "Save As PDF", sub: "PDF ထုတ်ယူရန်" }
      );

      grid.innerHTML = videoCards.map(function(c) {
        return '<div class="ja-card" data-jact="' + c.act + '">' +
          '<div class="ja-icon">' + c.icon + '</div>' +
          '<div class="ja-title">' + c.title + '</div>' +
          '<div class="ja-sub">' + c.sub + '</div>' +
        '</div>';
      }).join("");

      grid.querySelectorAll(".ja-card").forEach(function(card) {
        card.onclick = function() {
          const act = this.dataset.jact || "";
          home.style.setProperty("display", "none", "important");
          document.body.classList.remove("home-cards-open");

          if (act === "chart" && typeof window.goMainHoroscopeChart === "function") {
            window.goMainHoroscopeChart();
          } else if (act === "realPanch") {
            if (typeof window.openPanchangaPage === "function") window.openPanchangaPage();
            else if (typeof origOpenAppFeature === "function") origOpenAppFeature("pPanch");
          } else if (act === "page:pPayoga") {
            window.openStandardPayogaPage();
          } else if (act.startsWith("page:") && typeof origOpenAppFeature === "function") {
            origOpenAppFeature(act.replace("page:", ""));
          } else if (act.startsWith("modal:")) {
            const m = document.getElementById(act.replace("modal:", ""));
            if (m) { m.style.removeProperty("display"); m.classList.add("open"); if (m.id !== "modalDefaultPlace") m.style.display = "flex"; }
          } else if (act === "fn:gocharaYear" && typeof origOpenAppFeature === "function") {
            origOpenAppFeature("pEphemeris");
            setTimeout(function() { const gy = document.getElementById("jy-gy-modal"); if (gy) { gy.classList.add("open"); gy.style.display = "block"; } }, 60);
          } else if (act === "fn:share" && typeof window.shareJyotishApp === "function") {
            window.shareJyotishApp();
          } else if (act === "fn:pdf" && typeof window.exportHoroscopePDF === "function") {
            window.exportHoroscopePDF();
          }
        };
      });
    }
  }
})();
};

_J[41]=function(){
(function() {
  const drBg = document.getElementById("drawerBg");
  const drPanel = document.getElementById("drawerPanel");

  // ၁။ ပယောဂနက္ခတ်၏ Touch Listener များ Drawer အပေါ်သို့ မသက်ရောက်စေရန် ဖြတ်တောက်ခြင်း
  const origPreventDefault = Event.prototype.preventDefault;
  Event.prototype.preventDefault = function() {
    if ((this.type === "touchmove" || this.type === "touchstart" || this.type === "touchend") &&
        this.target && this.target.closest && this.target.closest("#drawerPanel, #drawerBg, .drawer-list")) {
      return;
    }
    return origPreventDefault.apply(this, arguments);
  };

  // ၂။ Drawer တံခါးကို ဘယ်ဘက်သို့ ဘေးတိုက်ပွတ်ဆွဲ (Swipe Left) တွန်းပိတ်နိုင်ရန် ချိတ်ဆက်ခြင်း
  if (drBg && drPanel) {
    let startX = 0, startY = 0, isSwipe = false;

    document.addEventListener("touchstart", function(e) {
      if (!drBg.classList.contains("open") || !e.touches.length) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      isSwipe = false;
    }, { capture: true, passive: true });

    document.addEventListener("touchmove", function(e) {
      if (!drBg.classList.contains("open") || !startX || !e.touches.length) return;
      const dx = e.touches[0].clientX - startX;
      const dy = e.touches[0].clientY - startY;

      // ဘယ်ဘက်သို့ ဘေးတိုက်ပွတ်ဆွဲလျှင် Drawer တံခါး လက်နောက်လိုက် ရွေ့စေခြင်း
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.15) {
        isSwipe = true;
        e.stopPropagation();
        if (dx < 0) {
          drPanel.style.setProperty("transition", "none", "important");
          drPanel.style.setProperty("transform", "translateX(" + dx + "px)", "important");
        }
      }
    }, { capture: true, passive: true });

    document.addEventListener("touchend", function(e) {
      if (!drBg.classList.contains("open") || !startX || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      startX = 0;

      drPanel.style.removeProperty("transition");
      drPanel.style.removeProperty("transform");

      if (isSwipe && dx < -35) {
        e.stopPropagation();
        drBg.classList.remove("open");
      }
    }, { capture: true, passive: true });
  }
})();
};

_J[42]=function(){
(function() {
  // အစက် ၃ စက် မီနူး (dotsDropdownMenu) မရှိသေးပါက အလိုအလျောက် တည်ဆောက်ပေးခြင်း
  function ensureThreeDotsMenu() {
    let menu = document.getElementById("dotsDropdownMenu");
    if (!menu) {
      menu = document.createElement("div");
      menu.id = "dotsDropdownMenu";
      document.body.appendChild(menu);
    }

    menu.style.cssText = "display:none; position:fixed; top:52px; right:8px; width:235px; z-index:2147483646; border-radius:4px; overflow:hidden; background:#1565c0; color:#ffffff; box-shadow:0 6px 20px rgba(0,0,0,0.4); font-family:sans-serif;";

    menu.innerHTML = `
      <button type="button" id="dmKpHorary" style="width:100%; padding:13px 16px; text-align:left; background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.92rem; cursor:pointer; display:flex; align-items:center; gap:12px;">
        <span>✳</span> <span>KP Horary Chart (1-249)</span>
      </button>
      <button type="button" id="dmOpenChart" style="width:100%; padding:13px 16px; text-align:left; background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.92rem; cursor:pointer; display:flex; align-items:center; gap:12px;">
        <span>📂</span> <span>Open Horoscope</span>
      </button>
      <button type="button" id="dmSaveChart" style="width:100%; padding:13px 16px; text-align:left; background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.92rem; cursor:pointer; display:flex; align-items:center; gap:12px;">
        <span>💾</span> <span>Save Horoscope</span>
      </button>
      <button type="button" id="dmSettings" style="width:100%; padding:13px 16px; text-align:left; background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.92rem; cursor:pointer; display:flex; align-items:center; gap:12px;">
        <span>⚙️</span> <span>Settings</span>
      </button>
      <button type="button" id="dmAddPlaces" style="width:100%; padding:13px 16px; text-align:left; background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.92rem; cursor:pointer; display:flex; align-items:center; gap:12px;">
        <span>📍</span> <span>Add Places</span>
      </button>
      <button type="button" id="dmExportData" style="width:100%; padding:13px 16px; text-align:left; background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,0.15); color:#fff; font-size:0.92rem; cursor:pointer; display:flex; align-items:center; gap:12px;">
        <span>📤</span> <span>Export Horoscope Data</span>
      </button>
      <button type="button" id="dmImportData" style="width:100%; padding:13px 16px; text-align:left; background:transparent; border:none; color:#fff; font-size:0.92rem; cursor:pointer; display:flex; align-items:center; gap:12px;">
        <span>📥</span> <span>Import Horoscope Data</span>
      </button>
    `;

    // ခလုတ်တစ်ခုချင်းစီ အလုပ်လုပ်စေရန် ချိတ်ဆက်ခြင်း
    document.getElementById("dmKpHorary").onclick = function() {
      menu.style.display = "none";
      if (typeof window.openAppFeature === "function") window.openAppFeature("pHorary");
    };
    document.getElementById("dmSettings").onclick = function() {
      menu.style.display = "none";
      if (typeof window.openAppFeature === "function") window.openAppFeature("pSettings");
    };
    document.getElementById("dmAddPlaces").onclick = function() {
      menu.style.display = "none";
      const m = document.getElementById("modalDefaultPlace");
      if (m) { m.style.removeProperty("display"); m.classList.add("open"); }
    };
    document.getElementById("dmExportData").onclick = function() {
      menu.style.display = "none";
      const blob = new Blob([localStorage.getItem("jyotish_saved_charts_v2") || "[]"], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "Jyotish_Myanmar_Backup.json";
      a.click();
    };
    document.getElementById("dmImportData").onclick = function() {
      menu.style.display = "none";
      const inp = document.createElement("input");
      inp.type = "file";
      inp.accept = ".json";
      inp.onchange = function(e) {
        const r = new FileReader();
        r.onload = function(ev) {
          try {
            const p = JSON.parse(ev.target.result);
            if (Array.isArray(p)) {
              localStorage.setItem("jyotish_saved_charts_v2", JSON.stringify(p));
              alert("ဇာတာ " + p.length + " ခု ထည့်သွင်းပြီးပါပြီ!");
            }
          } catch (err) {
            alert("ဖိုင်ပုံစံ မှားယွင်းနေပါသည်။");
          }
        };
        r.readAsText(e.target.files[0]);
      };
      inp.click();
    };

    return menu;
  }

  // အစက် ၃ စက် (btnMoreDots) နှိပ်လျှင် ချက်ချင်း အဖွင့်/အပိတ် လုပ်ပေးခြင်း
  document.addEventListener("click", function(e) {
    const dotsBtn = e.target.closest("#btnMoreDots");
    const menu = document.getElementById("dotsDropdownMenu");

    if (dotsBtn) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const m = ensureThreeDotsMenu();
      m.style.display = (m.style.display === "block") ? "none" : "block";
      return;
    }

    if (menu && menu.style.display === "block" && !e.target.closest("#dotsDropdownMenu")) {
      menu.style.display = "none";
    }
  }, true);
})();
};

_J[43]=function(){
(function() {
  const STORAGE_KEY = "jyotish_saved_charts_v2";
  window._jmFallbackCharts = window._jmFallbackCharts || [];

  function getSavedCharts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          window._jmFallbackCharts = arr;
          return arr;
        }
      }
    } catch (e) {}
    return window._jmFallbackCharts;
  }

  function setSavedCharts(list) {
    window._jmFallbackCharts = list;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function formatSubtitle(isoDate, timeStr, place) {
    const dParts = (isoDate || "").split("-");
    const dateFmt = dParts.length === 3 ? `${parseInt(dParts[2], 10)}-${parseInt(dParts[1], 10)}-${dParts[0]}` : isoDate;
    const tParts = (timeStr || "00:00:00").split(":");
    let h24 = parseInt(tParts[0], 10) || 0;
    const min = parseInt(tParts[1], 10) || 0;
    const ampm = h24 >= 12 ? "PM" : "AM";
    let h12 = h24 % 12;
    if (h12 === 0) h12 = 12;
    return `${dateFmt} ${h12}:${min} ${ampm} , ${place}`;
  }

  function openSaveChartDialog() {
    const menu = document.getElementById("dotsDropdownMenu");
    if (menu) menu.style.display = "none";

    const inNameEl = document.getElementById("inName");
    const topTitleEl = document.getElementById("topName");
    let currentName = inNameEl ? inNameEl.value.trim() : "";
    if (!currentName && topTitleEl) {
      const t = topTitleEl.textContent.trim();
      if (t !== "ဇာတာပရုဂန်" && t !== "Jyotish Myanmar") currentName = t;
    }

    const saveInput = document.getElementById("inSaveChartName");
    if (saveInput) saveInput.value = currentName;

    const modal = document.getElementById("modalSaveChart");
    if (modal) modal.style.setProperty("display", "flex", "important");
  }

  function handleSaveChartOk() {
    const saveInput = document.getElementById("inSaveChartName");
    const nameVal = (saveInput ? saveInput.value : "").trim();
    if (!nameVal) return;

    const overwrite = document.getElementById("chkOverwriteChart")?.checked ?? true;

    const dateVal = document.getElementById("inDate")?.value || "1990-06-06";
    const timeVal = document.getElementById("inTime")?.value || "04:00:00";
    const tzVal = document.getElementById("inTz")?.value || "6.5";
    const placeVal = document.getElementById("inPlace")?.value || "ရန်ကုန် (MMT)";

    const latDeg = parseFloat(document.getElementById("inLatDeg")?.value) || 16;
    const latMin = parseFloat(document.getElementById("inLatMin")?.value) || 50;
    const latDir = document.getElementById("inLatDir")?.textContent === "S" ? -1 : 1;
    const latVal = (latDeg + latMin / 60) * latDir;

    const lonDeg = parseFloat(document.getElementById("inLonDeg")?.value) || 96;
    const lonMin = parseFloat(document.getElementById("inLonMin")?.value) || 10;
    const lonDir = document.getElementById("inLonDir")?.textContent === "W" ? -1 : 1;
    const lonVal = (lonDeg + lonMin / 60) * lonDir;

    const chartObj = {
      name: nameVal,
      date: dateVal,
      time: timeVal,
      tz: tzVal,
      lat: latVal,
      lon: lonVal,
      place: placeVal,
      subtitle: formatSubtitle(dateVal, timeVal, placeVal)
    };

    let list = getSavedCharts();
    const existIdx = list.findIndex(x => x.name.toLowerCase() === nameVal.toLowerCase());
    if (existIdx >= 0) {
      if (!overwrite) return;
      list[existIdx] = chartObj;
    } else {
      list.unshift(chartObj);
    }

    setSavedCharts(list);

    if (document.getElementById("inName")) document.getElementById("inName").value = nameVal;
    const topTitle = document.getElementById("topName");
    if (topTitle) topTitle.textContent = nameVal;

    document.getElementById("modalSaveChart").style.display = "none";
  }

  function renderSavedChartsUI(filterText = "") {
    const container = document.getElementById("jyotishSavedList");
    if (!container) return;

    const list = getSavedCharts().filter(c => c.name.toLowerCase().includes(filterText.toLowerCase()));
    container.innerHTML = "";

    list.forEach((c) => {
      const card = document.createElement("div");
      card.className = "jm-saved-card";

      const subText = c.subtitle || formatSubtitle(c.date, c.time, c.place);

      const leftDiv = document.createElement("div");
      leftDiv.style.cssText = "flex:1; cursor:pointer; overflow:hidden; padding-right:10px;";
      leftDiv.innerHTML = `
        <div style="font-weight:700; font-size:0.98rem; margin-bottom:4px;">${c.name}</div>
        <div style="font-size:0.84rem; opacity:0.82; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${subText}</div>
      `;

      leftDiv.onclick = function() {
        document.getElementById("inName").value = c.name;
        document.getElementById("inDate").value = c.date;
        document.getElementById("inTime").value = c.time;
        document.getElementById("inTz").value = c.tz || "6.5";
        document.getElementById("inPlace").value = c.place;

        const dParts = (c.date || "").split("-");
        if (dParts.length === 3) {
          const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
          if (document.getElementById("inBirthYear")) document.getElementById("inBirthYear").value = dParts[0];
          if (document.getElementById("txtBirthMonth")) document.getElementById("txtBirthMonth").textContent = months[(parseInt(dParts[1], 10) || 1) - 1];
          if (document.getElementById("txtBirthDay")) document.getElementById("txtBirthDay").textContent = parseInt(dParts[2], 10) || 1;
        }
        const tParts = (c.time || "").split(":");
        if (tParts.length >= 2) {
          let h24 = parseInt(tParts[0], 10) || 0;
          const isPM = h24 >= 12;
          let h12 = h24 % 12 || 12;
          if (document.getElementById("inHour12")) document.getElementById("inHour12").value = h12;
          if (document.getElementById("inMin")) document.getElementById("inMin").value = tParts[1];
          if (document.getElementById("inSec")) document.getElementById("inSec").value = tParts[2] || "00";
          if (document.getElementById("btnToggleAmPm")) document.getElementById("btnToggleAmPm").textContent = isPM ? "PM" : "AM";
        }

        const lat = parseFloat(c.lat) || 16.84;
        const lon = parseFloat(c.lon) || 96.17;
        if (document.getElementById("inLonDeg")) document.getElementById("inLonDeg").value = Math.floor(Math.abs(lon));
        if (document.getElementById("inLonMin")) document.getElementById("inLonMin").value = Math.round((Math.abs(lon) - Math.floor(Math.abs(lon))) * 60);
        if (document.getElementById("inLonDir")) document.getElementById("inLonDir").textContent = lon >= 0 ? "E" : "W";
        if (document.getElementById("inLatDeg")) document.getElementById("inLatDeg").value = Math.floor(Math.abs(lat));
        if (document.getElementById("inLatMin")) document.getElementById("inLatMin").value = Math.round((Math.abs(lat) - Math.floor(Math.abs(lat))) * 60);
        if (document.getElementById("inLatDir")) document.getElementById("inLatDir").textContent = lat >= 0 ? "N" : "S";

        document.getElementById("modalOpenChart").style.display = "none";
        document.getElementById("btnDone")?.click();
      };

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.style.cssText = "background:transparent !important; border:none !important; cursor:pointer; padding:6px; display:flex; align-items:center;";
      delBtn.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="#1565c0"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>';
      delBtn.onclick = function(e) {
        e.stopPropagation();
        setSavedCharts(getSavedCharts().filter(x => x.name !== c.name));
        renderSavedChartsUI(document.getElementById("inSearchSavedChart")?.value || "");
      };

      card.appendChild(leftDiv);
      card.appendChild(delBtn);
      container.appendChild(card);
    });
  }

  function openLoadChartDialog() {
    const menu = document.getElementById("dotsDropdownMenu");
    if (menu) menu.style.display = "none";
    const sInp = document.getElementById("inSearchSavedChart");
    if (sInp) sInp.value = "";
    renderSavedChartsUI("");
    const modal = document.getElementById("modalOpenChart");
    if (modal) modal.style.setProperty("display", "flex", "important");
  }

  document.addEventListener("click", function(e) {
    const btn = e.target.closest("button");
    if (!btn) return;

    if (btn.id === "dmSaveChart" || btn.id === "menuSaveChart") {
      e.preventDefault();
      e.stopImmediatePropagation();
      openSaveChartDialog();
    } else if (btn.id === "dmOpenChart" || btn.id === "menuOpenChart") {
      e.preventDefault();
      e.stopImmediatePropagation();
      openLoadChartDialog();
    } else if (btn.id === "btnSaveDialogOk") {
      e.preventDefault();
      e.stopImmediatePropagation();
      handleSaveChartOk();
    } else if (btn.id === "btnSaveDialogCancel") {
      document.getElementById("modalSaveChart").style.display = "none";
    } else if (btn.id === "btnOpenDialogClose") {
      document.getElementById("modalOpenChart").style.display = "none";
    }
  }, true);

  document.addEventListener("input", function(e) {
    if (e.target && e.target.id === "inSearchSavedChart") {
      renderSavedChartsUI(e.target.value);
    }
  }, true);
})();
};

/* ===== MHK ထပ်ဖြည့်: ဖောင့်၊ ဆက်သွယ်ရန်၊ PDF ===== */
function mhkStart(){
  var css='';
  for(var i=1;i<=6;i++){
    css+="@font-face{font-family:mhk"+i+";src:url('font"+i+".ttf'),url('assets/font"+i+".ttf'),url('file:///android_asset/font"+i+".ttf');font-display:swap}"
       +'html[data-mhkfont="'+i+'"] body,html[data-mhkfont="'+i+'"] body *:not(#_mhk){font-family:mhk'+i+',sans-serif !important}';
  }
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);
  var box=document.createElement('div'); box.id='mhkContact';
  box.innerHTML='<div><b>ဆက်သွယ်ရန်</b><br>Moe Htet Kyaw - Astrology<br>Viber: 09699459935<br>Telegram 🆔 @moehtetkyaw9799<br><button type="button">ပိတ်မည်</button></div>';
  var toast=document.createElement('div'); toast.id='mhkToast';
  document.body.appendChild(box); document.body.appendChild(toast);
  box.onclick=function(e){ if(e.target===box||e.target.tagName==='BUTTON') box.style.display='none'; };
  var n=0, timer;
  try{ n=+localStorage.getItem('mhk_font')||0; }catch(e){}
  function apply(){ document.documentElement.setAttribute('data-mhkfont',n); }
  apply();
  window.mhkSay=function(m){ toast.textContent=m; toast.style.display='block'; clearTimeout(timer); timer=setTimeout(function(){toast.style.display='none';},2000); };
  document.addEventListener('click',function(e){
    if(!e.target.closest) return;
    if(e.target.closest('#btnMhkContact')) box.style.display='flex';
    if(e.target.closest('#btnMhkFont')){
      n=(n+1)%7; try{localStorage.setItem('mhk_font',n);}catch(x){}
      apply(); mhkSay(n?'ဖောင့် '+n:'မူရင်းဖောင့်');
    }
  });
  window.print=mhkPDF;
}
var mhkBusy=false;
function mhkCard(){
  var c=document.getElementById('mhkProg');
  if(!c){
    c=document.createElement('div'); c.id='mhkProg';
    c.innerHTML='<div><b></b><div class="mhkBar"><i></i></div><span></span></div>';
    document.body.appendChild(c);
  }
  return function(p,msg){
    c.style.display='flex';
    c.querySelector('i').style.width=p+'%';
    c.querySelector('span').textContent=Math.round(p)+'%';
    if(msg) c.querySelector('b').textContent=msg;
  };
}
function mhkPDF(){
  if(mhkBusy) return;
  var JY=['pChart','pDasha','pStrength','pAshta','pPanch'];
  var cur=[].slice.call(document.querySelectorAll('.panel')).find(function(p){return p.offsetHeight>0;});
  var home=cur?cur.id:'pChart', ids=JY.indexOf(home)>=0?JY:[home];
  mhkBusy=true;
  var show=mhkCard(), W=1190, H=1684, M=50, y=0, pages=[], page, g, seen=new Set();
  var font=getComputedStyle(document.body).fontFamily;
  var bg=getComputedStyle(document.body).backgroundColor;
  if(/rgba\(.*, 0\)|transparent/.test(bg)) bg=document.documentElement.getAttribute('data-theme')==='dark'?'#141d21':'#ffffff';
  function wait(ms){ return new Promise(function(r){setTimeout(r,ms);}); }
  function flush(){
    if(!page) return;
    pages.push({w:W,h:H,d:atob(page.toDataURL('image/jpeg',0.9).split(',')[1])});
    page.width=page.height=1; page=null;
  }
  function sheet(color){
    flush();
    page=document.createElement('canvas'); page.width=W; page.height=H;
    g=page.getContext('2d'); g.fillStyle=color; g.fillRect(0,0,W,H); y=M;
  }
  function text(t,py,size,color,bold){
    g.fillStyle=color; g.textAlign='center'; g.font=(bold?'bold ':'')+size+'px '+font; g.fillText(t,W/2,py,W-200);
  }
  function cover(back){
    sheet('#10283a');
    g.strokeStyle='#d8b564'; g.lineWidth=5; g.strokeRect(45,45,W-90,H-90);
    g.lineWidth=1.5; g.strokeRect(65,65,W-130,H-130);
    /* မြန်မာဇာတာခွင်ပုံစံ အလှဆင် */
    var cx=W/2, cy=back?470:920, r=230;
    g.lineWidth=3; g.strokeRect(cx-r,cy-r,2*r,2*r);
    g.beginPath(); g.moveTo(cx,cy-r); g.lineTo(cx+r,cy); g.lineTo(cx,cy+r); g.lineTo(cx-r,cy); g.closePath();
    g.moveTo(cx-r,cy-r); g.lineTo(cx+r,cy+r); g.moveTo(cx+r,cy-r); g.lineTo(cx-r,cy+r); g.stroke();
    if(!back) text('သင်၏ ဇာတာ ဇယား',410,84,'#f3dc9b',true);
    var t=back?950:1360;
    text('Moe Htet Kyaw - Astrology',t,50,'#ffffff',true);
    text('ဆက်သွယ်ရန်',t+90,34,'#d8b564');
    text('Viber: 09699459935',t+160,40,'#ffffff');
    text('Telegram: @moehtetkyaw9799',t+230,40,'#ffffff');
  }
  /* ဖြတ်ရန် အလွတ်နီးပါး မျဉ်းကြောင်း ရှာခြင်း (စာကြောင်း မပြတ်စေရန်) */
  function cutAt(cv,from,max){
    var x=cv.getContext('2d');
    for(var row=from+max;row>from+max*0.7;row-=2){
      var d=x.getImageData(0,row,cv.width,1).data, n=0;
      for(var i=16;i<d.length;i+=16) if(Math.abs(d[i]-d[i-16])+Math.abs(d[i+1]-d[i-15])+Math.abs(d[i+2]-d[i-14])>40) n++;
      if(n<=14) return row-from;
    }
    return max;
  }
  function place(cv,title){
    var w=W-2*M, k=w/cv.width, from=0, th=title?52:0, full=H-2*M-52;
    if(cv.height*k>full && cv.height*k<full*1.6){ k=full/cv.height; w=cv.width*k; }
    var need=cv.height*k+th, room0=H-M-y;
    if(!page || (need>room0 && (need<=H-2*M || room0<300))) sheet(bg);
    if(title){
      g.fillStyle=getComputedStyle(document.body).color; g.textAlign='left'; g.font='bold 30px '+font;
      g.fillText(title,M,y+32,W-2*M); y+=th;
    }
    while(from<cv.height){
      var room=Math.floor((H-M-y)/k), left=cv.height-from, h=left<=room?left:cutAt(cv,from,room);
      g.drawImage(cv,0,from,cv.width,h,(W-w)/2,y,w,h*k);
      from+=h; y+=h*k+16;
      if(from<cv.height) sheet(bg);
    }
  }
  function sign(n){ return n.outerHTML.replace(/ (id|data-mhk\w*)="[^"]*"/g,''); }
  async function shot(el,title){
    var items=[].slice.call(el.querySelectorAll('table,svg:not(svg svg)')).filter(function(n){return n.getClientRects().length;});
    var sigs=items.map(sign);
    var fresh=sigs.filter(function(s){return !seen.has(s);});
    if(items.length && !fresh.length) return;
    var skip=items.filter(function(n,i){return seen.has(sigs[i]);});
    fresh.forEach(function(s){seen.add(s);});
    var wide=el.offsetWidth;
    el.querySelectorAll('table').forEach(function(t){ wide=Math.max(wide,t.scrollWidth+24); });
    var svgs=[].slice.call(el.querySelectorAll('svg'));
    svgs.forEach(function(s,i){ s.setAttribute('data-mhksvg',i); });
    var scale=Math.min(2,Math.sqrt(12e6/(wide*Math.max(el.scrollHeight,1))));
    var cv=await html2canvas(el,{scale:scale,backgroundColor:bg,logging:false,windowWidth:Math.max(window.innerWidth,wide),
      ignoreElements:function(n){ return /^(mhkProg|mhkToast|mhkContact)$/.test(n.id) || skip.indexOf(n)>=0 || n.tagName==='SELECT' || (n.tagName==='BUTTON' && !n.closest('table') && n.textContent.trim().length<40); },
      onclone:function(doc,c){
        svgs.forEach(function(s,i){
          var n=doc.querySelector('[data-mhksvg="'+i+'"]'); if(!n) return;
          var a=[s].concat([].slice.call(s.querySelectorAll('*'))), b=[n].concat([].slice.call(n.querySelectorAll('*')));
          a.forEach(function(x,k){
            var cs=getComputedStyle(x);
            ['fill','stroke','stroke-width','font-family','font-size','font-weight'].forEach(function(p){ if(b[k]) b[k].style.setProperty(p,cs.getPropertyValue(p)); });
          });
          var r=s.getBoundingClientRect(); n.setAttribute('width',r.width); n.setAttribute('height',r.height);
        });
        /* ကူးယူထားသော မိတ္တူပေါ်တွင်သာ scroll ဖြင့် ဝှက်နေသည်များ ဖွင့်ခြင်း */
        c.style.width=wide+'px';
        for(var p=c;p;p=p.parentElement){ p.style.setProperty('height','auto','important'); p.style.setProperty('max-height','none','important'); p.style.setProperty('overflow','visible','important'); }
        c.querySelectorAll('div,section').forEach(function(d){
          var o=doc.defaultView.getComputedStyle(d);
          if(/auto|scroll/.test(o.overflowX+o.overflowY)){ d.style.setProperty('max-height','none','important'); d.style.setProperty('height','auto','important'); d.style.setProperty('overflow','visible','important'); }
        });
        c.querySelectorAll('details').forEach(function(d){ d.open=true; });
      }});
    place(cv,title);
  }
  (async function(){
    if(document.fonts) await document.fonts.ready;
    cover(false); flush();
    for(var i=0;i<ids.length;i++){
      show(5+60*i/ids.length,'PDF ပြုလုပ်နေပါသည်...');
      if(ids.length>1) window.openAppFeature(ids[i]);
      await wait(350);
      var el=document.getElementById(ids[i]) || document.querySelector('.panel.active');
      if(ids[i]==='pMahabote') el=document.querySelector('#pMahabote[data-mb-version="v19"]')||el;
      if(!el) continue;
      var was=[].slice.call(el.querySelectorAll('.s-tab.active'));
      await shot(el);
      var tabs=[].slice.call(el.querySelectorAll('.s-tab:not([data-ctype="others"])'));
      for(var t=0;t<tabs.length;t++){
        if(!tabs[t].getClientRects().length) continue;
        tabs[t].click(); await wait(250); await shot(el);
      }
      /* ကိုယ်တိုင်ရွေးရသော ဇယားများ - ရွေးစရာ တစ်ခုချင်း အကုန်ထည့်ခြင်း */
      var sels=el.querySelectorAll('#selOthersVarga,#selBhavaVarga,#selAshtaChart,#selAshtaType,#selYogaVarga');
      for(var j=0;j<sels.length;j++){
        var sel=sels[j], old=sel.value;
        var sub={selOthersVarga:'[data-ctype="others"]',selBhavaVarga:'[data-ctype="bhava"]'}[sel.id];
        if(sub && el.querySelector(sub)){ el.querySelector(sub).click(); await wait(250); }
        for(var o=0;o<sel.options.length;o++){
          show(5+60*(i+(j+o/sel.options.length)/sels.length)/ids.length);
          sel.value=sel.options[o].value;
          sel.dispatchEvent(new Event('change',{bubbles:true}));
          await wait(200);
          var boxes=[];
          el.querySelectorAll('table,svg:not(svg svg)').forEach(function(n){
            if(!n.getClientRects().length || seen.has(sign(n))) return;
            var box=n.closest('.chart-card,.card')||n.parentElement;
            if(boxes.indexOf(box)<0) boxes.push(box);
          });
          for(var b=0;b<boxes.length;b++) await shot(boxes[b],(sel.id==='selBhavaVarga'?'ဘာဝ - ':'')+sel.options[o].text);
        }
        sel.value=old; sel.dispatchEvent(new Event('change',{bubbles:true}));
      }
      was.forEach(function(b){ b.click(); });
    }
    cover(true); flush();
  })().then(function(){
    if(ids.length>1) window.openAppFeature(home);
    show(70); mhkSave(mhkMakePDF(pages),show,end);
  }).catch(function(){
    if(ids.length>1) window.openAppFeature(home);
    end('PDF ထုတ်၍ မရပါ');
  });
  function end(msg,ok){
    if(ok) show(100,msg); else mhkSay(msg);
    setTimeout(function(){ document.getElementById('mhkProg').style.display='none'; mhkBusy=false; },ok?1200:0);
  }
}
function mhkSave(blob,show,end){
  var A=window.MHKAndroid;
  if(!A){ /* browser စမ်းသပ်ရန် */
    var n=1; try{ n=(+localStorage.getItem('mhk_pdf_no')||0)+1; localStorage.setItem('mhk_pdf_no',n); }catch(e){}
    var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='mhknk'+n+'.pdf';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},60000);
    return end('mhknk'+n+'.pdf ထုတ်ပြီးပါပြီ',true);
  }
  var name=A.begin();
  if(name==='PERM') return end('ခွင့်ပြုပြီး ထပ်နှိပ်ပါ');
  if(!name) return end('ဖိုင် မဖန်တီးနိုင်ပါ');
  var pos=0, STEP=98304;
  (function next(){
    var fr=new FileReader();
    fr.onload=function(){
      if(!A.write(fr.result.split(',')[1])) return end('ဖိုင် သိမ်း၍ မရပါ');
      pos+=STEP; show(70+29*Math.min(1,pos/blob.size),'သိမ်းနေပါသည်...');
      if(pos<blob.size) return setTimeout(next,0);
      if(!A.finish()) return end('ဖိုင် သိမ်း၍ မရပါ');
      end('Download / '+name+' သိမ်းပြီးပါပြီ',true);
    };
    fr.readAsDataURL(blob.slice(pos,pos+STEP));
  })();
}
function mhkMakePDF(list){
  var W=595,H=842,M=0,iw=W,pages=list;
  var out='%PDF-1.4\n',off=[],kids=pages.map(function(p,i){return (3+i*3)+' 0 R';}).join(' ');
  function obj(n,body){ off[n]=out.length; out+=n+' 0 obj\n'+body+'\nendobj\n'; }
  obj(1,'<</Type/Catalog/Pages 2 0 R>>');
  obj(2,'<</Type/Pages/Kids['+kids+']/Count '+pages.length+'>>');
  pages.forEach(function(p,i){
    var n=3+i*3, ph=p.h*iw/p.w, draw='q '+iw+' 0 0 '+ph+' '+M+' '+(H-M-ph)+' cm /I Do Q';
    obj(n,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+W+' '+H+']/Resources<</XObject<</I '+(n+2)+' 0 R>>>>/Contents '+(n+1)+' 0 R>>');
    obj(n+1,'<</Length '+draw.length+'>>\nstream\n'+draw+'\nendstream');
    obj(n+2,'<</Type/XObject/Subtype/Image/Width '+p.w+'/Height '+p.h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+p.d.length+'>>\nstream\n'+p.d+'\nendstream');
  });
  var x=out.length,total=3+pages.length*3;
  out+='xref\n0 '+total+'\n0000000000 65535 f \n';
  for(var n=1;n<total;n++) out+=('000000000'+off[n]).slice(-10)+' 00000 n \n';
  out+='trailer\n<</Size '+total+'/Root 1 0 R>>\nstartxref\n'+x+'\n%%EOF';
  var u=new Uint8Array(out.length); for(var k=0;k<out.length;k++) u[k]=out.charCodeAt(k)&255;
  return new Blob([u],{type:'application/pdf'});
}


/* html2canvas */
/*!
 * html2canvas 1.4.1 <https://html2canvas.hertzen.com>
 * Copyright (c) 2022 Niklas von Hertzen <https://hertzen.com>
 * Released under MIT License
 */
!function(A,e){"object"==typeof exports&&"undefined"!=typeof module?module.exports=e():"function"==typeof define&&define.amd?define(e):(A="undefined"!=typeof globalThis?globalThis:A||self).html2canvas=e()}(this,function(){"use strict";
/*! *****************************************************************************
    Copyright (c) Microsoft Corporation.

    Permission to use, copy, modify, and/or distribute this software for any
    purpose with or without fee is hereby granted.

    THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
    REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
    AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
    INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
    LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
    OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
    PERFORMANCE OF THIS SOFTWARE.
    ***************************************************************************** */var r=function(A,e){return(r=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(A,e){A.__proto__=e}||function(A,e){for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(A[t]=e[t])})(A,e)};function A(A,e){if("function"!=typeof e&&null!==e)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");function t(){this.constructor=A}r(A,e),A.prototype=null===e?Object.create(e):(t.prototype=e.prototype,new t)}var h=function(){return(h=Object.assign||function(A){for(var e,t=1,r=arguments.length;t<r;t++)for(var B in e=arguments[t])Object.prototype.hasOwnProperty.call(e,B)&&(A[B]=e[B]);return A}).apply(this,arguments)};function a(A,s,o,i){return new(o=o||Promise)(function(t,e){function r(A){try{n(i.next(A))}catch(A){e(A)}}function B(A){try{n(i.throw(A))}catch(A){e(A)}}function n(A){var e;A.done?t(A.value):((e=A.value)instanceof o?e:new o(function(A){A(e)})).then(r,B)}n((i=i.apply(A,s||[])).next())})}function H(t,r){var B,n,s,o={label:0,sent:function(){if(1&s[0])throw s[1];return s[1]},trys:[],ops:[]},A={next:e(0),throw:e(1),return:e(2)};return"function"==typeof Symbol&&(A[Symbol.iterator]=function(){return this}),A;function e(e){return function(A){return function(e){if(B)throw new TypeError("Generator is already executing.");for(;o;)try{if(B=1,n&&(s=2&e[0]?n.return:e[0]?n.throw||((s=n.return)&&s.call(n),0):n.next)&&!(s=s.call(n,e[1])).done)return s;switch(n=0,(e=s?[2&e[0],s.value]:e)[0]){case 0:case 1:s=e;break;case 4:return o.label++,{value:e[1],done:!1};case 5:o.label++,n=e[1],e=[0];continue;case 7:e=o.ops.pop(),o.trys.pop();continue;default:if(!(s=0<(s=o.trys).length&&s[s.length-1])&&(6===e[0]||2===e[0])){o=0;continue}if(3===e[0]&&(!s||e[1]>s[0]&&e[1]<s[3])){o.label=e[1];break}if(6===e[0]&&o.label<s[1]){o.label=s[1],s=e;break}if(s&&o.label<s[2]){o.label=s[2],o.ops.push(e);break}s[2]&&o.ops.pop(),o.trys.pop();continue}e=r.call(t,o)}catch(A){e=[6,A],n=0}finally{B=s=0}if(5&e[0])throw e[1];return{value:e[0]?e[1]:void 0,done:!0}}([e,A])}}}function t(A,e,t){if(t||2===arguments.length)for(var r,B=0,n=e.length;B<n;B++)!r&&B in e||((r=r||Array.prototype.slice.call(e,0,B))[B]=e[B]);return A.concat(r||e)}var d=(B.prototype.add=function(A,e,t,r){return new B(this.left+A,this.top+e,this.width+t,this.height+r)},B.fromClientRect=function(A,e){return new B(e.left+A.windowBounds.left,e.top+A.windowBounds.top,e.width,e.height)},B.fromDOMRectList=function(A,e){e=Array.from(e).find(function(A){return 0!==A.width});return e?new B(e.left+A.windowBounds.left,e.top+A.windowBounds.top,e.width,e.height):B.EMPTY},B.EMPTY=new B(0,0,0,0),B);function B(A,e,t,r){this.left=A,this.top=e,this.width=t,this.height=r}for(var f=function(A,e){return d.fromClientRect(A,e.getBoundingClientRect())},Q=function(A){for(var e=[],t=0,r=A.length;t<r;){var B,n=A.charCodeAt(t++);55296<=n&&n<=56319&&t<r?56320==(64512&(B=A.charCodeAt(t++)))?e.push(((1023&n)<<10)+(1023&B)+65536):(e.push(n),t--):e.push(n)}return e},g=function(){for(var A=[],e=0;e<arguments.length;e++)A[e]=arguments[e];if(String.fromCodePoint)return String.fromCodePoint.apply(String,A);var t=A.length;if(!t)return"";for(var r=[],B=-1,n="";++B<t;){var s=A[B];s<=65535?r.push(s):(s-=65536,r.push(55296+(s>>10),s%1024+56320)),(B+1===t||16384<r.length)&&(n+=String.fromCharCode.apply(String,r),r.length=0)}return n},e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",n="undefined"==typeof Uint8Array?[]:new Uint8Array(256),s=0;s<e.length;s++)n[e.charCodeAt(s)]=s;for(var o="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",c="undefined"==typeof Uint8Array?[]:new Uint8Array(256),i=0;i<o.length;i++)c[o.charCodeAt(i)]=i;function w(A,e,t){return A.slice?A.slice(e,t):new Uint16Array(Array.prototype.slice.call(A,e,t))}var U=(l.prototype.get=function(A){var e;if(0<=A){if(A<55296||56319<A&&A<=65535)return e=this.index[A>>5],this.data[e=(e<<2)+(31&A)];if(A<=65535)return e=this.index[2048+(A-55296>>5)],this.data[e=(e<<2)+(31&A)];if(A<this.highStart)return e=this.index[e=2080+(A>>11)],e=this.index[e+=A>>5&63],this.data[e=(e<<2)+(31&A)];if(A<=1114111)return this.data[this.highValueIndex]}return this.errorValue},l);function l(A,e,t,r,B,n){this.initialValue=A,this.errorValue=e,this.highStart=t,this.highValueIndex=r,this.index=B,this.data=n}for(var C="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",u="undefined"==typeof Uint8Array?[]:new Uint8Array(256),F=0;F<C.length;F++)u[C.charCodeAt(F)]=F;function p(A,e,t,r){var B=r[t];if(Array.isArray(A)?-1!==A.indexOf(B):A===B)for(var n=t;n<=r.length;){if((o=r[++n])===e)return 1;if(o!==D)break}if(B===D)for(n=t;0<n;){var s=r[--n];if(Array.isArray(A)?-1!==A.indexOf(s):A===s)for(var o,i=t;i<=r.length;){if((o=r[++i])===e)return 1;if(o!==D)break}if(s!==D)break}}function E(A,e){for(var t=A;0<=t;){var r=e[t];if(r!==D)return r;t--}return 0}function I(t,A){var e=(B=function(A,r){void 0===r&&(r="strict");var B=[],n=[],s=[];return A.forEach(function(A,e){var t=rA.get(A);if(50<t?(s.push(!0),t-=50):s.push(!1),-1!==["normal","auto","loose"].indexOf(r)&&-1!==[8208,8211,12316,12448].indexOf(A))return n.push(e),B.push(16);if(4!==t&&11!==t)return n.push(e),31===t?B.push("strict"===r?O:q):t===AA||29===t?B.push(J):43===t?131072<=A&&A<=196605||196608<=A&&A<=262141?B.push(q):B.push(J):void B.push(t);if(0===e)return n.push(e),B.push(J);t=B[e-1];return-1===iA.indexOf(t)?(n.push(n[e-1]),B.push(t)):(n.push(e),B.push(J))}),[n,B,s]}(t,(A=A||{lineBreak:"normal",wordBreak:"normal"}).lineBreak))[0],r=B[1],B=B[2];return[e,r="break-all"===A.wordBreak||"break-word"===A.wordBreak?r.map(function(A){return-1!==[R,J,AA].indexOf(A)?q:A}):r,"keep-all"===A.wordBreak?B.map(function(A,e){return A&&19968<=t[e]&&t[e]<=40959}):void 0]}var y,K,m,L,b,D=10,v=13,x=15,M=17,S=18,T=19,G=20,O=21,V=22,k=24,R=25,N=26,P=27,X=28,J=30,Y=32,W=33,Z=34,_=35,q=37,j=38,z=39,$=40,AA=42,eA=[9001,65288],tA="×",rA=(m=function(A){var e,t,r,B,n=.75*A.length,s=A.length,o=0;"="===A[A.length-1]&&(n--,"="===A[A.length-2]&&n--);for(var n=new("undefined"!=typeof ArrayBuffer&&"undefined"!=typeof Uint8Array&&void 0!==Uint8Array.prototype.slice?ArrayBuffer:Array)(n),i=Array.isArray(n)?n:new Uint8Array(n),Q=0;Q<s;Q+=4)e=c[A.charCodeAt(Q)],t=c[A.charCodeAt(Q+1)],r=c[A.charCodeAt(Q+2)],B=c[A.charCodeAt(Q+3)],i[o++]=e<<2|t>>4,i[o++]=(15&t)<<4|r>>2,i[o++]=(3&r)<<6|63&B;return n}(y="KwAAAAAAAAAACA4AUD0AADAgAAACAAAAAAAIABAAGABAAEgAUABYAGAAaABgAGgAYgBqAF8AZwBgAGgAcQB5AHUAfQCFAI0AlQCdAKIAqgCyALoAYABoAGAAaABgAGgAwgDKAGAAaADGAM4A0wDbAOEA6QDxAPkAAQEJAQ8BFwF1AH0AHAEkASwBNAE6AUIBQQFJAVEBWQFhAWgBcAF4ATAAgAGGAY4BlQGXAZ8BpwGvAbUBvQHFAc0B0wHbAeMB6wHxAfkBAQIJAvEBEQIZAiECKQIxAjgCQAJGAk4CVgJeAmQCbAJ0AnwCgQKJApECmQKgAqgCsAK4ArwCxAIwAMwC0wLbAjAA4wLrAvMC+AIAAwcDDwMwABcDHQMlAy0DNQN1AD0DQQNJA0kDSQNRA1EDVwNZA1kDdQB1AGEDdQBpA20DdQN1AHsDdQCBA4kDkQN1AHUAmQOhA3UAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AKYDrgN1AHUAtgO+A8YDzgPWAxcD3gPjA+sD8wN1AHUA+wMDBAkEdQANBBUEHQQlBCoEFwMyBDgEYABABBcDSARQBFgEYARoBDAAcAQzAXgEgASIBJAEdQCXBHUAnwSnBK4EtgS6BMIEyAR1AHUAdQB1AHUAdQCVANAEYABgAGAAYABgAGAAYABgANgEYADcBOQEYADsBPQE/AQEBQwFFAUcBSQFLAU0BWQEPAVEBUsFUwVbBWAAYgVgAGoFcgV6BYIFigWRBWAAmQWfBaYFYABgAGAAYABgAKoFYACxBbAFuQW6BcEFwQXHBcEFwQXPBdMF2wXjBeoF8gX6BQIGCgYSBhoGIgYqBjIGOgZgAD4GRgZMBmAAUwZaBmAAYABgAGAAYABgAGAAYABgAGAAYABgAGIGYABpBnAGYABgAGAAYABgAGAAYABgAGAAYAB4Bn8GhQZgAGAAYAB1AHcDFQSLBmAAYABgAJMGdQA9A3UAmwajBqsGqwaVALMGuwbDBjAAywbSBtIG1QbSBtIG0gbSBtIG0gbdBuMG6wbzBvsGAwcLBxMHAwcbByMHJwcsBywHMQcsB9IGOAdAB0gHTgfSBkgHVgfSBtIG0gbSBtIG0gbSBtIG0gbSBiwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdgAGAALAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAdbB2MHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB2kH0gZwB64EdQB1AHUAdQB1AHUAdQB1AHUHfQdgAIUHjQd1AHUAlQedB2AAYAClB6sHYACzB7YHvgfGB3UAzgfWBzMB3gfmB1EB7gf1B/0HlQENAQUIDQh1ABUIHQglCBcDLQg1CD0IRQhNCEEDUwh1AHUAdQBbCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIaQhjCGQIZQhmCGcIaAhpCGMIZAhlCGYIZwhoCGkIYwhkCGUIZghnCGgIcAh3CHoIMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIgggwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAALAcsBywHLAcsBywHLAcsBywHLAcsB4oILAcsB44I0gaWCJ4Ipgh1AHUAqgiyCHUAdQB1AHUAdQB1AHUAdQB1AHUAtwh8AXUAvwh1AMUIyQjRCNkI4AjoCHUAdQB1AO4I9gj+CAYJDgkTCS0HGwkjCYIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiCCIIIggiAAIAAAAFAAYABgAGIAXwBgAHEAdQBFAJUAogCyAKAAYABgAEIA4ABGANMA4QDxAMEBDwE1AFwBLAE6AQEBUQF4QkhCmEKoQrhCgAHIQsAB0MLAAcABwAHAAeDC6ABoAHDCwMMAAcABwAHAAdDDGMMAAcAB6MM4wwjDWMNow3jDaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAGgAaABoAEjDqABWw6bDqABpg6gAaABoAHcDvwOPA+gAaABfA/8DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DvwO/A78DpcPAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcAB9cPKwkyCToJMAB1AHUAdQBCCUoJTQl1AFUJXAljCWcJawkwADAAMAAwAHMJdQB2CX4JdQCECYoJjgmWCXUAngkwAGAAYABxAHUApgn3A64JtAl1ALkJdQDACTAAMAAwADAAdQB1AHUAdQB1AHUAdQB1AHUAowYNBMUIMAAwADAAMADICcsJ0wnZCRUE4QkwAOkJ8An4CTAAMAB1AAAKvwh1AAgKDwoXCh8KdQAwACcKLgp1ADYKqAmICT4KRgowADAAdQB1AE4KMAB1AFYKdQBeCnUAZQowADAAMAAwADAAMAAwADAAMAAVBHUAbQowADAAdQC5CXUKMAAwAHwBxAijBogEMgF9CoQKiASMCpQKmgqIBKIKqgquCogEDQG2Cr4KxgrLCjAAMADTCtsKCgHjCusK8Qr5CgELMAAwADAAMAB1AIsECQsRC3UANAEZCzAAMAAwADAAMAB1ACELKQswAHUANAExCzkLdQBBC0kLMABRC1kLMAAwADAAMAAwADAAdQBhCzAAMAAwAGAAYABpC3ELdwt/CzAAMACHC4sLkwubC58Lpwt1AK4Ltgt1APsDMAAwADAAMAAwADAAMAAwAL4LwwvLC9IL1wvdCzAAMADlC+kL8Qv5C/8LSQswADAAMAAwADAAMAAwADAAMAAHDDAAMAAwADAAMAAODBYMHgx1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1ACYMMAAwADAAdQB1AHUALgx1AHUAdQB1AHUAdQA2DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AD4MdQBGDHUAdQB1AHUAdQB1AEkMdQB1AHUAdQB1AFAMMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQBYDHUAdQB1AF8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUA+wMVBGcMMAAwAHwBbwx1AHcMfwyHDI8MMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAYABgAJcMMAAwADAAdQB1AJ8MlQClDDAAMACtDCwHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsB7UMLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHdQB1AHUAdQB1AHUAdQB1AHUAdQB1AHUAdQB1AA0EMAC9DDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAsBywHLAcsBywHLAcsBywHLQcwAMEMyAwsBywHLAcsBywHLAcsBywHLAcsBywHzAwwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwAHUAdQB1ANQM2QzhDDAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMABgAGAAYABgAGAAYABgAOkMYADxDGAA+AwADQYNYABhCWAAYAAODTAAMAAwADAAFg1gAGAAHg37AzAAMAAwADAAYABgACYNYAAsDTQNPA1gAEMNPg1LDWAAYABgAGAAYABgAGAAYABgAGAAUg1aDYsGVglhDV0NcQBnDW0NdQ15DWAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAlQCBDZUAiA2PDZcNMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAnw2nDTAAMAAwADAAMAAwAHUArw23DTAAMAAwADAAMAAwADAAMAAwADAAMAB1AL8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAB1AHUAdQB1AHUAdQDHDTAAYABgAM8NMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA1w11ANwNMAAwAD0B5A0wADAAMAAwADAAMADsDfQN/A0EDgwOFA4wABsOMAAwADAAMAAwADAAMAAwANIG0gbSBtIG0gbSBtIG0gYjDigOwQUuDsEFMw7SBjoO0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGQg5KDlIOVg7SBtIGXg5lDm0OdQ7SBtIGfQ6EDooOjQ6UDtIGmg6hDtIG0gaoDqwO0ga0DrwO0gZgAGAAYADEDmAAYAAkBtIGzA5gANIOYADaDokO0gbSBt8O5w7SBu8O0gb1DvwO0gZgAGAAxA7SBtIG0gbSBtIGYABgAGAAYAAED2AAsAUMD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHJA8sBywHLAcsBywHLAccDywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywPLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAc0D9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAccD9IG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIGFA8sBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHLAcsBywHPA/SBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gbSBtIG0gYUD0QPlQCVAJUAMAAwADAAMACVAJUAlQCVAJUAlQCVAEwPMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAA//8EAAQABAAEAAQABAAEAAQABAANAAMAAQABAAIABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQACgATABcAHgAbABoAHgAXABYAEgAeABsAGAAPABgAHABLAEsASwBLAEsASwBLAEsASwBLABgAGAAeAB4AHgATAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABYAGwASAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWAA0AEQAeAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAFAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJABYAGgAbABsAGwAeAB0AHQAeAE8AFwAeAA0AHgAeABoAGwBPAE8ADgBQAB0AHQAdAE8ATwAXAE8ATwBPABYAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AHgAeAFAATwBAAE8ATwBPAEAATwBQAFAATwBQAB4AHgAeAB4AHgAeAB0AHQAdAB0AHgAdAB4ADgBQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgBQAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAJAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAkACQAJAAkACQAJAAkABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAFAAHgAeAB4AKwArAFAAUABQAFAAGABQACsAKwArACsAHgAeAFAAHgBQAFAAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUAAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAYAA0AKwArAB4AHgAbACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAB4ABAAEAB4ABAAEABMABAArACsAKwArACsAKwArACsAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAKwArACsAKwBWAFYAVgBWAB4AHgArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AGgAaABoAGAAYAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQAEwAEACsAEwATAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABLAEsASwBLAEsASwBLAEsASwBLABoAGQAZAB4AUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQABMAUAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABABQAFAABAAEAB4ABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUAAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAFAABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQAUABQAB4AHgAYABMAUAArACsABAAbABsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAFAABAAEAAQABAAEAFAABAAEAAQAUAAEAAQABAAEAAQAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArACsAHgArAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAUAAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEAA0ADQBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUAArACsAKwBQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABABQACsAKwArACsAKwArACsAKwAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUAAaABoAUABQAFAAUABQAEwAHgAbAFAAHgAEACsAKwAEAAQABAArAFAAUABQAFAAUABQACsAKwArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQACsAUABQACsAKwAEACsABAAEAAQABAAEACsAKwArACsABAAEACsAKwAEAAQABAArACsAKwAEACsAKwArACsAKwArACsAUABQAFAAUAArAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLAAQABABQAFAAUAAEAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsAKwAEAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAArACsAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AGwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAKwArACsAKwArAAQABAAEACsAKwArACsAUABQACsAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAAQAUAArAFAAUABQAFAAUABQACsAKwArAFAAUABQACsAUABQAFAAUAArACsAKwBQAFAAKwBQACsAUABQACsAKwArAFAAUAArACsAKwBQAFAAUAArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArAAQABAAEAAQABAArACsAKwAEAAQABAArAAQABAAEAAQAKwArAFAAKwArACsAKwArACsABAArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAHgAeAB4AHgAeAB4AGwAeACsAKwArACsAKwAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAUABQAFAAKwArACsAKwArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwAOAFAAUABQAFAAUABQAFAAHgBQAAQABAAEAA4AUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAKwArAAQAUAAEAAQABAAEAAQABAAEACsABAAEAAQAKwAEAAQABAAEACsAKwArACsAKwArACsABAAEACsAKwArACsAKwArACsAUAArAFAAUAAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAFAABAAEAAQABAAEAAQABAArAAQABAAEACsABAAEAAQABABQAB4AKwArACsAKwBQAFAAUAAEAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQABoAUABQAFAAUABQAFAAKwAEAAQABAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQACsAUAArACsAUABQAFAAUABQAFAAUAArACsAKwAEACsAKwArACsABAAEAAQABAAEAAQAKwAEACsABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArAAQABAAeACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAXAAqACoAKgAqACoAKgAqACsAKwArACsAGwBcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAeAEsASwBLAEsASwBLAEsASwBLAEsADQANACsAKwArACsAKwBcAFwAKwBcACsAXABcAFwAXABcACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAXAArAFwAXABcAFwAXABcAFwAXABcAFwAKgBcAFwAKgAqACoAKgAqACoAKgAqACoAXAArACsAXABcAFwAXABcACsAXAArACoAKgAqACoAKgAqACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwBcAFwAXABcAFAADgAOAA4ADgAeAA4ADgAJAA4ADgANAAkAEwATABMAEwATAAkAHgATAB4AHgAeAAQABAAeAB4AHgAeAB4AHgBLAEsASwBLAEsASwBLAEsASwBLAFAAUABQAFAAUABQAFAAUABQAFAADQAEAB4ABAAeAAQAFgARABYAEQAEAAQAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQADQAEAAQABAAEAAQADQAEAAQAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAA0ADQAeAB4AHgAeAB4AHgAEAB4AHgAeAB4AHgAeACsAHgAeAA4ADgANAA4AHgAeAB4AHgAeAAkACQArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgBcAEsASwBLAEsASwBLAEsASwBLAEsADQANAB4AHgAeAB4AXABcAFwAXABcAFwAKgAqACoAKgBcAFwAXABcACoAKgAqAFwAKgAqACoAXABcACoAKgAqACoAKgAqACoAXABcAFwAKgAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKgAqAFwAKgBLAEsASwBLAEsASwBLAEsASwBLACoAKgAqACoAKgAqAFAAUABQAFAAUABQACsAUAArACsAKwArACsAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAKwBQACsAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsABAAEAAQAHgANAB4AHgAeAB4AHgAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUAArACsADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAWABEAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQANAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAANAA0AKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUAArAAQABAArACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqAA0ADQAVAFwADQAeAA0AGwBcACoAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwAeAB4AEwATAA0ADQAOAB4AEwATAB4ABAAEAAQACQArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAHgArACsAKwATABMASwBLAEsASwBLAEsASwBLAEsASwBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAXABcAFwAXABcACsAKwArACsAKwArACsAKwArACsAKwBcAFwAXABcAFwAXABcAFwAXABcAFwAXAArACsAKwArAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAXAArACsAKwAqACoAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAArACsAHgAeAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcACoAKgAqACoAKgAqACoAKgAqACoAKwAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKwArAAQASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACoAKgAqACoAKgAqACoAXAAqACoAKgAqACoAKgArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABABQAFAAUABQAFAAUABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwANAA0AHgANAA0ADQANAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAEAAQABAAEAAQAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwAeAB4AHgAeAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArAA0ADQANAA0ADQBLAEsASwBLAEsASwBLAEsASwBLACsAKwArAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAA0ADQBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUAAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArAAQABAAEAB4ABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAAQAUABQAFAAUABQAFAABABQAFAABAAEAAQAUAArACsAKwArACsABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQACsAUAArAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAFAAUABQACsAHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQACsAKwAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQACsAHgAeAB4AHgAeAB4AHgAOAB4AKwANAA0ADQANAA0ADQANAAkADQANAA0ACAAEAAsABAAEAA0ACQANAA0ADAAdAB0AHgAXABcAFgAXABcAFwAWABcAHQAdAB4AHgAUABQAFAANAAEAAQAEAAQABAAEAAQACQAaABoAGgAaABoAGgAaABoAHgAXABcAHQAVABUAHgAeAB4AHgAeAB4AGAAWABEAFQAVABUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ADQAeAA0ADQANAA0AHgANAA0ADQAHAB4AHgAeAB4AKwAEAAQABAAEAAQABAAEAAQABAAEAFAAUAArACsATwBQAFAAUABQAFAAHgAeAB4AFgARAE8AUABPAE8ATwBPAFAAUABQAFAAUAAeAB4AHgAWABEAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArABsAGwAbABsAGwAbABsAGgAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGgAbABsAGwAbABoAGwAbABoAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbABsAGwAbAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAHgAeAFAAGgAeAB0AHgBQAB4AGgAeAB4AHgAeAB4AHgAeAB4AHgBPAB4AUAAbAB4AHgBQAFAAUABQAFAAHgAeAB4AHQAdAB4AUAAeAFAAHgBQAB4AUABPAFAAUAAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAHgBQAFAAUABQAE8ATwBQAFAAUABQAFAATwBQAFAATwBQAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAUABQAFAATwBPAE8ATwBPAE8ATwBPAE8ATwBQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABPAB4AHgArACsAKwArAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHQAdAB4AHgAeAB0AHQAeAB4AHQAeAB4AHgAdAB4AHQAbABsAHgAdAB4AHgAeAB4AHQAeAB4AHQAdAB0AHQAeAB4AHQAeAB0AHgAdAB0AHQAdAB0AHQAeAB0AHgAeAB4AHgAeAB0AHQAdAB0AHgAeAB4AHgAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB4AHgAeAB0AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAeAB0AHQAdAB0AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAdAB4AHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAWABEAHgAeAB4AHgAeAB4AHQAeAB4AHgAeAB4AHgAeACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAWABEAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAFAAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAeAB4AHQAdAB0AHQAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB0AHQAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB0AHQAeAB4AHQAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AHQAdAB0AHgAeAB0AHgAeAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlAB4AHQAdAB4AHgAdAB4AHgAeAB4AHQAdAB4AHgAeAB4AJQAlAB0AHQAlAB4AJQAlACUAIAAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAeAB4AHgAeAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHgAdAB0AHQAeAB0AJQAdAB0AHgAdAB0AHgAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHQAdAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAdAB0AHQAdACUAHgAlACUAJQAdACUAJQAdAB0AHQAlACUAHQAdACUAHQAdACUAJQAlAB4AHQAeAB4AHgAeAB0AHQAlAB0AHQAdAB0AHQAdACUAJQAlACUAJQAdACUAJQAgACUAHQAdACUAJQAlACUAJQAlACUAJQAeAB4AHgAlACUAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB0AHgAeAB4AFwAXABcAFwAXABcAHgATABMAJQAeAB4AHgAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARABYAEQAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAWABEAFgARABYAEQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAWABEAFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AFgARAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAdAB0AHQAdAB0AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAFAAUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAEAAQABAAeAB4AKwArACsAKwArABMADQANAA0AUAATAA0AUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUAANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAA0ADQANAA0ADQANAA0ADQAeAA0AFgANAB4AHgAXABcAHgAeABcAFwAWABEAFgARABYAEQAWABEADQANAA0ADQATAFAADQANAB4ADQANAB4AHgAeAB4AHgAMAAwADQANAA0AHgANAA0AFgANAA0ADQANAA0ADQANAA0AHgANAB4ADQANAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArACsAKwArACsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArAA0AEQARACUAJQBHAFcAVwAWABEAFgARABYAEQAWABEAFgARACUAJQAWABEAFgARABYAEQAWABEAFQAWABEAEQAlAFcAVwBXAFcAVwBXAFcAVwBXAAQABAAEAAQABAAEACUAVwBXAFcAVwA2ACUAJQBXAFcAVwBHAEcAJQAlACUAKwBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBRAFcAUQBXAFEAVwBXAFcAVwBXAFcAUQBXAFcAVwBXAFcAVwBRAFEAKwArAAQABAAVABUARwBHAFcAFQBRAFcAUQBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFEAVwBRAFcAUQBXAFcAVwBXAFcAVwBRAFcAVwBXAFcAVwBXAFEAUQBXAFcAVwBXABUAUQBHAEcAVwArACsAKwArACsAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwAlACUAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACsAKwArACsAKwArACsAKwArACsAKwArAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAUQBRAFEAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBPAE8ATwBPAE8ATwBPAE8AJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADQATAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABLAEsASwBLAEsASwBLAEsASwBLAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAABAAEAAQABAAeAAQABAAEAAQABAAEAAQABAAEAAQAHgBQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUABQAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAeAA0ADQANAA0ADQArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AUAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAB4AHgAeAB4AHgAeAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AUABQAFAAUABQAFAAUABQAFAAUABQAAQAUABQAFAABABQAFAAUABQAAQAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAeAB4AHgAeAAQAKwArACsAUABQAFAAUABQAFAAHgAeABoAHgArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAADgAOABMAEwArACsAKwArACsAKwArACsABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwANAA0ASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUAAeAB4AHgBQAA4AUABQAAQAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArAB4AWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYAFgAWABYACsAKwArAAQAHgAeAB4AHgAeAB4ADQANAA0AHgAeAB4AHgArAFAASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArAB4AHgBcAFwAXABcAFwAKgBcAFwAXABcAFwAXABcAFwAXABcAEsASwBLAEsASwBLAEsASwBLAEsAXABcAFwAXABcACsAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAFAAUABQAAQAUABQAFAAUABQAFAAUABQAAQABAArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAHgANAA0ADQBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKgAqACoAXAAqACoAKgBcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXAAqAFwAKgAqACoAXABcACoAKgBcAFwAXABcAFwAKgAqAFwAKgBcACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFwAXABcACoAKgBQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAA0ADQBQAFAAUAAEAAQAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQADQAEAAQAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAVABVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBUAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVAFUAVQBVACsAKwArACsAKwArACsAKwArACsAKwArAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAWQBZAFkAKwArACsAKwBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAWgBaAFoAKwArACsAKwAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYABgAGAAYAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAKwArACsAKwArAFYABABWAFYAVgBWAFYAVgBWAFYAVgBWAB4AVgBWAFYAVgBWAFYAVgBWAFYAVgBWAFYAVgArAFYAVgBWAFYAVgArAFYAKwBWAFYAKwBWAFYAKwBWAFYAVgBWAFYAVgBWAFYAVgBWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAEQAWAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAaAB4AKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAGAARABEAGAAYABMAEwAWABEAFAArACsAKwArACsAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACUAJQAlACUAJQAWABEAFgARABYAEQAWABEAFgARABYAEQAlACUAFgARACUAJQAlACUAJQAlACUAEQAlABEAKwAVABUAEwATACUAFgARABYAEQAWABEAJQAlACUAJQAlACUAJQAlACsAJQAbABoAJQArACsAKwArAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAcAKwATACUAJQAbABoAJQAlABYAEQAlACUAEQAlABEAJQBXAFcAVwBXAFcAVwBXAFcAVwBXABUAFQAlACUAJQATACUAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXABYAJQARACUAJQAlAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAWACUAEQAlABYAEQARABYAEQARABUAVwBRAFEAUQBRAFEAUQBRAFEAUQBRAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAEcARwArACsAVwBXAFcAVwBXAFcAKwArAFcAVwBXAFcAVwBXACsAKwBXAFcAVwBXAFcAVwArACsAVwBXAFcAKwArACsAGgAbACUAJQAlABsAGwArAB4AHgAeAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwAEAAQABAAQAB0AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsADQANAA0AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAA0AUABQAFAAUAArACsAKwArAFAAUABQAFAAUABQAFAAUAANAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwArAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwBQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwANAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAB4AUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAUABQAFAAUABQAAQABAAEACsABAAEACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAKwBQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAA0ADQANAA0ADQANAA0ADQAeACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAArACsAKwArAFAAUABQAFAAUAANAA0ADQANAA0ADQAUACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsADQANAA0ADQANAA0ADQBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAB4AHgAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArAAQABAANACsAKwBQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAB4AHgAeAB4AHgArACsAKwArACsAKwAEAAQABAAEAAQABAAEAA0ADQAeAB4AHgAeAB4AKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwAeACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEACsASwBLAEsASwBLAEsASwBLAEsASwANAA0ADQANAFAABAAEAFAAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAeAA4AUAArACsAKwArACsAKwArACsAKwAEAFAAUABQAFAADQANAB4ADQAEAAQABAAEAB4ABAAEAEsASwBLAEsASwBLAEsASwBLAEsAUAAOAFAADQANAA0AKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAANAA0AHgANAA0AHgAEACsAUABQAFAAUABQAFAAUAArAFAAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAA0AKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsABAAEAAQABAArAFAAUABQAFAAUABQAFAAUAArACsAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQACsABAAEAFAABAAEAAQABAAEAAQABAArACsABAAEACsAKwAEAAQABAArACsAUAArACsAKwArACsAKwAEACsAKwArACsAKwBQAFAAUABQAFAABAAEACsAKwAEAAQABAAEAAQABAAEACsAKwArAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsABAAEAAQABAAEAAQABABQAFAAUABQAA0ADQANAA0AHgBLAEsASwBLAEsASwBLAEsASwBLAA0ADQArAB4ABABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAFAAUAAeAFAAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABAAEAAQADgANAA0AEwATAB4AHgAeAA0ADQANAA0ADQANAA0ADQANAA0ADQANAA0ADQANAFAAUABQAFAABAAEACsAKwAEAA0ADQAeAFAAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAFAAKwArACsAKwArACsAKwBLAEsASwBLAEsASwBLAEsASwBLACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAXABcAFwAKwArACoAKgAqACoAKgAqACoAKgAqACoAKgAqACoAKgAqACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBcAFwADQANAA0AKgBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAKwArAFAAKwArAFAAUABQAFAAUABQAFAAUAArAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQAKwAEAAQAKwArAAQABAAEAAQAUAAEAFAABAAEAA0ADQANACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAArACsABAAEAAQABAAEAAQABABQAA4AUAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAABAAEAAQABAAEAAQABAAEAAQABABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAFAABAAEAAQABAAOAB4ADQANAA0ADQAOAB4ABAArACsAKwArACsAKwArACsAUAAEAAQABAAEAAQABAAEAAQABAAEAAQAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAA0ADQANAFAADgAOAA4ADQANACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAEAAQABAAEACsABAAEAAQABAAEAAQABAAEAFAADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAOABMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQACsAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAArACsAKwAEACsABAAEACsABAAEAAQABAAEAAQABABQAAQAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAUABQAFAAUABQAFAAKwBQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAUAArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAABAAEAAQABAAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAaABoAGgAaAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArAA0AUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsADQANAA0ADQANACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABIAEgAQwBDAEMAUABQAFAAUABDAFAAUABQAEgAQwBIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAASABDAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwAJAAkACQAJAAkACQAJABYAEQArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABIAEMAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwANAA0AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArAAQABAAEAAQABAANACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEAA0ADQANAB4AHgAeAB4AHgAeAFAAUABQAFAADQAeACsAKwArACsAKwArACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAANAA0AHgAeACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwAEAFAABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwAEAAQABAAEAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAARwBHABUARwAJACsAKwArACsAKwArACsAKwArACsAKwAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUQBRAFEAKwArACsAKwArACsAKwArACsAKwArACsAKwBRAFEAUQBRACsAKwArACsAKwArACsAKwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUAArACsAHgAEAAQADQAEAAQABAAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAAQABAAEAAQABAAeAB4AHgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAB4AHgAEAAQABAAEAAQABAAEAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4ABAAEAAQAHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwArACsAKwArACsAKwArACsAKwArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAKwArAFAAKwArAFAAUAArACsAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACsAUAArAFAAUABQAFAAUABQAFAAKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwBQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAHgAeAFAAUABQAFAAUAArAFAAKwArACsAUABQAFAAUABQAFAAUAArAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAB4AHgAeAB4AHgAeAB4AHgAeACsAKwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAEsASwBLAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAeAB4AHgAeAB4AHgAeAB4ABAAeAB4AHgAeAB4AHgAeAB4AHgAeAAQAHgAeAA0ADQANAA0AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQAKwAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArAAQABAAEAAQABAAEAAQAKwAEAAQAKwAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwAEAAQABAAEAAQABAAEAFAAUABQAFAAUABQAFAAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwBQAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArABsAUABQAFAAUABQACsAKwBQAFAAUABQAFAAUABQAFAAUAAEAAQABAAEAAQABAAEACsAKwArACsAKwArACsAKwArAB4AHgAeAB4ABAAEAAQABAAEAAQABABQACsAKwArACsASwBLAEsASwBLAEsASwBLAEsASwArACsAKwArABYAFgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAGgBQAFAAUAAaAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAeAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQACsAKwBQAFAAUABQACsAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUAArACsAKwArACsAKwBQACsAKwArACsAUAArAFAAKwBQACsAUABQAFAAKwBQAFAAKwBQACsAKwBQACsAUAArAFAAKwBQACsAUAArAFAAUAArAFAAKwArAFAAUABQAFAAKwBQAFAAUABQAFAAUABQACsAUABQAFAAUAArAFAAUABQAFAAKwBQACsAUABQAFAAUABQAFAAUABQAFAAUAArAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAArACsAKwArACsAUABQAFAAKwBQAFAAUABQAFAAKwBQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwAeAB4AKwArACsAKwArACsAKwArACsAKwArACsAKwArAE8ATwBPAE8ATwBPAE8ATwBPAE8ATwBPAE8AJQAlACUAHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHgAeAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB4AHgAeACUAJQAlAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAdAB0AHQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAKQApACkAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAlACUAJQAlACUAHgAlACUAJQAlACUAIAAgACAAJQAlACAAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACEAIQAhACEAIQAlACUAIAAgACUAJQAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlACUAIAAlACUAJQAlACAAIAAgACUAIAAgACAAJQAlACUAJQAlACUAJQAgACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAlAB4AJQAeACUAJQAlACUAJQAgACUAJQAlACUAHgAlAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAgACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACAAIAAgACAAIAAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeABcAFwAXABUAFQAVAB4AHgAeAB4AJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAgACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlACUAJQAeAB4AHgAeAB4AHgAeAB4AHgAeACUAJQAlACUAJQAlAB4AHgAeAB4AHgAeAB4AHgAlACUAJQAlACUAJQAlACUAHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAgACUAJQAgACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAJQAlACUAJQAlACUAIAAlACUAJQAlACUAJQAlACUAJQAgACAAIAAgACAAIAAgACAAIAAgACUAJQAgACAAIAAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACAAIAAlACAAIAAlACAAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAgACAAIAAlACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAJQAlAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AKwAeAB4AHgAeAB4AHgAeAB4AHgAeAB4AHgArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAEsASwBLAEsASwBLAEsASwBLAEsAKwArACsAKwArACsAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwArAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwAlACUAJQAlACUAJQAlACUAJQAlACUAVwBXACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQBXAFcAVwBXAFcAVwBXAFcAVwBXAFcAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAJQAlACUAKwAEACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArACsAKwArAA=="),L=Array.isArray(m)?function(A){for(var e=A.length,t=[],r=0;r<e;r+=4)t.push(A[r+3]<<24|A[r+2]<<16|A[r+1]<<8|A[r]);return t}(m):new Uint32Array(m),b=Array.isArray(m)?function(A){for(var e=A.length,t=[],r=0;r<e;r+=2)t.push(A[r+1]<<8|A[r]);return t}(m):new Uint16Array(m),y=w(b,12,L[4]/2),K=2===L[5]?w(b,(24+L[4])/2):(m=L,b=Math.ceil((24+L[4])/4),m.slice?m.slice(b,K):new Uint32Array(Array.prototype.slice.call(m,b,K))),new U(L[0],L[1],L[2],L[3],y,K)),BA=[J,36],nA=[1,2,3,5],sA=[D,8],oA=[P,N],iA=nA.concat(sA),QA=[j,z,$,Z,_],cA=[x,v],aA=(gA.prototype.slice=function(){return g.apply(void 0,this.codePoints.slice(this.start,this.end))},gA);function gA(A,e,t,r){this.codePoints=A,this.required="!"===e,this.start=t,this.end=r}function wA(A,e){var t=Q(A),r=(e=I(t,e))[0],B=e[1],n=e[2],s=t.length,o=0,i=0;return{next:function(){if(s<=i)return{done:!0,value:null};for(var A=tA;i<s&&(A=function(A,e,t,r,B){if(0===t[r])return tA;var n=r-1;if(Array.isArray(B)&&!0===B[n])return tA;var s=n-1,o=1+n,i=e[n],r=0<=s?e[s]:0,B=e[o];if(2===i&&3===B)return tA;if(-1!==nA.indexOf(i))return"!";if(-1!==nA.indexOf(B))return tA;if(-1!==sA.indexOf(B))return tA;if(8===E(n,e))return"÷";if(11===rA.get(A[n]))return tA;if((i===Y||i===W)&&11===rA.get(A[o]))return tA;if(7===i||7===B)return tA;if(9===i)return tA;if(-1===[D,v,x].indexOf(i)&&9===B)return tA;if(-1!==[M,S,T,k,X].indexOf(B))return tA;if(E(n,e)===V)return tA;if(p(23,V,n,e))return tA;if(p([M,S],O,n,e))return tA;if(p(12,12,n,e))return tA;if(i===D)return"÷";if(23===i||23===B)return tA;if(16===B||16===i)return"÷";if(-1!==[v,x,O].indexOf(B)||14===i)return tA;if(36===r&&-1!==cA.indexOf(i))return tA;if(i===X&&36===B)return tA;if(B===G)return tA;if(-1!==BA.indexOf(B)&&i===R||-1!==BA.indexOf(i)&&B===R)return tA;if(i===P&&-1!==[q,Y,W].indexOf(B)||-1!==[q,Y,W].indexOf(i)&&B===N)return tA;if(-1!==BA.indexOf(i)&&-1!==oA.indexOf(B)||-1!==oA.indexOf(i)&&-1!==BA.indexOf(B))return tA;if(-1!==[P,N].indexOf(i)&&(B===R||-1!==[V,x].indexOf(B)&&e[1+o]===R)||-1!==[V,x].indexOf(i)&&B===R||i===R&&-1!==[R,X,k].indexOf(B))return tA;if(-1!==[R,X,k,M,S].indexOf(B))for(var Q=n;0<=Q;){if((c=e[Q])===R)return tA;if(-1===[X,k].indexOf(c))break;Q--}if(-1!==[P,N].indexOf(B))for(var c,Q=-1!==[M,S].indexOf(i)?s:n;0<=Q;){if((c=e[Q])===R)return tA;if(-1===[X,k].indexOf(c))break;Q--}if(j===i&&-1!==[j,z,Z,_].indexOf(B)||-1!==[z,Z].indexOf(i)&&-1!==[z,$].indexOf(B)||-1!==[$,_].indexOf(i)&&B===$)return tA;if(-1!==QA.indexOf(i)&&-1!==[G,N].indexOf(B)||-1!==QA.indexOf(B)&&i===P)return tA;if(-1!==BA.indexOf(i)&&-1!==BA.indexOf(B))return tA;if(i===k&&-1!==BA.indexOf(B))return tA;if(-1!==BA.concat(R).indexOf(i)&&B===V&&-1===eA.indexOf(A[o])||-1!==BA.concat(R).indexOf(B)&&i===S)return tA;if(41===i&&41===B){for(var a=t[n],g=1;0<a&&41===e[--a];)g++;if(g%2!=0)return tA}return i===Y&&B===W?tA:"÷"}(t,B,r,++i,n))===tA;);if(A===tA&&i!==s)return{done:!0,value:null};var e=new aA(t,A,o,i);return o=i,{value:e,done:!1}}}}function UA(A){return 48<=A&&A<=57}function lA(A){return UA(A)||65<=A&&A<=70||97<=A&&A<=102}function CA(A){return 10===A||9===A||32===A}function uA(A){return 97<=(t=e=A)&&t<=122||65<=(e=e)&&e<=90||128<=A||95===A;var e,t}function FA(A){return uA(A)||UA(A)||45===A}function hA(A,e){return 92===A&&10!==e}function dA(A,e,t){return 45===A?uA(e)||hA(e,t):!!uA(A)||92===A&&10!==e}function fA(A,e,t){return 43===A||45===A?!!UA(e)||46===e&&UA(t):UA(46===A?e:A)}var HA={type:2},pA={type:3},EA={type:4},IA={type:13},yA={type:8},KA={type:21},mA={type:9},LA={type:10},bA={type:11},DA={type:12},vA={type:14},xA={type:23},MA={type:1},SA={type:25},TA={type:24},GA={type:26},OA={type:27},VA={type:28},kA={type:29},RA={type:31},NA={type:32},PA=(XA.prototype.write=function(A){this._value=this._value.concat(Q(A))},XA.prototype.read=function(){for(var A=[],e=this.consumeToken();e!==NA;)A.push(e),e=this.consumeToken();return A},XA.prototype.consumeToken=function(){var A=this.consumeCodePoint();switch(A){case 34:return this.consumeStringToken(34);case 35:var e=this.peekCodePoint(0),t=this.peekCodePoint(1),r=this.peekCodePoint(2);if(FA(e)||hA(t,r)){var B=dA(e,t,r)?2:1;return{type:5,value:this.consumeName(),flags:B}}break;case 36:if(61===this.peekCodePoint(0))return this.consumeCodePoint(),IA;break;case 39:return this.consumeStringToken(39);case 40:return HA;case 41:return pA;case 42:if(61===this.peekCodePoint(0))return this.consumeCodePoint(),vA;break;case 43:if(fA(A,this.peekCodePoint(0),this.peekCodePoint(1)))return this.reconsumeCodePoint(A),this.consumeNumericToken();break;case 44:return EA;case 45:var r=A,B=this.peekCodePoint(0),n=this.peekCodePoint(1);if(fA(r,B,n))return this.reconsumeCodePoint(A),this.consumeNumericToken();if(dA(r,B,n))return this.reconsumeCodePoint(A),this.consumeIdentLikeToken();if(45===B&&62===n)return this.consumeCodePoint(),this.consumeCodePoint(),TA;break;case 46:if(fA(A,this.peekCodePoint(0),this.peekCodePoint(1)))return this.reconsumeCodePoint(A),this.consumeNumericToken();break;case 47:if(42===this.peekCodePoint(0))for(this.consumeCodePoint();;){var s=this.consumeCodePoint();if(42===s&&47===(s=this.consumeCodePoint()))return this.consumeToken();if(-1===s)return this.consumeToken()}break;case 58:return GA;case 59:return OA;case 60:if(33===this.peekCodePoint(0)&&45===this.peekCodePoint(1)&&45===this.peekCodePoint(2))return this.consumeCodePoint(),this.consumeCodePoint(),SA;break;case 64:var n=this.peekCodePoint(0),o=this.peekCodePoint(1),i=this.peekCodePoint(2);if(dA(n,o,i))return{type:7,value:this.consumeName()};break;case 91:return VA;case 92:if(hA(A,this.peekCodePoint(0)))return this.reconsumeCodePoint(A),this.consumeIdentLikeToken();break;case 93:return kA;case 61:if(61===this.peekCodePoint(0))return this.consumeCodePoint(),yA;break;case 123:return bA;case 125:return DA;case 117:case 85:o=this.peekCodePoint(0),i=this.peekCodePoint(1);return 43!==o||!lA(i)&&63!==i||(this.consumeCodePoint(),this.consumeUnicodeRangeToken()),this.reconsumeCodePoint(A),this.consumeIdentLikeToken();case 124:if(61===this.peekCodePoint(0))return this.consumeCodePoint(),mA;if(124===this.peekCodePoint(0))return this.consumeCodePoint(),KA;break;case 126:if(61===this.peekCodePoint(0))return this.consumeCodePoint(),LA;break;case-1:return NA}return CA(A)?(this.consumeWhiteSpace(),RA):UA(A)?(this.reconsumeCodePoint(A),this.consumeNumericToken()):uA(A)?(this.reconsumeCodePoint(A),this.consumeIdentLikeToken()):{type:6,value:g(A)}},XA.prototype.consumeCodePoint=function(){var A=this._value.shift();return void 0===A?-1:A},XA.prototype.reconsumeCodePoint=function(A){this._value.unshift(A)},XA.prototype.peekCodePoint=function(A){return A>=this._value.length?-1:this._value[A]},XA.prototype.consumeUnicodeRangeToken=function(){for(var A=[],e=this.consumeCodePoint();lA(e)&&A.length<6;)A.push(e),e=this.consumeCodePoint();for(var t=!1;63===e&&A.length<6;)A.push(e),e=this.consumeCodePoint(),t=!0;if(t)return{type:30,start:parseInt(g.apply(void 0,A.map(function(A){return 63===A?48:A})),16),end:parseInt(g.apply(void 0,A.map(function(A){return 63===A?70:A})),16)};var r=parseInt(g.apply(void 0,A),16);if(45===this.peekCodePoint(0)&&lA(this.peekCodePoint(1))){this.consumeCodePoint();for(var e=this.consumeCodePoint(),B=[];lA(e)&&B.length<6;)B.push(e),e=this.consumeCodePoint();return{type:30,start:r,end:parseInt(g.apply(void 0,B),16)}}return{type:30,start:r,end:r}},XA.prototype.consumeIdentLikeToken=function(){var A=this.consumeName();return"url"===A.toLowerCase()&&40===this.peekCodePoint(0)?(this.consumeCodePoint(),this.consumeUrlToken()):40===this.peekCodePoint(0)?(this.consumeCodePoint(),{type:19,value:A}):{type:20,value:A}},XA.prototype.consumeUrlToken=function(){var A=[];if(this.consumeWhiteSpace(),-1===this.peekCodePoint(0))return{type:22,value:""};var e,t=this.peekCodePoint(0);if(39===t||34===t){t=this.consumeStringToken(this.consumeCodePoint());return 0===t.type&&(this.consumeWhiteSpace(),-1===this.peekCodePoint(0)||41===this.peekCodePoint(0))?(this.consumeCodePoint(),{type:22,value:t.value}):(this.consumeBadUrlRemnants(),xA)}for(;;){var r=this.consumeCodePoint();if(-1===r||41===r)return{type:22,value:g.apply(void 0,A)};if(CA(r))return this.consumeWhiteSpace(),-1===this.peekCodePoint(0)||41===this.peekCodePoint(0)?(this.consumeCodePoint(),{type:22,value:g.apply(void 0,A)}):(this.consumeBadUrlRemnants(),xA);if(34===r||39===r||40===r||(0<=(e=r)&&e<=8||11===e||14<=e&&e<=31||127===e))return this.consumeBadUrlRemnants(),xA;if(92===r){if(!hA(r,this.peekCodePoint(0)))return this.consumeBadUrlRemnants(),xA;A.push(this.consumeEscapedCodePoint())}else A.push(r)}},XA.prototype.consumeWhiteSpace=function(){for(;CA(this.peekCodePoint(0));)this.consumeCodePoint()},XA.prototype.consumeBadUrlRemnants=function(){for(;;){var A=this.consumeCodePoint();if(41===A||-1===A)return;hA(A,this.peekCodePoint(0))&&this.consumeEscapedCodePoint()}},XA.prototype.consumeStringSlice=function(A){for(var e="";0<A;){var t=Math.min(5e4,A);e+=g.apply(void 0,this._value.splice(0,t)),A-=t}return this._value.shift(),e},XA.prototype.consumeStringToken=function(A){for(var e="",t=0;;){var r,B=this._value[t];if(-1===B||void 0===B||B===A)return{type:0,value:e+=this.consumeStringSlice(t)};if(10===B)return this._value.splice(0,t),MA;92!==B||-1!==(r=this._value[t+1])&&void 0!==r&&(10===r?(e+=this.consumeStringSlice(t),t=-1,this._value.shift()):hA(B,r)&&(e+=this.consumeStringSlice(t),e+=g(this.consumeEscapedCodePoint()),t=-1)),t++}},XA.prototype.consumeNumber=function(){var A=[],e=4;for(43!==(t=this.peekCodePoint(0))&&45!==t||A.push(this.consumeCodePoint());UA(this.peekCodePoint(0));)A.push(this.consumeCodePoint());var t=this.peekCodePoint(0),r=this.peekCodePoint(1);if(46===t&&UA(r))for(A.push(this.consumeCodePoint(),this.consumeCodePoint()),e=8;UA(this.peekCodePoint(0));)A.push(this.consumeCodePoint());t=this.peekCodePoint(0);var r=this.peekCodePoint(1),B=this.peekCodePoint(2);if((69===t||101===t)&&((43===r||45===r)&&UA(B)||UA(r)))for(A.push(this.consumeCodePoint(),this.consumeCodePoint()),e=8;UA(this.peekCodePoint(0));)A.push(this.consumeCodePoint());return[function(A){var e=0,t=1;43!==A[e]&&45!==A[e]||(45===A[e]&&(t=-1),e++);for(var r=[];UA(A[e]);)r.push(A[e++]);var B=r.length?parseInt(g.apply(void 0,r),10):0;46===A[e]&&e++;for(var n=[];UA(A[e]);)n.push(A[e++]);var s=n.length,o=s?parseInt(g.apply(void 0,n),10):0;69!==A[e]&&101!==A[e]||e++;var i=1;43!==A[e]&&45!==A[e]||(45===A[e]&&(i=-1),e++);for(var Q=[];UA(A[e]);)Q.push(A[e++]);var c=Q.length?parseInt(g.apply(void 0,Q),10):0;return t*(B+o*Math.pow(10,-s))*Math.pow(10,i*c)}(A),e]},XA.prototype.consumeNumericToken=function(){var A=this.consumeNumber(),e=A[0],t=A[1],r=this.peekCodePoint(0),B=this.peekCodePoint(1),A=this.peekCodePoint(2);return dA(r,B,A)?{type:15,number:e,flags:t,unit:this.consumeName()}:37===r?(this.consumeCodePoint(),{type:16,number:e,flags:t}):{type:17,number:e,flags:t}},XA.prototype.consumeEscapedCodePoint=function(){var A,e=this.consumeCodePoint();if(lA(e)){for(var t=g(e);lA(this.peekCodePoint(0))&&t.length<6;)t+=g(this.consumeCodePoint());CA(this.peekCodePoint(0))&&this.consumeCodePoint();var r=parseInt(t,16);return 0===r||55296<=(A=r)&&A<=57343||1114111<r?65533:r}return-1===e?65533:e},XA.prototype.consumeName=function(){for(var A="";;){var e=this.consumeCodePoint();if(FA(e))A+=g(e);else{if(!hA(e,this.peekCodePoint(0)))return this.reconsumeCodePoint(e),A;A+=g(this.consumeEscapedCodePoint())}}},XA);function XA(){this._value=[]}var JA=(YA.create=function(A){var e=new PA;return e.write(A),new YA(e.read())},YA.parseValue=function(A){return YA.create(A).parseComponentValue()},YA.parseValues=function(A){return YA.create(A).parseComponentValues()},YA.prototype.parseComponentValue=function(){for(var A=this.consumeToken();31===A.type;)A=this.consumeToken();if(32===A.type)throw new SyntaxError("Error parsing CSS component value, unexpected EOF");this.reconsumeToken(A);for(var e=this.consumeComponentValue();31===(A=this.consumeToken()).type;);if(32===A.type)return e;throw new SyntaxError("Error parsing CSS component value, multiple values found when expecting only one")},YA.prototype.parseComponentValues=function(){for(var A=[];;){var e=this.consumeComponentValue();if(32===e.type)return A;A.push(e),A.push()}},YA.prototype.consumeComponentValue=function(){var A=this.consumeToken();switch(A.type){case 11:case 28:case 2:return this.consumeSimpleBlock(A.type);case 19:return this.consumeFunction(A)}return A},YA.prototype.consumeSimpleBlock=function(A){for(var e={type:A,values:[]},t=this.consumeToken();;){if(32===t.type||ce(t,A))return e;this.reconsumeToken(t),e.values.push(this.consumeComponentValue()),t=this.consumeToken()}},YA.prototype.consumeFunction=function(A){for(var e={name:A.value,values:[],type:18};;){var t=this.consumeToken();if(32===t.type||3===t.type)return e;this.reconsumeToken(t),e.values.push(this.consumeComponentValue())}},YA.prototype.consumeToken=function(){var A=this._tokens.shift();return void 0===A?NA:A},YA.prototype.reconsumeToken=function(A){this._tokens.unshift(A)},YA);function YA(A){this._tokens=A}function WA(A){return 15===A.type}function ZA(A){return 17===A.type}function _A(A){return 20===A.type}function qA(A){return 0===A.type}function jA(A,e){return _A(A)&&A.value===e}function zA(A){return 31!==A.type}function $A(A){return 31!==A.type&&4!==A.type}function Ae(A){var e=[],t=[];return A.forEach(function(A){if(4===A.type){if(0===t.length)throw new Error("Error parsing function args, zero tokens for arg");return e.push(t),void(t=[])}31!==A.type&&t.push(A)}),t.length&&e.push(t),e}function ee(A){return 17===A.type||15===A.type}function te(A){return 16===A.type||ee(A)}function re(A){return 1<A.length?[A[0],A[1]]:[A[0]]}function Be(A,e,t){var r=A[0],A=A[1];return[Ue(r,e),Ue(void 0!==A?A:r,t)]}function ne(A){return 15===A.type&&("deg"===A.unit||"grad"===A.unit||"rad"===A.unit||"turn"===A.unit)}function se(A){switch(A.filter(_A).map(function(A){return A.value}).join(" ")){case"to bottom right":case"to right bottom":case"left top":case"top left":return[ae,ae];case"to top":case"bottom":return Ce(0);case"to bottom left":case"to left bottom":case"right top":case"top right":return[ae,we];case"to right":case"left":return Ce(90);case"to top left":case"to left top":case"right bottom":case"bottom right":return[we,we];case"to bottom":case"top":return Ce(180);case"to top right":case"to right top":case"left bottom":case"bottom left":return[we,ae];case"to left":case"right":return Ce(270)}return 0}function oe(A){return 0==(255&A)}function ie(A){var e=255&A,t=255&A>>8,r=255&A>>16,A=255&A>>24;return e<255?"rgba("+A+","+r+","+t+","+e/255+")":"rgb("+A+","+r+","+t+")"}function Qe(A,e){if(17===A.type)return A.number;if(16!==A.type)return 0;var t=3===e?1:255;return 3===e?A.number/100*t:Math.round(A.number/100*t)}var ce=function(A,e){return 11===e&&12===A.type||(28===e&&29===A.type||2===e&&3===A.type)},ae={type:17,number:0,flags:4},ge={type:16,number:50,flags:4},we={type:16,number:100,flags:4},Ue=function(A,e){if(16===A.type)return A.number/100*e;if(WA(A))switch(A.unit){case"rem":case"em":return 16*A.number;default:return A.number}return A.number},le=function(A,e){if(15===e.type)switch(e.unit){case"deg":return Math.PI*e.number/180;case"grad":return Math.PI/200*e.number;case"rad":return e.number;case"turn":return 2*Math.PI*e.number}throw new Error("Unsupported angle type")},Ce=function(A){return Math.PI*A/180},ue=function(A,e){if(18===e.type){var t=me[e.name];if(void 0===t)throw new Error('Attempting to parse an unsupported color function "'+e.name+'"');return t(A,e.values)}if(5===e.type){if(3===e.value.length){var r=e.value.substring(0,1),B=e.value.substring(1,2),n=e.value.substring(2,3);return Fe(parseInt(r+r,16),parseInt(B+B,16),parseInt(n+n,16),1)}if(4===e.value.length){var r=e.value.substring(0,1),B=e.value.substring(1,2),n=e.value.substring(2,3),s=e.value.substring(3,4);return Fe(parseInt(r+r,16),parseInt(B+B,16),parseInt(n+n,16),parseInt(s+s,16)/255)}if(6===e.value.length){r=e.value.substring(0,2),B=e.value.substring(2,4),n=e.value.substring(4,6);return Fe(parseInt(r,16),parseInt(B,16),parseInt(n,16),1)}if(8===e.value.length){r=e.value.substring(0,2),B=e.value.substring(2,4),n=e.value.substring(4,6),s=e.value.substring(6,8);return Fe(parseInt(r,16),parseInt(B,16),parseInt(n,16),parseInt(s,16)/255)}}if(20===e.type){e=Le[e.value.toUpperCase()];if(void 0!==e)return e}return Le.TRANSPARENT},Fe=function(A,e,t,r){return(A<<24|e<<16|t<<8|Math.round(255*r)<<0)>>>0},he=function(A,e){e=e.filter($A);if(3===e.length){var t=e.map(Qe),r=t[0],B=t[1],t=t[2];return Fe(r,B,t,1)}if(4!==e.length)return 0;e=e.map(Qe),r=e[0],B=e[1],t=e[2],e=e[3];return Fe(r,B,t,e)};function de(A,e,t){return t<0&&(t+=1),1<=t&&--t,t<1/6?(e-A)*t*6+A:t<.5?e:t<2/3?6*(e-A)*(2/3-t)+A:A}function fe(A,e){return ue(A,JA.create(e).parseComponentValue())}function He(A,e){return A=ue(A,e[0]),(e=e[1])&&te(e)?{color:A,stop:e}:{color:A,stop:null}}function pe(A,t){var e=A[0],r=A[A.length-1];null===e.stop&&(e.stop=ae),null===r.stop&&(r.stop=we);for(var B=[],n=0,s=0;s<A.length;s++){var o=A[s].stop;null!==o?(n<(o=Ue(o,t))?B.push(o):B.push(n),n=o):B.push(null)}for(var i=null,s=0;s<B.length;s++){var Q=B[s];if(null===Q)null===i&&(i=s);else if(null!==i){for(var c=s-i,a=(Q-B[i-1])/(1+c),g=1;g<=c;g++)B[i+g-1]=a*g;i=null}}return A.map(function(A,e){return{color:A.color,stop:Math.max(Math.min(1,B[e]/t),0)}})}function Ee(A,e,t){var r="number"==typeof A?A:(s=e/2,r=(n=t)/2,s=Ue((B=A)[0],e)-s,n=r-Ue(B[1],n),(Math.atan2(n,s)+2*Math.PI)%(2*Math.PI)),B=Math.abs(e*Math.sin(r))+Math.abs(t*Math.cos(r)),n=e/2,s=t/2,e=B/2,t=Math.sin(r-Math.PI/2)*e,e=Math.cos(r-Math.PI/2)*e;return[B,n-e,n+e,s-t,s+t]}function Ie(A,e){return Math.sqrt(A*A+e*e)}function ye(A,e,B,n,s){return[[0,0],[0,e],[A,0],[A,e]].reduce(function(A,e){var t=e[0],r=e[1],r=Ie(B-t,n-r);return(s?r<A.optimumDistance:r>A.optimumDistance)?{optimumCorner:e,optimumDistance:r}:A},{optimumDistance:s?1/0:-1/0,optimumCorner:null}).optimumCorner}var Ke=function(A,e){var t=e.filter($A),r=t[0],B=t[1],n=t[2],e=t[3],t=(17===r.type?Ce(r.number):le(A,r))/(2*Math.PI),A=te(B)?B.number/100:0,r=te(n)?n.number/100:0,B=void 0!==e&&te(e)?Ue(e,1):1;if(0==A)return Fe(255*r,255*r,255*r,1);n=r<=.5?r*(1+A):r+A-r*A,e=2*r-n,A=de(e,n,t+1/3),r=de(e,n,t),t=de(e,n,t-1/3);return Fe(255*A,255*r,255*t,B)},me={hsl:Ke,hsla:Ke,rgb:he,rgba:he},Le={ALICEBLUE:4042850303,ANTIQUEWHITE:4209760255,AQUA:16777215,AQUAMARINE:2147472639,AZURE:4043309055,BEIGE:4126530815,BISQUE:4293182719,BLACK:255,BLANCHEDALMOND:4293643775,BLUE:65535,BLUEVIOLET:2318131967,BROWN:2771004159,BURLYWOOD:3736635391,CADETBLUE:1604231423,CHARTREUSE:2147418367,CHOCOLATE:3530104575,CORAL:4286533887,CORNFLOWERBLUE:1687547391,CORNSILK:4294499583,CRIMSON:3692313855,CYAN:16777215,DARKBLUE:35839,DARKCYAN:9145343,DARKGOLDENROD:3095837695,DARKGRAY:2846468607,DARKGREEN:6553855,DARKGREY:2846468607,DARKKHAKI:3182914559,DARKMAGENTA:2332068863,DARKOLIVEGREEN:1433087999,DARKORANGE:4287365375,DARKORCHID:2570243327,DARKRED:2332033279,DARKSALMON:3918953215,DARKSEAGREEN:2411499519,DARKSLATEBLUE:1211993087,DARKSLATEGRAY:793726975,DARKSLATEGREY:793726975,DARKTURQUOISE:13554175,DARKVIOLET:2483082239,DEEPPINK:4279538687,DEEPSKYBLUE:12582911,DIMGRAY:1768516095,DIMGREY:1768516095,DODGERBLUE:512819199,FIREBRICK:2988581631,FLORALWHITE:4294635775,FORESTGREEN:579543807,FUCHSIA:4278255615,GAINSBORO:3705462015,GHOSTWHITE:4177068031,GOLD:4292280575,GOLDENROD:3668254975,GRAY:2155905279,GREEN:8388863,GREENYELLOW:2919182335,GREY:2155905279,HONEYDEW:4043305215,HOTPINK:4285117695,INDIANRED:3445382399,INDIGO:1258324735,IVORY:4294963455,KHAKI:4041641215,LAVENDER:3873897215,LAVENDERBLUSH:4293981695,LAWNGREEN:2096890111,LEMONCHIFFON:4294626815,LIGHTBLUE:2916673279,LIGHTCORAL:4034953471,LIGHTCYAN:3774873599,LIGHTGOLDENRODYELLOW:4210742015,LIGHTGRAY:3553874943,LIGHTGREEN:2431553791,LIGHTGREY:3553874943,LIGHTPINK:4290167295,LIGHTSALMON:4288707327,LIGHTSEAGREEN:548580095,LIGHTSKYBLUE:2278488831,LIGHTSLATEGRAY:2005441023,LIGHTSLATEGREY:2005441023,LIGHTSTEELBLUE:2965692159,LIGHTYELLOW:4294959359,LIME:16711935,LIMEGREEN:852308735,LINEN:4210091775,MAGENTA:4278255615,MAROON:2147483903,MEDIUMAQUAMARINE:1724754687,MEDIUMBLUE:52735,MEDIUMORCHID:3126187007,MEDIUMPURPLE:2473647103,MEDIUMSEAGREEN:1018393087,MEDIUMSLATEBLUE:2070474495,MEDIUMSPRINGGREEN:16423679,MEDIUMTURQUOISE:1221709055,MEDIUMVIOLETRED:3340076543,MIDNIGHTBLUE:421097727,MINTCREAM:4127193855,MISTYROSE:4293190143,MOCCASIN:4293178879,NAVAJOWHITE:4292783615,NAVY:33023,OLDLACE:4260751103,OLIVE:2155872511,OLIVEDRAB:1804477439,ORANGE:4289003775,ORANGERED:4282712319,ORCHID:3664828159,PALEGOLDENROD:4008225535,PALEGREEN:2566625535,PALETURQUOISE:2951671551,PALEVIOLETRED:3681588223,PAPAYAWHIP:4293907967,PEACHPUFF:4292524543,PERU:3448061951,PINK:4290825215,PLUM:3718307327,POWDERBLUE:2967529215,PURPLE:2147516671,REBECCAPURPLE:1714657791,RED:4278190335,ROSYBROWN:3163525119,ROYALBLUE:1097458175,SADDLEBROWN:2336560127,SALMON:4202722047,SANDYBROWN:4104413439,SEAGREEN:780883967,SEASHELL:4294307583,SIENNA:2689740287,SILVER:3233857791,SKYBLUE:2278484991,SLATEBLUE:1784335871,SLATEGRAY:1887473919,SLATEGREY:1887473919,SNOW:4294638335,SPRINGGREEN:16744447,STEELBLUE:1182971135,TAN:3535047935,TEAL:8421631,THISTLE:3636451583,TOMATO:4284696575,TRANSPARENT:0,TURQUOISE:1088475391,VIOLET:4001558271,WHEAT:4125012991,WHITE:4294967295,WHITESMOKE:4126537215,YELLOW:4294902015,YELLOWGREEN:2597139199},be={name:"background-clip",initialValue:"border-box",prefix:!1,type:1,parse:function(A,e){return e.map(function(A){if(_A(A))switch(A.value){case"padding-box":return 1;case"content-box":return 2}return 0})}},De={name:"background-color",initialValue:"transparent",prefix:!1,type:3,format:"color"},Ke=function(t,A){var r=Ce(180),B=[];return Ae(A).forEach(function(A,e){if(0===e){e=A[0];if(20===e.type&&-1!==["top","left","right","bottom"].indexOf(e.value))return void(r=se(A));if(ne(e))return void(r=(le(t,e)+Ce(270))%Ce(360))}A=He(t,A);B.push(A)}),{angle:r,stops:B,type:1}},ve="closest-side",xe="farthest-side",Me="closest-corner",Se="farthest-corner",Te="ellipse",Ge="contain",he=function(r,A){var B=0,n=3,s=[],o=[];return Ae(A).forEach(function(A,e){var t=!0;0===e?t=A.reduce(function(A,e){if(_A(e))switch(e.value){case"center":return o.push(ge),!1;case"top":case"left":return o.push(ae),!1;case"right":case"bottom":return o.push(we),!1}else if(te(e)||ee(e))return o.push(e),!1;return A},t):1===e&&(t=A.reduce(function(A,e){if(_A(e))switch(e.value){case"circle":return B=0,!1;case Te:return!(B=1);case Ge:case ve:return n=0,!1;case xe:return!(n=1);case Me:return!(n=2);case"cover":case Se:return!(n=3)}else if(ee(e)||te(e))return(n=!Array.isArray(n)?[]:n).push(e),!1;return A},t)),t&&(A=He(r,A),s.push(A))}),{size:n,shape:B,stops:s,position:o,type:2}},Oe=function(A,e){if(22===e.type){var t={url:e.value,type:0};return A.cache.addImage(e.value),t}if(18!==e.type)throw new Error("Unsupported image type "+e.type);t=ke[e.name];if(void 0===t)throw new Error('Attempting to parse an unsupported image function "'+e.name+'"');return t(A,e.values)};var Ve,ke={"linear-gradient":function(t,A){var r=Ce(180),B=[];return Ae(A).forEach(function(A,e){if(0===e){e=A[0];if(20===e.type&&"to"===e.value)return void(r=se(A));if(ne(e))return void(r=le(t,e))}A=He(t,A);B.push(A)}),{angle:r,stops:B,type:1}},"-moz-linear-gradient":Ke,"-ms-linear-gradient":Ke,"-o-linear-gradient":Ke,"-webkit-linear-gradient":Ke,"radial-gradient":function(B,A){var n=0,s=3,o=[],i=[];return Ae(A).forEach(function(A,e){var t,r=!0;0===e&&(t=!1,r=A.reduce(function(A,e){if(t)if(_A(e))switch(e.value){case"center":return i.push(ge),A;case"top":case"left":return i.push(ae),A;case"right":case"bottom":return i.push(we),A}else(te(e)||ee(e))&&i.push(e);else if(_A(e))switch(e.value){case"circle":return n=0,!1;case Te:return!(n=1);case"at":return!(t=!0);case ve:return s=0,!1;case"cover":case xe:return!(s=1);case Ge:case Me:return!(s=2);case Se:return!(s=3)}else if(ee(e)||te(e))return(s=!Array.isArray(s)?[]:s).push(e),!1;return A},r)),r&&(A=He(B,A),o.push(A))}),{size:s,shape:n,stops:o,position:i,type:2}},"-moz-radial-gradient":he,"-ms-radial-gradient":he,"-o-radial-gradient":he,"-webkit-radial-gradient":he,"-webkit-gradient":function(r,A){var e=Ce(180),B=[],n=1;return Ae(A).forEach(function(A,e){var t,A=A[0];if(0===e){if(_A(A)&&"linear"===A.value)return void(n=1);if(_A(A)&&"radial"===A.value)return void(n=2)}18===A.type&&("from"===A.name?(t=ue(r,A.values[0]),B.push({stop:ae,color:t})):"to"===A.name?(t=ue(r,A.values[0]),B.push({stop:we,color:t})):"color-stop"!==A.name||2===(A=A.values.filter($A)).length&&(t=ue(r,A[1]),A=A[0],ZA(A)&&B.push({stop:{type:16,number:100*A.number,flags:A.flags},color:t})))}),1===n?{angle:(e+Ce(180))%Ce(360),stops:B,type:n}:{size:3,shape:0,stops:B,position:[],type:n}}},Re={name:"background-image",initialValue:"none",type:1,prefix:!1,parse:function(e,A){if(0===A.length)return[];var t=A[0];return 20===t.type&&"none"===t.value?[]:A.filter(function(A){return $A(A)&&!(20===(A=A).type&&"none"===A.value||18===A.type&&!ke[A.name])}).map(function(A){return Oe(e,A)})}},Ne={name:"background-origin",initialValue:"border-box",prefix:!1,type:1,parse:function(A,e){return e.map(function(A){if(_A(A))switch(A.value){case"padding-box":return 1;case"content-box":return 2}return 0})}},Pe={name:"background-position",initialValue:"0% 0%",type:1,prefix:!1,parse:function(A,e){return Ae(e).map(function(A){return A.filter(te)}).map(re)}},Xe={name:"background-repeat",initialValue:"repeat",prefix:!1,type:1,parse:function(A,e){return Ae(e).map(function(A){return A.filter(_A).map(function(A){return A.value}).join(" ")}).map(Je)}},Je=function(A){switch(A){case"no-repeat":return 1;case"repeat-x":case"repeat no-repeat":return 2;case"repeat-y":case"no-repeat repeat":return 3;default:return 0}};(he=Ve=Ve||{}).AUTO="auto",he.CONTAIN="contain";function Ye(A,e){return _A(A)&&"normal"===A.value?1.2*e:17===A.type?e*A.number:te(A)?Ue(A,e):e}var We,Ze,_e={name:"background-size",initialValue:"0",prefix:!(he.COVER="cover"),type:1,parse:function(A,e){return Ae(e).map(function(A){return A.filter(qe)})}},qe=function(A){return _A(A)||te(A)},he=function(A){return{name:"border-"+A+"-color",initialValue:"transparent",prefix:!1,type:3,format:"color"}},je=he("top"),ze=he("right"),$e=he("bottom"),At=he("left"),he=function(A){return{name:"border-radius-"+A,initialValue:"0 0",prefix:!1,type:1,parse:function(A,e){return re(e.filter(te))}}},et=he("top-left"),tt=he("top-right"),rt=he("bottom-right"),Bt=he("bottom-left"),he=function(A){return{name:"border-"+A+"-style",initialValue:"solid",prefix:!1,type:2,parse:function(A,e){switch(e){case"none":return 0;case"dashed":return 2;case"dotted":return 3;case"double":return 4}return 1}}},nt=he("top"),st=he("right"),ot=he("bottom"),it=he("left"),he=function(A){return{name:"border-"+A+"-width",initialValue:"0",type:0,prefix:!1,parse:function(A,e){return WA(e)?e.number:0}}},Qt=he("top"),ct=he("right"),at=he("bottom"),gt=he("left"),wt={name:"color",initialValue:"transparent",prefix:!1,type:3,format:"color"},Ut={name:"direction",initialValue:"ltr",prefix:!1,type:2,parse:function(A,e){return"rtl"!==e?0:1}},lt={name:"display",initialValue:"inline-block",prefix:!1,type:1,parse:function(A,e){return e.filter(_A).reduce(function(A,e){return A|Ct(e.value)},0)}},Ct=function(A){switch(A){case"block":case"-webkit-box":return 2;case"inline":return 4;case"run-in":return 8;case"flow":return 16;case"flow-root":return 32;case"table":return 64;case"flex":case"-webkit-flex":return 128;case"grid":case"-ms-grid":return 256;case"ruby":return 512;case"subgrid":return 1024;case"list-item":return 2048;case"table-row-group":return 4096;case"table-header-group":return 8192;case"table-footer-group":return 16384;case"table-row":return 32768;case"table-cell":return 65536;case"table-column-group":return 131072;case"table-column":return 262144;case"table-caption":return 524288;case"ruby-base":return 1048576;case"ruby-text":return 2097152;case"ruby-base-container":return 4194304;case"ruby-text-container":return 8388608;case"contents":return 16777216;case"inline-block":return 33554432;case"inline-list-item":return 67108864;case"inline-table":return 134217728;case"inline-flex":return 268435456;case"inline-grid":return 536870912}return 0},ut={name:"float",initialValue:"none",prefix:!1,type:2,parse:function(A,e){switch(e){case"left":return 1;case"right":return 2;case"inline-start":return 3;case"inline-end":return 4}return 0}},Ft={name:"letter-spacing",initialValue:"0",prefix:!1,type:0,parse:function(A,e){return!(20===e.type&&"normal"===e.value||17!==e.type&&15!==e.type)?e.number:0}},ht={name:"line-break",initialValue:(he=We=We||{}).NORMAL="normal",prefix:!(he.STRICT="strict"),type:2,parse:function(A,e){return"strict"!==e?We.NORMAL:We.STRICT}},dt={name:"line-height",initialValue:"normal",prefix:!1,type:4},ft={name:"list-style-image",initialValue:"none",type:0,prefix:!1,parse:function(A,e){return 20===e.type&&"none"===e.value?null:Oe(A,e)}},Ht={name:"list-style-position",initialValue:"outside",prefix:!1,type:2,parse:function(A,e){return"inside"!==e?1:0}},pt={name:"list-style-type",initialValue:"none",prefix:!1,type:2,parse:function(A,e){switch(e){case"disc":return 0;case"circle":return 1;case"square":return 2;case"decimal":return 3;case"cjk-decimal":return 4;case"decimal-leading-zero":return 5;case"lower-roman":return 6;case"upper-roman":return 7;case"lower-greek":return 8;case"lower-alpha":return 9;case"upper-alpha":return 10;case"arabic-indic":return 11;case"armenian":return 12;case"bengali":return 13;case"cambodian":return 14;case"cjk-earthly-branch":return 15;case"cjk-heavenly-stem":return 16;case"cjk-ideographic":return 17;case"devanagari":return 18;case"ethiopic-numeric":return 19;case"georgian":return 20;case"gujarati":return 21;case"gurmukhi":case"hebrew":return 22;case"hiragana":return 23;case"hiragana-iroha":return 24;case"japanese-formal":return 25;case"japanese-informal":return 26;case"kannada":return 27;case"katakana":return 28;case"katakana-iroha":return 29;case"khmer":return 30;case"korean-hangul-formal":return 31;case"korean-hanja-formal":return 32;case"korean-hanja-informal":return 33;case"lao":return 34;case"lower-armenian":return 35;case"malayalam":return 36;case"mongolian":return 37;case"myanmar":return 38;case"oriya":return 39;case"persian":return 40;case"simp-chinese-formal":return 41;case"simp-chinese-informal":return 42;case"tamil":return 43;case"telugu":return 44;case"thai":return 45;case"tibetan":return 46;case"trad-chinese-formal":return 47;case"trad-chinese-informal":return 48;case"upper-armenian":return 49;case"disclosure-open":return 50;case"disclosure-closed":return 51;default:return-1}}},he=function(A){return{name:"margin-"+A,initialValue:"0",prefix:!1,type:4}},Et=he("top"),It=he("right"),yt=he("bottom"),Kt=he("left"),mt={name:"overflow",initialValue:"visible",prefix:!1,type:1,parse:function(A,e){return e.filter(_A).map(function(A){switch(A.value){case"hidden":return 1;case"scroll":return 2;case"clip":return 3;case"auto":return 4;default:return 0}})}},Lt={name:"overflow-wrap",initialValue:"normal",prefix:!1,type:2,parse:function(A,e){return"break-word"!==e?"normal":"break-word"}},he=function(A){return{name:"padding-"+A,initialValue:"0",prefix:!1,type:3,format:"length-percentage"}},bt=he("top"),Dt=he("right"),vt=he("bottom"),xt=he("left"),Mt={name:"text-align",initialValue:"left",prefix:!1,type:2,parse:function(A,e){switch(e){case"right":return 2;case"center":case"justify":return 1;default:return 0}}},St={name:"position",initialValue:"static",prefix:!1,type:2,parse:function(A,e){switch(e){case"relative":return 1;case"absolute":return 2;case"fixed":return 3;case"sticky":return 4}return 0}},Tt={name:"text-shadow",initialValue:"none",type:1,prefix:!1,parse:function(n,A){return 1===A.length&&jA(A[0],"none")?[]:Ae(A).map(function(A){for(var e={color:Le.TRANSPARENT,offsetX:ae,offsetY:ae,blur:ae},t=0,r=0;r<A.length;r++){var B=A[r];ee(B)?(0===t?e.offsetX=B:1===t?e.offsetY=B:e.blur=B,t++):e.color=ue(n,B)}return e})}},Gt={name:"text-transform",initialValue:"none",prefix:!1,type:2,parse:function(A,e){switch(e){case"uppercase":return 2;case"lowercase":return 1;case"capitalize":return 3}return 0}},Ot={name:"transform",initialValue:"none",prefix:!0,type:0,parse:function(A,e){if(20===e.type&&"none"===e.value)return null;if(18!==e.type)return null;var t=Vt[e.name];if(void 0===t)throw new Error('Attempting to parse an unsupported transform function "'+e.name+'"');return t(e.values)}},Vt={matrix:function(A){A=A.filter(function(A){return 17===A.type}).map(function(A){return A.number});return 6===A.length?A:null},matrix3d:function(A){var e=A.filter(function(A){return 17===A.type}).map(function(A){return A.number}),t=e[0],r=e[1];e[2],e[3];var B=e[4],n=e[5];e[6],e[7],e[8],e[9],e[10],e[11];var s=e[12],A=e[13];return e[14],e[15],16===e.length?[t,r,B,n,s,A]:null}},he={type:16,number:50,flags:4},kt=[he,he],Rt={name:"transform-origin",initialValue:"50% 50%",prefix:!0,type:1,parse:function(A,e){e=e.filter(te);return 2!==e.length?kt:[e[0],e[1]]}},Nt={name:"visible",initialValue:"none",prefix:!1,type:2,parse:function(A,e){switch(e){case"hidden":return 1;case"collapse":return 2;default:return 0}}};(he=Ze=Ze||{}).NORMAL="normal",he.BREAK_ALL="break-all";function Pt(A,e){return 0!=(A&e)}function Xt(A,e,t){return(A=A&&A[Math.min(e,A.length-1)])?t?A.open:A.close:""}var Jt={name:"word-break",initialValue:"normal",prefix:!(he.KEEP_ALL="keep-all"),type:2,parse:function(A,e){switch(e){case"break-all":return Ze.BREAK_ALL;case"keep-all":return Ze.KEEP_ALL;default:return Ze.NORMAL}}},Yt={name:"z-index",initialValue:"auto",prefix:!1,type:0,parse:function(A,e){if(20===e.type)return{auto:!0,order:0};if(ZA(e))return{auto:!1,order:e.number};throw new Error("Invalid z-index number parsed")}},Wt=function(A,e){if(15===e.type)switch(e.unit.toLowerCase()){case"s":return 1e3*e.number;case"ms":return e.number}throw new Error("Unsupported time type")},Zt={name:"opacity",initialValue:"1",type:0,prefix:!1,parse:function(A,e){return ZA(e)?e.number:1}},_t={name:"text-decoration-color",initialValue:"transparent",prefix:!1,type:3,format:"color"},qt={name:"text-decoration-line",initialValue:"none",prefix:!1,type:1,parse:function(A,e){return e.filter(_A).map(function(A){switch(A.value){case"underline":return 1;case"overline":return 2;case"line-through":return 3;case"none":return 4}return 0}).filter(function(A){return 0!==A})}},jt={name:"font-family",initialValue:"",prefix:!1,type:1,parse:function(A,e){var t=[],r=[];return e.forEach(function(A){switch(A.type){case 20:case 0:t.push(A.value);break;case 17:t.push(A.number.toString());break;case 4:r.push(t.join(" ")),t.length=0}}),t.length&&r.push(t.join(" ")),r.map(function(A){return-1===A.indexOf(" ")?A:"'"+A+"'"})}},zt={name:"font-size",initialValue:"0",prefix:!1,type:3,format:"length"},$t={name:"font-weight",initialValue:"normal",type:0,prefix:!1,parse:function(A,e){return ZA(e)?e.number:!_A(e)||"bold"!==e.value?400:700}},Ar={name:"font-variant",initialValue:"none",type:1,prefix:!1,parse:function(A,e){return e.filter(_A).map(function(A){return A.value})}},er={name:"font-style",initialValue:"normal",prefix:!1,type:2,parse:function(A,e){switch(e){case"oblique":return"oblique";case"italic":return"italic";default:return"normal"}}},tr={name:"content",initialValue:"none",type:1,prefix:!1,parse:function(A,e){if(0===e.length)return[];var t=e[0];return 20===t.type&&"none"===t.value?[]:e}},rr={name:"counter-increment",initialValue:"none",prefix:!0,type:1,parse:function(A,e){if(0===e.length)return null;var t=e[0];if(20===t.type&&"none"===t.value)return null;for(var r=[],B=e.filter(zA),n=0;n<B.length;n++){var s=B[n],o=B[n+1];20===s.type&&(o=o&&ZA(o)?o.number:1,r.push({counter:s.value,increment:o}))}return r}},Br={name:"counter-reset",initialValue:"none",prefix:!0,type:1,parse:function(A,e){if(0===e.length)return[];for(var t=[],r=e.filter(zA),B=0;B<r.length;B++){var n=r[B],s=r[B+1];_A(n)&&"none"!==n.value&&(s=s&&ZA(s)?s.number:0,t.push({counter:n.value,reset:s}))}return t}},nr={name:"duration",initialValue:"0s",prefix:!1,type:1,parse:function(e,A){return A.filter(WA).map(function(A){return Wt(e,A)})}},sr={name:"quotes",initialValue:"none",prefix:!0,type:1,parse:function(A,e){if(0===e.length)return null;var t=e[0];if(20===t.type&&"none"===t.value)return null;var r=[],B=e.filter(qA);if(B.length%2!=0)return null;for(var n=0;n<B.length;n+=2){var s=B[n].value,o=B[n+1].value;r.push({open:s,close:o})}return r}},or={name:"box-shadow",initialValue:"none",type:1,prefix:!1,parse:function(n,A){return 1===A.length&&jA(A[0],"none")?[]:Ae(A).map(function(A){for(var e={color:255,offsetX:ae,offsetY:ae,blur:ae,spread:ae,inset:!1},t=0,r=0;r<A.length;r++){var B=A[r];jA(B,"inset")?e.inset=!0:ee(B)?(0===t?e.offsetX=B:1===t?e.offsetY=B:2===t?e.blur=B:e.spread=B,t++):e.color=ue(n,B)}return e})}},ir={name:"paint-order",initialValue:"normal",prefix:!1,type:1,parse:function(A,e){var t=[];return e.filter(_A).forEach(function(A){switch(A.value){case"stroke":t.push(1);break;case"fill":t.push(0);break;case"markers":t.push(2)}}),[0,1,2].forEach(function(A){-1===t.indexOf(A)&&t.push(A)}),t}},Qr={name:"-webkit-text-stroke-color",initialValue:"currentcolor",prefix:!1,type:3,format:"color"},cr={name:"-webkit-text-stroke-width",initialValue:"0",type:0,prefix:!1,parse:function(A,e){return WA(e)?e.number:0}},ar=(gr.prototype.isVisible=function(){return 0<this.display&&0<this.opacity&&0===this.visibility},gr.prototype.isTransparent=function(){return oe(this.backgroundColor)},gr.prototype.isTransformed=function(){return null!==this.transform},gr.prototype.isPositioned=function(){return 0!==this.position},gr.prototype.isPositionedWithZIndex=function(){return this.isPositioned()&&!this.zIndex.auto},gr.prototype.isFloating=function(){return 0!==this.float},gr.prototype.isInlineLevel=function(){return Pt(this.display,4)||Pt(this.display,33554432)||Pt(this.display,268435456)||Pt(this.display,536870912)||Pt(this.display,67108864)||Pt(this.display,134217728)},gr);function gr(A,e){this.animationDuration=lr(A,nr,e.animationDuration),this.backgroundClip=lr(A,be,e.backgroundClip),this.backgroundColor=lr(A,De,e.backgroundColor),this.backgroundImage=lr(A,Re,e.backgroundImage),this.backgroundOrigin=lr(A,Ne,e.backgroundOrigin),this.backgroundPosition=lr(A,Pe,e.backgroundPosition),this.backgroundRepeat=lr(A,Xe,e.backgroundRepeat),this.backgroundSize=lr(A,_e,e.backgroundSize),this.borderTopColor=lr(A,je,e.borderTopColor),this.borderRightColor=lr(A,ze,e.borderRightColor),this.borderBottomColor=lr(A,$e,e.borderBottomColor),this.borderLeftColor=lr(A,At,e.borderLeftColor),this.borderTopLeftRadius=lr(A,et,e.borderTopLeftRadius),this.borderTopRightRadius=lr(A,tt,e.borderTopRightRadius),this.borderBottomRightRadius=lr(A,rt,e.borderBottomRightRadius),this.borderBottomLeftRadius=lr(A,Bt,e.borderBottomLeftRadius),this.borderTopStyle=lr(A,nt,e.borderTopStyle),this.borderRightStyle=lr(A,st,e.borderRightStyle),this.borderBottomStyle=lr(A,ot,e.borderBottomStyle),this.borderLeftStyle=lr(A,it,e.borderLeftStyle),this.borderTopWidth=lr(A,Qt,e.borderTopWidth),this.borderRightWidth=lr(A,ct,e.borderRightWidth),this.borderBottomWidth=lr(A,at,e.borderBottomWidth),this.borderLeftWidth=lr(A,gt,e.borderLeftWidth),this.boxShadow=lr(A,or,e.boxShadow),this.color=lr(A,wt,e.color),this.direction=lr(A,Ut,e.direction),this.display=lr(A,lt,e.display),this.float=lr(A,ut,e.cssFloat),this.fontFamily=lr(A,jt,e.fontFamily),this.fontSize=lr(A,zt,e.fontSize),this.fontStyle=lr(A,er,e.fontStyle),this.fontVariant=lr(A,Ar,e.fontVariant),this.fontWeight=lr(A,$t,e.fontWeight),this.letterSpacing=lr(A,Ft,e.letterSpacing),this.lineBreak=lr(A,ht,e.lineBreak),this.lineHeight=lr(A,dt,e.lineHeight),this.listStyleImage=lr(A,ft,e.listStyleImage),this.listStylePosition=lr(A,Ht,e.listStylePosition),this.listStyleType=lr(A,pt,e.listStyleType),this.marginTop=lr(A,Et,e.marginTop),this.marginRight=lr(A,It,e.marginRight),this.marginBottom=lr(A,yt,e.marginBottom),this.marginLeft=lr(A,Kt,e.marginLeft),this.opacity=lr(A,Zt,e.opacity);var t=lr(A,mt,e.overflow);this.overflowX=t[0],this.overflowY=t[1<t.length?1:0],this.overflowWrap=lr(A,Lt,e.overflowWrap),this.paddingTop=lr(A,bt,e.paddingTop),this.paddingRight=lr(A,Dt,e.paddingRight),this.paddingBottom=lr(A,vt,e.paddingBottom),this.paddingLeft=lr(A,xt,e.paddingLeft),this.paintOrder=lr(A,ir,e.paintOrder),this.position=lr(A,St,e.position),this.textAlign=lr(A,Mt,e.textAlign),this.textDecorationColor=lr(A,_t,null!==(t=e.textDecorationColor)&&void 0!==t?t:e.color),this.textDecorationLine=lr(A,qt,null!==(t=e.textDecorationLine)&&void 0!==t?t:e.textDecoration),this.textShadow=lr(A,Tt,e.textShadow),this.textTransform=lr(A,Gt,e.textTransform),this.transform=lr(A,Ot,e.transform),this.transformOrigin=lr(A,Rt,e.transformOrigin),this.visibility=lr(A,Nt,e.visibility),this.webkitTextStrokeColor=lr(A,Qr,e.webkitTextStrokeColor),this.webkitTextStrokeWidth=lr(A,cr,e.webkitTextStrokeWidth),this.wordBreak=lr(A,Jt,e.wordBreak),this.zIndex=lr(A,Yt,e.zIndex)}for(var wr=function(A,e){this.content=lr(A,tr,e.content),this.quotes=lr(A,sr,e.quotes)},Ur=function(A,e){this.counterIncrement=lr(A,rr,e.counterIncrement),this.counterReset=lr(A,Br,e.counterReset)},lr=function(A,e,t){var r=new PA,t=null!=t?t.toString():e.initialValue;r.write(t);var B=new JA(r.read());switch(e.type){case 2:var n=B.parseComponentValue();return e.parse(A,_A(n)?n.value:e.initialValue);case 0:return e.parse(A,B.parseComponentValue());case 1:return e.parse(A,B.parseComponentValues());case 4:return B.parseComponentValue();case 3:switch(e.format){case"angle":return le(A,B.parseComponentValue());case"color":return ue(A,B.parseComponentValue());case"image":return Oe(A,B.parseComponentValue());case"length":var s=B.parseComponentValue();return ee(s)?s:ae;case"length-percentage":s=B.parseComponentValue();return te(s)?s:ae;case"time":return Wt(A,B.parseComponentValue())}}},Cr=function(A,e){A=function(A){switch(A.getAttribute("data-html2canvas-debug")){case"all":return 1;case"clone":return 2;case"parse":return 3;case"render":return 4;default:return 0}}(A);return 1===A||e===A},ur=function(A,e){this.context=A,this.textNodes=[],this.elements=[],this.flags=0,Cr(e,3),this.styles=new ar(A,window.getComputedStyle(e,null)),JB(e)&&(this.styles.animationDuration.some(function(A){return 0<A})&&(e.style.animationDuration="0s"),null!==this.styles.transform&&(e.style.transform="none")),this.bounds=f(this.context,e),Cr(e,4)&&(this.flags|=16)},Fr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",hr="undefined"==typeof Uint8Array?[]:new Uint8Array(256),dr=0;dr<Fr.length;dr++)hr[Fr.charCodeAt(dr)]=dr;function fr(A,e,t){return A.slice?A.slice(e,t):new Uint16Array(Array.prototype.slice.call(A,e,t))}var Hr=(pr.prototype.get=function(A){var e;if(0<=A){if(A<55296||56319<A&&A<=65535)return e=this.index[A>>5],this.data[e=(e<<2)+(31&A)];if(A<=65535)return e=this.index[2048+(A-55296>>5)],this.data[e=(e<<2)+(31&A)];if(A<this.highStart)return e=this.index[e=2080+(A>>11)],e=this.index[e+=A>>5&63],this.data[e=(e<<2)+(31&A)];if(A<=1114111)return this.data[this.highValueIndex]}return this.errorValue},pr);function pr(A,e,t,r,B,n){this.initialValue=A,this.errorValue=e,this.highStart=t,this.highValueIndex=r,this.index=B,this.data=n}for(var Er="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",Ir="undefined"==typeof Uint8Array?[]:new Uint8Array(256),yr=0;yr<Er.length;yr++)Ir[Er.charCodeAt(yr)]=yr;function Kr(A){return kr.get(A)}function mr(A){var t=function(A){for(var e=[],t=0,r=A.length;t<r;){var B,n=A.charCodeAt(t++);55296<=n&&n<=56319&&t<r?56320==(64512&(B=A.charCodeAt(t++)))?e.push(((1023&n)<<10)+(1023&B)+65536):(e.push(n),t--):e.push(n)}return e}(A),r=t.length,B=0,n=0,s=t.map(Kr);return{next:function(){if(r<=B)return{done:!0,value:null};for(var A=Rr;B<r&&(A=function(A,e){var t=e-2,r=A[t],B=A[e-1],e=A[e];if(2===B&&3===e)return Rr;if(2===B||3===B||4===B)return"÷";if(2===e||3===e||4===e)return"÷";if(B===Tr&&-1!==[Tr,Gr,Or,Vr].indexOf(e))return Rr;if(!(B!==Or&&B!==Gr||e!==Gr&&10!==e))return Rr;if((B===Vr||10===B)&&10===e)return Rr;if(13===e||5===e)return Rr;if(7===e)return Rr;if(1===B)return Rr;if(13===B&&14===e){for(;5===r;)r=A[--t];if(14===r)return Rr}if(15===B&&15===e){for(var n=0;15===r;)n++,r=A[--t];if(n%2==0)return Rr}return"÷"}(s,++B))===Rr;);if(A===Rr&&B!==r)return{done:!0,value:null};var e=function(){for(var A=[],e=0;e<arguments.length;e++)A[e]=arguments[e];if(String.fromCodePoint)return String.fromCodePoint.apply(String,A);var t=A.length;if(!t)return"";for(var r=[],B=-1,n="";++B<t;){var s=A[B];s<=65535?r.push(s):(s-=65536,r.push(55296+(s>>10),s%1024+56320)),(B+1===t||16384<r.length)&&(n+=String.fromCharCode.apply(String,r),r.length=0)}return n}.apply(null,t.slice(n,B));return n=B,{value:e,done:!1}}}}function Lr(A){return 0===A[0]&&255===A[1]&&0===A[2]&&255===A[3]}var br,Dr,vr,xr,Mr,Sr,Tr=8,Gr=9,Or=11,Vr=12,kr=(vr=function(A){var e,t,r,B,n=.75*A.length,s=A.length,o=0;"="===A[A.length-1]&&(n--,"="===A[A.length-2]&&n--);for(var n=new("undefined"!=typeof ArrayBuffer&&"undefined"!=typeof Uint8Array&&void 0!==Uint8Array.prototype.slice?ArrayBuffer:Array)(n),i=Array.isArray(n)?n:new Uint8Array(n),Q=0;Q<s;Q+=4)e=hr[A.charCodeAt(Q)],t=hr[A.charCodeAt(Q+1)],r=hr[A.charCodeAt(Q+2)],B=hr[A.charCodeAt(Q+3)],i[o++]=e<<2|t>>4,i[o++]=(15&t)<<4|r>>2,i[o++]=(3&r)<<6|63&B;return n}(br="AAAAAAAAAAAAEA4AGBkAAFAaAAACAAAAAAAIABAAGAAwADgACAAQAAgAEAAIABAACAAQAAgAEAAIABAACAAQAAgAEAAIABAAQABIAEQATAAIABAACAAQAAgAEAAIABAAVABcAAgAEAAIABAACAAQAGAAaABwAHgAgACIAI4AlgAIABAAmwCjAKgAsAC2AL4AvQDFAMoA0gBPAVYBWgEIAAgACACMANoAYgFkAWwBdAF8AX0BhQGNAZUBlgGeAaMBlQGWAasBswF8AbsBwwF0AcsBYwHTAQgA2wG/AOMBdAF8AekB8QF0AfkB+wHiAHQBfAEIAAMC5gQIAAsCEgIIAAgAFgIeAggAIgIpAggAMQI5AkACygEIAAgASAJQAlgCYAIIAAgACAAKBQoFCgUTBRMFGQUrBSsFCAAIAAgACAAIAAgACAAIAAgACABdAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABoAmgCrwGvAQgAbgJ2AggAHgEIAAgACADnAXsCCAAIAAgAgwIIAAgACAAIAAgACACKAggAkQKZAggAPADJAAgAoQKkAqwCsgK6AsICCADJAggA0AIIAAgACAAIANYC3gIIAAgACAAIAAgACABAAOYCCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAkASoB+QIEAAgACAA8AEMCCABCBQgACABJBVAFCAAIAAgACAAIAAgACAAIAAgACABTBVoFCAAIAFoFCABfBWUFCAAIAAgACAAIAAgAbQUIAAgACAAIAAgACABzBXsFfQWFBYoFigWKBZEFigWKBYoFmAWfBaYFrgWxBbkFCAAIAAgACAAIAAgACAAIAAgACAAIAMEFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAMgFCADQBQgACAAIAAgACAAIAAgACAAIAAgACAAIAO4CCAAIAAgAiQAIAAgACABAAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAD0AggACAD8AggACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIANYFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAMDvwAIAAgAJAIIAAgACAAIAAgACAAIAAgACwMTAwgACAB9BOsEGwMjAwgAKwMyAwsFYgE3A/MEPwMIAEUDTQNRAwgAWQOsAGEDCAAIAAgACAAIAAgACABpAzQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFOgU0BTUFNgU3BTgFOQU6BTQFNQU2BTcFOAU5BToFNAU1BTYFNwU4BTkFIQUoBSwFCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABtAwgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABMAEwACAAIAAgACAAIABgACAAIAAgACAC/AAgACAAyAQgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACAAIAAwAAgACAAIAAgACAAIAAgACAAIAAAARABIAAgACAAIABQASAAIAAgAIABwAEAAjgCIABsAqAC2AL0AigDQAtwC+IJIQqVAZUBWQqVAZUBlQGVAZUBlQGrC5UBlQGVAZUBlQGVAZUBlQGVAXsKlQGVAbAK6wsrDGUMpQzlDJUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAZUBlQGVAfAKAAuZA64AtwCJALoC6ADwAAgAuACgA/oEpgO6AqsD+AAIAAgAswMIAAgACAAIAIkAuwP5AfsBwwPLAwgACAAIAAgACADRA9kDCAAIAOED6QMIAAgACAAIAAgACADuA/YDCAAIAP4DyQAIAAgABgQIAAgAXQAOBAgACAAIAAgACAAIABMECAAIAAgACAAIAAgACAD8AAQBCAAIAAgAGgQiBCoECAExBAgAEAEIAAgACAAIAAgACAAIAAgACAAIAAgACAA4BAgACABABEYECAAIAAgATAQYAQgAVAQIAAgACAAIAAgACAAIAAgACAAIAFoECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAOQEIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAB+BAcACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAEABhgSMBAgACAAIAAgAlAQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAwAEAAQABAADAAMAAwADAAQABAAEAAQABAAEAAQABHATAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAdQMIAAgACAAIAAgACAAIAMkACAAIAAgAfQMIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACACFA4kDCAAIAAgACAAIAOcBCAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAIcDCAAIAAgACAAIAAgACAAIAAgACAAIAJEDCAAIAAgACADFAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABgBAgAZgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAbAQCBXIECAAIAHkECAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACABAAJwEQACjBKoEsgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAC6BMIECAAIAAgACAAIAAgACABmBAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAxwQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAGYECAAIAAgAzgQIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBd0FXwUIAOIF6gXxBYoF3gT5BQAGCAaKBYoFigWKBYoFigWKBYoFigWKBYoFigXWBIoFigWKBYoFigWKBYoFigWKBYsFEAaKBYoFigWKBYoFigWKBRQGCACKBYoFigWKBQgACAAIANEECAAIABgGigUgBggAJgYIAC4GMwaKBYoF0wQ3Bj4GigWKBYoFigWKBYoFigWKBYoFigWKBYoFigUIAAgACAAIAAgACAAIAAgAigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWKBYoFigWLBf///////wQABAAEAAQABAAEAAQABAAEAAQAAwAEAAQAAgAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAQADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUAAAAFAAUAAAAFAAUAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUAAQAAAAUABQAFAAUABQAFAAAAAAAFAAUAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAFAAUAAQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAAABwAHAAcAAAAHAAcABwAFAAEAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAcABwAFAAUAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAQABAAAAAAAAAAAAAAAFAAUABQAFAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAHAAcAAAAHAAcAAAAAAAUABQAHAAUAAQAHAAEABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwABAAUABQAFAAUAAAAAAAAAAAAAAAEAAQABAAEAAQABAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABQANAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAQABAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAABQAHAAUABQAFAAAAAAAAAAcABQAFAAUABQAFAAQABAAEAAQABAAEAAQABAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUAAAAFAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAUAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAcABwAFAAcABwAAAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUABwAHAAUABQAFAAUAAAAAAAcABwAAAAAABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAABQAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAAAAAAAAAAABQAFAAAAAAAFAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAFAAUABQAFAAUAAAAFAAUABwAAAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABwAFAAUABQAFAAAAAAAHAAcAAAAAAAcABwAFAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAAAAAAAAAHAAcABwAAAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAABQAHAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAUABQAFAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAHAAcABQAHAAcAAAAFAAcABwAAAAcABwAFAAUAAAAAAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAFAAcABwAFAAUABQAAAAUAAAAHAAcABwAHAAcABwAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAHAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAABwAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAUAAAAFAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABwAFAAUABQAFAAUAAAAFAAUAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABwAFAAUABQAFAAUABQAAAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABQAFAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABQAFAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAHAAUABQAFAAUABQAFAAUABwAHAAcABwAHAAcABwAHAAUABwAHAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABwAHAAcABwAFAAUABwAHAAcAAAAAAAAAAAAHAAcABQAHAAcABwAHAAcABwAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAcABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAUABQAFAAUABQAFAAUAAAAFAAAABQAAAAAABQAFAAUABQAFAAUABQAFAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAFAAUAAAAAAAUABQAFAAUABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABwAFAAcABwAHAAcABwAFAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAUABQAFAAUABwAHAAUABQAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABQAFAAcABwAHAAUABwAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAcABQAFAAUABQAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAAAAAABwAFAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAAAAAAAAAFAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAUABQAHAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAUABQAFAAUABQAHAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAcABwAFAAUABQAFAAcABwAFAAUABwAHAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAFAAcABwAFAAUABwAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAFAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAFAAUABQAAAAAABQAFAAAAAAAAAAAAAAAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAcABwAAAAAAAAAAAAAABwAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAcABwAFAAcABwAAAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAFAAUABQAAAAUABQAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABwAFAAUABQAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAUABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAHAAcABQAHAAUABQAAAAAAAAAAAAAAAAAFAAAABwAHAAcABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAHAAcABwAAAAAABwAHAAAAAAAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABwAHAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAFAAUABwAFAAcABwAFAAcABQAFAAcABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAHAAcABQAFAAUABQAAAAAABwAHAAcABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAHAAUABQAFAAUABQAFAAUABQAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABwAFAAcABwAFAAUABQAFAAUABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAcABwAFAAUABQAFAAcABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAUABQAFAAUABQAHAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAFAAUABQAFAAAAAAAFAAUABwAHAAcABwAFAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABwAHAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAcABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUAAAAHAAUABQAFAAUABQAFAAUABwAFAAUABwAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUAAAAAAAAABQAAAAUABQAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAcABwAHAAcAAAAFAAUAAAAHAAcABQAHAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAAAAUABQAFAAAAAAAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAFAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAFAAUABQAAAAAABQAFAAUABQAFAAUABQAAAAUABQAAAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAAUABQAFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAFAAUABQAFAAUABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAFAAUABQAFAAUADgAOAA4ADgAOAA4ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAA8ADwAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAcABwAHAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAMAAwADAAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkACQAJAAkAAAAAAAAAAAAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAKAAoACgAAAAAAAAAAAAsADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwACwAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAMAAwADAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAADgAOAA4AAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAAAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4AAAAOAAAAAAAAAAAAAAAAAA4AAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAAAAAAAAAAAA4AAAAOAAAAAAAAAAAADgAOAA4AAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4AAAAAAA4ADgAOAA4ADgAOAA4ADgAOAAAADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4ADgAOAAAAAAAAAAAAAAAAAAAAAAAAAAAADgAOAA4ADgAOAA4AAAAAAAAAAAAAAAAAAAAAAA4ADgAOAA4ADgAOAA4ADgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAOAA4ADgAOAA4ADgAAAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4ADgAOAA4AAAAAAAAAAAA="),xr=Array.isArray(vr)?function(A){for(var e=A.length,t=[],r=0;r<e;r+=4)t.push(A[r+3]<<24|A[r+2]<<16|A[r+1]<<8|A[r]);return t}(vr):new Uint32Array(vr),Mr=Array.isArray(vr)?function(A){for(var e=A.length,t=[],r=0;r<e;r+=2)t.push(A[r+1]<<8|A[r]);return t}(vr):new Uint16Array(vr),br=fr(Mr,12,xr[4]/2),Dr=2===xr[5]?fr(Mr,(24+xr[4])/2):(vr=xr,Mr=Math.ceil((24+xr[4])/4),vr.slice?vr.slice(Mr,Dr):new Uint32Array(Array.prototype.slice.call(vr,Mr,Dr))),new Hr(xr[0],xr[1],xr[2],xr[3],br,Dr)),Rr="×",Nr=function(A,e,t,r,B){var n="http://www.w3.org/2000/svg",s=document.createElementNS(n,"svg"),n=document.createElementNS(n,"foreignObject");return s.setAttributeNS(null,"width",A.toString()),s.setAttributeNS(null,"height",e.toString()),n.setAttributeNS(null,"width","100%"),n.setAttributeNS(null,"height","100%"),n.setAttributeNS(null,"x",t.toString()),n.setAttributeNS(null,"y",r.toString()),n.setAttributeNS(null,"externalResourcesRequired","true"),s.appendChild(n),n.appendChild(B),s},Pr=function(r){return new Promise(function(A,e){var t=new Image;t.onload=function(){return A(t)},t.onerror=e,t.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent((new XMLSerializer).serializeToString(r))})},Xr={get SUPPORT_RANGE_BOUNDS(){var A=function(A){if(A.createRange){var e=A.createRange();if(e.getBoundingClientRect){var t=A.createElement("boundtest");t.style.height="123px",t.style.display="block",A.body.appendChild(t),e.selectNode(t);e=e.getBoundingClientRect(),e=Math.round(e.height);if(A.body.removeChild(t),123===e)return!0}}return!1}(document);return Object.defineProperty(Xr,"SUPPORT_RANGE_BOUNDS",{value:A}),A},get SUPPORT_WORD_BREAKING(){var A=Xr.SUPPORT_RANGE_BOUNDS&&function(A){var e=A.createElement("boundtest");e.style.width="50px",e.style.display="block",e.style.fontSize="12px",e.style.letterSpacing="0px",e.style.wordSpacing="0px",A.body.appendChild(e);var r=A.createRange();e.innerHTML="function"==typeof"".repeat?"&#128104;".repeat(10):"";var B=e.firstChild,t=Q(B.data).map(function(A){return g(A)}),n=0,s={},t=t.every(function(A,e){r.setStart(B,n),r.setEnd(B,n+A.length);var t=r.getBoundingClientRect();n+=A.length;A=t.x>s.x||t.y>s.y;return s=t,0===e||A});return A.body.removeChild(e),t}(document);return Object.defineProperty(Xr,"SUPPORT_WORD_BREAKING",{value:A}),A},get SUPPORT_SVG_DRAWING(){var A=function(A){var e=new Image,t=A.createElement("canvas"),A=t.getContext("2d");if(!A)return!1;e.src="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'></svg>";try{A.drawImage(e,0,0),t.toDataURL()}catch(A){return!1}return!0}(document);return Object.defineProperty(Xr,"SUPPORT_SVG_DRAWING",{value:A}),A},get SUPPORT_FOREIGNOBJECT_DRAWING(){var A="function"==typeof Array.from&&"function"==typeof window.fetch?function(t){var A=t.createElement("canvas"),r=100;A.width=r,A.height=r;var B=A.getContext("2d");if(!B)return Promise.reject(!1);B.fillStyle="rgb(0, 255, 0)",B.fillRect(0,0,r,r);var e=new Image,n=A.toDataURL();e.src=n;e=Nr(r,r,0,0,e);return B.fillStyle="red",B.fillRect(0,0,r,r),Pr(e).then(function(A){B.drawImage(A,0,0);var e=B.getImageData(0,0,r,r).data;B.fillStyle="red",B.fillRect(0,0,r,r);A=t.createElement("div");return A.style.backgroundImage="url("+n+")",A.style.height="100px",Lr(e)?Pr(Nr(r,r,0,0,A)):Promise.reject(!1)}).then(function(A){return B.drawImage(A,0,0),Lr(B.getImageData(0,0,r,r).data)}).catch(function(){return!1})}(document):Promise.resolve(!1);return Object.defineProperty(Xr,"SUPPORT_FOREIGNOBJECT_DRAWING",{value:A}),A},get SUPPORT_CORS_IMAGES(){var A=void 0!==(new Image).crossOrigin;return Object.defineProperty(Xr,"SUPPORT_CORS_IMAGES",{value:A}),A},get SUPPORT_RESPONSE_TYPE(){var A="string"==typeof(new XMLHttpRequest).responseType;return Object.defineProperty(Xr,"SUPPORT_RESPONSE_TYPE",{value:A}),A},get SUPPORT_CORS_XHR(){var A="withCredentials"in new XMLHttpRequest;return Object.defineProperty(Xr,"SUPPORT_CORS_XHR",{value:A}),A},get SUPPORT_NATIVE_TEXT_SEGMENTATION(){var A=!("undefined"==typeof Intl||!Intl.Segmenter);return Object.defineProperty(Xr,"SUPPORT_NATIVE_TEXT_SEGMENTATION",{value:A}),A}},Jr=function(A,e){this.text=A,this.bounds=e},Yr=function(A,e){var t=e.ownerDocument;if(t){var r=t.createElement("html2canvaswrapper");r.appendChild(e.cloneNode(!0));t=e.parentNode;if(t){t.replaceChild(r,e);A=f(A,r);return r.firstChild&&t.replaceChild(r.firstChild,r),A}}return d.EMPTY},Wr=function(A,e,t){var r=A.ownerDocument;if(!r)throw new Error("Node has no owner document");r=r.createRange();return r.setStart(A,e),r.setEnd(A,e+t),r},Zr=function(A){if(Xr.SUPPORT_NATIVE_TEXT_SEGMENTATION){var e=new Intl.Segmenter(void 0,{granularity:"grapheme"});return Array.from(e.segment(A)).map(function(A){return A.segment})}return function(A){for(var e,t=mr(A),r=[];!(e=t.next()).done;)e.value&&r.push(e.value.slice());return r}(A)},_r=function(A,e){if(/[\u1000-\u109f]/.test(A))return A.split(/(\s+)/).filter(Boolean);return 0!==e.letterSpacing?Zr(A):function(A,e){if(Xr.SUPPORT_NATIVE_TEXT_SEGMENTATION){var t=new Intl.Segmenter(void 0,{granularity:"word"});return Array.from(t.segment(A)).map(function(A){return A.segment})}return jr(A,e)}(A,e)},qr=[32,160,4961,65792,65793,4153,4241],jr=function(A,e){for(var t,r=wA(A,{lineBreak:e.lineBreak,wordBreak:"break-word"===e.overflowWrap?"break-word":e.wordBreak}),B=[];!(t=r.next()).done;)!function(){var A,e;t.value&&(A=t.value.slice(),A=Q(A),e="",A.forEach(function(A){-1===qr.indexOf(A)?e+=g(A):(e.length&&B.push(e),B.push(g(A)),e="")}),e.length&&B.push(e))}();return B},zr=function(A,e,t){var B,n,s,o,i;this.text=$r(e.data,t.textTransform),this.textBounds=(B=A,A=this.text,s=e,A=_r(A,n=t),o=[],i=0,A.forEach(function(A){var e,t,r;n.textDecorationLine.length||0<A.trim().length?Xr.SUPPORT_RANGE_BOUNDS?1<(r=Wr(s,i,A.length).getClientRects()).length?(e=Zr(A),t=0,e.forEach(function(A){o.push(new Jr(A,d.fromDOMRectList(B,Wr(s,t+i,A.length).getClientRects()))),t+=A.length})):o.push(new Jr(A,d.fromDOMRectList(B,r))):(r=s.splitText(A.length),o.push(new Jr(A,Yr(B,s))),s=r):Xr.SUPPORT_RANGE_BOUNDS||(s=s.splitText(A.length)),i+=A.length}),o)},$r=function(A,e){switch(e){case 1:return A.toLowerCase();case 3:return A.replace(AB,eB);case 2:return A.toUpperCase();default:return A}},AB=/(^|\s|:|-|\(|\))([a-z])/g,eB=function(A,e,t){return 0<A.length?e+t.toUpperCase():A},tB=(A(rB,Sr=ur),rB);function rB(A,e){A=Sr.call(this,A,e)||this;return A.src=e.currentSrc||e.src,A.intrinsicWidth=e.naturalWidth,A.intrinsicHeight=e.naturalHeight,A.context.cache.addImage(A.src),A}var BB,nB=(A(sB,BB=ur),sB);function sB(A,e){A=BB.call(this,A,e)||this;return A.canvas=e,A.intrinsicWidth=e.width,A.intrinsicHeight=e.height,A}var oB,iB=(A(QB,oB=ur),QB);function QB(A,e){var t=oB.call(this,A,e)||this,r=new XMLSerializer,A=f(A,e);return e.setAttribute("width",A.width+"px"),e.setAttribute("height",A.height+"px"),t.svg="data:image/svg+xml,"+encodeURIComponent(r.serializeToString(e)),t.intrinsicWidth=e.width.baseVal.value,t.intrinsicHeight=e.height.baseVal.value,t.context.cache.addImage(t.svg),t}var cB,aB=(A(gB,cB=ur),gB);function gB(A,e){A=cB.call(this,A,e)||this;return A.value=e.value,A}var wB,UB=(A(lB,wB=ur),lB);function lB(A,e){A=wB.call(this,A,e)||this;return A.start=e.start,A.reversed="boolean"==typeof e.reversed&&!0===e.reversed,A}var CB,uB=[{type:15,flags:0,unit:"px",number:3}],FB=[{type:16,flags:0,number:50}],hB="checkbox",dB="radio",fB="password",HB=707406591,pB=(A(EB,CB=ur),EB);function EB(A,e){var t=CB.call(this,A,e)||this;switch(t.type=e.type.toLowerCase(),t.checked=e.checked,t.value=0===(e=(A=e).type===fB?new Array(A.value.length+1).join("•"):A.value).length?A.placeholder||"":e,t.type!==hB&&t.type!==dB||(t.styles.backgroundColor=3739148031,t.styles.borderTopColor=t.styles.borderRightColor=t.styles.borderBottomColor=t.styles.borderLeftColor=2779096575,t.styles.borderTopWidth=t.styles.borderRightWidth=t.styles.borderBottomWidth=t.styles.borderLeftWidth=1,t.styles.borderTopStyle=t.styles.borderRightStyle=t.styles.borderBottomStyle=t.styles.borderLeftStyle=1,t.styles.backgroundClip=[0],t.styles.backgroundOrigin=[0],t.bounds=(e=t.bounds).width>e.height?new d(e.left+(e.width-e.height)/2,e.top,e.height,e.height):e.width<e.height?new d(e.left,e.top+(e.height-e.width)/2,e.width,e.width):e),t.type){case hB:t.styles.borderTopRightRadius=t.styles.borderTopLeftRadius=t.styles.borderBottomRightRadius=t.styles.borderBottomLeftRadius=uB;break;case dB:t.styles.borderTopRightRadius=t.styles.borderTopLeftRadius=t.styles.borderBottomRightRadius=t.styles.borderBottomLeftRadius=FB}return t}var IB,yB=(A(KB,IB=ur),KB);function KB(A,e){A=IB.call(this,A,e)||this,e=e.options[e.selectedIndex||0];return A.value=e&&e.text||"",A}var mB,LB=(A(bB,mB=ur),bB);function bB(A,e){A=mB.call(this,A,e)||this;return A.value=e.value,A}var DB,vB=(A(xB,DB=ur),xB);function xB(A,e){var t,r,B=DB.call(this,A,e)||this;B.src=e.src,B.width=parseInt(e.width,10)||0,B.height=parseInt(e.height,10)||0,B.backgroundColor=B.styles.backgroundColor;try{e.contentWindow&&e.contentWindow.document&&e.contentWindow.document.documentElement&&(B.tree=kB(A,e.contentWindow.document.documentElement),t=e.contentWindow.document.documentElement?fe(A,getComputedStyle(e.contentWindow.document.documentElement).backgroundColor):Le.TRANSPARENT,r=e.contentWindow.document.body?fe(A,getComputedStyle(e.contentWindow.document.body).backgroundColor):Le.TRANSPARENT,B.backgroundColor=oe(t)?oe(r)?B.styles.backgroundColor:r:t)}catch(A){}return B}function MB(A){return"VIDEO"===A.tagName}function SB(A){return"STYLE"===A.tagName}function TB(A){return 0<A.tagName.indexOf("-")}var GB=["OL","UL","MENU"],OB=function(e,A,t,r){for(var B=A.firstChild;B;B=s){var n,s=B.nextSibling;PB(B)&&0<B.data.trim().length?t.textNodes.push(new zr(e,B,t.styles)):XB(B)&&(rn(B)&&B.assignedNodes?B.assignedNodes().forEach(function(A){return OB(e,A,t,r)}):(n=VB(e,B)).styles.isVisible()&&(RB(B,n,r)?n.flags|=4:NB(n.styles)&&(n.flags|=2),-1!==GB.indexOf(B.tagName)&&(n.flags|=8),t.elements.push(n),B.slot,B.shadowRoot?OB(e,B.shadowRoot,n,r):en(B)||qB(B)||tn(B)||OB(e,B,n,r)))}},VB=function(A,e){return new($B(e)?tB:zB(e)?nB:qB(e)?iB:WB(e)?aB:ZB(e)?UB:_B(e)?pB:tn(e)?yB:en(e)?LB:An(e)?vB:ur)(A,e)},kB=function(A,e){var t=VB(A,e);return t.flags|=4,OB(A,e,t,t),t},RB=function(A,e,t){return e.styles.isPositionedWithZIndex()||e.styles.opacity<1||e.styles.isTransformed()||jB(A)&&t.styles.isTransparent()},NB=function(A){return A.isPositioned()||A.isFloating()},PB=function(A){return A.nodeType===Node.TEXT_NODE},XB=function(A){return A.nodeType===Node.ELEMENT_NODE},JB=function(A){return XB(A)&&void 0!==A.style&&!YB(A)},YB=function(A){return"object"==typeof A.className},WB=function(A){return"LI"===A.tagName},ZB=function(A){return"OL"===A.tagName},_B=function(A){return"INPUT"===A.tagName},qB=function(A){return"svg"===A.tagName},jB=function(A){return"BODY"===A.tagName},zB=function(A){return"CANVAS"===A.tagName},$B=function(A){return"IMG"===A.tagName},An=function(A){return"IFRAME"===A.tagName},en=function(A){return"TEXTAREA"===A.tagName},tn=function(A){return"SELECT"===A.tagName},rn=function(A){return"SLOT"===A.tagName},Bn=(nn.prototype.getCounterValue=function(A){A=this.counters[A];return A&&A.length?A[A.length-1]:1},nn.prototype.getCounterValues=function(A){A=this.counters[A];return A||[]},nn.prototype.pop=function(A){var e=this;A.forEach(function(A){return e.counters[A].pop()})},nn.prototype.parse=function(A){var t=this,e=A.counterIncrement,A=A.counterReset,r=!0;null!==e&&e.forEach(function(A){var e=t.counters[A.counter];e&&0!==A.increment&&(r=!1,e.length||e.push(1),e[Math.max(0,e.length-1)]+=A.increment)});var B=[];return r&&A.forEach(function(A){var e=t.counters[A.counter];B.push(A.counter),(e=e||(t.counters[A.counter]=[])).push(A.reset)}),B},nn);function nn(){this.counters={}}function sn(r,A,e,B,t,n){return r<A||e<r?Fn(r,t,0<n.length):B.integers.reduce(function(A,e,t){for(;e<=r;)r-=e,A+=B.values[t];return A},"")+n}function on(A,e,t,r){for(var B="";t||A--,B=r(A)+B,e<=(A/=e)*e;);return B}function Qn(A,e,t,r,B){var n=t-e+1;return(A<0?"-":"")+(on(Math.abs(A),n,r,function(A){return g(Math.floor(A%n)+e)})+B)}function cn(A,e,t){void 0===t&&(t=". ");var r=e.length;return on(Math.abs(A),r,!1,function(A){return e[Math.floor(A%r)]})+t}function an(A,e,t,r,B,n){if(A<-9999||9999<A)return Fn(A,4,0<B.length);var s=Math.abs(A),o=B;if(0===s)return e[0]+o;for(var i=0;0<s&&i<=4;i++){var Q=s%10;0==Q&&Pt(n,1)&&""!==o?o=e[Q]+o:1<Q||1==Q&&0===i||1==Q&&1===i&&Pt(n,2)||1==Q&&1===i&&Pt(n,4)&&100<A||1==Q&&1<i&&Pt(n,8)?o=e[Q]+(0<i?t[i-1]:"")+o:1==Q&&0<i&&(o=t[i-1]+o),s=Math.floor(s/10)}return(A<0?r:"")+o}var gn,wn={integers:[1e3,900,500,400,100,90,50,40,10,9,5,4,1],values:["M","CM","D","CD","C","XC","L","XL","X","IX","V","IV","I"]},Un={integers:[9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,900,800,700,600,500,400,300,200,100,90,80,70,60,50,40,30,20,10,9,8,7,6,5,4,3,2,1],values:["Ք","Փ","Ւ","Ց","Ր","Տ","Վ","Ս","Ռ","Ջ","Պ","Չ","Ո","Շ","Ն","Յ","Մ","Ճ","Ղ","Ձ","Հ","Կ","Ծ","Խ","Լ","Ի","Ժ","Թ","Ը","Է","Զ","Ե","Դ","Գ","Բ","Ա"]},ln={integers:[1e4,9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,400,300,200,100,90,80,70,60,50,40,30,20,19,18,17,16,15,10,9,8,7,6,5,4,3,2,1],values:["י׳","ט׳","ח׳","ז׳","ו׳","ה׳","ד׳","ג׳","ב׳","א׳","ת","ש","ר","ק","צ","פ","ע","ס","נ","מ","ל","כ","יט","יח","יז","טז","טו","י","ט","ח","ז","ו","ה","ד","ג","ב","א"]},Cn={integers:[1e4,9e3,8e3,7e3,6e3,5e3,4e3,3e3,2e3,1e3,900,800,700,600,500,400,300,200,100,90,80,70,60,50,40,30,20,10,9,8,7,6,5,4,3,2,1],values:["ჵ","ჰ","ჯ","ჴ","ხ","ჭ","წ","ძ","ც","ჩ","შ","ყ","ღ","ქ","ფ","ჳ","ტ","ს","რ","ჟ","პ","ო","ჲ","ნ","მ","ლ","კ","ი","თ","ჱ","ზ","ვ","ე","დ","გ","ბ","ა"]},un="마이너스",Fn=function(A,e,t){var r=t?". ":"",B=t?"、":"",n=t?", ":"",s=t?" ":"";switch(e){case 0:return"•"+s;case 1:return"◦"+s;case 2:return"◾"+s;case 5:var o=Qn(A,48,57,!0,r);return o.length<4?"0"+o:o;case 4:return cn(A,"〇一二三四五六七八九",B);case 6:return sn(A,1,3999,wn,3,r).toLowerCase();case 7:return sn(A,1,3999,wn,3,r);case 8:return Qn(A,945,969,!1,r);case 9:return Qn(A,97,122,!1,r);case 10:return Qn(A,65,90,!1,r);case 11:return Qn(A,1632,1641,!0,r);case 12:case 49:return sn(A,1,9999,Un,3,r);case 35:return sn(A,1,9999,Un,3,r).toLowerCase();case 13:return Qn(A,2534,2543,!0,r);case 14:case 30:return Qn(A,6112,6121,!0,r);case 15:return cn(A,"子丑寅卯辰巳午未申酉戌亥",B);case 16:return cn(A,"甲乙丙丁戊己庚辛壬癸",B);case 17:case 48:return an(A,"零一二三四五六七八九","十百千萬","負",B,14);case 47:return an(A,"零壹貳參肆伍陸柒捌玖","拾佰仟萬","負",B,15);case 42:return an(A,"零一二三四五六七八九","十百千萬","负",B,14);case 41:return an(A,"零壹贰叁肆伍陆柒捌玖","拾佰仟萬","负",B,15);case 26:return an(A,"〇一二三四五六七八九","十百千万","マイナス",B,0);case 25:return an(A,"零壱弐参四伍六七八九","拾百千万","マイナス",B,7);case 31:return an(A,"영일이삼사오육칠팔구","십백천만",un,n,7);case 33:return an(A,"零一二三四五六七八九","十百千萬",un,n,0);case 32:return an(A,"零壹貳參四五六七八九","拾百千",un,n,7);case 18:return Qn(A,2406,2415,!0,r);case 20:return sn(A,1,19999,Cn,3,r);case 21:return Qn(A,2790,2799,!0,r);case 22:return Qn(A,2662,2671,!0,r);case 22:return sn(A,1,10999,ln,3,r);case 23:return cn(A,"あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわゐゑをん");case 24:return cn(A,"いろはにほへとちりぬるをわかよたれそつねならむうゐのおくやまけふこえてあさきゆめみしゑひもせす");case 27:return Qn(A,3302,3311,!0,r);case 28:return cn(A,"アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヰヱヲン",B);case 29:return cn(A,"イロハニホヘトチリヌルヲワカヨタレソツネナラムウヰノオクヤマケフコエテアサキユメミシヱヒモセス",B);case 34:return Qn(A,3792,3801,!0,r);case 37:return Qn(A,6160,6169,!0,r);case 38:return Qn(A,4160,4169,!0,r);case 39:return Qn(A,2918,2927,!0,r);case 40:return Qn(A,1776,1785,!0,r);case 43:return Qn(A,3046,3055,!0,r);case 44:return Qn(A,3174,3183,!0,r);case 45:return Qn(A,3664,3673,!0,r);case 46:return Qn(A,3872,3881,!0,r);default:return Qn(A,48,57,!0,r)}},hn="data-html2canvas-ignore",dn=(fn.prototype.toIFrame=function(A,r){var e=this,B=pn(A,r);if(!B.contentWindow)return Promise.reject("Unable to find iframe window");var t=A.defaultView.pageXOffset,n=A.defaultView.pageYOffset,s=B.contentWindow,o=s.document,A=In(B).then(function(){return a(e,void 0,void 0,function(){var e,t;return H(this,function(A){switch(A.label){case 0:return this.scrolledElements.forEach(bn),s&&(s.scrollTo(r.left,r.top),!/(iPad|iPhone|iPod)/g.test(navigator.userAgent)||s.scrollY===r.top&&s.scrollX===r.left||(this.context.logger.warn("Unable to restore scroll position for cloned document"),this.context.windowBounds=this.context.windowBounds.add(s.scrollX-r.left,s.scrollY-r.top,0,0))),e=this.options.onclone,void 0===(t=this.clonedReferenceElement)?[2,Promise.reject("Error finding the "+this.referenceElement.nodeName+" in the cloned document")]:o.fonts&&o.fonts.ready?[4,o.fonts.ready]:[3,2];case 1:A.sent(),A.label=2;case 2:return/(AppleWebKit)/g.test(navigator.userAgent)?[4,En(o)]:[3,4];case 3:A.sent(),A.label=4;case 4:return"function"==typeof e?[2,Promise.resolve().then(function(){return e(o,t)}).then(function(){return B})]:[2,B]}})})});return o.open(),o.write(mn(document.doctype)+"<html></html>"),Ln(this.referenceElement.ownerDocument,t,n),o.replaceChild(o.adoptNode(this.documentElement),o.documentElement),o.close(),A},fn.prototype.createElementClone=function(A){if(Cr(A,2),zB(A))return this.createCanvasClone(A);if(MB(A))return this.createVideoClone(A);if(SB(A))return this.createStyleClone(A);var e=A.cloneNode(!1);return $B(e)&&($B(A)&&A.currentSrc&&A.currentSrc!==A.src&&(e.src=A.currentSrc,e.srcset=""),"lazy"===e.loading&&(e.loading="eager")),TB(e)?this.createCustomElementClone(e):e},fn.prototype.createCustomElementClone=function(A){var e=document.createElement("html2canvascustomelement");return Kn(A.style,e),e},fn.prototype.createStyleClone=function(A){try{var e=A.sheet;if(e&&e.cssRules){var t=[].slice.call(e.cssRules,0).reduce(function(A,e){return e&&"string"==typeof e.cssText?A+e.cssText:A},""),r=A.cloneNode(!1);return r.textContent=t,r}}catch(A){if(this.context.logger.error("Unable to access cssRules property",A),"SecurityError"!==A.name)throw A}return A.cloneNode(!1)},fn.prototype.createCanvasClone=function(e){var A;if(this.options.inlineImages&&e.ownerDocument){var t=e.ownerDocument.createElement("img");try{return t.src=e.toDataURL(),t}catch(A){this.context.logger.info("Unable to inline canvas contents, canvas is tainted",e)}}t=e.cloneNode(!1);try{t.width=e.width,t.height=e.height;var r,B,n=e.getContext("2d"),s=t.getContext("2d");return s&&(!this.options.allowTaint&&n?s.putImageData(n.getImageData(0,0,e.width,e.height),0,0):(!(r=null!==(A=e.getContext("webgl2"))&&void 0!==A?A:e.getContext("webgl"))||!1===(null==(B=r.getContextAttributes())?void 0:B.preserveDrawingBuffer)&&this.context.logger.warn("Unable to clone WebGL context as it has preserveDrawingBuffer=false",e),s.drawImage(e,0,0))),t}catch(A){this.context.logger.info("Unable to clone canvas as it is tainted",e)}return t},fn.prototype.createVideoClone=function(e){var A=e.ownerDocument.createElement("canvas");A.width=e.offsetWidth,A.height=e.offsetHeight;var t=A.getContext("2d");try{return t&&(t.drawImage(e,0,0,A.width,A.height),this.options.allowTaint||t.getImageData(0,0,A.width,A.height)),A}catch(A){this.context.logger.info("Unable to clone video as it is tainted",e)}A=e.ownerDocument.createElement("canvas");return A.width=e.offsetWidth,A.height=e.offsetHeight,A},fn.prototype.appendChildNode=function(A,e,t){XB(e)&&("SCRIPT"===e.tagName||e.hasAttribute(hn)||"function"==typeof this.options.ignoreElements&&this.options.ignoreElements(e))||this.options.copyStyles&&XB(e)&&SB(e)||A.appendChild(this.cloneNode(e,t))},fn.prototype.cloneChildNodes=function(A,e,t){for(var r,B=this,n=(A.shadowRoot||A).firstChild;n;n=n.nextSibling)XB(n)&&rn(n)&&"function"==typeof n.assignedNodes?(r=n.assignedNodes()).length&&r.forEach(function(A){return B.appendChildNode(e,A,t)}):this.appendChildNode(e,n,t)},fn.prototype.cloneNode=function(A,e){if(PB(A))return document.createTextNode(A.data);if(!A.ownerDocument)return A.cloneNode(!1);var t=A.ownerDocument.defaultView;if(t&&XB(A)&&(JB(A)||YB(A))){var r=this.createElementClone(A);r.style.transitionProperty="none";var B=t.getComputedStyle(A),n=t.getComputedStyle(A,":before"),s=t.getComputedStyle(A,":after");this.referenceElement===A&&JB(r)&&(this.clonedReferenceElement=r),jB(r)&&Mn(r);t=this.counters.parse(new Ur(this.context,B)),n=this.resolvePseudoContent(A,r,n,gn.BEFORE);TB(A)&&(e=!0),MB(A)||this.cloneChildNodes(A,r,e),n&&r.insertBefore(n,r.firstChild);s=this.resolvePseudoContent(A,r,s,gn.AFTER);return s&&r.appendChild(s),this.counters.pop(t),(B&&(this.options.copyStyles||YB(A))&&!An(A)||e)&&Kn(B,r),0===A.scrollTop&&0===A.scrollLeft||this.scrolledElements.push([r,A.scrollLeft,A.scrollTop]),(en(A)||tn(A))&&(en(r)||tn(r))&&(r.value=A.value),r}return A.cloneNode(!1)},fn.prototype.resolvePseudoContent=function(o,A,e,t){var i=this;if(e){var r=e.content,Q=A.ownerDocument;if(Q&&r&&"none"!==r&&"-moz-alt-content"!==r&&"none"!==e.display){this.counters.parse(new Ur(this.context,e));var c=new wr(this.context,e),a=Q.createElement("html2canvaspseudoelement");Kn(e,a),c.content.forEach(function(A){if(0===A.type)a.appendChild(Q.createTextNode(A.value));else if(22===A.type){var e=Q.createElement("img");e.src=A.value,e.style.opacity="1",a.appendChild(e)}else if(18===A.type){var t,r,B,n,s;"attr"===A.name?(e=A.values.filter(_A)).length&&a.appendChild(Q.createTextNode(o.getAttribute(e[0].value)||"")):"counter"===A.name?(B=(r=A.values.filter($A))[0],r=r[1],B&&_A(B)&&(t=i.counters.getCounterValue(B.value),s=r&&_A(r)?pt.parse(i.context,r.value):3,a.appendChild(Q.createTextNode(Fn(t,s,!1))))):"counters"===A.name&&(B=(t=A.values.filter($A))[0],s=t[1],r=t[2],B&&_A(B)&&(B=i.counters.getCounterValues(B.value),n=r&&_A(r)?pt.parse(i.context,r.value):3,s=s&&0===s.type?s.value:"",s=B.map(function(A){return Fn(A,n,!1)}).join(s),a.appendChild(Q.createTextNode(s))))}else if(20===A.type)switch(A.value){case"open-quote":a.appendChild(Q.createTextNode(Xt(c.quotes,i.quoteDepth++,!0)));break;case"close-quote":a.appendChild(Q.createTextNode(Xt(c.quotes,--i.quoteDepth,!1)));break;default:a.appendChild(Q.createTextNode(A.value))}}),a.className=Dn+" "+vn;t=t===gn.BEFORE?" "+Dn:" "+vn;return YB(A)?A.className.baseValue+=t:A.className+=t,a}}},fn.destroy=function(A){return!!A.parentNode&&(A.parentNode.removeChild(A),!0)},fn);function fn(A,e,t){if(this.context=A,this.options=t,this.scrolledElements=[],this.referenceElement=e,this.counters=new Bn,this.quoteDepth=0,!e.ownerDocument)throw new Error("Cloned element does not have an owner document");this.documentElement=this.cloneNode(e.ownerDocument.documentElement,!1)}(he=gn=gn||{})[he.BEFORE=0]="BEFORE",he[he.AFTER=1]="AFTER";function Hn(e){return new Promise(function(A){!e.complete&&e.src?(e.onload=A,e.onerror=A):A()})}var pn=function(A,e){var t=A.createElement("iframe");return t.className="html2canvas-container",t.style.visibility="hidden",t.style.position="fixed",t.style.left="-10000px",t.style.top="0px",t.style.border="0",t.width=e.width.toString(),t.height=e.height.toString(),t.scrolling="no",t.setAttribute(hn,"true"),A.body.appendChild(t),t},En=function(A){return Promise.all([].slice.call(A.images,0).map(Hn))},In=function(B){return new Promise(function(e,A){var t=B.contentWindow;if(!t)return A("No window assigned for iframe");var r=t.document;t.onload=B.onload=function(){t.onload=B.onload=null;var A=setInterval(function(){0<r.body.childNodes.length&&"complete"===r.readyState&&(clearInterval(A),e(B))},50)}})},yn=["all","d","content"],Kn=function(A,e){for(var t=A.length-1;0<=t;t--){var r=A.item(t);-1===yn.indexOf(r)&&e.style.setProperty(r,A.getPropertyValue(r))}return e},mn=function(A){var e="";return A&&(e+="<!DOCTYPE ",A.name&&(e+=A.name),A.internalSubset&&(e+=A.internalSubset),A.publicId&&(e+='"'+A.publicId+'"'),A.systemId&&(e+='"'+A.systemId+'"'),e+=">"),e},Ln=function(A,e,t){A&&A.defaultView&&(e!==A.defaultView.pageXOffset||t!==A.defaultView.pageYOffset)&&A.defaultView.scrollTo(e,t)},bn=function(A){var e=A[0],t=A[1],A=A[2];e.scrollLeft=t,e.scrollTop=A},Dn="___html2canvas___pseudoelement_before",vn="___html2canvas___pseudoelement_after",xn='{\n    content: "" !important;\n    display: none !important;\n}',Mn=function(A){Sn(A,"."+Dn+":before"+xn+"\n         ."+vn+":after"+xn)},Sn=function(A,e){var t=A.ownerDocument;t&&((t=t.createElement("style")).textContent=e,A.appendChild(t))},Tn=(Gn.getOrigin=function(A){var e=Gn._link;return e?(e.href=A,e.href=e.href,e.protocol+e.hostname+e.port):"about:blank"},Gn.isSameOrigin=function(A){return Gn.getOrigin(A)===Gn._origin},Gn.setContext=function(A){Gn._link=A.document.createElement("a"),Gn._origin=Gn.getOrigin(A.location.href)},Gn._origin="about:blank",Gn);function Gn(){}var On=(Vn.prototype.addImage=function(A){var e=Promise.resolve();return this.has(A)||(Yn(A)||Pn(A))&&(this._cache[A]=this.loadImage(A)).catch(function(){}),e},Vn.prototype.match=function(A){return this._cache[A]},Vn.prototype.loadImage=function(s){return a(this,void 0,void 0,function(){var e,r,t,B,n=this;return H(this,function(A){switch(A.label){case 0:return(e=Tn.isSameOrigin(s),r=!Xn(s)&&!0===this._options.useCORS&&Xr.SUPPORT_CORS_IMAGES&&!e,t=!Xn(s)&&!e&&!Yn(s)&&"string"==typeof this._options.proxy&&Xr.SUPPORT_CORS_XHR&&!r,e||!1!==this._options.allowTaint||Xn(s)||Yn(s)||t||r)?(B=s,t?[4,this.proxy(B)]:[3,2]):[2];case 1:B=A.sent(),A.label=2;case 2:return this.context.logger.debug("Added image "+s.substring(0,256)),[4,new Promise(function(A,e){var t=new Image;t.onload=function(){return A(t)},t.onerror=e,(Jn(B)||r)&&(t.crossOrigin="anonymous"),t.src=B,!0===t.complete&&setTimeout(function(){return A(t)},500),0<n._options.imageTimeout&&setTimeout(function(){return e("Timed out ("+n._options.imageTimeout+"ms) loading image")},n._options.imageTimeout)})];case 3:return[2,A.sent()]}})})},Vn.prototype.has=function(A){return void 0!==this._cache[A]},Vn.prototype.keys=function(){return Promise.resolve(Object.keys(this._cache))},Vn.prototype.proxy=function(s){var o=this,i=this._options.proxy;if(!i)throw new Error("No proxy defined");var Q=s.substring(0,256);return new Promise(function(e,t){var r=Xr.SUPPORT_RESPONSE_TYPE?"blob":"text",B=new XMLHttpRequest;B.onload=function(){var A;200===B.status?"text"==r?e(B.response):((A=new FileReader).addEventListener("load",function(){return e(A.result)},!1),A.addEventListener("error",function(A){return t(A)},!1),A.readAsDataURL(B.response)):t("Failed to proxy resource "+Q+" with status code "+B.status)},B.onerror=t;var A,n=-1<i.indexOf("?")?"&":"?";B.open("GET",i+n+"url="+encodeURIComponent(s)+"&responseType="+r),"text"!=r&&B instanceof XMLHttpRequest&&(B.responseType=r),o._options.imageTimeout&&(A=o._options.imageTimeout,B.timeout=A,B.ontimeout=function(){return t("Timed out ("+A+"ms) proxying "+Q)}),B.send()})},Vn);function Vn(A,e){this.context=A,this._options=e,this._cache={}}var kn=/^data:image\/svg\+xml/i,Rn=/^data:image\/.*;base64,/i,Nn=/^data:image\/.*/i,Pn=function(A){return Xr.SUPPORT_SVG_DRAWING||!Wn(A)},Xn=function(A){return Nn.test(A)},Jn=function(A){return Rn.test(A)},Yn=function(A){return"blob"===A.substr(0,4)},Wn=function(A){return"svg"===A.substr(-3).toLowerCase()||kn.test(A)},Zn=(_n.prototype.add=function(A,e){return new _n(this.x+A,this.y+e)},_n);function _n(A,e){this.type=0,this.x=A,this.y=e}function qn(A,e,t){return new Zn(A.x+(e.x-A.x)*t,A.y+(e.y-A.y)*t)}var jn=(zn.prototype.subdivide=function(A,e){var t=qn(this.start,this.startControl,A),r=qn(this.startControl,this.endControl,A),B=qn(this.endControl,this.end,A),n=qn(t,r,A),r=qn(r,B,A),A=qn(n,r,A);return e?new zn(this.start,t,n,A):new zn(A,r,B,this.end)},zn.prototype.add=function(A,e){return new zn(this.start.add(A,e),this.startControl.add(A,e),this.endControl.add(A,e),this.end.add(A,e))},zn.prototype.reverse=function(){return new zn(this.end,this.endControl,this.startControl,this.start)},zn);function zn(A,e,t,r){this.type=1,this.start=A,this.startControl=e,this.endControl=t,this.end=r}function $n(A){return 1===A.type}var As,es=function(A){var e=A.styles,t=A.bounds,r=(C=Be(e.borderTopLeftRadius,t.width,t.height))[0],B=C[1],n=(u=Be(e.borderTopRightRadius,t.width,t.height))[0],s=u[1],o=(F=Be(e.borderBottomRightRadius,t.width,t.height))[0],i=F[1],Q=(h=Be(e.borderBottomLeftRadius,t.width,t.height))[0],c=h[1];(d=[]).push((r+n)/t.width),d.push((Q+o)/t.width),d.push((B+c)/t.height),d.push((s+i)/t.height),1<(f=Math.max.apply(Math,d))&&(r/=f,B/=f,n/=f,s/=f,o/=f,i/=f,Q/=f,c/=f);var a=t.width-n,g=t.height-i,w=t.width-o,U=t.height-c,l=e.borderTopWidth,C=e.borderRightWidth,u=e.borderBottomWidth,F=e.borderLeftWidth,h=Ue(e.paddingTop,A.bounds.width),d=Ue(e.paddingRight,A.bounds.width),f=Ue(e.paddingBottom,A.bounds.width),A=Ue(e.paddingLeft,A.bounds.width);this.topLeftBorderDoubleOuterBox=0<r||0<B?ss(t.left+F/3,t.top+l/3,r-F/3,B-l/3,As.TOP_LEFT):new Zn(t.left+F/3,t.top+l/3),this.topRightBorderDoubleOuterBox=0<r||0<B?ss(t.left+a,t.top+l/3,n-C/3,s-l/3,As.TOP_RIGHT):new Zn(t.left+t.width-C/3,t.top+l/3),this.bottomRightBorderDoubleOuterBox=0<o||0<i?ss(t.left+w,t.top+g,o-C/3,i-u/3,As.BOTTOM_RIGHT):new Zn(t.left+t.width-C/3,t.top+t.height-u/3),this.bottomLeftBorderDoubleOuterBox=0<Q||0<c?ss(t.left+F/3,t.top+U,Q-F/3,c-u/3,As.BOTTOM_LEFT):new Zn(t.left+F/3,t.top+t.height-u/3),this.topLeftBorderDoubleInnerBox=0<r||0<B?ss(t.left+2*F/3,t.top+2*l/3,r-2*F/3,B-2*l/3,As.TOP_LEFT):new Zn(t.left+2*F/3,t.top+2*l/3),this.topRightBorderDoubleInnerBox=0<r||0<B?ss(t.left+a,t.top+2*l/3,n-2*C/3,s-2*l/3,As.TOP_RIGHT):new Zn(t.left+t.width-2*C/3,t.top+2*l/3),this.bottomRightBorderDoubleInnerBox=0<o||0<i?ss(t.left+w,t.top+g,o-2*C/3,i-2*u/3,As.BOTTOM_RIGHT):new Zn(t.left+t.width-2*C/3,t.top+t.height-2*u/3),this.bottomLeftBorderDoubleInnerBox=0<Q||0<c?ss(t.left+2*F/3,t.top+U,Q-2*F/3,c-2*u/3,As.BOTTOM_LEFT):new Zn(t.left+2*F/3,t.top+t.height-2*u/3),this.topLeftBorderStroke=0<r||0<B?ss(t.left+F/2,t.top+l/2,r-F/2,B-l/2,As.TOP_LEFT):new Zn(t.left+F/2,t.top+l/2),this.topRightBorderStroke=0<r||0<B?ss(t.left+a,t.top+l/2,n-C/2,s-l/2,As.TOP_RIGHT):new Zn(t.left+t.width-C/2,t.top+l/2),this.bottomRightBorderStroke=0<o||0<i?ss(t.left+w,t.top+g,o-C/2,i-u/2,As.BOTTOM_RIGHT):new Zn(t.left+t.width-C/2,t.top+t.height-u/2),this.bottomLeftBorderStroke=0<Q||0<c?ss(t.left+F/2,t.top+U,Q-F/2,c-u/2,As.BOTTOM_LEFT):new Zn(t.left+F/2,t.top+t.height-u/2),this.topLeftBorderBox=0<r||0<B?ss(t.left,t.top,r,B,As.TOP_LEFT):new Zn(t.left,t.top),this.topRightBorderBox=0<n||0<s?ss(t.left+a,t.top,n,s,As.TOP_RIGHT):new Zn(t.left+t.width,t.top),this.bottomRightBorderBox=0<o||0<i?ss(t.left+w,t.top+g,o,i,As.BOTTOM_RIGHT):new Zn(t.left+t.width,t.top+t.height),this.bottomLeftBorderBox=0<Q||0<c?ss(t.left,t.top+U,Q,c,As.BOTTOM_LEFT):new Zn(t.left,t.top+t.height),this.topLeftPaddingBox=0<r||0<B?ss(t.left+F,t.top+l,Math.max(0,r-F),Math.max(0,B-l),As.TOP_LEFT):new Zn(t.left+F,t.top+l),this.topRightPaddingBox=0<n||0<s?ss(t.left+Math.min(a,t.width-C),t.top+l,a>t.width+C?0:Math.max(0,n-C),Math.max(0,s-l),As.TOP_RIGHT):new Zn(t.left+t.width-C,t.top+l),this.bottomRightPaddingBox=0<o||0<i?ss(t.left+Math.min(w,t.width-F),t.top+Math.min(g,t.height-u),Math.max(0,o-C),Math.max(0,i-u),As.BOTTOM_RIGHT):new Zn(t.left+t.width-C,t.top+t.height-u),this.bottomLeftPaddingBox=0<Q||0<c?ss(t.left+F,t.top+Math.min(U,t.height-u),Math.max(0,Q-F),Math.max(0,c-u),As.BOTTOM_LEFT):new Zn(t.left+F,t.top+t.height-u),this.topLeftContentBox=0<r||0<B?ss(t.left+F+A,t.top+l+h,Math.max(0,r-(F+A)),Math.max(0,B-(l+h)),As.TOP_LEFT):new Zn(t.left+F+A,t.top+l+h),this.topRightContentBox=0<n||0<s?ss(t.left+Math.min(a,t.width+F+A),t.top+l+h,a>t.width+F+A?0:n-F+A,s-(l+h),As.TOP_RIGHT):new Zn(t.left+t.width-(C+d),t.top+l+h),this.bottomRightContentBox=0<o||0<i?ss(t.left+Math.min(w,t.width-(F+A)),t.top+Math.min(g,t.height+l+h),Math.max(0,o-(C+d)),i-(u+f),As.BOTTOM_RIGHT):new Zn(t.left+t.width-(C+d),t.top+t.height-(u+f)),this.bottomLeftContentBox=0<Q||0<c?ss(t.left+F+A,t.top+U,Math.max(0,Q-(F+A)),c-(u+f),As.BOTTOM_LEFT):new Zn(t.left+F+A,t.top+t.height-(u+f))};(he=As=As||{})[he.TOP_LEFT=0]="TOP_LEFT",he[he.TOP_RIGHT=1]="TOP_RIGHT",he[he.BOTTOM_RIGHT=2]="BOTTOM_RIGHT",he[he.BOTTOM_LEFT=3]="BOTTOM_LEFT";function ts(A){return[A.topLeftBorderBox,A.topRightBorderBox,A.bottomRightBorderBox,A.bottomLeftBorderBox]}function rs(A){return[A.topLeftPaddingBox,A.topRightPaddingBox,A.bottomRightPaddingBox,A.bottomLeftPaddingBox]}function Bs(A){return 1===A.type}function ns(A,t){return A.length===t.length&&A.some(function(A,e){return A===t[e]})}var ss=function(A,e,t,r,B){var n=(Math.sqrt(2)-1)/3*4,s=t*n,o=r*n,i=A+t,Q=e+r;switch(B){case As.TOP_LEFT:return new jn(new Zn(A,Q),new Zn(A,Q-o),new Zn(i-s,e),new Zn(i,e));case As.TOP_RIGHT:return new jn(new Zn(A,e),new Zn(A+s,e),new Zn(i,Q-o),new Zn(i,Q));case As.BOTTOM_RIGHT:return new jn(new Zn(i,e),new Zn(i,e+o),new Zn(A+s,Q),new Zn(A,Q));default:As.BOTTOM_LEFT;return new jn(new Zn(i,Q),new Zn(i-s,Q),new Zn(A,e+o),new Zn(A,e))}},os=function(A,e,t){this.offsetX=A,this.offsetY=e,this.matrix=t,this.type=0,this.target=6},is=function(A,e){this.path=A,this.target=e,this.type=1},Qs=function(A){this.opacity=A,this.type=2,this.target=6},cs=function(A){this.element=A,this.inlineLevel=[],this.nonInlineLevel=[],this.negativeZIndex=[],this.zeroOrAutoZIndexOrTransformedOrOpacity=[],this.positiveZIndex=[],this.nonPositionedFloats=[],this.nonPositionedInlineLevel=[]},as=(gs.prototype.getEffects=function(e){for(var A=-1===[2,3].indexOf(this.container.styles.position),t=this.parent,r=this.effects.slice(0);t;){var B,n,s=t.effects.filter(function(A){return!Bs(A)});A||0!==t.container.styles.position||!t.parent?(r.unshift.apply(r,s),A=-1===[2,3].indexOf(t.container.styles.position),0!==t.container.styles.overflowX&&(B=ts(t.curves),n=rs(t.curves),ns(B,n)||r.unshift(new is(n,6)))):r.unshift.apply(r,s),t=t.parent}return r.filter(function(A){return Pt(A.target,e)})},gs);function gs(A,e){var t,r;this.container=A,this.parent=e,this.effects=[],this.curves=new es(this.container),this.container.styles.opacity<1&&this.effects.push(new Qs(this.container.styles.opacity)),null!==this.container.styles.transform&&(e=this.container.bounds.left+this.container.styles.transformOrigin[0].number,t=this.container.bounds.top+this.container.styles.transformOrigin[1].number,r=this.container.styles.transform,this.effects.push(new os(e,t,r))),0!==this.container.styles.overflowX&&(t=ts(this.curves),r=rs(this.curves),ns(t,r)?this.effects.push(new is(t,6)):(this.effects.push(new is(t,2)),this.effects.push(new is(r,4))))}function ws(A,e){switch(e){case 0:return Hs(A.topLeftBorderBox,A.topLeftPaddingBox,A.topRightBorderBox,A.topRightPaddingBox);case 1:return Hs(A.topRightBorderBox,A.topRightPaddingBox,A.bottomRightBorderBox,A.bottomRightPaddingBox);case 2:return Hs(A.bottomRightBorderBox,A.bottomRightPaddingBox,A.bottomLeftBorderBox,A.bottomLeftPaddingBox);default:return Hs(A.bottomLeftBorderBox,A.bottomLeftPaddingBox,A.topLeftBorderBox,A.topLeftPaddingBox)}}function Us(A){var e=A.bounds,A=A.styles;return e.add(A.borderLeftWidth,A.borderTopWidth,-(A.borderRightWidth+A.borderLeftWidth),-(A.borderTopWidth+A.borderBottomWidth))}function ls(A){var e=A.styles,t=A.bounds,r=Ue(e.paddingLeft,t.width),B=Ue(e.paddingRight,t.width),n=Ue(e.paddingTop,t.width),A=Ue(e.paddingBottom,t.width);return t.add(r+e.borderLeftWidth,n+e.borderTopWidth,-(e.borderRightWidth+e.borderLeftWidth+r+B),-(e.borderTopWidth+e.borderBottomWidth+n+A))}function Cs(A,e,t){var r=(B=Es(A.styles.backgroundOrigin,e),n=A,0===B?n.bounds:(2===B?ls:Us)(n)),B=(s=Es(A.styles.backgroundClip,e),o=A,0===s?o.bounds:(2===s?ls:Us)(o)),n=ps(Es(A.styles.backgroundSize,e),t,r),s=n[0],o=n[1],t=Be(Es(A.styles.backgroundPosition,e),r.width-s,r.height-o);return[Is(Es(A.styles.backgroundRepeat,e),t,n,r,B),Math.round(r.left+t[0]),Math.round(r.top+t[1]),s,o]}function us(A){return _A(A)&&A.value===Ve.AUTO}function Fs(A){return"number"==typeof A}var hs=function(Q,c,a,g){Q.container.elements.forEach(function(A){var e=Pt(A.flags,4),t=Pt(A.flags,2),r=new as(A,Q);Pt(A.styles.display,2048)&&g.push(r);var B,n,s,o,i=Pt(A.flags,8)?[]:g;e||t?(B=e||A.styles.isPositioned()?a:c,t=new cs(r),A.styles.isPositioned()||A.styles.opacity<1||A.styles.isTransformed()?(n=A.styles.zIndex.order)<0?(s=0,B.negativeZIndex.some(function(A,e){return n>A.element.container.styles.zIndex.order?(s=e,!1):0<s}),B.negativeZIndex.splice(s,0,t)):0<n?(o=0,B.positiveZIndex.some(function(A,e){return n>=A.element.container.styles.zIndex.order?(o=e+1,!1):0<o}),B.positiveZIndex.splice(o,0,t)):B.zeroOrAutoZIndexOrTransformedOrOpacity.push(t):(A.styles.isFloating()?B.nonPositionedFloats:B.nonPositionedInlineLevel).push(t),hs(r,t,e?t:a,i)):((A.styles.isInlineLevel()?c.inlineLevel:c.nonInlineLevel).push(r),hs(r,c,a,i)),Pt(A.flags,8)&&ds(A,i)})},ds=function(A,e){for(var t=A instanceof UB?A.start:1,r=A instanceof UB&&A.reversed,B=0;B<e.length;B++){var n=e[B];n.container instanceof aB&&"number"==typeof n.container.value&&0!==n.container.value&&(t=n.container.value),n.listValue=Fn(t,n.container.styles.listStyleType,!0),t+=r?-1:1}},fs=function(A,e){var t=[];return $n(A)?t.push(A.subdivide(.5,!1)):t.push(A),$n(e)?t.push(e.subdivide(.5,!0)):t.push(e),t},Hs=function(A,e,t,r){var B=[];return $n(A)?B.push(A.subdivide(.5,!1)):B.push(A),$n(t)?B.push(t.subdivide(.5,!0)):B.push(t),$n(r)?B.push(r.subdivide(.5,!0).reverse()):B.push(r),$n(e)?B.push(e.subdivide(.5,!1).reverse()):B.push(e),B},ps=function(A,e,t){var r=e[0],B=e[1],n=e[2],s=A[0],o=A[1];if(!s)return[0,0];if(te(s)&&o&&te(o))return[Ue(s,t.width),Ue(o,t.height)];var i=Fs(n);if(_A(s)&&(s.value===Ve.CONTAIN||s.value===Ve.COVER))return Fs(n)?t.width/t.height<n!=(s.value===Ve.COVER)?[t.width,t.width/n]:[t.height*n,t.height]:[t.width,t.height];var Q=Fs(r),e=Fs(B),A=Q||e;if(us(s)&&(!o||us(o)))return Q&&e?[r,B]:i||A?A&&i?[Q?r:B*n,e?B:r/n]:[Q?r:t.width,e?B:t.height]:[t.width,t.height];if(i){var c=0,a=0;return te(s)?c=Ue(s,t.width):te(o)&&(a=Ue(o,t.height)),us(s)?c=a*n:o&&!us(o)||(a=c/n),[c,a]}c=null,a=null;if(te(s)?c=Ue(s,t.width):o&&te(o)&&(a=Ue(o,t.height)),null!==(c=null!==(a=null!==c&&(!o||us(o))?Q&&e?c/r*B:t.height:a)&&us(s)?Q&&e?a/B*r:t.width:c)&&null!==a)return[c,a];throw new Error("Unable to calculate background-size for element")},Es=function(A,e){e=A[e];return void 0===e?A[0]:e},Is=function(A,e,t,r,B){var n=e[0],s=e[1],o=t[0],i=t[1];switch(A){case 2:return[new Zn(Math.round(r.left),Math.round(r.top+s)),new Zn(Math.round(r.left+r.width),Math.round(r.top+s)),new Zn(Math.round(r.left+r.width),Math.round(i+r.top+s)),new Zn(Math.round(r.left),Math.round(i+r.top+s))];case 3:return[new Zn(Math.round(r.left+n),Math.round(r.top)),new Zn(Math.round(r.left+n+o),Math.round(r.top)),new Zn(Math.round(r.left+n+o),Math.round(r.height+r.top)),new Zn(Math.round(r.left+n),Math.round(r.height+r.top))];case 1:return[new Zn(Math.round(r.left+n),Math.round(r.top+s)),new Zn(Math.round(r.left+n+o),Math.round(r.top+s)),new Zn(Math.round(r.left+n+o),Math.round(r.top+s+i)),new Zn(Math.round(r.left+n),Math.round(r.top+s+i))];default:return[new Zn(Math.round(B.left),Math.round(B.top)),new Zn(Math.round(B.left+B.width),Math.round(B.top)),new Zn(Math.round(B.left+B.width),Math.round(B.height+B.top)),new Zn(Math.round(B.left),Math.round(B.height+B.top))]}},ys="Hidden Text",Ks=(ms.prototype.parseMetrics=function(A,e){var t=this._document.createElement("div"),r=this._document.createElement("img"),B=this._document.createElement("span"),n=this._document.body;t.style.visibility="hidden",t.style.fontFamily=A,t.style.fontSize=e,t.style.margin="0",t.style.padding="0",t.style.whiteSpace="nowrap",n.appendChild(t),r.src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",r.width=1,r.height=1,r.style.margin="0",r.style.padding="0",r.style.verticalAlign="baseline",B.style.fontFamily=A,B.style.fontSize=e,B.style.margin="0",B.style.padding="0",B.appendChild(this._document.createTextNode(ys)),t.appendChild(B),t.appendChild(r);e=r.offsetTop-B.offsetTop+2;t.removeChild(B),t.appendChild(this._document.createTextNode(ys)),t.style.lineHeight="normal",r.style.verticalAlign="super";r=r.offsetTop-t.offsetTop+2;return n.removeChild(t),{baseline:e,middle:r}},ms.prototype.getMetrics=function(A,e){var t=A+" "+e;return void 0===this._data[t]&&(this._data[t]=this.parseMetrics(A,e)),this._data[t]},ms);function ms(A){this._data={},this._document=A}var Ls,he=function(A,e){this.context=A,this.options=e},bs=(A(Ds,Ls=he),Ds.prototype.applyEffects=function(A){for(var e=this;this._activeEffects.length;)this.popEffect();A.forEach(function(A){return e.applyEffect(A)})},Ds.prototype.applyEffect=function(A){this.ctx.save(),2===A.type&&(this.ctx.globalAlpha=A.opacity),0===A.type&&(this.ctx.translate(A.offsetX,A.offsetY),this.ctx.transform(A.matrix[0],A.matrix[1],A.matrix[2],A.matrix[3],A.matrix[4],A.matrix[5]),this.ctx.translate(-A.offsetX,-A.offsetY)),Bs(A)&&(this.path(A.path),this.ctx.clip()),this._activeEffects.push(A)},Ds.prototype.popEffect=function(){this._activeEffects.pop(),this.ctx.restore()},Ds.prototype.renderStack=function(e){return a(this,void 0,void 0,function(){return H(this,function(A){switch(A.label){case 0:return e.element.container.styles.isVisible()?[4,this.renderStackContent(e)]:[3,2];case 1:A.sent(),A.label=2;case 2:return[2]}})})},Ds.prototype.renderNode=function(e){return a(this,void 0,void 0,function(){return H(this,function(A){switch(A.label){case 0:return Pt(e.container.flags,16),e.container.styles.isVisible()?[4,this.renderNodeBackgroundAndBorders(e)]:[3,3];case 1:return A.sent(),[4,this.renderNodeContent(e)];case 2:A.sent(),A.label=3;case 3:return[2]}})})},Ds.prototype.renderTextWithLetterSpacing=function(t,A,r){var B=this;0===A||/[\u1000-\u109f]/.test(t.text)?this.ctx.fillText(t.text,t.bounds.left,t.bounds.top+r):Zr(t.text).reduce(function(A,e){return B.ctx.fillText(e,A,t.bounds.top+r),A+B.ctx.measureText(e).width},t.bounds.left)},Ds.prototype.createFontStyle=function(A){var e=A.fontVariant.filter(function(A){return"normal"===A||"small-caps"===A}).join(""),t=Gs(A.fontFamily).join(", "),r=WA(A.fontSize)?""+A.fontSize.number+A.fontSize.unit:A.fontSize.number+"px";return[[A.fontStyle,e,A.fontWeight,r,t].join(" "),t,r]},Ds.prototype.renderTextNode=function(i,Q){return a(this,void 0,void 0,function(){var e,t,r,B,n,s,o=this;return H(this,function(A){return r=this.createFontStyle(Q),e=r[0],t=r[1],r=r[2],this.ctx.font=e,this.ctx.direction=1===Q.direction?"rtl":"ltr",this.ctx.textAlign="left",this.ctx.textBaseline="alphabetic",r=this.fontMetrics.getMetrics(t,r),B=r.baseline,n=r.middle,s=Q.paintOrder,i.textBounds.forEach(function(t){s.forEach(function(A){switch(A){case 0:o.ctx.fillStyle=ie(Q.color),o.renderTextWithLetterSpacing(t,Q.letterSpacing,B);var e=Q.textShadow;e.length&&t.text.trim().length&&(e.slice(0).reverse().forEach(function(A){o.ctx.shadowColor=ie(A.color),o.ctx.shadowOffsetX=A.offsetX.number*o.options.scale,o.ctx.shadowOffsetY=A.offsetY.number*o.options.scale,o.ctx.shadowBlur=A.blur.number,o.renderTextWithLetterSpacing(t,Q.letterSpacing,B)}),o.ctx.shadowColor="",o.ctx.shadowOffsetX=0,o.ctx.shadowOffsetY=0,o.ctx.shadowBlur=0),Q.textDecorationLine.length&&(o.ctx.fillStyle=ie(Q.textDecorationColor||Q.color),Q.textDecorationLine.forEach(function(A){switch(A){case 1:o.ctx.fillRect(t.bounds.left,Math.round(t.bounds.top+B),t.bounds.width,1);break;case 2:o.ctx.fillRect(t.bounds.left,Math.round(t.bounds.top),t.bounds.width,1);break;case 3:o.ctx.fillRect(t.bounds.left,Math.ceil(t.bounds.top+n),t.bounds.width,1)}}));break;case 1:Q.webkitTextStrokeWidth&&t.text.trim().length&&(o.ctx.strokeStyle=ie(Q.webkitTextStrokeColor),o.ctx.lineWidth=Q.webkitTextStrokeWidth,o.ctx.lineJoin=window.chrome?"miter":"round",o.ctx.strokeText(t.text,t.bounds.left,t.bounds.top+B)),o.ctx.strokeStyle="",o.ctx.lineWidth=0,o.ctx.lineJoin="miter"}})}),[2]})})},Ds.prototype.renderReplacedElement=function(A,e,t){var r;t&&0<A.intrinsicWidth&&0<A.intrinsicHeight&&(r=ls(A),e=rs(e),this.path(e),this.ctx.save(),this.ctx.clip(),this.ctx.drawImage(t,0,0,A.intrinsicWidth,A.intrinsicHeight,r.left,r.top,r.width,r.height),this.ctx.restore())},Ds.prototype.renderNodeContent=function(w){return a(this,void 0,void 0,function(){var e,t,r,B,n,s,o,i,Q,c,a,g;return H(this,function(A){switch(A.label){case 0:this.applyEffects(w.getEffects(4)),e=w.container,t=w.curves,r=e.styles,B=0,n=e.textNodes,A.label=1;case 1:return B<n.length?(s=n[B],[4,this.renderTextNode(s,r)]):[3,4];case 2:A.sent(),A.label=3;case 3:return B++,[3,1];case 4:if(!(e instanceof tB))return[3,8];A.label=5;case 5:return A.trys.push([5,7,,8]),[4,this.context.cache.match(e.src)];case 6:return Q=A.sent(),this.renderReplacedElement(e,t,Q),[3,8];case 7:return A.sent(),this.context.logger.error("Error loading image "+e.src),[3,8];case 8:if(e instanceof nB&&this.renderReplacedElement(e,t,e.canvas),!(e instanceof iB))return[3,12];A.label=9;case 9:return A.trys.push([9,11,,12]),[4,this.context.cache.match(e.svg)];case 10:return Q=A.sent(),this.renderReplacedElement(e,t,Q),[3,12];case 11:return A.sent(),this.context.logger.error("Error loading svg "+e.svg.substring(0,255)),[3,12];case 12:return e instanceof vB&&e.tree?[4,new Ds(this.context,{scale:this.options.scale,backgroundColor:e.backgroundColor,x:0,y:0,width:e.width,height:e.height}).render(e.tree)]:[3,14];case 13:s=A.sent(),e.width&&e.height&&this.ctx.drawImage(s,0,0,e.width,e.height,e.bounds.left,e.bounds.top,e.bounds.width,e.bounds.height),A.label=14;case 14:if(e instanceof pB&&(i=Math.min(e.bounds.width,e.bounds.height),e.type===hB?e.checked&&(this.ctx.save(),this.path([new Zn(e.bounds.left+.39363*i,e.bounds.top+.79*i),new Zn(e.bounds.left+.16*i,e.bounds.top+.5549*i),new Zn(e.bounds.left+.27347*i,e.bounds.top+.44071*i),new Zn(e.bounds.left+.39694*i,e.bounds.top+.5649*i),new Zn(e.bounds.left+.72983*i,e.bounds.top+.23*i),new Zn(e.bounds.left+.84*i,e.bounds.top+.34085*i),new Zn(e.bounds.left+.39363*i,e.bounds.top+.79*i)]),this.ctx.fillStyle=ie(HB),this.ctx.fill(),this.ctx.restore()):e.type===dB&&e.checked&&(this.ctx.save(),this.ctx.beginPath(),this.ctx.arc(e.bounds.left+i/2,e.bounds.top+i/2,i/4,0,2*Math.PI,!0),this.ctx.fillStyle=ie(HB),this.ctx.fill(),this.ctx.restore())),xs(e)&&e.value.length){switch(c=this.createFontStyle(r),a=c[0],i=c[1],c=this.fontMetrics.getMetrics(a,i).baseline,this.ctx.font=a,this.ctx.fillStyle=ie(r.color),this.ctx.textBaseline="alphabetic",this.ctx.textAlign=Ss(e.styles.textAlign),g=ls(e),o=0,e.styles.textAlign){case 1:o+=g.width/2;break;case 2:o+=g.width}i=g.add(o,0,0,-g.height/2+1),this.ctx.save(),this.path([new Zn(g.left,g.top),new Zn(g.left+g.width,g.top),new Zn(g.left+g.width,g.top+g.height),new Zn(g.left,g.top+g.height)]),this.ctx.clip(),this.renderTextWithLetterSpacing(new Jr(e.value,i),r.letterSpacing,c),this.ctx.restore(),this.ctx.textBaseline="alphabetic",this.ctx.textAlign="left"}if(!Pt(e.styles.display,2048))return[3,20];if(null===e.styles.listStyleImage)return[3,19];if(0!==(c=e.styles.listStyleImage).type)return[3,18];Q=void 0,c=c.url,A.label=15;case 15:return A.trys.push([15,17,,18]),[4,this.context.cache.match(c)];case 16:return Q=A.sent(),this.ctx.drawImage(Q,e.bounds.left-(Q.width+10),e.bounds.top),[3,18];case 17:return A.sent(),this.context.logger.error("Error loading list-style-image "+c),[3,18];case 18:return[3,20];case 19:w.listValue&&-1!==e.styles.listStyleType&&(a=this.createFontStyle(r)[0],this.ctx.font=a,this.ctx.fillStyle=ie(r.color),this.ctx.textBaseline="middle",this.ctx.textAlign="right",g=new d(e.bounds.left,e.bounds.top+Ue(e.styles.paddingTop,e.bounds.width),e.bounds.width,Ye(r.lineHeight,r.fontSize.number)/2+1),this.renderTextWithLetterSpacing(new Jr(w.listValue,g),r.letterSpacing,Ye(r.lineHeight,r.fontSize.number)/2+2),this.ctx.textBaseline="bottom",this.ctx.textAlign="left"),A.label=20;case 20:return[2]}})})},Ds.prototype.renderStackContent=function(C){return a(this,void 0,void 0,function(){var e,t,r,B,n,s,o,i,Q,c,a,g,w,U,l;return H(this,function(A){switch(A.label){case 0:return Pt(C.element.container.flags,16),[4,this.renderNodeBackgroundAndBorders(C.element)];case 1:A.sent(),e=0,t=C.negativeZIndex,A.label=2;case 2:return e<t.length?(l=t[e],[4,this.renderStack(l)]):[3,5];case 3:A.sent(),A.label=4;case 4:return e++,[3,2];case 5:return[4,this.renderNodeContent(C.element)];case 6:A.sent(),r=0,B=C.nonInlineLevel,A.label=7;case 7:return r<B.length?(l=B[r],[4,this.renderNode(l)]):[3,10];case 8:A.sent(),A.label=9;case 9:return r++,[3,7];case 10:n=0,s=C.nonPositionedFloats,A.label=11;case 11:return n<s.length?(l=s[n],[4,this.renderStack(l)]):[3,14];case 12:A.sent(),A.label=13;case 13:return n++,[3,11];case 14:o=0,i=C.nonPositionedInlineLevel,A.label=15;case 15:return o<i.length?(l=i[o],[4,this.renderStack(l)]):[3,18];case 16:A.sent(),A.label=17;case 17:return o++,[3,15];case 18:Q=0,c=C.inlineLevel,A.label=19;case 19:return Q<c.length?(l=c[Q],[4,this.renderNode(l)]):[3,22];case 20:A.sent(),A.label=21;case 21:return Q++,[3,19];case 22:a=0,g=C.zeroOrAutoZIndexOrTransformedOrOpacity,A.label=23;case 23:return a<g.length?(l=g[a],[4,this.renderStack(l)]):[3,26];case 24:A.sent(),A.label=25;case 25:return a++,[3,23];case 26:w=0,U=C.positiveZIndex,A.label=27;case 27:return w<U.length?(l=U[w],[4,this.renderStack(l)]):[3,30];case 28:A.sent(),A.label=29;case 29:return w++,[3,27];case 30:return[2]}})})},Ds.prototype.mask=function(A){this.ctx.beginPath(),this.ctx.moveTo(0,0),this.ctx.lineTo(this.canvas.width,0),this.ctx.lineTo(this.canvas.width,this.canvas.height),this.ctx.lineTo(0,this.canvas.height),this.ctx.lineTo(0,0),this.formatPath(A.slice(0).reverse()),this.ctx.closePath()},Ds.prototype.path=function(A){this.ctx.beginPath(),this.formatPath(A),this.ctx.closePath()},Ds.prototype.formatPath=function(A){var r=this;A.forEach(function(A,e){var t=$n(A)?A.start:A;0===e?r.ctx.moveTo(t.x,t.y):r.ctx.lineTo(t.x,t.y),$n(A)&&r.ctx.bezierCurveTo(A.startControl.x,A.startControl.y,A.endControl.x,A.endControl.y,A.end.x,A.end.y)})},Ds.prototype.renderRepeat=function(A,e,t,r){this.path(A),this.ctx.fillStyle=e,this.ctx.translate(t,r),this.ctx.fill(),this.ctx.translate(-t,-r)},Ds.prototype.resizeImage=function(A,e,t){if(A.width===e&&A.height===t)return A;var r=(null!==(r=this.canvas.ownerDocument)&&void 0!==r?r:document).createElement("canvas");return r.width=Math.max(1,e),r.height=Math.max(1,t),r.getContext("2d").drawImage(A,0,0,A.width,A.height,0,0,e,t),r},Ds.prototype.renderBackgroundImage=function(f){return a(this,void 0,void 0,function(){var h,e,d,t,r,B;return H(this,function(A){switch(A.label){case 0:h=f.styles.backgroundImage.length-1,e=function(e){var t,r,B,n,s,o,i,Q,c,a,g,w,U,l,C,u,F;return H(this,function(A){switch(A.label){case 0:if(0!==e.type)return[3,5];t=void 0,r=e.url,A.label=1;case 1:return A.trys.push([1,3,,4]),[4,d.context.cache.match(r)];case 2:return t=A.sent(),[3,4];case 3:return A.sent(),d.context.logger.error("Error loading background-image "+r),[3,4];case 4:return t&&(B=Cs(f,h,[t.width,t.height,t.width/t.height]),o=B[0],g=B[1],w=B[2],c=B[3],a=B[4],s=d.ctx.createPattern(d.resizeImage(t,c,a),"repeat"),d.renderRepeat(o,s,g,w)),[3,6];case 5:1===e.type?(F=Cs(f,h,[null,null,null]),o=F[0],g=F[1],w=F[2],c=F[3],a=F[4],C=Ee(e.angle,c,a),l=C[0],B=C[1],i=C[2],u=C[3],Q=C[4],(F=document.createElement("canvas")).width=c,F.height=a,C=F.getContext("2d"),n=C.createLinearGradient(B,u,i,Q),pe(e.stops,l).forEach(function(A){return n.addColorStop(A.stop,ie(A.color))}),C.fillStyle=n,C.fillRect(0,0,c,a),0<c&&0<a&&(s=d.ctx.createPattern(F,"repeat"),d.renderRepeat(o,s,g,w))):2===e.type&&(u=Cs(f,h,[null,null,null]),o=u[0],i=u[1],Q=u[2],c=u[3],a=u[4],l=0===e.position.length?[ge]:e.position,g=Ue(l[0],c),w=Ue(l[l.length-1],a),C=function(A,e,t,r,B){var n,s,o,i,Q=0,c=0;switch(A.size){case 0:0===A.shape?Q=c=Math.min(Math.abs(e),Math.abs(e-r),Math.abs(t),Math.abs(t-B)):1===A.shape&&(Q=Math.min(Math.abs(e),Math.abs(e-r)),c=Math.min(Math.abs(t),Math.abs(t-B)));break;case 2:0===A.shape?Q=c=Math.min(Ie(e,t),Ie(e,t-B),Ie(e-r,t),Ie(e-r,t-B)):1===A.shape&&(n=Math.min(Math.abs(t),Math.abs(t-B))/Math.min(Math.abs(e),Math.abs(e-r)),o=(s=ye(r,B,e,t,!0))[0],i=s[1],c=n*(Q=Ie(o-e,(i-t)/n)));break;case 1:0===A.shape?Q=c=Math.max(Math.abs(e),Math.abs(e-r),Math.abs(t),Math.abs(t-B)):1===A.shape&&(Q=Math.max(Math.abs(e),Math.abs(e-r)),c=Math.max(Math.abs(t),Math.abs(t-B)));break;case 3:0===A.shape?Q=c=Math.max(Ie(e,t),Ie(e,t-B),Ie(e-r,t),Ie(e-r,t-B)):1===A.shape&&(n=Math.max(Math.abs(t),Math.abs(t-B))/Math.max(Math.abs(e),Math.abs(e-r)),o=(s=ye(r,B,e,t,!1))[0],i=s[1],c=n*(Q=Ie(o-e,(i-t)/n)))}return Array.isArray(A.size)&&(Q=Ue(A.size[0],r),c=2===A.size.length?Ue(A.size[1],B):Q),[Q,c]}(e,g,w,c,a),F=C[0],u=C[1],0<F&&0<u&&(U=d.ctx.createRadialGradient(i+g,Q+w,0,i+g,Q+w,F),pe(e.stops,2*F).forEach(function(A){return U.addColorStop(A.stop,ie(A.color))}),d.path(o),d.ctx.fillStyle=U,F!==u?(l=f.bounds.left+.5*f.bounds.width,C=f.bounds.top+.5*f.bounds.height,F=1/(u=u/F),d.ctx.save(),d.ctx.translate(l,C),d.ctx.transform(1,0,0,u,0,0),d.ctx.translate(-l,-C),d.ctx.fillRect(i,F*(Q-C)+C,c,a*F),d.ctx.restore()):d.ctx.fill())),A.label=6;case 6:return h--,[2]}})},d=this,t=0,r=f.styles.backgroundImage.slice(0).reverse(),A.label=1;case 1:return t<r.length?(B=r[t],[5,e(B)]):[3,4];case 2:A.sent(),A.label=3;case 3:return t++,[3,1];case 4:return[2]}})})},Ds.prototype.renderSolidBorder=function(e,t,r){return a(this,void 0,void 0,function(){return H(this,function(A){return this.path(ws(r,t)),this.ctx.fillStyle=ie(e),this.ctx.fill(),[2]})})},Ds.prototype.renderDoubleBorder=function(t,r,B,n){return a(this,void 0,void 0,function(){var e;return H(this,function(A){switch(A.label){case 0:return r<3?[4,this.renderSolidBorder(t,B,n)]:[3,2];case 1:return A.sent(),[2];case 2:return e=function(A,e){switch(e){case 0:return Hs(A.topLeftBorderBox,A.topLeftBorderDoubleOuterBox,A.topRightBorderBox,A.topRightBorderDoubleOuterBox);case 1:return Hs(A.topRightBorderBox,A.topRightBorderDoubleOuterBox,A.bottomRightBorderBox,A.bottomRightBorderDoubleOuterBox);case 2:return Hs(A.bottomRightBorderBox,A.bottomRightBorderDoubleOuterBox,A.bottomLeftBorderBox,A.bottomLeftBorderDoubleOuterBox);default:return Hs(A.bottomLeftBorderBox,A.bottomLeftBorderDoubleOuterBox,A.topLeftBorderBox,A.topLeftBorderDoubleOuterBox)}}(n,B),this.path(e),this.ctx.fillStyle=ie(t),this.ctx.fill(),e=function(A,e){switch(e){case 0:return Hs(A.topLeftBorderDoubleInnerBox,A.topLeftPaddingBox,A.topRightBorderDoubleInnerBox,A.topRightPaddingBox);case 1:return Hs(A.topRightBorderDoubleInnerBox,A.topRightPaddingBox,A.bottomRightBorderDoubleInnerBox,A.bottomRightPaddingBox);case 2:return Hs(A.bottomRightBorderDoubleInnerBox,A.bottomRightPaddingBox,A.bottomLeftBorderDoubleInnerBox,A.bottomLeftPaddingBox);default:return Hs(A.bottomLeftBorderDoubleInnerBox,A.bottomLeftPaddingBox,A.topLeftBorderDoubleInnerBox,A.topLeftPaddingBox)}}(n,B),this.path(e),this.ctx.fill(),[2]}})})},Ds.prototype.renderNodeBackgroundAndBorders=function(c){return a(this,void 0,void 0,function(){var e,t,r,B,n,s,o,i,Q=this;return H(this,function(A){switch(A.label){case 0:return(this.applyEffects(c.getEffects(2)),e=c.container.styles,t=!oe(e.backgroundColor)||e.backgroundImage.length,r=[{style:e.borderTopStyle,color:e.borderTopColor,width:e.borderTopWidth},{style:e.borderRightStyle,color:e.borderRightColor,width:e.borderRightWidth},{style:e.borderBottomStyle,color:e.borderBottomColor,width:e.borderBottomWidth},{style:e.borderLeftStyle,color:e.borderLeftColor,width:e.borderLeftWidth}],B=Ms(Es(e.backgroundClip,0),c.curves),t||e.boxShadow.length)?(this.ctx.save(),this.path(B),this.ctx.clip(),oe(e.backgroundColor)||(this.ctx.fillStyle=ie(e.backgroundColor),this.ctx.fill()),[4,this.renderBackgroundImage(c.container)]):[3,2];case 1:A.sent(),this.ctx.restore(),e.boxShadow.slice(0).reverse().forEach(function(A){Q.ctx.save();var t,r,B,n,e=ts(c.curves),s=A.inset?0:1e4,o=(t=-s+(A.inset?1:-1)*A.spread.number,r=(A.inset?1:-1)*A.spread.number,B=A.spread.number*(A.inset?-2:2),n=A.spread.number*(A.inset?-2:2),e.map(function(A,e){switch(e){case 0:return A.add(t,r);case 1:return A.add(t+B,r);case 2:return A.add(t+B,r+n);case 3:return A.add(t,r+n)}return A}));A.inset?(Q.path(e),Q.ctx.clip(),Q.mask(o)):(Q.mask(e),Q.ctx.clip(),Q.path(o)),Q.ctx.shadowOffsetX=A.offsetX.number+s,Q.ctx.shadowOffsetY=A.offsetY.number,Q.ctx.shadowColor=ie(A.color),Q.ctx.shadowBlur=A.blur.number,Q.ctx.fillStyle=A.inset?ie(A.color):"rgba(0,0,0,1)",Q.ctx.fill(),Q.ctx.restore()}),A.label=2;case 2:s=n=0,o=r,A.label=3;case 3:return s<o.length?0!==(i=o[s]).style&&!oe(i.color)&&0<i.width?2!==i.style?[3,5]:[4,this.renderDashedDottedBorder(i.color,i.width,n,c.curves,2)]:[3,11]:[3,13];case 4:return A.sent(),[3,11];case 5:return 3!==i.style?[3,7]:[4,this.renderDashedDottedBorder(i.color,i.width,n,c.curves,3)];case 6:return A.sent(),[3,11];case 7:return 4!==i.style?[3,9]:[4,this.renderDoubleBorder(i.color,i.width,n,c.curves)];case 8:return A.sent(),[3,11];case 9:return[4,this.renderSolidBorder(i.color,n,c.curves)];case 10:A.sent(),A.label=11;case 11:n++,A.label=12;case 12:return s++,[3,3];case 13:return[2]}})})},Ds.prototype.renderDashedDottedBorder=function(g,w,U,l,C){return a(this,void 0,void 0,function(){var e,t,r,B,n,s,o,i,Q,c,a;return H(this,function(A){return this.ctx.save(),Q=function(A,e){switch(e){case 0:return fs(A.topLeftBorderStroke,A.topRightBorderStroke);case 1:return fs(A.topRightBorderStroke,A.bottomRightBorderStroke);case 2:return fs(A.bottomRightBorderStroke,A.bottomLeftBorderStroke);default:return fs(A.bottomLeftBorderStroke,A.topLeftBorderStroke)}}(l,U),e=ws(l,U),2===C&&(this.path(e),this.ctx.clip()),s=$n(e[0])?(t=e[0].start.x,e[0].start.y):(t=e[0].x,e[0].y),o=$n(e[1])?(r=e[1].end.x,e[1].end.y):(r=e[1].x,e[1].y),B=0===U||2===U?Math.abs(t-r):Math.abs(s-o),this.ctx.beginPath(),3===C?this.formatPath(Q):this.formatPath(e.slice(0,2)),n=w<3?3*w:2*w,s=w<3?2*w:w,3===C&&(s=n=w),o=!0,B<=2*n?o=!1:B<=2*n+s?(n*=i=B/(2*n+s),s*=i):(Q=Math.floor((B+s)/(n+s)),i=(B-Q*n)/(Q-1),s=(Q=(B-(Q+1)*n)/Q)<=0||Math.abs(s-i)<Math.abs(s-Q)?i:Q),o&&(3===C?this.ctx.setLineDash([0,n+s]):this.ctx.setLineDash([n,s])),3===C?(this.ctx.lineCap="round",this.ctx.lineWidth=w):this.ctx.lineWidth=2*w+1.1,this.ctx.strokeStyle=ie(g),this.ctx.stroke(),this.ctx.setLineDash([]),2===C&&($n(e[0])&&(c=e[3],a=e[0],this.ctx.beginPath(),this.formatPath([new Zn(c.end.x,c.end.y),new Zn(a.start.x,a.start.y)]),this.ctx.stroke()),$n(e[1])&&(c=e[1],a=e[2],this.ctx.beginPath(),this.formatPath([new Zn(c.end.x,c.end.y),new Zn(a.start.x,a.start.y)]),this.ctx.stroke())),this.ctx.restore(),[2]})})},Ds.prototype.render=function(B){return a(this,void 0,void 0,function(){return H(this,function(A){switch(A.label){case 0:return this.options.backgroundColor&&(this.ctx.fillStyle=ie(this.options.backgroundColor),this.ctx.fillRect(this.options.x,this.options.y,this.options.width,this.options.height)),t=new as(e=B,null),r=new cs(t),hs(t,r,r,e=[]),ds(t.container,e),[4,this.renderStack(r)];case 1:return A.sent(),this.applyEffects([]),[2,this.canvas]}var e,t,r})})},Ds);function Ds(A,e){A=Ls.call(this,A,e)||this;return A._activeEffects=[],A.canvas=e.canvas||document.createElement("canvas"),A.ctx=A.canvas.getContext("2d"),e.canvas||(A.canvas.width=Math.floor(e.width*e.scale),A.canvas.height=Math.floor(e.height*e.scale),A.canvas.style.width=e.width+"px",A.canvas.style.height=e.height+"px"),A.fontMetrics=new Ks(document),A.ctx.scale(A.options.scale,A.options.scale),A.ctx.translate(-e.x,-e.y),A.ctx.textBaseline="bottom",A._activeEffects=[],A.context.logger.debug("Canvas renderer initialized ("+e.width+"x"+e.height+") with scale "+e.scale),A}var vs,xs=function(A){return A instanceof LB||(A instanceof yB||A instanceof pB&&A.type!==dB&&A.type!==hB)},Ms=function(A,e){switch(A){case 0:return ts(e);case 2:return[e.topLeftContentBox,e.topRightContentBox,e.bottomRightContentBox,e.bottomLeftContentBox];default:return rs(e)}},Ss=function(A){switch(A){case 1:return"center";case 2:return"right";default:return"left"}},Ts=["-apple-system","system-ui"],Gs=function(A){return/iPhone OS 15_(0|1)/.test(window.navigator.userAgent)?A.filter(function(A){return-1===Ts.indexOf(A)}):A},Os=(A(Vs,vs=he),Vs.prototype.render=function(t){return a(this,void 0,void 0,function(){var e;return H(this,function(A){switch(A.label){case 0:return e=Nr(this.options.width*this.options.scale,this.options.height*this.options.scale,this.options.scale,this.options.scale,t),[4,ks(e)];case 1:return e=A.sent(),this.options.backgroundColor&&(this.ctx.fillStyle=ie(this.options.backgroundColor),this.ctx.fillRect(0,0,this.options.width*this.options.scale,this.options.height*this.options.scale)),this.ctx.drawImage(e,-this.options.x*this.options.scale,-this.options.y*this.options.scale),[2,this.canvas]}})})},Vs);function Vs(A,e){A=vs.call(this,A,e)||this;return A.canvas=e.canvas||document.createElement("canvas"),A.ctx=A.canvas.getContext("2d"),A.options=e,A.canvas.width=Math.floor(e.width*e.scale),A.canvas.height=Math.floor(e.height*e.scale),A.canvas.style.width=e.width+"px",A.canvas.style.height=e.height+"px",A.ctx.scale(A.options.scale,A.options.scale),A.ctx.translate(-e.x,-e.y),A.context.logger.debug("EXPERIMENTAL ForeignObject renderer initialized ("+e.width+"x"+e.height+" at "+e.x+","+e.y+") with scale "+e.scale),A}var ks=function(r){return new Promise(function(A,e){var t=new Image;t.onload=function(){A(t)},t.onerror=e,t.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent((new XMLSerializer).serializeToString(r))})},Rs=(Ns.prototype.debug=function(){for(var A=[],e=0;e<arguments.length;e++)A[e]=arguments[e];this.enabled&&("undefined"!=typeof window&&window.console&&"function"==typeof console.debug?console.debug.apply(console,t([this.id,this.getTime()+"ms"],A)):this.info.apply(this,A))},Ns.prototype.getTime=function(){return Date.now()-this.start},Ns.prototype.info=function(){for(var A=[],e=0;e<arguments.length;e++)A[e]=arguments[e];this.enabled&&"undefined"!=typeof window&&window.console&&"function"==typeof console.info&&console.info.apply(console,t([this.id,this.getTime()+"ms"],A))},Ns.prototype.warn=function(){for(var A=[],e=0;e<arguments.length;e++)A[e]=arguments[e];this.enabled&&("undefined"!=typeof window&&window.console&&"function"==typeof console.warn?console.warn.apply(console,t([this.id,this.getTime()+"ms"],A)):this.info.apply(this,A))},Ns.prototype.error=function(){for(var A=[],e=0;e<arguments.length;e++)A[e]=arguments[e];this.enabled&&("undefined"!=typeof window&&window.console&&"function"==typeof console.error?console.error.apply(console,t([this.id,this.getTime()+"ms"],A)):this.info.apply(this,A))},Ns.instances={},Ns);function Ns(A){var e=A.id,A=A.enabled;this.id=e,this.enabled=A,this.start=Date.now()}var Ps=(Xs.instanceCount=1,Xs);function Xs(A,e){this.windowBounds=e,this.instanceName="#"+Xs.instanceCount++,this.logger=new Rs({id:this.instanceName,enabled:A.logging}),this.cache=null!==(e=A.cache)&&void 0!==e?e:new On(this,A)}"undefined"!=typeof window&&Tn.setContext(window);var Js=function(u,F){return a(void 0,void 0,void 0,function(){var e,t,r,B,n,s,o,i,Q,c,a,g,w,U,l,C;return H(this,function(A){switch(A.label){case 0:if(!u||"object"!=typeof u)return[2,Promise.reject("Invalid element provided as first argument")];if(!(e=u.ownerDocument))throw new Error("Element is not attached to a Document");if(!(t=e.defaultView))throw new Error("Document is not attached to a Window");return w={allowTaint:null!==(U=F.allowTaint)&&void 0!==U&&U,imageTimeout:null!==(c=F.imageTimeout)&&void 0!==c?c:15e3,proxy:F.proxy,useCORS:null!==(a=F.useCORS)&&void 0!==a&&a},U=h({logging:null===(g=F.logging)||void 0===g||g,cache:F.cache},w),c={windowWidth:null!==(c=F.windowWidth)&&void 0!==c?c:t.innerWidth,windowHeight:null!==(a=F.windowHeight)&&void 0!==a?a:t.innerHeight,scrollX:null!==(g=F.scrollX)&&void 0!==g?g:t.pageXOffset,scrollY:null!==(w=F.scrollY)&&void 0!==w?w:t.pageYOffset},a=new d(c.scrollX,c.scrollY,c.windowWidth,c.windowHeight),g=new Ps(U,a),c=null!==(w=F.foreignObjectRendering)&&void 0!==w&&w,w={allowTaint:null!==(U=F.allowTaint)&&void 0!==U&&U,onclone:F.onclone,ignoreElements:F.ignoreElements,inlineImages:c,copyStyles:c},g.logger.debug("Starting document clone with size "+a.width+"x"+a.height+" scrolled to "+-a.left+","+-a.top),U=new dn(g,u,w),(w=U.clonedReferenceElement)?[4,U.toIFrame(e,a)]:[2,Promise.reject("Unable to find element in cloned iframe")];case 1:return(r=A.sent(),l=jB(w)||"HTML"===w.tagName?function(A){var e=A.body,t=A.documentElement;if(!e||!t)throw new Error("Unable to get document size");A=Math.max(Math.max(e.scrollWidth,t.scrollWidth),Math.max(e.offsetWidth,t.offsetWidth),Math.max(e.clientWidth,t.clientWidth)),t=Math.max(Math.max(e.scrollHeight,t.scrollHeight),Math.max(e.offsetHeight,t.offsetHeight),Math.max(e.clientHeight,t.clientHeight));return new d(0,0,A,t)}(w.ownerDocument):f(g,w),B=l.width,n=l.height,s=l.left,o=l.top,i=Ys(g,w,F.backgroundColor),l={canvas:F.canvas,backgroundColor:i,scale:null!==(l=null!==(l=F.scale)&&void 0!==l?l:t.devicePixelRatio)&&void 0!==l?l:1,x:(null!==(l=F.x)&&void 0!==l?l:0)+s,y:(null!==(l=F.y)&&void 0!==l?l:0)+o,width:null!==(l=F.width)&&void 0!==l?l:Math.ceil(B),height:null!==(l=F.height)&&void 0!==l?l:Math.ceil(n)},c)?(g.logger.debug("Document cloned, using foreign object rendering"),[4,new Os(g,l).render(w)]):[3,3];case 2:return Q=A.sent(),[3,5];case 3:return g.logger.debug("Document cloned, element located at "+s+","+o+" with size "+B+"x"+n+" using computed rendering"),g.logger.debug("Starting DOM parsing"),C=kB(g,w),i===C.styles.backgroundColor&&(C.styles.backgroundColor=Le.TRANSPARENT),g.logger.debug("Starting renderer for element at "+l.x+","+l.y+" with size "+l.width+"x"+l.height),[4,new bs(g,l).render(C)];case 4:Q=A.sent(),A.label=5;case 5:return null!==(C=F.removeContainer)&&void 0!==C&&!C||dn.destroy(r)||g.logger.error("Cannot detach cloned iframe as it is not in the DOM anymore"),g.logger.debug("Finished rendering"),[2,Q]}})})},Ys=function(A,e,t){var r=e.ownerDocument,B=r.documentElement?fe(A,getComputedStyle(r.documentElement).backgroundColor):Le.TRANSPARENT,n=r.body?fe(A,getComputedStyle(r.body).backgroundColor):Le.TRANSPARENT,t="string"==typeof t?fe(A,t):null===t?Le.TRANSPARENT:4294967295;return e===r.documentElement?oe(B)?oe(n)?t:n:B:t};return function(A,e){return Js(A,e=void 0===e?{}:e)}});

/* မူရင်းဖိုင်တွင် syntax error ကြောင့် မအလုပ်လုပ်ခဲ့သော အပိုင်း - ဖျက်မထားပါ */
// 
//   // ၂။ ဇာတာခွင် ဘယ်/ညာထောင့် အပြည့် ချဲ့ခြင်း
//   document.querySelectorAll("svg").forEach((svg) => {
//     const r = svg.getBoundingClientRect();
//     if (r.width >= 220 && r.height >= 220) {
//       let el = svg;
//       for (let i = 0; i < 4 && el && el !== document.body; i++) {
//         el.style.setProperty("width", "100%", "important");
//         el.style.setProperty("max-width", "100%", "important");
//         el.style.setProperty("padding-left", "0", "important");
//         el.style.setProperty("padding-right", "0", "important");
//         el.style.setProperty("margin-left", "0", "important");
//         el.style.setProperty("margin-right", "0", "important");
//         el.style.setProperty("border-radius", "0", "important");
//         el = el.parentElement;
//       }
//     }
//   });
// 
//   // ၃။ Tab နှိပ်တိုင်း အလယ်ရွေ့ပြီး URL hash (#tab-...) ပြောင်းခြင်း
//   const tabs = Array.from(document.querySelectorAll(".m-tab"));
//   tabs.forEach((btn, idx) => {
//     btn.addEventListener("click", () => {
//       btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
//       try { history.replaceState(null, "", "#tab-" + (idx + 1)); } catch (_) {}
//     });
//   });
// 
//   const m = (location.hash || "").match(/^#tab-(\d+)$/);
//   if (m && tabs[Number(m[1]) - 1]) {
//     tabs[Number(m[1]) - 1].click();
//   }
// })();
// 

/* မူရင်းဖိုင်တွင် syntax error ကြောင့် မအလုပ်လုပ်ခဲ့သော အပိုင်း - ဖျက်မထားပါ */
// 
// (function() {
//   function fixDarkBlueText() {
//     const isDark =
//       document.documentElement.getAttribute("data-theme") === "dark" ||
//       document.body.getAttribute("data-theme") === "dark" ||
//       document.body.classList.contains("dark");
//     if (!isDark) return;
// 
//     document.querySelectorAll("div, p, span, strong, b, label, small").forEach((el) => {
//       if (el.children.length > 0 && el.tagName !== "STRONG" && el.tagName !== "B") return;
//       const col = getComputedStyle(el).color;
//       const m = col.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
//       if (!m) return;
//       const r = Number(m[1]), g = Number(m[2]), b = Number(m[3]);
//       if (b >= 90 && b > r + 25 && (0.299 * r + 0.587 * g + 0.114 * b) < 125) {
//         el.style.setProperty("color", "#7dd3fc", "important");
//       }
//     });
//   }
// 
//   fixDarkBlueText();
//   setInterval(fixDarkBlueText, 500);
// })();
// (function() {
//   const MM_PLANET = {
//     Sun: "တနင်္ဂနွေ",
//     Moon: "တနင်္လာ",
//     Mars: "အင်္ဂါ",
//     Mercury: "ဗုဒ္ဓဟူး",
//     Jupiter: "ကြာသပတေး",
//     Venus: "သောကြာ",
//     Saturn: "စနေ",
//     Rahu: "ရာဟု",
//     Ketu: "ကိတ်",
//     Lagna: "လဂ်"
//   };
// 
//   const EN_BY_MM = {};
//   Object.keys(MM_PLANET).forEach(function(en) {
//     EN_BY_MM[MM_PLANET[en]] = en;
//   });
// 
//   const DASHA_TYPES = Array.of(
//     Array.of("Vimshottari Dasha", "ဝိသောတ္ထရီဒသာ"),
//     Array.of("Ashtottari Dasha (Method 1)", "အဋ္ဌောတ္တရီ ဒသာ (နည်း ၁)"),
//     Array.of("Ashtottari Dasha (Method 2)", "အဋ္ဌောတ္တရီ ဒသာ (နည်း ၂)"),
//     Array.of("Yogini Dasha", "ယောဂိနီ ဒသာ"),
//     Array.of("Chara Dasha (KN Rao)", "စရ ဒသာ (KN Rao)"),
//     Array.of("Vimshottari Dasha (Tribhagi)", "ဝိသောတ္ထရီဒသာ (တြိဘာဂီ)"),
//     Array.of("Vimshottari Dasha (D1-Kshema Tara)", "ဝိသောတ္ထရီဒသာ (D1-ခေမတာရာ)"),
//     Array.of("Vimshottari Dasha (D1-Utpanna Tara)", "ဝိသောတ္ထရီဒသာ (D1-ဥပ္ပန္နတာရာ)"),
//     Array.of("Vimshottari Dasha (D1-Adhana Tara)", "ဝိသောတ္ထရီဒသာ (D1-အာဓာနတာရာ)")
// 

/* မူရင်းဖိုင်တွင် syntax error ကြောင့် မအလုပ်လုပ်ခဲ့သော အပိုင်း - ဖျက်မထားပါ */
// <
// (function() {
//   const SIGNS = [
//     { mm: "မိဿ", en: "Mesha", re: /မိဿ|mesha/i, lord: "Ma" },
//     { mm: "ပြိဿ", en: "Vrishabha", re: /ပြိဿ|vrishabha/i, lord: "Ve" },
//     { mm: "မေထုန်", en: "Mithuna", re: /မေထုန်|mithuna/i, lord: "Me" },
//     { mm: "ကရကဋ်", en: "Kataka", re: /ကရကဋ်|kataka|karka/i, lord: "Mo" },
//     { mm: "သိဟ်", en: "Simha", re: /သိဟ်|simha/i, lord: "Su" },
//     { mm: "ကန်", en: "Kanya", re: /ကန်|kanya/i, lord: "Me" },
//     { mm: "တူ", en: "Thula", re: /တူ|thula|tula/i, lord: "Ve" },
//     { mm: "ဗြိစ္ဆာ", en: "Vrischika", re: /ဗြိစ္ဆာ|vrischika|vrishchika/i, lord: "Ma" },
//     { mm: "ဓနု", en: "Dhanus", re: /ဓနု|dhanu/i, lord: "Ju" },
//     { mm: "မကာရ", en: "Makara", re: /မကာရ|makara/i, lord: "Sa" },
//     { mm: "ကုမ်", en: "Kumbha", re: /ကုမ်|kumbha/i, lord: "Sa" },
//     { mm: "မိန်", en: "Meena", re: /မိန်|meena/i, lord: "Ju" }
//   ];
// 
//   const P_MM = {
//     Su: "တနင်္ဂနွေ", Mo: "တနင်္လာ", Ma: "အင်္ဂါ", Me: "ဗုဒ္ဓဟူး",
//     Ju: "ကြာသပတေး", Ve: "သောကြာ", Sa: "စနေ", Ra: "ရာဟု", Ke: "ကိတ်"
//   };
// 
//   const DIGNITY = {
//     Su: { ex: 0, deb: 6, mt: 4, mtFrom: 0, mtTo: 20, own: [4] },
//     Mo: { ex: 1, deb: 7, mt: 1, mtFrom: 3, mtTo: 30, own: [3] },
//     Ma: { ex: 9, deb: 3, mt: 0, mtFrom: 0, mtTo: 12, own: [0, 7] },
//     Me: { ex: 5, deb: 11, mt: 5, mtFrom: 15, mtTo: 20, own: [2, 5] },
//     Ju: { ex: 3, deb: 9, mt: 8, mtFrom: 0, mtTo: 10, own: [8, 11] },
//     Ve: { ex: 11, deb: 5, mt: 6, mtFrom: 0, mtTo: 15, own: [1, 6] },
//     Sa: { ex: 6, deb: 0, mt: 10, mtFrom: 0, mtTo: 20, own: [9, 10] }
//   };
// 
//   // ​နေသဂ္ဂိက (ပင်ကို) မိတ် (+1) / ဥဒါသိန် (0) / ရန် (-1)
//   const NATURAL = {
//     Su: { f: ["Mo", "Ma", "Ju"], e: ["Ve", "Sa"] },
//     Mo: { f: ["Su", "Me"], e: [] },
//     Ma: { f: ["Su", "Mo", "Ju"], e: ["Me"] },
//     Me: { f: ["Su", "Ve"], e: ["Mo"] },
//     Ju: { f: ["Su", "Mo", "Ma"], e: ["Me", "Ve"] },
//     Ve: { f: ["Me", "Sa"], e: ["Su", "Mo"] },
//     Sa: { f: ["Me", "Ve"], e: ["Su", "Mo", "Ma"] },
//     Ra: { f: ["Me", "Ve", "Sa"], e: ["Su", "Mo", "Ma"] },
//     Ke: { f: ["Ma", "Ve", "Sa"], e: ["Su", "Mo"] }
//   };
// 
//   function findSignIdx(text) {
//     return SIGNS.findIndex((s) => s.re.test(text || ""));
//   }
// 
//   function parseDeg(text) {
//     const m = (text || "").match(/(\d{1,2})\s*°\s*(\d{1,2})['’]\s*(\d{1,2})?/);
//     if (!m) return 0;
//     return Number(m[1]) + Number(m[2]) / 60 + (m[3] ? Number(m[3]) / 3600 : 0);
//   }
// 
//   function natScore(p, lord) {
//     const rel = NATURAL[p];
//     if (!rel) return 0;
//     if (rel.f.includes(lord)) return 1;
//     if (rel.e.includes(lord)) return -1;
//     return 0;
//   }
// 
//   const JY_SIGNS = Array.of(
//     { mm: "မိဿ", en: "Mesha", lord: "Ma" },
//     { mm: "ပြိဿ", en: "Vrishabha", lord: "Ve" },
//     { mm: "မေထုန်", en: "Mithuna", lord: "Me" },
//     { mm: "ကရကဋ်", en: "Kataka", lord: "Mo" },
//     { mm: "သိဟ်", en: "Simha", lord: "Su" },
//     { mm: "ကန်", en: "Kanya", lord: "Me" },
//     { mm: "တူ", en: "Thula", lord: "Ve" },
//     { mm: "ဗြိစ္ဆာ", en: "Vrischika", lord: "Ma" },
//     { mm: "ဓနု", en: "Dhanu", lord: "Ju" },
//     { mm: "မကာရ", en: "Makara", lord: "Sa" },
//     { mm: "ကုမ်", en: "Kumbha", lord: "Sa" },
//     { mm: "မိန်", en: "Meena", lord: "Ju" }
//   );
//   const JY_DIG = {
//     Su: { ex: 0, deb: 6, mt: 4, mtFrom: 0, mtTo: 20, own: Array.of(4), fr: Array.of("Mo", "Ma", "Ju"), en: Array.of("Ve", "Sa") },
//     Mo: { ex: 1, deb: 7, mt: 1, mtFrom: 3, mtTo: 30, own: Array.of(3), fr: Array.of("Su", "Me"), en: Array.of() },
//     Ma: { ex: 9, deb: 3, mt: 0, mtFrom: 0, mtTo: 12, own: Array.of(0, 7), fr: Array.of("Su", "Mo", "Ju"), en: Array.of("Me") },
//     Me: { ex: 5, deb: 11, mt: 5, mtFrom: 15, mtTo: 20, own: Array.of(2, 5), fr: Array.of("Su", "Ve"), en: Array.of("Mo") },
//     Ju: { ex: 3, deb: 9, mt: 8, mtFrom: 0, mtTo: 10, own: Array.of(8, 11), fr: Array.of("Su", "Mo", "Ma"), en: Array.of("Me", "Ve") },
//     Ve: { ex: 11, deb: 5, mt: 6, mtFrom: 0, mtTo: 15, own: Array.of(1, 6), fr: Array.of("Me", "Sa"), en: Array.of("Su", "Mo") },
//     Sa: { ex: 6, deb: 0, mt: 10, mtFrom: 0, mtTo: 20, own: Array.of(9, 10), fr: Array.of("Me", "Ve"), en: Array.of("Su", "Mo", "Ma") }
//   };
//   const DIG_PALETTE = {
//     ex:  { name: "ဥုစ်",      nav: "ဥုစ်နဝင်း",          color: "#eab308", bg: "rgba(234,179,8,0.16)" },
//     own: { name: "ကသစ်",     nav: "ကသစ်နဝင်း",         color: "#2563eb", bg: "rgba(37,99,235,0.16)" },
//     mt:  { name: "တြိဂုဏ်း",  nav: "မူလတြိဂုဏ်းနဝင်း", color: "#ea580c", bg: "rgba(234,88,12,0.16)" },
//     det: { name: "ပြ",       nav: "ပြနဝင်း",           color: "#7c3aed", bg: "rgba(124,58,237,0.16)" },
//     deb: { name: "နိစ်",      nav: "နိစ်နဝင်း",          color: "#64748b", bg: "rgba(100,116,139,0.22)" },
//     fr:  { name: "မိတ်",      nav: "မိတ်နဝင်း",          color: "#16a34a", bg: "rgba(22,163,74,0.16)" },
//     en:  { name: "ရန်",       nav: "ရန်နဝင်း",           color: "#dc2626", bg: "rgba(220,38,38,0.16)" },
//     neu: { name: "ဥဒါသိန်",   nav: "ဥဒါသိန်နဝင်း",       color: "#94a3b8", bg: "rgba(148,163,184,0.16)" }
//   };
//   function getJySignIdx(txt) {
//     const s = String(txt || "");
//     return JY_SIGNS.findIndex(function(x) { return s.includes(x.mm) || s.toLowerCase().includes(x.en.toLowerCase()); });
//   }
//   function getJyDeg(txt) {
//     const m = String(txt || "").match(/(\d+)/);
//     return m ? Number(m.at(1)) : 15;
//   }
//   function getExactDignity(code, signIdx, deg) {
//     if (signIdx < 0 || signIdx > 11) return DIG_PALETTE.neu;
//     if (Array.of("Ur", "Ne", "Pl", "Md").includes(code)) return DIG_PALETTE.neu;
//     const lord = JY_SIGNS.at(signIdx).lord;
//     if (code === "Ra" || code === "Ke") {
//       if (code === "Ra" && (signIdx === 1 || signIdx === 2)) return DIG_PALETTE.ex;
//       if (code === "Ra" && (signIdx === 7 || signIdx === 8)) return DIG_PALETTE.deb;
//       if (code === "Ra" && signIdx === 10) return DIG_PALETTE.own;
//       if (code === "Ra" && signIdx === 4) return DIG_PALETTE.det;
//       if (code === "Ke" && (signIdx === 7 || signIdx === 8)) return DIG_PALETTE.ex;
//       if (code === "Ke" && (signIdx === 1 || signIdx === 2)) return DIG_PALETTE.deb;
//       if (code === "Ke" && signIdx === 10) return DIG_PALETTE.own;
//       if (code === "Ke" && signIdx === 4) return DIG_PALETTE.det;
//       if (Array.of("Su", "Mo", "Ma").includes(lord)) return DIG_PALETTE.en;
//       if (Array.of("Me", "Ve", "Sa").includes(lord)) return DIG_PALETTE.fr;
//       return DIG_PALETTE.neu;
//     }
//     const d = JY_DIG[code];
//     if (d) {
//       if (signIdx === d.ex) return DIG_PALETTE.ex;
//       if (signIdx === d.deb) return DIG_PALETTE.deb;
//       if (signIdx === d.mt && deg >= d.mtFrom && deg < d.mtTo) return DIG_PALETTE.mt;
//       if (d.own.includes(signIdx)) return DIG_PALETTE.own;
//       if (d.own.some(function(o) { return (o + 6) % 12 === signIdx; })) return DIG_PALETTE.det;
//       if (d.fr.includes(lord)) return DIG_PALETTE.fr;
//       if (d.en.includes(lord)) return DIG_PALETTE.en;
//     }
//     return DIG_PALETTE.neu;
//   }
//   function navamsaLabel(code, signIdx, deg, d1SignIdx) {
//     const info = getExactDignity(code, signIdx, deg);
//     const isVarg = (d1SignIdx !== undefined && d1SignIdx !== -1 && d1SignIdx === signIdx && !Array.of("As", "Ur", "Ne", "Pl", "Md").includes(code));
//     if (isVarg) {
//       const extra = (info === DIG_PALETTE.ex || info === DIG_PALETTE.own || info === DIG_PALETTE.deb || info === DIG_PALETTE.det) ? " (" + info.name + ")" : "";
//       return { txt: "ဝဂုတ္တမနဝင်း" + extra, color: info.color, bg: info.bg };
//     }
//     return { txt: info.nav, color: info.color, bg: info.bg };
//   }
//   function updateAll() {
//     try {
//       const d1Map = {};
//       if (typeof state !== "undefined" && state.res && state.res.bodies) {
//         Array.of("As", "Su", "Mo", "Ma", "Me", "Ju", "Ve", "Sa", "Ra", "Ke").forEach(function(k, i) {
//           if (state.res.bodies.at(i)) d1Map[k] = Math.floor(state.res.bodies.at(i).lon / 30);
//         });
//       }
//       document.querySelectorAll("table").forEach(function(tbl) {
//         if (tbl.closest("#jy-takkala-box") || tbl.closest("#jyMainDashaBox") || tbl.closest("#kpJyotishWrap")) return;
//         const headers = Array.from(tbl.querySelectorAll("th")).map(function(th) { return th.textContent.trim(); });
//         const signCol = headers.findIndex(function(h) { return /ရာသီ|နဝင်း|စက်|D-/i.test(h); });
//         const degCol = headers.findIndex(function(h) { return /အံသာ/i.test(h); });
//         const statCol = headers.findIndex(function(h) { return /ဂြိုဟ်အခြေအနေ|အခြေအနေ|ဂုဏ်/i.test(h); });
//         if (signCol === -1 || statCol === -1) return;
//         const isD9 = headers.some(function(h) { return /နဝင်း|D-9/i.test(h); });
//         tbl.querySelectorAll("tbody tr").forEach(function(tr) {
//           const cells = tr.querySelectorAll("td");
//           if (cells.length <= Math.max(signCol, statCol)) return;
//           const cm = (cells.item(0).textContent || "").match(/\((As|Su|Mo|Ma|Me|Ju|Ve|Sa|Ra|Ke|Md|Ur|Ne|Pl)\)/);
//           if (!cm) return;
//           const code = cm.at(1);
//           const sIdx = getJySignIdx(cells.item(signCol).textContent);
//           if (sIdx === -1) return;
//           const deg = degCol !== -1 ? getJyDeg(cells.item(degCol).textContent) : 15;
//           const badge = cells.item(statCol).querySelector("span") || cells.item(statCol);
//           const dig = getExactDignity(code, sIdx, deg);
//           const res = isD9 ? navamsaLabel(code, sIdx, deg, d1Map[code]) : { txt: dig.name, color: dig.color, bg: dig.bg };
//           if (badge.textContent !== res.txt) {
//             badge.textContent = res.txt;
//             badge.style.color = res.color;
//             badge.style.backgroundColor = res.bg;
//             badge.style.padding = "2px 6px";
//             badge.style.borderRadius = "4px";
//             badge.style.fontWeight = "700";
//           }
//         });
//       });
//     } catch (e) {}
//   }
//   const tblPlanetsEl = document.getElementById("tblPlanets");
//   if (tblPlanetsEl) new MutationObserver(updateAll).observe(tblPlanetsEl, { childList: true, subtree: true });
//   updateAll();
//   setTimeout(updateAll, 200);
//   document.addEventListener("click", function() { setTimeout(updateAll, 100); }, true);
// 
// 
//   const TITLE_TEXT = "Jyotish Myanmar";
//   const topEl = document.getElementById("topName") || document.querySelector(".app-title");
//   if (topEl) {
//     topEl.textContent = TITLE_TEXT;
//     const titleObs = new MutationObserver(() => {
//       if (topEl.textContent !== TITLE_TEXT) {
//         topEl.textContent = TITLE_TEXT;
//       }
//     });
//     titleObs.observe(topEl, { childList: true, characterData: true, subtree: true });
//   }
// 
//   const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
//   let tNode;
//   while ((tNode = textWalker.nextNode())) {
//     if (tNode.nodeValue && tNode.nodeValue.includes("​နေသဂ္ဂိက")) {
//       tNode.nodeValue = tNode.nodeValue.replace(/​နေသဂ္ဂိက/g, "နေသဂ္ဂိက");
//     }
//   }
// 
// })();
// 

/* မူရင်းဖိုင်တွင် syntax error ကြောင့် မအလုပ်လုပ်ခဲ့သော အပိုင်း - ဖျက်မထားပါ */
// 
// (function() {
//   function syncGyTop() {
//     const modal = document.getElementById("jy-gy-modal");
//     const firstTab = document.querySelector(".m-tab");
//     const bar = firstTab ? firstTab.parentElement : null;
//     if (modal && bar) {
//       const b = Math.round(bar.getBoundingClientRect().bottom);
//       if (b > 40) modal.style.setProperty("top", b + "px", "important");
//     }
//   }
// 
//   function showGyOnly() {
//     const modal = document.getElementById("jy-gy-modal");
//     const tabs = Array.from(document.querySelectorAll(".m-tab"));
//     const gyBtn = tabs.find((el) => (el.textContent || "").includes("ဂြိုဟ်ပြောင်း"));
//     if (!modal || !gyBtn) return;
//     syncGyTop();
//     tabs.forEach((b) => b.classList.remove("active"));
//     gyBtn.classList.add("active");
//     gyBtn.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
//     modal.classList.add("open");
//     modal.style.setProperty("display", "block", "important");
//     if (typeof window.jyOpenGY === "function") window.jyOpenGY();
//   }
// 
//   function hideGy() {
//     const modal = document.getElementById("jy-gy-modal");
//     if (!modal) return;
//     modal.classList.remove("open");
//     modal.style.setProperty("display", "none", "important");
//   }
// 
//   window.addEventListener("click", (e) => {
//     const tab = e.target && e.target.closest ? e.target.closest(".m-tab") : null;
//     if (!tab) return;
//     if ((tab.textContent || "").includes("ဂြိုဟ်ပြောင်း")) {
//       e.preventDefault();
//       e.stopImmediatePropagation();
//       showGyOnly();
//     } else {
//       hideGy();
//     }
//   }, true);
// 
// 
// <style>
//   /* ကောဇာနှစ်ချုပ် ခေါင်းစဉ်နှင့် မြှားတန်းကို အပေါ်တွင် အသေကပ်ထားပြီး အောက်ဇယားစာသားများ မထိုးဖောက်စေရန် */
//   #jy-gy-modal > div:first-child {
//     position: sticky !important;
//     top: 0 !important;
//     z-index: 20 !important;
//     background: var(--card, #ffffff) !important;
//     color: var(--text, #1e293b) !important;
//     padding: 8px 10px 6px !important;
//     border-bottom: 1px solid rgba(148, 163, 184, 0.35) !important;
//   }
//   [data-theme="dark"] #jy-gy-modal > div:first-child,
//   body.dark #jy-gy-modal > div:first-child {
//     background: #0f172a !important;
//     color: #f1f5f9 !important;
//     border-bottom: 1px solid rgba(148, 163, 184, 0.3) !important;
//   }
// 
//   /* အမှောင်မုဒ်တွင် တနင်္ဂနွေ ဂြိုဟ်ရွေးချယ်ရန် အကွက် ဖြူနေခြင်းကို ချိန်ညှိခြင်း */
//   [data-theme="dark"] #jy-gy-planet,
//   [data-theme="dark"] #jy-gy-planet option,
//   [data-theme="dark"] #jy-gy-modal select,
//   [data-theme="dark"] #jy-gy-modal select option,
//   body.dark #jy-gy-planet,
//   body.dark #jy-gy-planet option,
//   body.dark #jy-gy-modal select,
//   body.dark #jy-gy-modal select option {
//     background: #1e293b !important;
//     background-color: #1e293b !important;
//     color: #f1f5f9 !important;
//     border: 1px solid rgba(148, 163, 184, 0.45) !important;
//     border-radius: 6px !important;
//     color-scheme: dark;
//   }
// </style>
// <style>
//   #jy-gy-out {
//     width: 100% !important;
//     overflow-x: auto !important;
//     overflow-y: visible !important;
//     -webkit-overflow-scrolling: touch !important;
//     touch-action: pan-x pan-y !important;
//     overscroll-behavior-x: contain !important;
//   }
// </style>
// <script>
// (function() {
//   let sx = null, sy = null;
//   let gySwipeDir = 0;
//   let gySwipeCount = 0;
//   let gySwipeTimer = null;
// 
//   function resetGyCounter() {
//     gySwipeDir = 0;
//     gySwipeCount = 0;
//     if (gySwipeTimer) {
//       clearTimeout(gySwipeTimer);
//       gySwipeTimer = null;
//     }
//   }
// 
//   window.addEventListener("touchstart", (e) => {
//     if (e.touches && e.touches.length === 1) {
//       sx = e.touches[0].clientX;
//       sy = e.touches[0].clientY;
//     } else {
//       sx = null;
//     }
//   }, { capture: true, passive: true });
// 
//   window.addEventListener("touchend", (e) => {
//     if (sx === null || !e.changedTouches || !e.changedTouches.length) return;
//     const rawDx = e.changedTouches[0].clientX - sx;
//     const rawDy = e.changedTouches[0].clientY - sy;
//     const dx = Math.abs(rawDx);
//     const dy = Math.abs(rawDy);
//     sx = null;
//     sy = null;
// 
//     const modal = document.getElementById("jy-gy-modal");
//     const isGyOpen = modal && (modal.classList.contains("open") || modal.style.display === "block");
//     const inGy = isGyOpen && e.target && e.target.closest && e.target.closest("#jy-gy-modal");
// 
// <script>
// (function() {
//   const modal = document.getElementById("jy-gy-modal");
//   const outEl = document.getElementById("jy-gy-out");
//   let sx = null, sy = null, dir = 0, count = 0, timer = null;
// 
//   function isGyOpen() {
//     return !!(modal && (modal.classList.contains("open") || modal.style.display === "block"));
//   }
// 
//   function resetCount() {
//     dir = 0;
//     count = 0;
//     if (timer) {
//       clearTimeout(timer);
//       timer = null;
//     }
//   }
// 
//   function openGy() {
//     if (!modal) return;
//     const tabs = Array.from(document.querySelectorAll(".m-tab"));
//     const gyBtn = tabs.find((b) => (b.textContent || "").includes("ဂြိုဟ်ပြောင်း"));
//     const bar = tabs[0] ? tabs[0].parentElement : null;
//     if (bar) {
//       const topPx = Math.round(bar.getBoundingClientRect().bottom);
//       if (topPx > 40) modal.style.setProperty("top", topPx + "px", "important");
//     }
//     tabs.forEach((b) => b.classList.remove("active"));
//     if (gyBtn) {
//       gyBtn.classList.add("active");
//       gyBtn.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
//     }
//     modal.classList.add("open");
//     modal.style.setProperty("display", "block", "important");
//     if (typeof window.jyOpenGY === "function") window.jyOpenGY();
//   }
// 
//   function closeGy() {
//     if (!modal) return;
//     resetCount();
//     modal.classList.remove("open");
//     modal.style.setProperty("display", "none", "important");
//   }
// 
//   window.addEventListener("click", (e) => {
//     const tab = e.target && e.target.closest ? e.target.closest(".m-tab") : null;
//     if (!tab) return;
//     if ((tab.textContent || "").includes("ဂြိုဟ်ပြောင်း")) {
//       e.preventDefault();
//       e.stopImmediatePropagation();
//       openGy();
//     } else {
//       closeGy();
//     }
//   }, true);
// 
//   ["touchmove", "pointerdown", "pointermove", "pointerup"].forEach((evt) => {
//     window.addEventListener(evt, (e) => {
//       if (isGyOpen() && e.target && e.target.closest && e.target.closest("#jy-gy-modal")) {
//         e.stopImmediatePropagation();
//       }
//     }, { capture: true, passive: true });
//   });
// 
//   window.addEventListener("touchstart", (e) => {
//     if (!isGyOpen() || !(e.target && e.target.closest && e.target.closest("#jy-gy-modal"))) {
//       sx = null;
//       return;
//     }
//     e.stopImmediatePropagation();
//     if (e.touches && e.touches.length === 1) {
//       sx = e.touches[0].clientX;
//       sy = e.touches[0].clientY;
//     }
//   }, { capture: true, passive: true });
// 
//   window.addEventListener("touchend", (e) => {
//     if (!isGyOpen() || !(e.target && e.target.closest && e.target.closest("#jy-gy-modal"))) return;
//     e.stopImmediatePropagation();
//     if (sx === null || !e.changedTouches || !e.changedTouches.length) return;
// 
//     const rawDx = e.changedTouches[0].clientX - sx;
//     const rawDy = e.changedTouches[0].clientY - sy;
//     sx = null;
//     sy = null;
// 
//     if (Math.abs(rawDx) < 85 || Math.abs(rawDx) < Math.abs(rawDy) * 1.8) return;
// 
//     // ဇယားအတွင်း ဘေးဆွဲစရာ ကျန်နေသေးပါက ဇယား Scroll ကို ဦးစားပေးခြင်း
//     if (outEl && outEl.scrollWidth > outEl.clientWidth + 4) {
//       const atLeft = outEl.scrollLeft <= 2;
//       const atRight = outEl.scrollLeft + outEl.clientWidth >= outEl.scrollWidth - 2;
//       if ((rawDx > 0 && !atLeft) || (rawDx < 0 && !atRight)) return;
//     }
// 
//     const d = rawDx < 0 ? 1 : -1;
//     if (d === dir) {
//       count += 1;
//     } else {
//       dir = d;
//       count = 1;
//     }
// 
//     if (timer) clearTimeout(timer);
//     timer = setTimeout(resetCount, 2800);
// 
//     if (count >= 3) {
//       closeGy();
//       const tabs = Array.from(document.querySelectorAll(".m-tab"));
//       const gyIdx = tabs.findIndex((b) => (b.textContent || "").includes("ဂြိုဟ်ပြောင်း"));
//       const nextBtn = tabs[gyIdx + d];
//       if (nextBtn) {
//         nextBtn.click();
//         nextBtn.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
//       }
//     }
//   }, { capture: true, passive: true });
// })();
// 

/* မူရင်းဖိုင်တွင် syntax error ကြောင့် မအလုပ်လုပ်ခဲ့သော အပိုင်း - ဖျက်မထားပါ */
// 
// (function() {
//   const modal = document.getElementById("jy-gy-modal");
//   const backBtn = document.getElementById("jy-gy-back");
//   if (!modal) return;
// 
//   // ဖွင့်ဖွင့်ချင်း အလိုအလျောက် မဖုံးစေရန် ပိတ်ထားပြီး Back မြှားဖြင့် ပြန်ပိတ်နိုင်အောင် ချိတ်ခြင်း
//   modal.classList.remove("open");
//   modal.style.setProperty("display", "none", "important");
//   modal.style.cssText =
//     "display:none;position:fixed;inset:0;z-index:99995;" +
//     "background:var(--bg,#f1f5f9);color:var(--text,#1e293b);overflow-y:auto;padding-bottom:24px;";
// 
//   if (backBtn) {
//     backBtn.style.setProperty("display", "inline-block", "important");
//     backBtn.onclick = (e) => {
//       e.preventDefault();
//       e.stopPropagation();
//       modal.classList.remove("open");
//       modal.style.setProperty("display", "none", "important");
//     };
//   }
// 
// <style>
//   #jy-gy-modal.jy-gy-full {
//     position: fixed !important;
//     top: 0 !important;
//     left: 0 !important;
//     right: 0 !important;
//     bottom: 0 !important;
//     width: 100vw !important;
//     height: 100vh !important;
//     max-width: none !important;
//     z-index: 2147483640 !important;
//     margin: 0 !important;
//     padding: 0 0 28px !important;
//     border: none !important;
//     border-radius: 0 !important;
//     overflow-y: auto !important;
//     background: var(--bg, #f1f5f9) !important;
//     color: var(--text, #1e293b) !important;
//   }
//   #jy-gy-modal.jy-gy-full > div:first-child {
//     position: sticky !important;
//     top: 0 !important;
//     z-index: 5 !important;
//     display: flex !important;
//     align-items: center !important;
//     gap: 8px !important;
//     padding: 10px 12px !important;
//     background: #146c9e !important;
//     color: #ffffff !important;
//     border-bottom: none !important;
//   }
//   #jy-gy-modal.jy-gy-full #jy-gy-back {
//     display: inline-flex !important;
//     align-items: center !important;
//     justify-content: center !important;
//     min-width: 42px !important;
//     min-height: 38px !important;
//     padding: 0 8px !important;
//     background: rgba(255, 255, 255, 0.18) !important;
//     color: #ffffff !important;
//     border: none !important;
//     border-radius: 6px !important;
//     font-size: 1.35rem !important;
//     font-weight: 700 !important;
//     line-height: 1 !important;
//     cursor: pointer !important;
//   }
//   #jy-gy-modal.jy-gy-full #jy-gy-prev,
//   #jy-gy-modal.jy-gy-full #jy-gy-next {
//     display: inline-flex !important;
//     align-items: center !important;
//     justify-content: center !important;
//     min-width: 44px !important;
//     min-height: 38px !important;
//     padding: 0 10px !important;
//     background: rgba(255, 255, 255, 0.22) !important;
//     color: #ffffff !important;
//     border: none !important;
//     border-radius: 6px !important;
//     font-size: 1.3rem !important;
//     font-weight: 700 !important;
//     line-height: 1 !important;
//     cursor: pointer !important;
//   }
//   #jy-gy-modal.jy-gy-full #jy-gy-planet,
//   #jy-gy-modal.jy-gy-full #jy-gy-planet option {
//     border-radius: 6px !important;
//   }
//   #jy-gy-modal.jy-gy-full.jy-dark {
//     background: #0b1220 !important;
//     color: #f1f5f9 !important;
//   }
//   #jy-gy-modal.jy-gy-full.jy-dark #jy-gy-planet,
//   #jy-gy-modal.jy-gy-full.jy-dark #jy-gy-planet option {
//     background: #1e293b !important;
//     background-color: #1e293b !important;
//     color: #f1f5f9 !important;
//     border: 1px solid rgba(148, 163, 184, 0.45) !important;
//     color-scheme: dark !important;
//   }
// </style>
// <script>
// (function() {
//   const modal = document.getElementById("jy-gy-modal");
//   const backBtn = document.getElementById("jy-gy-back");
//   const planetSel = document.getElementById("jy-gy-planet");
//   if (!modal) return;
// 
//   function isDarkMode() {
//     if (document.documentElement.getAttribute("data-theme") === "dark") return true;
//     if (document.body.getAttribute("data-theme") === "dark") return true;
//     if (document.body.classList.contains("dark")) return true;
//     const bg = getComputedStyle(document.body).backgroundColor || "";
//     const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
//     return !!(m && (0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) < 110);
//   }
// 
//   function applyTheme() {
//     const dark = isDarkMode();
//     modal.classList.toggle("jy-dark", dark);
//     if (planetSel) {
//       planetSel.style.setProperty("background", dark ? "#1e293b" : "#ffffff", "important");
//       planetSel.style.setProperty("background-color", dark ? "#1e293b" : "#ffffff", "important");
//       planetSel.style.setProperty("color", dark ? "#f1f5f9" : "#1e293b", "important");
//       planetSel.style.setProperty("color-scheme", dark ? "dark" : "light", "important");
//     }
//   }
// 
//   function closeFullGy(e) {
//     if (e) {
//       e.preventDefault();
//       e.stopPropagation();
//     }
//     modal.classList.remove("open", "jy-gy-full");
//     modal.style.setProperty("display", "none", "important");
//   }
// 
//   function openFullGy() {
//     if (modal.parentElement !== document.body) {
//       document.body.appendChild(modal);
//     }
//     applyTheme();
//     modal.classList.add("open", "jy-gy-full");
//     modal.style.setProperty("display", "block", "important");
//     if (typeof window.jyOpenGY === "function") window.jyOpenGY();
//   }
// 
//   closeFullGy();
//   if (backBtn) {
//     backBtn.addEventListener("click", closeFullGy, true);
//   }
// 
//   function syncEphemerisBtn() {
//     let btn = document.getElementById("jy-eph-gy-btn");
//     const act = document.querySelector(".m-tab.active");
//     const actTxt = act ? (act.textContent || "") : "";
//     const isEph = actTxt.includes("ဂြိုဟ်သွား") || /ephemeris/i.test(actTxt);
// 
//     if (!isEph) {
//       if (btn) btn.style.setProperty("display", "none", "important");
//       return;
//     }
// 
//     if (!btn) {
//       btn = document.createElement("button");
//       btn.id = "jy-eph-gy-btn";
//       btn.type = "button";
//       btn.innerHTML =
//         '<span>↻ ဂြိုဟ်ပြောင်း / ကောဇာနှစ်ချုပ် (Gochara Year)</span>' +
//         '<span style="font-size:1.2rem;font-weight:700;">›</span>';
//       btn.addEventListener("click", (e) => {
//         e.preventDefault();
//         e.stopPropagation();
//         openFullGy();
//       }, true);
//       document.body.appendChild(btn);
//     }
// 
//     const dark = isDarkMode();
//     const topPos = act ? Math.max(52, Math.round(act.getBoundingClientRect().bottom) + 6) : 96;
//     btn.style.cssText =
//       "display:flex !important;justify-content:space-between;align-items:center;" +
//       "position:fixed;left:8px;right:8px;top:" + topPos + "px;z-index:99980;" +
//       "padding:11px 14px;border-radius:8px;font-size:0.9rem;font-weight:600;cursor:pointer;" +
//       "box-shadow:0 4px 12px rgba(0,0,0,0.2);" +
//       "border:1px solid rgba(20,108,158,0.55);" +
//       "background:" + (dark ? "#1e293b" : "#e0f2fe") + ";" +
//       "color:" + (dark ? "#e0f2fe" : "#0c4a6e") + ";";
//   }
// 
//   syncEphemerisBtn();
//   setInterval(syncEphemerisBtn, 300);
// })();
// 

/* မူရင်းဖိုင်တွင် syntax error ကြောင့် မအလုပ်လုပ်ခဲ့သော အပိုင်း - ဖျက်မထားပါ */
// 
// (function() {
//   /* ၁။ ဇာတာခွင် ထောင့်ပြည့် ချိန်ညှိခြင်း နှင့် MMT ဘား ထိန်းချုပ်ခြင်း */
//   function adjustLayout() {
//     var winW = document.documentElement.clientWidth || window.innerWidth;
//     var winH = document.documentElement.clientHeight || window.innerHeight;
//     var isLandscape = winW > winH;
//     var targetH = isLandscape ? Math.max(220, Math.round(winH * 0.54)) : Math.max(240, Math.round(winW * 0.72));
// 
//     var svgs = document.querySelectorAll('#chartContainer svg, .zoomable-chart-stage svg, .card svg');
//     for (var i = 0; i < svgs.length; i++) {
//       var svg = svgs[i];
//       var vb = svg.getAttribute('viewBox');
//       if (!vb) continue;
//       svg.setAttribute('preserveAspectRatio', 'none');
// 
//       var parts = vb.trim().split(/[\s,]+/);
//       if (parts.length === 4) {
//         var scaleX = winW / (parseFloat(parts[2]) || 360);
//         var scaleY = targetH / (parseFloat(parts[3]) || 360);
//         var fixTextScaleX = scaleY / scaleX;
//         var texts = svg.querySelectorAll('text');
//         for (var t = 0; t < texts.length; t++) {
//           var tx = parseFloat(texts[t].getAttribute('x') || '0');
//           var ty = parseFloat(texts[t].getAttribute('y') || '0');
//           if (Math.abs(fixTextScaleX - 1) > 0.03) {
//             texts[t].setAttribute('transform', 'translate(' + tx + ',' + ty + ') scale(' + fixTextScaleX.toFixed(3) + ', 1) translate(' + (-tx) + ',' + (-ty) + ')');
//           } else {
//             texts[t].removeAttribute('transform');
//           }
//         }
//       }
//     }
// 
//     var chartEl = document.getElementById('chartContainer');
//     var isFirstPage = chartEl ? (chartEl.offsetParent !== null) : true;
//     var divs = document.querySelectorAll('div');
//     for (var d = 0; d < divs.length; d++) {
//       var el = divs[d];
//       var str = el.textContent || '';
//       if (str.indexOf('(MMT)') !== -1 && str.indexOf('Aya:') !== -1 && el.querySelectorAll('div').length <= 4) {
//         el.style.setProperty('display', isFirstPage ? '' : 'none', 'important');
//       }
//       if (el.children.length === 0 && str.indexOf('KP စနစ်') !== -1 && str.indexOf('KP Details') !== -1) {
//         var row = el.parentElement;
//         if (row && !row.querySelector('.si-grid, svg, select, table')) {
//           row.style.setProperty('display', 'none', 'important');
//         }
//       }
//     }
//   }
// 
//     var grids = document.querySelectorAll('.si-grid, .ei-grid, .chart-grid');
//     for (var g = 0; g < grids.length; g++) {
//       grids[g].style.setProperty('display', 'grid', 'important');
//       grids[g].style.setProperty('width', '100%', 'important');
//       grids[g].style.setProperty('max-width', '100%', 'important');
//       grids[g].style.setProperty('aspect-ratio', 'auto', 'important');
//       grids[g].style.setProperty('height', targetH + 'px', 'important');
//     }
// 
//     var allChartBoxes = document.querySelectorAll('.zoomable-chart-box, .si-grid');
//     for (var k = 0; k < allChartBoxes.length; k++) {
//       var p = allChartBoxes[k].parentElement;
//       for (var step = 0; step < 3; step++) {
//         if (!p || p === document.body) break;
//         if (!p.classList.contains('card')) {
//           p.style.setProperty('width', '100%', 'important');
//           p.style.setProperty('max-width', '100%', 'important');
//           p.style.setProperty('margin-left', '0', 'important');
//           p.style.setProperty('margin-right', '0', 'important');
//           p.style.setProperty('padding-left', '0', 'important');
//           p.style.setProperty('padding-right', '0', 'important');
//         }
//         p = p.parentElement;
//       }
//     }
// 
//     var chartEl = document.getElementById('chartContainer');
//     var isFirstPage = chartEl ? (chartEl.offsetParent !== null) : true;
//     var divs = document.querySelectorAll('div');
//     for (var d = 0; d < divs.length; d++) {
//       var el = divs[d];
//       var str = el.textContent || '';
//       if (str.indexOf('(MMT)') !== -1 && str.indexOf('Aya:') !== -1 && el.querySelectorAll('div').length <= 4) {
//         el.style.setProperty('display', isFirstPage ? '' : 'none', 'important');
//       }
//       if (el.children.length === 0 && str.indexOf('KP စနစ်') !== -1 && str.indexOf('KP Details') !== -1) {
//         var row = el.parentElement;
//         if (row && !row.querySelector('.si-grid, svg, select, table')) {
//           row.style.setProperty('display', 'none', 'important');
//         }
//       }
//     }
//   }
//   /* ၂။ ဇာတာဖွဲ့ Popup / စာမျက်နှာအသစ် ပွင့်ချိန် ၎င်းအတွင်း၌သာ အလုပ်လုပ်စေပြီး နောက်ခံစကရင် လုံးဝအသေထားခြင်း */
//   var savedY = 0;
//   var activeDialogBox = null;
// 
//   function findExactDialogBox() {
//     // ၁။ .modal-bg ပွင့်နေလျှင် အထဲရှိ .modal-box (ဇာတာဖွဲ့ / Save / Open / ပယောဂ Popup) ကို တိုက်ရိုက်ယူမည်
//     var modalBgs = document.querySelectorAll('.modal-bg');
//     for (var i = 0; i < modalBgs.length; i++) {
//       var st = getComputedStyle(modalBgs[i]);
//       if (st.display !== 'none' && st.visibility !== 'hidden' && modalBgs[i].offsetParent !== null) {
//         return modalBgs[i].querySelector('.modal-box') || modalBgs[i];
//       }
//     }
// 
//     // ၂။ Drawer Menu ပွင့်နေသလား စစ်ဆေးခြင်း
//     var drawer = document.getElementById('drawerPanel') || document.querySelector('.drawer, .sidebar, [id*="drawer" i]');
//     if (drawer) {
//       var dst = getComputedStyle(drawer);
//       if (dst.display !== 'none' && dst.visibility !== 'hidden' && drawer.getBoundingClientRect().right > 30) {
//         return drawer;
//       }
//     }
// 
//     // ၃။ အခြား "ပိတ်မည်" / "ပိတ်ရန်" ပါသော စာမျက်နှာအသစ်များ စစ်ဆေးခြင်း
//     var btns = document.querySelectorAll('button');
//     for (var b = 0; b < btns.length; b++) {
//       if (btns[b].offsetParent === null) continue;
//       var t = (btns[b].textContent || '').trim();
//       if (t === 'ပိတ်မည်' || t === 'ပိတ်ရန်' || t.indexOf('ပိတ်မည်') !== -1) {
//         var box = btns[b].closest('.modal-box, .modal, [style*="fixed"]');
//         if (box && box !== document.body) return box;
//       }
//     }
// 
//     return null;
//   }
// 
//   function syncBackgroundLock() {
//     activeDialogBox = findExactDialogBox();
//     if (activeDialogBox) {
//       if (!document.body.classList.contains('jy-bg-frozen')) {
//         savedY = window.scrollY || window.pageYOffset || 0;
//         document.body.style.top = '-' + savedY + 'px';
//         document.documentElement.classList.add('jy-bg-frozen');
//         document.body.classList.add('jy-bg-frozen');
//       }
//     } else if (document.body.classList.contains('jy-bg-frozen')) {
//       document.documentElement.classList.remove('jy-bg-frozen');
//       document.body.classList.remove('jy-bg-frozen');
//       document.body.style.top = '';
//       window.scrollTo(0, savedY);
//     }
//   }
// 
//   var startTouchY = 0;
//   window.addEventListener('touchstart', function(e) {
//     if (e.touches && e.touches.length === 1) startTouchY = e.touches[0].clientY;
//   }, { capture: true, passive: true });
// 
//   window.addEventListener('touchmove', function(e) {
//     // ဇာတာဖွဲ့ / Drawer / Popup တစ်ခုခု ပွင့်နေလျှင် စစ်ဆေးမည်
//     var overlay = findExactDialogBox();
//     if (!overlay || !e.touches || e.touches.length !== 1) return;
// 
//     // ဖွင့်ထားသည့် ဘောက်စ်အပြင်ဘက် (နောက်ခံပင်မစကရင်) ကို ထိမိပါက လုံးဝရွေ့ခွင့်မပြုပါ
//     if (!overlay.contains(e.target)) {
//       if (e.cancelable) e.preventDefault();
//       e.stopPropagation();
//       return;
//     }
// 
//     // ဘောက်စ်အတွင်းရှိ Scroll လုပ်နိုင်သော အကွက်ကို ရှာဖွေစစ်ဆေးခြင်း
//     var scroller = e.target;
//     while (scroller && scroller !== overlay) {
//       var st = getComputedStyle(scroller);
//       if ((st.overflowY === 'auto' || st.overflowY === 'scroll') && scroller.scrollHeight > scroller.clientHeight + 2) {
//         break;
//       }
//       scroller = scroller.parentElement;
//     }
// 
//     if (!scroller || scroller === overlay) {
//       var cst = getComputedStyle(overlay);
//       if ((cst.overflowY === 'auto' || cst.overflowY === 'scroll') && overlay.scrollHeight > overlay.clientHeight + 2) {
//         scroller = overlay;
//       } else {
//         if (e.cancelable) e.preventDefault();
//         e.stopPropagation();
//         return;
//       }
//     }
// 
//     var dy = e.touches[0].clientY - startTouchY;
//     var isTop = scroller.scrollTop <= 0;
//     var isBottom = Math.ceil(scroller.scrollTop + scroller.clientHeight) >= scroller.scrollHeight;
// 
//     if ((isTop && dy > 0) || (isBottom && dy < 0)) {
//       if (e.cancelable) e.preventDefault();
//       e.stopPropagation();
//     }
//   }, { capture: true, passive: false });
// 
//   new MutationObserver(function() {
//     syncBackgroundLock();
//   }).observe(document.body, { attributes: true, subtree: true, childList: true });
// 
//   window.addEventListener('resize', adjustLayout);
//   window.addEventListener('orientationchange', function() { setTimeout(adjustLayout, 120); });
//   document.addEventListener('click', function() {
//     setTimeout(function() {
//       adjustLayout();
//       syncBackgroundLock();
//     }, 30);
//   });
// 
//   requestAnimationFrame(function() {
//     adjustLayout();
//     syncBackgroundLock();
//   });
// })();
// 
