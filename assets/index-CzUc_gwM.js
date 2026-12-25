(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const Nl="187",Uf=0,wc=1,Ff=2,ar=1,Of=2,nr=3,Ji=0,dn=1,Ie=2,Cs=0,or=1,Ec=2,Tc=3,Ac=4,zf=5,bs=100,Bf=101,kf=102,Gf=103,Hf=104,Vf=200,Wf=201,Xf=202,qf=203,Ju=204,Ku=205,Yf=206,Zf=207,Jf=208,Kf=209,$f=210,Qf=211,jf=212,td=213,ed=214,Lo=0,Io=1,Do=2,pr=3,No=4,Uo=5,Fo=6,Oo=7,Ul=0,nd=1,id=2,hi=0,$u=1,Qu=2,ju=3,th=4,eh=5,nh=6,Fl=7,ih=300,Is=301,mr=302,Qa=303,ja=304,zo=1e3,ui=1001,Bo=1002,$e=1003,sd=1004,Or=1005,an=1006,to=1007,Ri=1008,Sn=1009,sh=1010,rh=1011,gr=1012,Ol=1013,Kn=1014,Fn=1015,yn=1016,zl=1017,Bl=1018,Ds=1020,ah=35902,oh=35899,lh=1021,ch=1022,Zn=1023,Pi=1026,Ci=1027,_r=1028,kl=1029,Ki=1030,Gl=1031,Hl=1033,pa=33776,ma=33777,ga=33778,_a=33779,ko=35840,Go=35841,Ho=35842,Vo=35843,Wo=36196,Xo=37492,qo=37496,Yo=37488,Zo=37489,ya=37490,Jo=37491,Ko=37808,$o=37809,Qo=37810,jo=37811,tl=37812,el=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,ul=36492,hl=36494,fl=36495,dl=36283,pl=36284,ba=36285,ml=36286,rd=3200,ad=3201,wa=0,od=1,Ai="",mn="srgb",Ea="srgb-linear",Ta="linear",Se="srgb",eo=7680,ld=519,cd=512,ud=513,hd=514,uh=515,fd=516,dd=517,hh=518,fh=519,dh=35044,pd=35048,Rc="300 es",On=2e3,xr=2001;function md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){const i=Aa("canvas");return i.style.display="block",i}const Cc={};function Ra(...i){const t="THREE."+i.shift();console.log(t,...i)}function ph(i){const t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){const e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Qt(...i){i=ph(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function me(...i){i=ph(i);const t="THREE."+i.shift();{const e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ps(...i){const t=i.join(" ");t in Cc||(Cc[t]=!0,Qt(...i))}function _d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const xd={[Lo]:Lo,[Do]:Fo,[No]:No,[pr]:Uo,[Io]:Io,[Fo]:Do,[Oo]:Oo,[Uo]:pr};class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pc=1234567;const lr=Math.PI/180,vr=180/Math.PI;function mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function oe(i,t,e){return Math.max(t,Math.min(e,i))}function Vl(i,t){return(i%t+t)%t}function vd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Md(i,t,e){return i!==t?(e-i)/(t-i):0}function cr(i,t,e){return(1-e)*i+e*t}function Sd(i,t,e,n){return cr(i,t,1-Math.exp(-e*n))}function yd(i,t=1){return t-Math.abs(Vl(i,t*2)-t)}function bd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function wd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ed(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Td(i,t){return i+Math.random()*(t-i)}function Ad(i){return i*(.5-Math.random())}function Rd(i){i!==void 0&&(Pc=i);let t=Pc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cd(i){return i*lr}function Pd(i){return i*vr}function Ld(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Id(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dd(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),m=r((t-n)/2),f=a((t-n)/2),u=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*m,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*m,o*c);break;case"ZXZ":i.set(l*m,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*u,o*h,o*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function za(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wl(i,t){if(t.constructor===Float32Array)return i;const e=za(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Xl(i,t){if(t.constructor===Float32Array)return i;const e=za(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}const gl={DEG2RAD:lr,RAD2DEG:vr,generateUUID:mi,clamp:oe,euclideanModulo:Vl,mapLinear:vd,inverseLerp:Md,lerp:cr,damp:Sd,pingpong:yd,smoothstep:bd,smootherstep:wd,randInt:Ed,randFloat:Td,randFloatSpread:Ad,seededRandom:Rd,degToRad:Cd,radToDeg:Pd,isPowerOfTwo:Ld,ceilPowerOfTwo:Id,floorPowerOfTwo:mh,setQuaternionFromProperEuler:Dd,normalize:Xl,denormalize:Wl},cc=class cc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};cc.prototype.isVector2=!0;let xt=cc;class Rn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],f=r[a+0],u=r[a+1],_=r[a+2],M=r[a+3];if(m!==M||l!==f||c!==u||h!==_){let p=l*f+c*u+h*_+m*M;p<0&&(f=-f,u=-u,_=-_,M=-M,p=-p);let g=1-o;if(p<.9995){const x=Math.acos(p),y=Math.sin(x);g=Math.sin(g*x)/y,o=Math.sin(o*x)/y,l=l*g+f*o,c=c*g+u*o,h=h*g+_*o,m=m*g+M*o}else{l=l*g+f*o,c=c*g+u*o,h=h*g+_*o,m=m*g+M*o;const x=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=x,c*=x,h*=x,m*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],f=r[a+1],u=r[a+2],_=r[a+3];return t[e]=o*_+h*m+l*u-c*f,t[e+1]=l*_+h*f+c*m-o*u,t[e+2]=c*_+h*u+o*f-l*m,t[e+3]=h*_-o*m-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),f=l(n/2),u=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*m+c*u*_,this._y=c*u*m-f*h*_,this._z=c*h*_+f*u*m,this._w=c*h*m-f*u*_;break;case"YXZ":this._x=f*h*m+c*u*_,this._y=c*u*m-f*h*_,this._z=c*h*_-f*u*m,this._w=c*h*m+f*u*_;break;case"ZXY":this._x=f*h*m-c*u*_,this._y=c*u*m+f*h*_,this._z=c*h*_+f*u*m,this._w=c*h*m-f*u*_;break;case"ZYX":this._x=f*h*m-c*u*_,this._y=c*u*m+f*h*_,this._z=c*h*_-f*u*m,this._w=c*h*m+f*u*_;break;case"YZX":this._x=f*h*m+c*u*_,this._y=c*u*m+f*h*_,this._z=c*h*_-f*u*m,this._w=c*h*m-f*u*_;break;case"XZY":this._x=f*h*m-c*u*_,this._y=c*u*m-f*h*_,this._z=c*h*_+f*u*m,this._w=c*h*m+f*u*_;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],f=n+o+m;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>m){const u=2*Math.sqrt(1+n-o-m);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>m){const u=2*Math.sqrt(1+o-n-m);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+m-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const uc=class uc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return no.copy(this).projectOnVector(t),this.sub(no)}reflect(t){return this.sub(no.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uc.prototype.isVector3=!0;let H=uc;const no=new H,Lc=new Rn,hc=class hc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],f=n[2],u=n[5],_=n[8],M=s[0],p=s[3],g=s[6],x=s[1],y=s[4],v=s[7],w=s[2],b=s[5],d=s[8];return r[0]=a*M+o*x+l*w,r[3]=a*p+o*y+l*b,r[6]=a*g+o*v+l*d,r[1]=c*M+h*x+m*w,r[4]=c*p+h*y+m*b,r[7]=c*g+h*v+m*d,r[2]=f*M+u*x+_*w,r[5]=f*p+u*y+_*b,r[8]=f*g+u*v+_*d,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,f=o*l-h*r,u=c*r-a*l,_=e*m+n*f+s*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=m*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=u*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ps("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(io.makeScale(t,e)),this}rotate(t){return Ps("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(io.makeRotation(-t)),this}translate(t,e){return Ps("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};hc.prototype.isMatrix3=!0;let ie=hc;const io=new ie,Ic=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dc=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){const i={enabled:!0,workingColorSpace:Ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=fi(s.r),s.g=fi(s.g),s.b=fi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ea]:{primaries:t,whitePoint:n,transfer:Ta,toXYZ:Ic,fromXYZ:Dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:Ic,fromXYZ:Dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const pe=Nd();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ss;class Ud{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ss===void 0&&(ss=Aa("canvas")),ss.width=t.width,ss.height=t.height;const s=ss.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ss}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Aa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fd=0;class ql{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(so(s[a].image)):r.push(so(s[a]))}else r=so(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function so(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ud.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}let Od=0;const ro=new H;class on extends es{constructor(t=on.DEFAULT_IMAGE,e=on.DEFAULT_MAPPING,n=ui,s=ui,r=an,a=Ri,o=Zn,l=Sn,c=on.DEFAULT_ANISOTROPY,h=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=mi(),this.name="",this.source=new ql(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ro).x}get height(){return this.source.getSize(ro).y}get depth(){return this.source.getSize(ro).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zo:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case Bo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zo:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case Bo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=ih;on.DEFAULT_ANISOTROPY=1;const fc=class fc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],m=l[8],f=l[1],u=l[5],_=l[9],M=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(m-M)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(m+M)<.1&&Math.abs(_+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(u+1)/2,w=(g+1)/2,b=(h+f)/4,d=(m+M)/4,S=(_+p)/4;return y>v&&y>w?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=d/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=d/r,s=S/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-_)*(p-_)+(m-M)*(m-M)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(m-M)/x,this.z=(f-h)/x,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fc.prototype.isVector4=!0;let Ae=fc;class zd extends es{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new on({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){const e={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new ql(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends zd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class gh extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends on{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Oa=class Oa{constructor(t,e,n,s,r,a,o,l,c,h,m,f,u,_,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,f,u,_,M,p)}set(t,e,n,s,r,a,o,l,c,h,m,f,u,_,M,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=m,g[14]=f,g[3]=u,g[7]=_,g[11]=M,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oa().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const e=this.elements,n=t.elements,s=1/rs.setFromMatrixColumn(t,0).length(),r=1/rs.setFromMatrixColumn(t,1).length(),a=1/rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){const f=a*h,u=a*m,_=o*h,M=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=u+_*c,e[5]=f-M*c,e[9]=-o*l,e[2]=M-f*c,e[6]=_+u*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,u=l*m,_=c*h,M=c*m;e[0]=f+M*o,e[4]=_*o-u,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=u*o-_,e[6]=M+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,u=l*m,_=c*h,M=c*m;e[0]=f-M*o,e[4]=-a*m,e[8]=_+u*o,e[1]=u+_*o,e[5]=a*h,e[9]=M-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,u=a*m,_=o*h,M=o*m;e[0]=l*h,e[4]=_*c-u,e[8]=f*c+M,e[1]=l*m,e[5]=M*c+f,e[9]=u*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,u=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-f*m,e[8]=_*m+u,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*m+_,e[10]=f-M*m}else if(t.order==="XZY"){const f=a*l,u=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=f*m+M,e[5]=a*h,e[9]=u*m-_,e[2]=_*m-u,e[6]=o*h,e[10]=M*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kd,t,Gd)}lookAt(t,e,n){const s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),xi.crossVectors(n,vn),xi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),xi.crossVectors(n,vn)),xi.normalize(),zr.crossVectors(vn,xi),s[0]=xi.x,s[4]=zr.x,s[8]=vn.x,s[1]=xi.y,s[5]=zr.y,s[9]=vn.y,s[2]=xi.z,s[6]=zr.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],f=n[9],u=n[13],_=n[2],M=n[6],p=n[10],g=n[14],x=n[3],y=n[7],v=n[11],w=n[15],b=s[0],d=s[4],S=s[8],R=s[12],E=s[1],C=s[5],I=s[9],z=s[13],P=s[2],N=s[6],B=s[10],D=s[14],J=s[3],q=s[7],O=s[11],Y=s[15];return r[0]=a*b+o*E+l*P+c*J,r[4]=a*d+o*C+l*N+c*q,r[8]=a*S+o*I+l*B+c*O,r[12]=a*R+o*z+l*D+c*Y,r[1]=h*b+m*E+f*P+u*J,r[5]=h*d+m*C+f*N+u*q,r[9]=h*S+m*I+f*B+u*O,r[13]=h*R+m*z+f*D+u*Y,r[2]=_*b+M*E+p*P+g*J,r[6]=_*d+M*C+p*N+g*q,r[10]=_*S+M*I+p*B+g*O,r[14]=_*R+M*z+p*D+g*Y,r[3]=x*b+y*E+v*P+w*J,r[7]=x*d+y*C+v*N+w*q,r[11]=x*S+y*I+v*B+w*O,r[15]=x*R+y*z+v*D+w*Y,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],f=t[10],u=t[14],_=t[3],M=t[7],p=t[11],g=t[15],x=l*u-c*f,y=o*u-c*m,v=o*f-l*m,w=a*u-c*h,b=a*f-l*h,d=a*m-o*h;return e*(M*x-p*y+g*v)-n*(_*x-p*w+g*b)+s*(_*y-M*w+g*d)-r*(_*v-M*b+p*d)}determinantAffine(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],f=t[10],u=t[11],_=t[12],M=t[13],p=t[14],g=t[15],x=e*o-n*a,y=e*l-s*a,v=e*c-r*a,w=n*l-s*o,b=n*c-r*o,d=s*c-r*l,S=h*M-m*_,R=h*p-f*_,E=h*g-u*_,C=m*p-f*M,I=m*g-u*M,z=f*g-u*p,P=x*z-y*I+v*C+w*E-b*R+d*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/P;return t[0]=(o*z-l*I+c*C)*N,t[1]=(s*I-n*z-r*C)*N,t[2]=(M*d-p*b+g*w)*N,t[3]=(f*b-m*d-u*w)*N,t[4]=(l*E-a*z-c*R)*N,t[5]=(e*z-s*E+r*R)*N,t[6]=(p*v-_*d-g*y)*N,t[7]=(h*d-f*v+u*y)*N,t[8]=(a*I-o*E+c*S)*N,t[9]=(n*E-e*I-r*S)*N,t[10]=(_*b-M*v+g*x)*N,t[11]=(m*v-h*b-u*x)*N,t[12]=(o*R-a*C-l*S)*N,t[13]=(e*C-n*R+s*S)*N,t[14]=(M*y-_*w-p*x)*N,t[15]=(h*w-m*y+f*x)*N,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,f=r*c,u=r*h,_=r*m,M=a*h,p=a*m,g=o*m,x=l*c,y=l*h,v=l*m,w=n.x,b=n.y,d=n.z;return s[0]=(1-(M+g))*w,s[1]=(u+v)*w,s[2]=(_-y)*w,s[3]=0,s[4]=(u-v)*b,s[5]=(1-(f+g))*b,s[6]=(p+x)*b,s[7]=0,s[8]=(_+y)*d,s[9]=(p-x)*d,s[10]=(1-(f+M))*d,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=rs.set(s[0],s[1],s[2]).length();const o=rs.set(s[4],s[5],s[6]).length(),l=rs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);const c=1/a,h=1/o,m=1/l;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=m,Pn.elements[9]*=m,Pn.elements[10]*=m,e.setFromRotationMatrix(Pn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=On,l=!1){const c=this.elements,h=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s);let _,M;if(l)_=r/(a-r),M=a*r/(a-r);else if(o===On)_=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(o===xr)_=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=On,l=!1){const c=this.elements,h=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),u=-(n+s)/(n-s);let _,M;if(l)_=1/(a-r),M=a/(a-r);else if(o===On)_=-2/(a-r),M=-(a+r)/(a-r);else if(o===xr)_=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oa.prototype.isMatrix4=!0;let te=Oa;const rs=new H,Pn=new te,kd=new H(0,0,0),Gd=new H(1,1,1),xi=new H,zr=new H,vn=new H,Nc=new te,Uc=new Rn;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Uc.setFromEuler(this),this.setFromQuaternion(Uc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class Yl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Hd=0;const Fc=new H,as=new Rn,ei=new te,Br=new H,Xs=new H,Vd=new H,Wd=new Rn,Oc=new H(1,0,0),zc=new H(0,1,0),Bc=new H(0,0,1),kc={type:"added"},Xd={type:"removed"},os={type:"childadded",child:null},ao={type:"childremoved",child:null};class Ze extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ze.DEFAULT_UP.clone();const t=new H,e=new bn,n=new Rn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new te},normalMatrix:{value:new ie}}),this.matrix=new te,this.matrixWorld=new te,this.matrixAutoUpdate=Ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Oc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(Bc,t)}translateOnAxis(t,e){return Fc.copy(t).applyQuaternion(this.quaternion),this.position.add(Fc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Oc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(Bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Br.copy(t):Br.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ei.lookAt(Xs,Br,this.up):ei.lookAt(Br,Xs,this.up),this.quaternion.setFromRotationMatrix(ei),s&&(ei.extractRotation(s.matrixWorld),as.setFromRotationMatrix(ei),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kc),os.child=t,this.dispatchEvent(os),os.child=null):me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xd),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kc),os.child=t,this.dispatchEvent(os),os.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,Wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),f=a(t.skeletons),u=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ze.DEFAULT_UP=new H(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pe extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qd={type:"move"};class oo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const M of t.hand.values()){const p=e.getJointPose(M,n),g=this._getHandJoint(c,M);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=h.position.distanceTo(m.position),u=.02,_=.005;c.inputState.pinching&&f>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const _h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function lo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class St{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=Vl(t,1),e=oe(e,0,1),n=oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lo(a,r,t+1/3),this.g=lo(a,r,t),this.b=lo(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=_h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return pe.workingToColorSpace(nn.copy(this),t),Math.round(oe(nn.r*255,0,255))*65536+Math.round(oe(nn.g*255,0,255))*256+Math.round(oe(nn.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(nn.copy(this),e);const n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=mn){pe.workingToColorSpace(nn.copy(this),t);const e=nn.r,n=nn.g,s=nn.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vi),this.setHSL(vi.h+t,vi.s+e,vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vi),t.getHSL(kr);const n=cr(vi.h,kr.h,e),s=cr(vi.s,kr.s,e),r=cr(vi.l,kr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new St;St.NAMES=_h;class xh extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Ln=new H,ni=new H,co=new H,ii=new H,ls=new H,cs=new H,Gc=new H,uo=new H,ho=new H,fo=new H,po=new Ae,mo=new Ae,go=new Ae;class An{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ln.subVectors(t,e),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ln.subVectors(s,e),ni.subVectors(n,e),co.subVectors(t,e);const a=Ln.dot(Ln),o=Ln.dot(ni),l=Ln.dot(co),c=ni.dot(ni),h=ni.dot(co),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;const f=1/m,u=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-u-_,_,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ii)===null?!1:ii.x>=0&&ii.y>=0&&ii.x+ii.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ii.x),l.addScaledVector(a,ii.y),l.addScaledVector(o,ii.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return po.setScalar(0),mo.setScalar(0),go.setScalar(0),po.fromBufferAttribute(t,e),mo.fromBufferAttribute(t,n),go.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(po,r.x),a.addScaledVector(mo,r.y),a.addScaledVector(go,r.z),a}static isFrontFacing(t,e,n,s){return Ln.subVectors(n,e),ni.subVectors(t,e),Ln.cross(ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ln.subVectors(this.c,this.b),ni.subVectors(this.a,this.b),Ln.cross(ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return An.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ls.subVectors(s,n),cs.subVectors(r,n),uo.subVectors(t,n);const l=ls.dot(uo),c=cs.dot(uo);if(l<=0&&c<=0)return e.copy(n);ho.subVectors(t,s);const h=ls.dot(ho),m=cs.dot(ho);if(h>=0&&m<=h)return e.copy(s);const f=l*m-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(ls,a);fo.subVectors(t,r);const u=ls.dot(fo),_=cs.dot(fo);if(_>=0&&u<=_)return e.copy(r);const M=u*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(cs,o);const p=h*_-u*m;if(p<=0&&m-h>=0&&u-_>=0)return Gc.subVectors(r,s),o=(m-h)/(m-h+(u-_)),e.copy(s).addScaledVector(Gc,o);const g=1/(p+M+f);return a=M*g,o=f*g,e.copy(n).addScaledVector(ls,a).addScaledVector(cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Di{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Hr.subVectors(this.max,qs),us.subVectors(t.a,qs),hs.subVectors(t.b,qs),fs.subVectors(t.c,qs),Mi.subVectors(hs,us),Si.subVectors(fs,hs),Oi.subVectors(us,fs);let e=[0,-Mi.z,Mi.y,0,-Si.z,Si.y,0,-Oi.z,Oi.y,Mi.z,0,-Mi.x,Si.z,0,-Si.x,Oi.z,0,-Oi.x,-Mi.y,Mi.x,0,-Si.y,Si.x,0,-Oi.y,Oi.x,0];return!_o(e,us,hs,fs,Hr)||(e=[1,0,0,0,1,0,0,0,1],!_o(e,us,hs,fs,Hr))?!1:(Vr.crossVectors(Mi,Si),e=[Vr.x,Vr.y,Vr.z],_o(e,us,hs,fs,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const si=[new H,new H,new H,new H,new H,new H,new H,new H],In=new H,Gr=new Di,us=new H,hs=new H,fs=new H,Mi=new H,Si=new H,Oi=new H,qs=new H,Hr=new H,Vr=new H,zi=new H;function _o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);const o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const li=Yd();function Yd(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Zd(i){Math.abs(i)>65504&&Qt("DataUtils.toHalfFloat(): Value out of range."),i=oe(i,-65504,65504),li.floatView[0]=i;const t=li.uint32View[0],e=t>>23&511;return li.baseTable[e]+((t&8388607)>>li.shiftTable[e])}function Jd(i){const t=i>>10;return li.uint32View[0]=li.mantissaTable[li.offsetTable[t]+(i&1023)]+li.exponentTable[t],li.floatView[0]}class Hc{static toHalfFloat(t){return Zd(t)}static fromHalfFloat(t){return Jd(t)}}const Ge=new H,Wr=new xt;let Kd=0;class pn extends es{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?za(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wl(t,this.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xl(t,this.array)}}class vh extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mh extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Zt extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}}const $d=new Di,Ys=new H,xo=new H;class Lr{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):$d.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ys.subVectors(t,this.center);const e=Ys.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ys.copy(t.center).add(xo)),this.expandByPoint(Ys.copy(t.center).sub(xo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let Qd=0;const wn=new te,vo=new Ze,ds=new H,Mn=new Di,Zs=new Di,Ye=new H;class we extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qd++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Mh:vh)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ie().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return wn.makeRotationFromQuaternion(t),this.applyMatrix4(wn),this}rotateX(t){return wn.makeRotationX(t),this.applyMatrix4(wn),this}rotateY(t){return wn.makeRotationY(t),this.applyMatrix4(wn),this}rotateZ(t){return wn.makeRotationZ(t),this.applyMatrix4(wn),this}translate(t,e,n){return wn.makeTranslation(t,e,n),this.applyMatrix4(wn),this}scale(t,e,n){return wn.makeScale(t,e,n),this.applyMatrix4(wn),this}lookAt(t){return vo.lookAt(t),vo.updateMatrix(),this.applyMatrix4(vo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ye.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(Ye),Ye.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(Ye)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ye.addVectors(Mn.min,Zs.min),Mn.expandByPoint(Ye),Ye.addVectors(Mn.max,Zs.max),Mn.expandByPoint(Ye)):(Mn.expandByPoint(Zs.min),Mn.expandByPoint(Zs.max))}Mn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ye.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ye));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ye.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(t,c),Ye.add(ds)),s=Math.max(s,n.distanceToSquared(Ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new H,l[R]=new H;const h=new H,m=new H,f=new H,u=new xt,_=new xt,M=new xt,p=new H,g=new H;function x(R,E,C){c[R]=c[E]=c[C]=1,h.fromBufferAttribute(n,R),m.fromBufferAttribute(n,E),f.fromBufferAttribute(n,C),u.fromBufferAttribute(r,R),_.fromBufferAttribute(r,E),M.fromBufferAttribute(r,C),m.sub(h),f.sub(h),_.sub(u),M.sub(u);const I=1/(_.x*M.y-M.x*_.y);isFinite(I)&&(p.copy(m).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(I),g.copy(f).multiplyScalar(_.x).addScaledVector(m,-M.x).multiplyScalar(I),o[R].add(p),o[E].add(p),o[C].add(p),l[R].add(g),l[E].add(g),l[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,E=y.length;R<E;++R){const C=y[R],I=C.start,z=C.count;for(let P=I,N=I+z;P<N;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}const v=new H,w=new H,b=new H,d=new H;function S(R){b.fromBufferAttribute(s,R),d.copy(b);const E=o[R];v.copy(E),v.sub(b.multiplyScalar(b.dot(E))).normalize(),w.crossVectors(d,E);const I=w.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,E=n.count;R<E;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const s=new H,r=new H,a=new H,o=new H,l=new H,c=new H,h=new H,m=new H;if(t)for(let f=0,u=t.count;f<u;f+=3){const _=t.getX(f+0),M=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,p),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ye.fromBufferAttribute(t,e),Ye.normalize(),t.setXYZ(e,Ye.x,Ye.y,Ye.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,m=o.normalized,f=new c.constructor(l.length*h);let u=0,_=0;for(let M=0,p=l.length;M<p;M++){o.isInterleavedBufferAttribute?u=l[M]*o.data.stride+o.offset:u=l[M]*h;for(let g=0;g<h;g++)f[_++]=c[u++]}return new pn(f,h,m)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let m=0,f=c.length;m<f;m++){const u=c[m];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],m=r[c];for(let f=0,u=m.length;f<u;f++)h.push(m[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Sh{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Vc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);const n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});const e=Vc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Vc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=mi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const cn=new H;class Mr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?za(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ra("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new pn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Mr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ra("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){const e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Wl(t,this.data.array)}_normalize(t){const e=this._normalizationScale;return e!==void 0?Math.round(t*e):Xl(t,this.data.array)}}const Mo=new H,jd=new H,tp=new ie;class Xn{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Mo.subVectors(n,e).cross(jd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){const s=t.delta(Mo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||tp.getNormalMatrix(t),s=this.coplanarPoint(Mo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ep=0;class ns extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=or,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=Ku,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ld,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new xt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class yh extends ns{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ps;const Js=new H,ms=new H,gs=new H,_s=new xt,Ks=new xt,bh=new te,Xr=new H,$s=new H,qr=new H,Wc=new xt,So=new xt,Xc=new xt;class np extends Ze{constructor(t=new yh){if(super(),this.isSprite=!0,this.type="Sprite",ps===void 0){ps=new we;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sh(e,5);ps.setIndex([0,1,2,0,2,3]),ps.setAttribute("position",new Mr(n,3,0,!1)),ps.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=ps,this.material=t,this.center=new xt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ms.setFromMatrixScale(this.matrixWorld),bh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),gs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ms.multiplyScalar(-gs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Yr(Xr.set(-.5,-.5,0),gs,a,ms,s,r),Yr($s.set(.5,-.5,0),gs,a,ms,s,r),Yr(qr.set(.5,.5,0),gs,a,ms,s,r),Wc.set(0,0),So.set(1,0),Xc.set(1,1);let o=t.ray.intersectTriangle(Xr,$s,qr,!1,Js);if(o===null&&(Yr($s.set(-.5,.5,0),gs,a,ms,s,r),So.set(0,1),o=t.ray.intersectTriangle(Xr,qr,$s,!1,Js),o===null))return;const l=t.ray.origin.distanceTo(Js);l<t.near||l>t.far||e.push({distance:l,point:Js.clone(),uv:An.getInterpolation(Js,Xr,$s,qr,Wc,So,Xc,new xt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){const e=super.toJSON(t);return e.object.center=this.center.toArray(),e}}function Yr(i,t,e,n,s,r){_s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ks.x=r*_s.x-s*_s.y,Ks.y=s*_s.x+r*_s.y):Ks.copy(_s),i.copy(t),i.x+=Ks.x,i.y+=Ks.y,i.applyMatrix4(bh)}const ri=new H,yo=new H,Zr=new H,Jr=new H;class wh{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ri.copy(this.origin).addScaledVector(this.direction,e),ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yo.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),Jr.copy(this.origin).sub(yo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Zr),o=Jr.dot(this.direction),l=-Jr.dot(Zr),c=Jr.lengthSq(),h=Math.abs(1-a*a);let m,f,u,_;if(h>0)if(m=a*l-o,f=a*o-l,_=r*h,m>=0)if(f>=-_)if(f<=_){const M=1/h;m*=M,f*=M,u=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;else f<=-_?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c):f<=_?(m=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),u=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(yo).addScaledVector(Zr,f),u}intersectSphere(t,e){if(t.radius<0)return null;ri.subVectors(t.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(o=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ri)!==null}intersectTriangle(t,e,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,f=t.y-a.y,u=t.z-a.z,_=e.x-a.x,M=e.y-a.y,p=e.z-a.z,g=n.x-a.x,x=n.y-a.y,y=n.z-a.z,v=Math.abs(l),w=Math.abs(c),b=Math.abs(h);let d,S,R,E,C,I,z,P,N,B,D,J;if(v>=w&&v>=b?(R=l,I=m,N=_,J=g,l>=0?(d=c,S=h,E=f,C=u,z=M,P=p,B=x,D=y):(d=h,S=c,E=u,C=f,z=p,P=M,B=y,D=x)):w>=b?(R=c,I=f,N=M,J=x,c>=0?(d=h,S=l,E=u,C=m,z=p,P=_,B=y,D=g):(d=l,S=h,E=m,C=u,z=_,P=p,B=g,D=y)):(R=h,I=u,N=p,J=y,h>=0?(d=l,S=c,E=m,C=f,z=_,P=M,B=g,D=x):(d=c,S=l,E=f,C=m,z=M,P=_,B=x,D=g)),R===0)return null;const q=d/R,O=S/R,Y=1/R,V=E-q*I,$=C-O*I,k=z-q*N,K=P-O*N,F=B-q*J,it=D-O*J,Z=F*K-it*k,G=V*it-$*F,lt=k*$-K*V;if(s){if(Z<0||G<0||lt<0)return null}else if((Z<0||G<0||lt<0)&&(Z>0||G>0||lt>0))return null;const ft=Z+G+lt;if(ft===0)return null;const vt=Y*(Z*I+G*N+lt*J);return(ft>0?vt<0:vt>0)?null:this.at(vt/ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ba extends ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const qc=new te,Bi=new wh,Kr=new Lr,Yc=new H,$r=new H,Qr=new H,jr=new H,bo=new H,ta=new H,Zc=new H,ea=new H;class ee extends Ze{constructor(t=new we,e=new Ba){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){ta.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],m=r[l];h!==0&&(bo.fromBufferAttribute(m,t),a?ta.addScaledVector(bo,h):ta.addScaledVector(bo.sub(e),h))}e.add(ta)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(Kr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Kr,Yc)===null||Bi.origin.distanceToSquared(Yc)>(t.far-t.near)**2))&&(qc.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],g=a[p.materialIndex],x=Math.max(p.start,u.start),y=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,w=y;v<w;v+=3){const b=o.getX(v),d=o.getX(v+1),S=o.getX(v+2);s=na(this,g,t,n,c,h,m,b,d,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,u.start),M=Math.min(o.count,u.start+u.count);for(let p=_,g=M;p<g;p+=3){const x=o.getX(p),y=o.getX(p+1),v=o.getX(p+2);s=na(this,a,t,n,c,h,m,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const p=f[_],g=a[p.materialIndex],x=Math.max(p.start,u.start),y=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,w=y;v<w;v+=3){const b=v,d=v+1,S=v+2;s=na(this,g,t,n,c,h,m,b,d,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const _=Math.max(0,u.start),M=Math.min(l.count,u.start+u.count);for(let p=_,g=M;p<g;p+=3){const x=p,y=p+1,v=p+2;s=na(this,a,t,n,c,h,m,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function ip(i,t,e,n,s,r,a,o){let l;if(t.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ji,o),l===null)return null;ea.copy(o),ea.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(ea);return c<e.near||c>e.far?null:{distance:c,point:ea.clone(),object:i}}function na(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,$r),i.getVertexPosition(l,Qr),i.getVertexPosition(c,jr);const h=ip(i,t,e,n,$r,Qr,jr,Zc);if(h){const m=new H;An.getBarycoord(Zc,$r,Qr,jr,m),s&&(h.uv=An.getInterpolatedAttribute(s,o,l,c,m,new xt)),r&&(h.uv1=An.getInterpolatedAttribute(r,o,l,c,m,new xt)),a&&(h.normal=An.getInterpolatedAttribute(a,o,l,c,m,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new H,materialIndex:0};An.getNormal($r,Qr,jr,f.normal),h.face=f,h.barycoord=m}return h}class Ca extends on{constructor(t=null,e=1,n=1,s,r,a,o,l,c=$e,h=$e,m,f){super(null,a,o,l,c,h,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _l extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const xs=new te,Jc=new te,ia=[],Kc=new Di,sp=new te,Qs=new ee,js=new Lr;class kn extends ee{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _l(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sp)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),Kc.copy(t.boundingBox).applyMatrix4(xs),this.boundingBox.union(Kc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Lr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,xs),js.copy(t.boundingSphere).applyMatrix4(xs),this.boundingSphere.union(js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),t.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,xs),Jc.multiplyMatrices(n,xs),Qs.matrixWorld=Jc,Qs.raycast(t,ia);for(let a=0,o=ia.length;a<o;a++){const l=ia[a];l.instanceId=r,l.object=this,e.push(l)}ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new _l(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(s*this.count),s,this.count,_r,Fn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ki=new Lr,rp=new xt(.5,.5),sa=new H;class Sr{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=On,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],f=r[6],u=r[7],_=r[8],M=r[9],p=r[10],g=r[11],x=r[12],y=r[13],v=r[14],w=r[15];if(s[0].setComponents(c-a,u-h,g-_,w-x).normalize(),s[1].setComponents(c+a,u+h,g+_,w+x).normalize(),s[2].setComponents(c+o,u+m,g+M,w+y).normalize(),s[3].setComponents(c-o,u-m,g-M,w-y).normalize(),n)s[4].setComponents(l,f,p,v).normalize(),s[5].setComponents(c-l,u-f,g-p,w-v).normalize();else if(s[4].setComponents(c-l,u-f,g-p,w-v).normalize(),e===On)s[5].setComponents(c+l,u+f,g+p,w+v).normalize();else if(e===xr)s[5].setComponents(l,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){ki.center.set(0,0,0);const e=rp.distanceTo(t.center);return ki.radius=.7071067811865476+e,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(sa.x=s.normal.x>0?t.max.x:t.min.x,sa.y=s.normal.y>0?t.max.y:t.min.y,sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const $c=new te;class Zl{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(t){const e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){const r=e[s];$c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Sr),n[s].setFromProjectionMatrix($c,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){const e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Sr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new Zl().copy(this)}}class Eh extends on{constructor(t=[],e=Is,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Jl extends on{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ns extends on{constructor(t,e,n=Kn,s,r,a,o=$e,l=$e,c,h=Pi,m=1){if(h!==Pi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:m};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ql(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class Th extends Ns{constructor(t,e=Kn,n=Is,s,r,a=$e,o=$e,l,c=Pi){const h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Ah extends on{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Gs extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],m=[];let f=0,u=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(m,2));function _(M,p,g,x,y,v,w,b,d,S,R){const E=v/d,C=w/S,I=v/2,z=w/2,P=b/2,N=d+1,B=S+1;let D=0,J=0;const q=new H;for(let O=0;O<B;O++){const Y=O*C-z;for(let V=0;V<N;V++){const $=V*E-I;q[M]=$*x,q[p]=Y*y,q[g]=P,c.push(q.x,q.y,q.z),q[M]=0,q[p]=0,q[g]=b>0?1:-1,h.push(q.x,q.y,q.z),m.push(V/d),m.push(1-O/S),D+=1}}for(let O=0;O<S;O++)for(let Y=0;Y<d;Y++){const V=f+Y+N*O,$=f+Y+N*(O+1),k=f+(Y+1)+N*(O+1),K=f+(Y+1)+N*O;l.push(V,$,K),l.push($,k,K),J+=6}o.addGroup(u,J,R),u+=J,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class $i extends we{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=e/2,m=Math.PI/2*t,f=e,u=2*m+f,_=n*2+r,M=s+1,p=new H,g=new H;for(let x=0;x<=_;x++){let y=0,v=0,w=0,b=0;if(x<=n){const R=x/n,E=R*Math.PI/2;v=-h-t*Math.cos(E),w=t*Math.sin(E),b=-t*Math.cos(E),y=R*m}else if(x<=n+r){const R=(x-n)/r;v=-h+R*e,w=t,b=0,y=m+R*f}else{const R=(x-n-r)/n,E=R*Math.PI/2;v=h+t*Math.sin(E),w=t*Math.cos(E),b=t*Math.sin(E),y=m+f+R*m}const d=Math.max(0,Math.min(1,y/u));let S=0;x===0?S=.5/s:x===_&&(S=-.5/s);for(let R=0;R<=s;R++){const E=R/s,C=E*Math.PI*2,I=Math.sin(C),z=Math.cos(C);g.x=-w*z,g.y=v,g.z=w*I,o.push(g.x,g.y,g.z),p.set(-w*z,b,w*I),p.normalize(),l.push(p.x,p.y,p.z),c.push(E+S,d)}if(x>0){const R=(x-1)*M;for(let E=0;E<s;E++){const C=R+E,I=R+E+1,z=x*M+E,P=x*M+E+1;a.push(C,I,z),a.push(I,P,z)}}}this.setIndex(a),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(l,3)),this.setAttribute("uv",new Zt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Us extends we{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new H,h=new xt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=e;m++,f+=3){const u=n+m/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("normal",new Zt(o,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Be extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],m=[],f=[],u=[];let _=0;const M=[],p=n/2;let g=0;x(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(u,2));function x(){const v=new H,w=new H;let b=0;const d=(e-t)/n;for(let S=0;S<=r;S++){const R=[],E=S/r,C=E*(e-t)+t;for(let I=0;I<=s;I++){const z=I/s,P=z*l+o,N=Math.sin(P),B=Math.cos(P);w.x=C*N,w.y=-E*n+p,w.z=C*B,m.push(w.x,w.y,w.z),v.set(N,d,B).normalize(),f.push(v.x,v.y,v.z),u.push(z,1-E),R.push(_++)}M.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){const E=M[R][S],C=M[R+1][S],I=M[R+1][S+1],z=M[R][S+1];(t>0||R!==0)&&(h.push(E,C,z),b+=3),(e>0||R!==r-1)&&(h.push(C,I,z),b+=3)}c.addGroup(g,b,0),g+=b}function y(v){const w=_,b=new xt,d=new H;let S=0;const R=v===!0?t:e,E=v===!0?1:-1;for(let I=1;I<=s;I++)m.push(0,p*E,0),f.push(0,E,0),u.push(.5,.5),_++;const C=_;for(let I=0;I<=s;I++){const P=I/s*l+o,N=Math.cos(P),B=Math.sin(P);d.x=R*B,d.y=p*E,d.z=R*N,m.push(d.x,d.y,d.z),f.push(0,E,0),b.x=N*.5+.5,b.y=B*.5*E+.5,u.push(b.x,b.y),_++}for(let I=0;I<s;I++){const z=w+I,P=C+I;v===!0?h.push(P,P+1,z):h.push(P+1,P,z),S+=3}c.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Be(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ka extends Be{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ka(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kl extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const y=new H,v=new H,w=new H;for(let b=0;b<e.length;b+=3)u(e[b+0],y),u(e[b+1],v),u(e[b+2],w),l(y,v,w,x)}function l(x,y,v,w){const b=w+1,d=[];for(let S=0;S<=b;S++){d[S]=[];const R=x.clone().lerp(v,S/b),E=y.clone().lerp(v,S/b),C=b-S;for(let I=0;I<=C;I++)I===0&&S===b?d[S][I]=R:d[S][I]=R.clone().lerp(E,I/C)}for(let S=0;S<b;S++)for(let R=0;R<2*(b-S)-1;R++){const E=Math.floor(R/2);R%2===0?(f(d[S][E+1]),f(d[S+1][E]),f(d[S][E])):(f(d[S][E+1]),f(d[S+1][E+1]),f(d[S+1][E]))}}function c(x){const y=new H;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const x=new H;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=p(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;a.push(v,1-w)}_(),m()}function m(){for(let x=0;x<a.length;x+=6){const y=a[x+0],v=a[x+2],w=a[x+4],b=Math.max(y,v,w),d=Math.min(y,v,w);b>.9&&d<.1&&(y<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function u(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function _(){const x=new H,y=new H,v=new H,w=new H,b=new xt,d=new xt,S=new xt;for(let R=0,E=0;R<r.length;R+=9,E+=6){x.set(r[R+0],r[R+1],r[R+2]),y.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),b.set(a[E+0],a[E+1]),d.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),w.copy(x).add(y).add(v).divideScalar(3);const C=p(w);M(b,E+0,x,C),M(d,E+2,y,C),M(S,E+4,v,C)}}function M(x,y,v,w){w<0&&x.x===1&&(a[y]=x.x-1),v.x===0&&v.z===0&&(a[y]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kl(t.vertices,t.indices,t.radius,t.detail)}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,u=(a-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new xt:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new H,s=[],r=[],a=[],o=new H,l=new te;for(let u=0;u<=t;u++){const _=u/t;s[u]=this.getTangentAt(_,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(oe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,_))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(oe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],u*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class $l extends jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new xt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*m+this.aX,c=f*m+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ap extends $l{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ql(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,m){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+m)+(l-o)/m;f*=h,u*=h,s(a,o,f,u)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Qc=new H,jc=new H,wo=new Ql,Eo=new Ql,To=new Ql;class Ir extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(jc.subVectors(s[0],s[1]).add(s[0]),c=jc);const m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Qc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Qc),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(m),u),M=Math.pow(m.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(h),u);M<1e-4&&(M=1),_<1e-4&&(_=M),p<1e-4&&(p=M),wo.initNonuniformCatmullRom(c.x,m.x,f.x,h.x,_,M,p),Eo.initNonuniformCatmullRom(c.y,m.y,f.y,h.y,_,M,p),To.initNonuniformCatmullRom(c.z,m.z,f.z,h.z,_,M,p)}else this.curveType==="catmullrom"&&(wo.initCatmullRom(c.x,m.x,f.x,h.x,this.tension),Eo.initCatmullRom(c.y,m.y,f.y,h.y,this.tension),To.initCatmullRom(c.z,m.z,f.z,h.z,this.tension));return n.set(wo.calc(l),Eo.calc(l),To.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function tu(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function op(i,t){const e=1-i;return e*e*t}function lp(i,t){return 2*(1-i)*i*t}function cp(i,t){return i*i*t}function ur(i,t,e,n){return op(i,t)+lp(i,e)+cp(i,n)}function up(i,t){const e=1-i;return e*e*e*t}function hp(i,t){const e=1-i;return 3*e*e*i*t}function fp(i,t){return 3*(1-i)*i*i*t}function dp(i,t){return i*i*i*t}function hr(i,t,e,n,s){return up(i,t)+hp(i,e)+fp(i,n)+dp(i,s)}class Rh extends jn{constructor(t=new xt,e=new xt,n=new xt,s=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pp extends jn{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(hr(t,s.x,r.x,a.x,o.x),hr(t,s.y,r.y,a.y,o.y),hr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ch extends jn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mp extends jn{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ph extends jn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,s.x,r.x,a.x),ur(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yr extends jn{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ur(t,s.x,r.x,a.x),ur(t,s.y,r.y,a.y),ur(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lh extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(tu(o,l.x,c.x,h.x,m.x),tu(o,l.y,c.y,h.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new xt().fromArray(s))}return this}}var Pa=Object.freeze({__proto__:null,ArcCurve:ap,CatmullRomCurve3:Ir,CubicBezierCurve:Rh,CubicBezierCurve3:pp,EllipseCurve:$l,LineCurve:Ch,LineCurve3:mp,QuadraticBezierCurve:Ph,QuadraticBezierCurve3:yr,SplineCurve:Lh});class gp extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Pa[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class eu extends gp{constructor(t){super(),this.type="Path",this.currentPoint=new xt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ch(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ph(this.currentPoint.clone(),new xt(t,e),new xt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Rh(this.currentPoint.clone(),new xt(t,e),new xt(n,s),new xt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Lh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new $l(t,e,n,s,r,a,o,l);if(this.curves.length>0){const m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ga extends eu{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new eu().fromJSON(s))}return this}}function _p(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Ih(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=yp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,m=l;for(let f=e;f<s;f+=e){const u=i[f],_=i[f+1];u<o&&(o=u),_<l&&(l=_),u>h&&(h=u),_>m&&(m=_)}c=Math.max(h-o,m-l),c=c!==0?32767/c:0}return br(r,a,e,o,l,c,0),a}function Ih(i,t,e,n,s){let r;if(s===Dp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=nu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=nu(a/n|0,i[a],i[a+1],r);return r&&Fs(r,r.next)&&(Er(r),r=r.next),r}function Qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Fs(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function br(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Ap(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?vp(i,n,s,r):xp(i)){t.push(l.i,i.i,c.i),Er(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Mp(Qi(i),t),br(i,t,e,n,s,r,2)):a===2&&Sp(i,t,e,n,s,r):br(Qi(i),t,e,n,s,r,1);break}}}function xp(i){const t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),m=Math.min(o,l,c),f=Math.max(s,r,a),u=Math.max(o,l,c);let _=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=m&&_.y<=u&&ir(s,o,r,l,a,c,_.x,_.y)&&Ue(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function vp(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,m=r.y,f=a.y,u=Math.min(o,l,c),_=Math.min(h,m,f),M=Math.max(o,l,c),p=Math.max(h,m,f),g=xl(u,_,t,e,n),x=xl(M,p,t,e,n);let y=i.prevZ,v=i.nextZ;for(;y&&y.z>=g&&v&&v.z<=x;){if(y.x>=u&&y.x<=M&&y.y>=_&&y.y<=p&&y!==s&&y!==a&&ir(o,h,l,m,c,f,y.x,y.y)&&Ue(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=u&&v.x<=M&&v.y>=_&&v.y<=p&&v!==s&&v!==a&&ir(o,h,l,m,c,f,v.x,v.y)&&Ue(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=g;){if(y.x>=u&&y.x<=M&&y.y>=_&&y.y<=p&&y!==s&&y!==a&&ir(o,h,l,m,c,f,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=x;){if(v.x>=u&&v.x<=M&&v.y>=_&&v.y<=p&&v!==s&&v!==a&&ir(o,h,l,m,c,f,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Mp(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Fs(n,s)&&Nh(n,e,e.next,s)&&wr(n,s)&&wr(s,n)&&(t.push(n.i,e.i,s.i),Er(e),Er(e.next),e=i=s),e=e.next}while(e!==i);return Qi(e)}function Sp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pp(a,o)){let l=Uh(a,o);a=Qi(a,a.next),l=Qi(l,l.next),br(a,t,e,n,s,r,0),br(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yp(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ih(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Cp(c))}s.sort(bp);for(let r=0;r<s.length;r++)e=wp(s[r],e);return e}function bp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function wp(i,t){const e=Ep(i,t);if(!e)return t;const n=Uh(e,i);return Qi(n,n.next),Qi(e,e.next)}function Ep(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Fs(i,e))return e;do{if(Fs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Dh(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const m=Math.abs(s-e.y)/(n-e.x);wr(e,i)&&(m<h||m===h&&(e.x>a.x||e.x===a.x&&Tp(a,e)))&&(a=e,h=m)}e=e.next}while(e!==o);return a}function Tp(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function Ap(i,t,e,n){let s=i;do s.z===0&&(s.z=xl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Rp(s)}function Rp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function xl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Cp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Dh(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ir(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Dh(i,t,e,n,s,r,a,o)}function Pp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lp(i,t)&&(wr(i,t)&&wr(t,i)&&Ip(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Fs(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Fs(i,t){return i.x===t.x&&i.y===t.y}function Nh(i,t,e,n){const s=aa(Ue(i,t,e)),r=aa(Ue(i,t,n)),a=aa(Ue(e,n,i)),o=aa(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&ra(i,e,t)||r===0&&ra(i,n,t)||a===0&&ra(e,i,n)||o===0&&ra(e,t,n))}function ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function Lp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function wr(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function Ip(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Uh(i,t){const e=vl(i.i,i.x,i.y),n=vl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function nu(i,t,e,n){const s=vl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Dp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Np{static triangulate(t,e,n=2){return _p(t,e,n)}}class Ts{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ts.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];iu(t),su(n,t);let a=t.length;e.forEach(iu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,su(n,e[l]);const o=Np.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function iu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function su(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Dr extends we{constructor(t=new Ga([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:u-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Up;let y,v=!1,w,b,d,S;if(g){y=g.getSpacedPoints(h),v=!0,f=!1;const nt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,nt),b=new H,d=new H,S=new H}f||(p=0,u=0,_=0,M=0);const R=o.extractPoints(c);let E=R.shape;const C=R.holes;if(!Ts.isClockWise(E)){E=E.reverse();for(let nt=0,Q=C.length;nt<Q;nt++){const st=C[nt];Ts.isClockWise(st)&&(C[nt]=st.reverse())}}function z(nt){const st=10000000000000001e-36;let pt=nt[0];for(let at=1;at<=nt.length;at++){const Nt=at%nt.length,Bt=nt[Nt],se=Bt.x-pt.x,ne=Bt.y-pt.y,he=se*se+ne*ne,W=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(pt.x),Math.abs(pt.y)),Et=st*W*W;if(he<=Et){nt.splice(Nt,1),at--;continue}pt=Bt}}z(E),C.forEach(z);const P=C.length,N=E;for(let nt=0;nt<P;nt++){const Q=C[nt];E=E.concat(Q)}function B(nt,Q,st){return Q||me("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(Q,st)}const D=E.length;function J(nt,Q,st){let pt,at,Nt;const Bt=nt.x-Q.x,se=nt.y-Q.y,ne=st.x-nt.x,he=st.y-nt.y,W=Bt*Bt+se*se,Et=Bt*he-se*ne;if(Math.abs(Et)>Number.EPSILON){const Tt=Math.sqrt(W),Xt=Math.sqrt(ne*ne+he*he),_t=Q.x-se/Tt,ve=Q.y+Bt/Tt,qt=st.x-he/Xt,Kt=st.y+ne/Xt,L=((qt-_t)*he-(Kt-ve)*ne)/(Bt*he-se*ne);pt=_t+Bt*L-nt.x,at=ve+se*L-nt.y;const T=pt*pt+at*at;if(T<=2)return new xt(pt,at);Nt=Math.sqrt(T/2)}else{let Tt=!1;Bt>Number.EPSILON?ne>Number.EPSILON&&(Tt=!0):Bt<-Number.EPSILON?ne<-Number.EPSILON&&(Tt=!0):Math.sign(se)===Math.sign(he)&&(Tt=!0),Tt?(pt=-se,at=Bt,Nt=Math.sqrt(W)):(pt=Bt,at=se,Nt=Math.sqrt(W/2))}return new xt(pt/Nt,at/Nt)}const q=[];for(let nt=0,Q=N.length,st=Q-1,pt=nt+1;nt<Q;nt++,st++,pt++)st===Q&&(st=0),pt===Q&&(pt=0),q[nt]=J(N[nt],N[st],N[pt]);const O=[];let Y,V=q.concat();for(let nt=0,Q=P;nt<Q;nt++){const st=C[nt];Y=[];for(let pt=0,at=st.length,Nt=at-1,Bt=pt+1;pt<at;pt++,Nt++,Bt++)Nt===at&&(Nt=0),Bt===at&&(Bt=0),Y[pt]=J(st[pt],st[Nt],st[Bt]);O.push(Y),V=V.concat(Y)}let $;if(p===0)$=Ts.triangulateShape(N,C);else{const nt=[],Q=[];for(let st=0;st<p;st++){const pt=st/p,at=u*Math.cos(pt*Math.PI/2),Nt=_*Math.sin(pt*Math.PI/2)+M;for(let Bt=0,se=N.length;Bt<se;Bt++){const ne=B(N[Bt],q[Bt],Nt);G(ne.x,ne.y,-at),pt===0&&nt.push(ne)}for(let Bt=0,se=P;Bt<se;Bt++){const ne=C[Bt];Y=O[Bt];const he=[];for(let W=0,Et=ne.length;W<Et;W++){const Tt=B(ne[W],Y[W],Nt);G(Tt.x,Tt.y,-at),pt===0&&he.push(Tt)}pt===0&&Q.push(he)}}$=Ts.triangulateShape(nt,Q)}const k=$.length,K=_+M;for(let nt=0;nt<D;nt++){const Q=f?B(E[nt],V[nt],K):E[nt];v?(d.copy(w.normals[0]).multiplyScalar(Q.x),b.copy(w.binormals[0]).multiplyScalar(Q.y),S.copy(y[0]).add(d).add(b),G(S.x,S.y,S.z)):G(Q.x,Q.y,0)}for(let nt=1;nt<=h;nt++)for(let Q=0;Q<D;Q++){const st=f?B(E[Q],V[Q],K):E[Q];v?(d.copy(w.normals[nt]).multiplyScalar(st.x),b.copy(w.binormals[nt]).multiplyScalar(st.y),S.copy(y[nt]).add(d).add(b),G(S.x,S.y,S.z)):G(st.x,st.y,m/h*nt)}for(let nt=p-1;nt>=0;nt--){const Q=nt/p,st=u*Math.cos(Q*Math.PI/2),pt=_*Math.sin(Q*Math.PI/2)+M;for(let at=0,Nt=N.length;at<Nt;at++){const Bt=B(N[at],q[at],pt);G(Bt.x,Bt.y,m+st)}for(let at=0,Nt=C.length;at<Nt;at++){const Bt=C[at];Y=O[at];for(let se=0,ne=Bt.length;se<ne;se++){const he=B(Bt[se],Y[se],pt);v?G(he.x,he.y+y[h-1].y,y[h-1].x+st):G(he.x,he.y,m+st)}}}F(),it();function F(){const nt=s.length/3;if(f){let Q=0,st=D*Q;for(let pt=0;pt<k;pt++){const at=$[pt];lt(at[2]+st,at[1]+st,at[0]+st)}Q=h+p*2,st=D*Q;for(let pt=0;pt<k;pt++){const at=$[pt];lt(at[0]+st,at[1]+st,at[2]+st)}}else{for(let Q=0;Q<k;Q++){const st=$[Q];lt(st[2],st[1],st[0])}for(let Q=0;Q<k;Q++){const st=$[Q];lt(st[0]+D*h,st[1]+D*h,st[2]+D*h)}}n.addGroup(nt,s.length/3-nt,0)}function it(){const nt=s.length/3;let Q=0;Z(N,Q),Q+=N.length;for(let st=0,pt=C.length;st<pt;st++){const at=C[st];Z(at,Q),Q+=at.length}n.addGroup(nt,s.length/3-nt,1)}function Z(nt,Q){let st=nt.length;for(;--st>=0;){const pt=st;let at=st-1;at<0&&(at=nt.length-1);for(let Nt=0,Bt=h+p*2;Nt<Bt;Nt++){const se=D*Nt,ne=D*(Nt+1),he=Q+pt+se,W=Q+at+se,Et=Q+at+ne,Tt=Q+pt+ne;ft(he,W,Et,Tt)}}}function G(nt,Q,st){l.push(nt),l.push(Q),l.push(st)}function lt(nt,Q,st){vt(nt),vt(Q),vt(st);const pt=s.length/3,at=x.generateTopUV(n,s,pt-3,pt-2,pt-1);gt(at[0]),gt(at[1]),gt(at[2])}function ft(nt,Q,st,pt){vt(nt),vt(Q),vt(pt),vt(Q),vt(st),vt(pt);const at=s.length/3,Nt=x.generateSideWallUV(n,s,at-6,at-3,at-2,at-1);gt(Nt[0]),gt(Nt[1]),gt(Nt[3]),gt(Nt[1]),gt(Nt[2]),gt(Nt[3])}function vt(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function gt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Fp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Pa[s.type]().fromJSON(s)),new Dr(n,t.options)}}const Up={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new xt(r,a),new xt(o,l),new xt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],m=t[n*3+2],f=t[s*3],u=t[s*3+1],_=t[s*3+2],M=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new xt(a,1-l),new xt(c,1-m),new xt(f,1-_),new xt(M,1-g)]:[new xt(o,1-l),new xt(h,1-m),new xt(u,1-_),new xt(p,1-g)]}};function Fp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Tr extends Kl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tr(t.radius,t.detail)}}class Ha extends we{constructor(t=[new xt(0,-.5),new xt(.5,0),new xt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,m=new H,f=new xt,u=new H,_=new H,M=new H;let p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,M.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,_.copy(u),u.x+=M.x,u.y+=M.y,u.z+=M.z,u.normalize(),l.push(u.x,u.y,u.z),M.copy(_)}for(let x=0;x<=e;x++){const y=n+x*h*s,v=Math.sin(y),w=Math.cos(y);for(let b=0;b<=t.length-1;b++){m.x=t[b].x*v,m.y=t[b].y,m.z=t[b].x*w,a.push(m.x,m.y,m.z),f.x=x/e,f.y=b/(t.length-1),o.push(f.x,f.y);const d=l[3*b+0]*v,S=l[3*b+1],R=l[3*b+0]*w;c.push(d,S,R)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const v=y+x*t.length,w=v,b=v+t.length,d=v+t.length+1,S=v+1;r.push(w,b,S),r.push(d,S,b)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(o,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ha(t.points,t.segments,t.phiStart,t.phiLength)}}class $n extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,f=e/l,u=[],_=[],M=[],p=[];for(let g=0;g<h;g++){const x=g*f-a;for(let y=0;y<c;y++){const v=y*m-r;_.push(v,-x,0),M.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){const y=x+c*g,v=x+c*(g+1),w=x+1+c*(g+1),b=x+1+c*g;u.push(y,v,b),u.push(v,w,b)}this.setIndex(u),this.setAttribute("position",new Zt(_,3)),this.setAttribute("normal",new Zt(M,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $n(t.width,t.height,t.widthSegments,t.heightSegments)}}class Oe extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],m=new H,f=new H,u=[],_=[],M=[],p=[];for(let g=0;g<=n;g++){const x=[],y=g/n,v=a+y*o,w=t*Math.cos(v),b=Math.sqrt(t*t-w*w);let d=0;g===0&&a===0?d=.5/e:g===n&&l===Math.PI&&(d=-.5/e);for(let S=0;S<=e;S++){const R=S/e,E=s+R*r;m.x=-b*Math.cos(E),m.y=w,m.z=b*Math.sin(E),_.push(m.x,m.y,m.z),f.copy(m).normalize(),M.push(f.x,f.y,f.z),p.push(R+d,1-y),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const y=h[g][x+1],v=h[g][x],w=h[g+1][x],b=h[g+1][x+1];(g!==0||a>0)&&u.push(y,v,b),(g!==n-1||l<Math.PI)&&u.push(v,w,b)}this.setIndex(u),this.setAttribute("position",new Zt(_,3)),this.setAttribute("normal",new Zt(M,3)),this.setAttribute("uv",new Zt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Oe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fn extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],h=[],m=[],f=new H,u=new H,_=new H;for(let M=0;M<=n;M++){const p=a+M/n*o;for(let g=0;g<=s;g++){const x=g/s*r;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),f.x=t*Math.cos(x),f.y=t*Math.sin(x),_.subVectors(u,f).normalize(),h.push(_.x,_.y,_.z),m.push(g/s),m.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){const g=(s+1)*M+p-1,x=(s+1)*(M-1)+p-1,y=(s+1)*(M-1)+p,v=(s+1)*M+p;l.push(g,x,v),l.push(x,y,v)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}class ji extends we{constructor(t=new yr(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new H,l=new H,c=new xt;let h=new H;const m=[],f=[],u=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(u,2));function M(){for(let y=0;y<e;y++)p(y);p(r===!1?e:0),x(),g()}function p(y){h=t.getPointAt(y/e,h);const v=a.normals[y],w=a.binormals[y];for(let b=0;b<=s;b++){const d=b/s*Math.PI*2,S=Math.sin(d),R=-Math.cos(d);l.x=R*v.x+S*w.x,l.y=R*v.y+S*w.y,l.z=R*v.z+S*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,m.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){const w=(s+1)*(y-1)+(v-1),b=(s+1)*y+(v-1),d=(s+1)*y+v,S=(s+1)*(y-1)+v;_.push(w,b,S),_.push(b,d,S)}}function x(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ji(new Pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}function Os(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];if(ru(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ru(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){const t={};for(let e=0;e<i.length;e++){const n=Os(i[e]);for(const s in n)t[s]=n[s]}return t}function ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Op(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}const Oh={clone:Os,merge:un};var zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Bp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Os(t.uniforms),this.uniformsGroups=Op(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(const n in t.uniforms){const s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new St().setHex(s.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[n].value=new te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class kp extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class le extends ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zs extends le{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new xt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ps('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class _n extends ns{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wa,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zh extends ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Gp extends ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Bh extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Hp extends Bh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){const e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}const Ao=new te,au=new H,ou=new H;class Vp{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera;au.setFromMatrixPosition(t.matrixWorld),e.position.copy(au),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ao.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ao,t.coordinateSystem,t.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ao)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const oa=new H,la=new Rn,Hn=new H;class kh extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new te,this.projectionMatrix=new te,this.projectionMatrixInverse=new te,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(oa,la,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(oa,la,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(oa,la,Hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yi=new H,lu=new xt,cu=new xt;class Un extends kh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Gh extends kh{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Wp extends Vp{constructor(){super(new Gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Xp extends Bh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Wp}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}class qp extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}const vs=-90,Ms=1;class Ml extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Un(vs,Ms,t,e);s.layers=this.layers,this.add(s);const r=new Un(vs,Ms,t,e);r.layers=this.layers,this.add(r);const a=new Un(vs,Ms,t,e);a.layers=this.layers,this.add(a);const o=new Un(vs,Ms,t,e);o.layers=this.layers,this.add(o);const l=new Un(vs,Ms,t,e);l.layers=this.layers,this.add(l);const c=new Un(vs,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===On)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=M,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,f,u),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Yp extends Un{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}class Zp extends Sh{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}const uu=new te;class Jp{constructor(t,e,n=0,s=1/0){this.ray=new wh(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Yl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return uu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uu),this}intersectObject(t,e=!0,n=[]){return Sl(t,this,n,e),n.sort(hu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sl(t[s],this,n,e);return n.sort(hu),n}}function hu(i,t){return i.distance-t.distance}function Sl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Sl(r[a],t,e,!0)}}function fu(i,t,e,n){const s=Kp(n);switch(e){case lh:return i*t;case _r:return i*t/s.components*s.byteLength;case kl:return i*t/s.components*s.byteLength;case Ki:return i*t*2/s.components*s.byteLength;case Gl:return i*t*2/s.components*s.byteLength;case ch:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Hl:return i*t*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ga:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Go:case Vo:return Math.max(i,16)*Math.max(t,8)/4;case ko:case Ho:return Math.max(i,8)*Math.max(t,8)/2;case Wo:case Xo:case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case ya:case Jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ul:case hl:case fl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dl:case pl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ba:case ml:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kp(i){switch(i){case Sn:case sh:return{byteLength:1,components:1};case gr:case rh:case yn:return{byteLength:2,components:1};case zl:case Bl:return{byteLength:2,components:4};case Kn:case Ol:case Fn:return{byteLength:4,components:1};case ah:case oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nl}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nl);function Hh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $p(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,m=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){const h=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,h);else{m.sort((u,_)=>u.start-_.start);let f=0;for(let u=1;u<m.length;u++){const _=m[f],M=m[u];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,m[f]=M)}m.length=f+1;for(let u=0,_=m.length;u<_;u++){const M=m[u];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,r0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,o0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,c0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,h0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,f0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,S0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,y0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,w0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,A0="gl_FragColor = linearToOutputTexel( gl_FragColor );",R0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,P0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,I0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,N0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,U0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,B0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,k0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,H0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,V0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,W0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,J0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,K0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,om=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ym=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Nm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Fm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Om=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ig=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,sg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,ag=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,gg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_g=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,xg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,yg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Tg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ag=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ue={alphahash_fragment:Qp,alphahash_pars_fragment:jp,alphamap_fragment:t0,alphamap_pars_fragment:e0,alphatest_fragment:n0,alphatest_pars_fragment:i0,aomap_fragment:s0,aomap_pars_fragment:r0,batching_pars_vertex:a0,batching_vertex:o0,begin_vertex:l0,beginnormal_vertex:c0,bsdfs:u0,iridescence_fragment:h0,bumpmap_pars_fragment:f0,clipping_planes_fragment:d0,clipping_planes_pars_fragment:p0,clipping_planes_pars_vertex:m0,clipping_planes_vertex:g0,color_fragment:_0,color_pars_fragment:x0,color_pars_vertex:v0,color_vertex:M0,common:S0,defaultnormal_vertex:y0,displacementmap_pars_vertex:b0,displacementmap_vertex:w0,emissivemap_fragment:E0,emissivemap_pars_fragment:T0,colorspace_fragment:A0,colorspace_pars_fragment:R0,envmap_fragment:C0,envmap_common_pars_fragment:P0,envmap_pars_fragment:L0,envmap_pars_vertex:I0,envmap_physical_pars_fragment:V0,envmap_vertex:D0,fog_vertex:N0,fog_pars_vertex:U0,fog_fragment:F0,fog_pars_fragment:O0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:B0,lights_lambert_fragment:k0,lights_lambert_pars_fragment:G0,lights_pars_begin:H0,lights_toon_fragment:W0,lights_toon_pars_fragment:X0,lights_phong_fragment:q0,lights_phong_pars_fragment:Y0,lights_physical_fragment:Z0,lights_physical_pars_fragment:J0,lights_fragment_begin:K0,lights_fragment_maps:$0,lights_fragment_end:Q0,lightprobes_pars_fragment:j0,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:am,map_particle_pars_fragment:om,metalnessmap_fragment:lm,metalnessmap_pars_fragment:cm,morphinstance_vertex:um,morphcolor_vertex:hm,morphnormal_vertex:fm,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:_m,normal_pars_vertex:xm,normal_vertex:vm,normalmap_pars_fragment:Mm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:ym,clearcoat_pars_fragment:bm,iridescence_pars_fragment:wm,opaque_fragment:Em,packing:Tm,premultiplied_alpha_fragment:Am,project_vertex:Rm,dithering_fragment:Cm,dithering_pars_fragment:Pm,roughnessmap_fragment:Lm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Nm,shadowmap_vertex:Um,shadowmask_pars_fragment:Fm,skinbase_vertex:Om,skinning_pars_vertex:zm,skinning_vertex:Bm,skinnormal_vertex:km,specularmap_fragment:Gm,specularmap_pars_fragment:Hm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:Ym,uv_pars_vertex:Zm,uv_vertex:Jm,worldpos_vertex:Km,background_vert:$m,background_frag:Qm,backgroundCube_vert:jm,backgroundCube_frag:tg,cube_vert:eg,cube_frag:ng,depth_vert:ig,depth_frag:sg,distance_vert:rg,distance_frag:ag,equirect_vert:og,equirect_frag:lg,linedashed_vert:cg,linedashed_frag:ug,meshbasic_vert:hg,meshbasic_frag:fg,meshlambert_vert:dg,meshlambert_frag:pg,meshmatcap_vert:mg,meshmatcap_frag:gg,meshnormal_vert:_g,meshnormal_frag:xg,meshphong_vert:vg,meshphong_frag:Mg,meshphysical_vert:Sg,meshphysical_frag:yg,meshtoon_vert:bg,meshtoon_frag:wg,points_vert:Eg,points_frag:Tg,shadow_vert:Ag,shadow_frag:Rg,sprite_vert:Cg,sprite_frag:Pg},Ft={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},qn={basic:{uniforms:un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:un([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:un([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new St(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:un([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:un([Ft.points,Ft.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:un([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:un([Ft.common,Ft.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:un([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:un([Ft.sprite,Ft.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:un([Ft.common,Ft.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:un([Ft.lights,Ft.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};qn.physical={uniforms:un([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const ca={r:0,b:0,g:0},Lg=new te,Vh=new ie;Vh.set(-1,0,0,0,1,0,0,0,1);function Ig(i,t,e,n,s,r){const a=new St(0);let o=s===!0?0:1,l,c,h=null,m=0,f=null;function u(x){let y=x.isScene===!0?x.background:null;if(y&&y.isTexture){const v=x.backgroundBlurriness>0;y=t.get(y,v)}return y}function _(x){let y=!1;const v=u(x);v===null?p(a,o):v&&v.isColor&&(p(v,1),y=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(x,y){const v=u(y);v&&v.isCubeTexture?(c===void 0&&(c=new ee(new Gs(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Os(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,d){this.matrixWorld.copyPosition(d.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(y.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vh),c.material.toneMapped=pe.getTransfer(v.colorSpace)!==Se,(h!==v||m!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,m=v.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ee(new $n(2,2),new Qn({name:"BackgroundMaterial",uniforms:Os(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=pe.getTransfer(v.colorSpace)!==Se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||m!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,m=v.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(ca,Fh(i)),e.buffers.color.setClear(ca.r,ca.g,ca.b,y,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),o=y,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:_,addToRenderList:M,dispose:g}}function Dg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(C,I,z,P,N){let B=!1;const D=m(C,P,z,I);r!==D&&(r=D,c(r.object)),B=u(C,P,z,N),B&&_(C,P,z,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,v(C,I,z,P),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function m(C,I,z,P){const N=P.wireframe===!0;let B=n[I.id];B===void 0&&(B={},n[I.id]=B);const D=C.isInstancedMesh===!0?C.id:0;let J=B[D];J===void 0&&(J={},B[D]=J);let q=J[z.id];q===void 0&&(q={},J[z.id]=q);let O=q[N];return O===void 0&&(O=f(l()),q[N]=O),O}function f(C){const I=[],z=[],P=[];for(let N=0;N<e;N++)I[N]=0,z[N]=0,P[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:z,attributeDivisors:P,object:C,attributes:{},index:null}}function u(C,I,z,P){const N=r.attributes,B=I.attributes;let D=0;const J=z.getAttributes();for(const q in J)if(J[q].location>=0){const Y=N[q];let V=B[q];if(V===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(V=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(V=C.instanceColor)),Y===void 0||Y.attribute!==V||V&&Y.data!==V.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function _(C,I,z,P){const N={},B=I.attributes;let D=0;const J=z.getAttributes();for(const q in J)if(J[q].location>=0){let Y=B[q];Y===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Y=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Y=C.instanceColor));const V={};V.attribute=Y,Y&&Y.data&&(V.data=Y.data),N[q]=V,D++}r.attributes=N,r.attributesNum=D,r.index=P}function M(){const C=r.newAttributes;for(let I=0,z=C.length;I<z;I++)C[I]=0}function p(C){g(C,0)}function g(C,I){const z=r.newAttributes,P=r.enabledAttributes,N=r.attributeDivisors;z[C]=1,P[C]===0&&(i.enableVertexAttribArray(C),P[C]=1),N[C]!==I&&(i.vertexAttribDivisor(C,I),N[C]=I)}function x(){const C=r.newAttributes,I=r.enabledAttributes;for(let z=0,P=I.length;z<P;z++)I[z]!==C[z]&&(i.disableVertexAttribArray(z),I[z]=0)}function y(C,I,z,P,N,B,D){D===!0?i.vertexAttribIPointer(C,I,z,N,B):i.vertexAttribPointer(C,I,z,P,N,B)}function v(C,I,z,P){M();const N=P.attributes,B=z.getAttributes(),D=I.defaultAttributeValues;for(const J in B){const q=B[J];if(q.location>=0){let O=N[J];if(O===void 0&&(J==="instanceMatrix"&&C.instanceMatrix&&(O=C.instanceMatrix),J==="instanceColor"&&C.instanceColor&&(O=C.instanceColor)),O!==void 0){const Y=O.normalized,V=O.itemSize,$=t.get(O);if($===void 0)continue;const k=$.buffer,K=$.type,F=$.bytesPerElement,it=K===i.INT||K===i.UNSIGNED_INT||O.gpuType===Ol;if(O.isInterleavedBufferAttribute){const Z=O.data,G=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,lt=O.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)g(q.location+ft,Z.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ft=0;ft<q.locationSize;ft++)p(q.location+ft);i.bindBuffer(i.ARRAY_BUFFER,k);for(let ft=0;ft<q.locationSize;ft++)y(q.location+ft,V/q.locationSize,K,Y,G*F,(lt+V/q.locationSize*ft)*F,it)}else{if(O.isInstancedBufferAttribute){for(let Z=0;Z<q.locationSize;Z++)g(q.location+Z,O.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Z=0;Z<q.locationSize;Z++)p(q.location+Z);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Z=0;Z<q.locationSize;Z++)y(q.location+Z,V/q.locationSize,K,Y,V*F,V/q.locationSize*Z*F,it)}}else if(D!==void 0){const Y=D[J];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(q.location,Y);break;case 3:i.vertexAttrib3fv(q.location,Y);break;case 4:i.vertexAttrib4fv(q.location,Y);break;default:i.vertexAttrib1fv(q.location,Y)}}}}x()}function w(){R();for(const C in n){const I=n[C];for(const z in I){const P=I[z];for(const N in P){const B=P[N];for(const D in B)h(B[D].object),delete B[D];delete P[N]}}delete n[C]}}function b(C){if(n[C.id]===void 0)return;const I=n[C.id];for(const z in I){const P=I[z];for(const N in P){const B=P[N];for(const D in B)h(B[D].object),delete B[D];delete P[N]}}delete n[C.id]}function d(C){for(const I in n){const z=n[I];for(const P in z){const N=z[P];if(N[C.id]===void 0)continue;const B=N[C.id];for(const D in B)h(B[D].object),delete B[D];delete N[C.id]}}}function S(C){for(const I in n){const z=n[I],P=C.isInstancedMesh===!0?C.id:0,N=z[P];if(N!==void 0){for(const B in N){const D=N[B];for(const J in D)h(D[J].object),delete D[J];delete N[B]}delete z[P],Object.keys(z).length===0&&delete n[I]}}}function R(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:M,enableAttribute:p,disableUnusedAttributes:x}}function Ng(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ug(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const d=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Zn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){const S=d===yn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(d!==Sn&&d!==Fn&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,maxSamples:w,samples:b}}function Fg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Xn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){const u=m.length!==0||f||n!==0||s;return s=f,n=m.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=h(m,f,0)},this.setState=function(m,f,u){const _=m.clippingPlanes,M=m.clipIntersection,p=m.clipShadows,g=i.get(m);if(!s||_===null||_.length===0||r&&!p)r?h(null):c();else{const x=r?0:n,y=x*4;let v=g.clippingState||null;l.value=v,v=h(_,f,y,u);for(let w=0;w!==y;++w)v[w]=e[w];g.clippingState=v,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,f,u,_){const M=m!==null?m.length:0;let p=null;if(M!==0){if(p=l.value,_!==!0||p===null){const g=u+M*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,v=u;y!==M;++y,v+=4)a.copy(m[y]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,p}}class jl extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Eh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Gs(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Cs});r.uniforms.tEquirect.value=e;const a=new ee(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=an),new Ml(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const du=256,Og=3,zg=20,Wh=256,Xh=16,Bg=3,kg=new H,Gg=new St;class Ar{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ml(1,10,null),this._boxMesh=new ee(new Gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=kg}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);const m=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,_=l.autoClearStencil,M=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(t.background=l.getClearColor(Gg));const p=new Ml(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=_,t.background=M,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(du,mh(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===mr?this._setSize(t.image.length===0?du:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){const t=this._cubeSize,e=pu(t,!1,!1),n=Math.log2(t)-Og;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){const e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;const a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Is||t.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=gu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Hg(),this._integrationMaterial=Vg());const e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xh);for(let a=0;a<=n;a++){const o=Ar.lodToRoughness(a,n);if(a>n-Bg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{const l=o>0?Math.log2(e)+.5*Math.log2(6/(Wh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wg());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}}function pu(i,t,e){return new jl(i,{minFilter:Ri,generateMipmaps:t,type:yn,colorSpace:Ea,depthBuffer:e})}function Nr(i,t,e){return new Qn({name:i,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:dn,blending:Cs,depthTest:!1,depthWrite:!1})}function Hg(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Vg(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wg(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${zg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mu(){return Nr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gu(){return Nr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,u=!1){return f==null?null:u?a(f):r(f)}function r(f){if(f&&f.isTexture){const u=f.mapping;if(u===Qa||u===ja)if(t.has(f)){const _=t.get(f).texture;return o(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new jl(_.height);return M.fromEquirectangularTexture(i,f),t.set(f,M),f.addEventListener("dispose",c),o(M.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const u=f.mapping,_=u===Qa||u===ja,M=u===Is||u===mr;if(_||M){let p=e.get(f);const g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ar(i)),p=_?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{const x=f.image;return _&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new Ar(i)),p=_?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,u){return u===Qa?f.mapping=Is:u===ja&&(f.mapping=mr),f}function l(f){let u=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&u++;return u===_}function c(f){const u=f.target;u.removeEventListener("dispose",c);const _=t.get(u);_!==void 0&&(t.delete(u),_.dispose())}function h(f){const u=f.target;u.removeEventListener("dispose",h);const _=e.get(u);_!==void 0&&(e.delete(u),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function qg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];const s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ps("WebGLRenderer: "+n+" extension not supported."),s}}}function Yg(i,t,e,n){const s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(const p in _.attributes)t.remove(_.attributes[p]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);const M=r.get(_);M&&(t.remove(M),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,M){return s[M.id]!==void 0||(M.addEventListener("dispose",o),s[M.id]=new WeakRef(M),a.register(M,M.id,M),e.memory.geometries++),M}function h(_){const M=_.attributes;for(const p in M)t.update(M[p],i.ARRAY_BUFFER)}function m(_){const M=_.index,p=_.attributes.position;let g=0;if(p===void 0)return;const x=M!==null?M.array.length:p.array.length/3-1,y=p.count>=65535?Mh:vh,v=new y(Math.ceil(x/3)*6,1),w=v.array;if(M!==null){const d=M.array;g=M.version;for(let S=0,R=0;S<x;S+=3){const E=d[S+0],C=d[S+1],I=d[S+2];w[R++]=E,w[R++]=C,w[R++]=C,w[R++]=I,w[R++]=I,w[R++]=E}}else{g=p.version;for(let d=0,S=0;d<x;d+=3){const R=d+0,E=d+1,C=d+2;w[S++]=R,w[S++]=E,w[S++]=E,w[S++]=C,w[S++]=C,w[S++]=R}}v.version=g;const b=r.get(_);b&&t.remove(b),r.set(_,v)}function f(_){const M=r.get(_);if(M){const p=_.index;p!==null&&M.version<p.version&&m(_)}else m(_);return r.get(_)}function u(){for(const _ in s){const M=s[_].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Zg(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*a),e.update(f,n,1)}function c(m,f,u){u!==0&&(i.drawElementsInstanced(n,f,r,m*a,u),e.update(f,n,u))}function h(m,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,u);let M=0;for(let p=0;p<u;p++)M+=f[p];e.update(M,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Jg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kg(i,t,e){const n=new WeakMap,s=new Ae;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==m){let E=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var u=E;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],x=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let v=0;_===!0&&(v=1),M===!0&&(v=2),p===!0&&(v=3);let w=o.attributes.position.count*v,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);const d=new Float32Array(w*b*4*m),S=new gh(d,w,b,m);S.type=Fn,S.needsUpdate=!0;const R=v*4;for(let C=0;C<m;C++){const I=g[C],z=x[C],P=y[C],N=w*b*4*C;for(let B=0;B<I.count;B++){const D=B*R;_===!0&&(s.fromBufferAttribute(I,B),d[N+D+0]=s.x,d[N+D+1]=s.y,d[N+D+2]=s.z,d[N+D+3]=0),M===!0&&(s.fromBufferAttribute(z,B),d[N+D+4]=s.x,d[N+D+5]=s.y,d[N+D+6]=s.z,d[N+D+7]=0),p===!0&&(s.fromBufferAttribute(P,B),d[N+D+8]=s.x,d[N+D+9]=s.y,d[N+D+10]=s.z,d[N+D+11]=P.itemSize===4?s.w:1)}}f={count:m,texture:S,size:new xt(w,b)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let p=0;p<c.length;p++)_+=c[p];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $g(i,t,e,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,m=c.geometry,f=t.get(c,m);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}const Qg={[$u]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[ju]:"CINEON_TONE_MAPPING",[th]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[Fl]:"NEUTRAL_TONE_MAPPING",[eh]:"CUSTOM_TONE_MAPPING"};function jg(i,t,e,n,s,r){const a=new Bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new we;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));const m=new kp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new ee(h,m),u=new Gh(-1,1,1,-1,0,1);let _=null,M=null,p=!1,g,x=null,y=[],v=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let d=0;d<y.length;d++){const S=y[d];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){y=w,v=y.length>0&&y[0].isRenderPass===!0;const b=a.width,d=a.height;y.length>0&&o===null&&(o=new Bn(b,d,{type:yn,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(b,d,{type:yn,depthBuffer:!1,stencilBuffer:!1}));const S=s===!0&&y.some(R=>R.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ns(b,d),r===!0&&(c.format=Ci,c.type=Ds)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let R=0;R<y.length;R++){const E=y[R];E.setSize&&E.setSize(b,d),S&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(w,b){if(p||w.toneMapping===hi&&y.length===0)return!1;if(x=b,b!==null){const d=b.width,S=b.height;(a.width!==d||a.height!==S)&&this.setSize(d,S)}return v===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=hi,!0},this.hasRenderPass=function(){return v},this.end=function(w,b){w.toneMapping=g,p=!0;let d=a,S=o;for(let R=0;R<y.length;R++){const E=y[R];E.enabled!==!1&&(E.render(w,S,d,b),E.needsSwap!==!1&&(d=S,S=S===o?l:o))}if(_!==w.outputColorSpace||M!==w.toneMapping){_=w.outputColorSpace,M=w.toneMapping,m.defines={},pe.getTransfer(_)===Se&&(m.defines.SRGB_TRANSFER="");const R=Qg[M];R&&(m.defines[R]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=d.texture,w.setRenderTarget(x),w.render(f,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}const qh=new on,Yh=new Ns(1,1),Zh=new Th(1),Jh=new gh,Kh=new Bd,$h=new Eh,_u=[],xu=[],vu=new Float32Array(16),Mu=new Float32Array(9),Su=new Float32Array(4);function Hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=_u[s];if(r===void 0&&(r=new Float32Array(s),_u[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function We(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Va(i,t){let e=xu[t];e===void 0&&(e=new Int32Array(t),xu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function t_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function e_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),We(e,t)}}function n_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),We(e,t)}}function i_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),We(e,t)}}function s_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Su.set(n),i.uniformMatrix2fv(this.addr,!1,Su),We(e,n)}}function r_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;Mu.set(n),i.uniformMatrix3fv(this.addr,!1,Mu),We(e,n)}}function a_(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),We(e,t)}else{if(Ve(e,n))return;vu.set(n),i.uniformMatrix4fv(this.addr,!1,vu),We(e,n)}}function o_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function l_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),We(e,t)}}function c_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),We(e,t)}}function u_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),We(e,t)}}function h_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function f_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),We(e,t)}}function d_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),We(e,t)}}function p_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),We(e,t)}}function Wa(i){return i.version===0&&(i.compareFunction=fh,i.needsUpdate=!0),i}function m_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wa(Yh):r=qh,e.setTexture2D(t||r,s)}function g_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kh,s)}function __(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wa(Zh):r=$h,e.setTextureCube(t||r,s)}function x_(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jh,s)}function v_(i){switch(i){case 5126:return t_;case 35664:return e_;case 35665:return n_;case 35666:return i_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return u_;case 5125:return h_;case 36294:return f_;case 36295:return d_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return x_}}function M_(i,t){i.uniform1fv(this.addr,t)}function S_(i,t){const e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function y_(i,t){const e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function b_(i,t){const e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function w_(i,t){const e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function E_(i,t){const e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function T_(i,t){const e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function A_(i,t){i.uniform1iv(this.addr,t)}function R_(i,t){i.uniform2iv(this.addr,t)}function C_(i,t){i.uniform3iv(this.addr,t)}function P_(i,t){i.uniform4iv(this.addr,t)}function L_(i,t){i.uniform1uiv(this.addr,t)}function I_(i,t){i.uniform2uiv(this.addr,t)}function D_(i,t){i.uniform3uiv(this.addr,t)}function N_(i,t){i.uniform4uiv(this.addr,t)}function U_(i,t,e){const n=this.cache,s=t.length,r=Va(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Wa(Yh):a=qh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function F_(i,t,e){const n=this.cache,s=t.length,r=Va(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kh,r[a])}function O_(i,t,e){const n=this.cache,s=t.length,r=Va(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Wa(Zh):a=$h;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function z_(i,t,e){const n=this.cache,s=t.length,r=Va(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),We(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jh,r[a])}function B_(i){switch(i){case 5126:return M_;case 35664:return S_;case 35665:return y_;case 35666:return b_;case 35674:return w_;case 35675:return E_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return I_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return U_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return z_}}class k_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}}class G_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=B_(e.type)}}class H_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function yu(i,t){i.seq.push(t),i.map[t.id]=t}function V_(i,t,e){const n=i.name,s=n.length;for(Ro.lastIndex=0;;){const r=Ro.exec(n),a=Ro.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yu(e,c===void 0?new k_(o,i,t):new G_(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new H_(o),yu(e,m)),e=m}}}class xa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);V_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function bu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const W_=37297;let X_=0;function q_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const wu=new ie;function Y_(i){pe._getMatrix(wu,pe.workingColorSpace,i);const t=`mat3( ${wu.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case Ta:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+q_(i.getShaderSource(t),o)}else return r}function Z_(i,t){const e=Y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const J_={[$u]:"Linear",[Qu]:"Reinhard",[ju]:"Cineon",[th]:"ACESFilmic",[nh]:"AgX",[Fl]:"Neutral",[eh]:"Custom"};function K_(i,t){const e=J_[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ua=new H;function $_(){pe.getLuminanceCoefficients(ua);const i=ua.x.toFixed(4),t=ua.y.toFixed(4),e=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function j_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function tx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sr(i){return i!==""}function Tu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Au(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(ex,nx)}function nx(i,t){const e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yl(e)}const ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(i){return i.replace(ix,sx)}function sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const rx={[ar]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};function ax(i){return rx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const ox={[mr]:"ENVMAP_MODE_REFRACTION"};function lx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ox[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const cx={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cx[i.combine]||"ENVMAP_BLENDING_NONE"}function hx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=ax(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lx(e),m=ux(e),f=Q_(e),u=j_(r),_=s.createProgram();let M,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(sr).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(sr).join(`
`),p.length>0&&(p+=`
`)):(M=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),p=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?ue.tonemapping_pars_fragment:"",e.toneMapping!==hi?K_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Z_("linearToOutputTexel",e.outputColorSpace),$_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),a=yl(a),a=Tu(a,e),a=Au(a,e),o=yl(o),o=Tu(o,e),o=Au(o,e),a=Ru(a),o=Ru(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",e.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=g+M+a,y=g+p+o,v=bu(s,s.VERTEX_SHADER,x),w=bu(s,s.FRAGMENT_SHADER,y);s.attachShader(_,v),s.attachShader(_,w),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(E){if(i.debug.checkShaderErrors){const C=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(v)||"",z=s.getShaderInfoLog(w)||"",P=C.trim(),N=I.trim(),B=z.trim();let D=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,w);else{const q=Eu(s,v,"vertex"),O=Eu(s,w,"fragment");me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+q+`
`+O)}else P!==""?Qt("WebGLProgram: Program Info Log:",P):(N===""||B==="")&&(J=!1);J&&(E.diagnostics={runnable:D,programLog:P,vertexShader:{log:N,prefix:M},fragmentShader:{log:B,prefix:p}})}s.deleteShader(v),s.deleteShader(w),d=new xa(s,_),S=tx(s,_)}let d;this.getUniforms=function(){return d===void 0&&b(this),d};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(_,W_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=X_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=w,this}let fx=0;class dx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){const s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new px(t),e.set(t,n)),n}}class px{constructor(t){this.id=fx++,this.code=t,this.usedTimes=0}}function mx(i){return i===Ki||i===ya||i===ba}function gx(i,t,e,n,s,r){const a=new Yl,o=new dx,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(d){return l.add(d),d===0?"uv":`uv${d}`}function _(d,S,R,E,C,I){const z=E.fog,P=C.geometry,N=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?E.environment:null,B=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,D=t.get(d.envMap||N,B),J=f[d.type];let q=n.precision;d.precision!==null&&(q=n.getMaxPrecision(d.precision),q!==d.precision&&Qt("WebGLProgram.getParameters:",d.precision,"not supported, using",q,"instead."));const O=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Y=O!==void 0?O.length:0;let V=0;P.morphAttributes.position!==void 0&&(V=1),P.morphAttributes.normal!==void 0&&(V=2),P.morphAttributes.color!==void 0&&(V=3);let $,k,K,F;if(J){const Ut=qn[J];$=Ut.vertexShader,k=Ut.fragmentShader}else{$=d.vertexShader,k=d.fragmentShader;const Ut=o.getVertexShaderStage(d),Me=o.getFragmentShaderStage(d);o.update(d,Ut,Me),K=Ut.id,F=Me.id}const it=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),G=C.isInstancedMesh===!0,lt=C.isBatchedMesh===!0,ft=!!d.map,vt=!!d.matcap,gt=!!D,nt=gt&&D.isPMREMTexture===!0,Q=!!d.aoMap,st=!!d.lightMap,pt=!!d.bumpMap&&d.wireframe===!1,at=!!d.normalMap,Nt=!!d.displacementMap,Bt=!!d.emissiveMap,se=!!d.metalnessMap,ne=!!d.roughnessMap,he=d.anisotropy>0,W=d.clearcoat>0,Et=d.diffuseRoughness>0,Tt=d.dispersion>0,Xt=d.retroreflectivity>0,_t=d.iridescence>0,ve=d.sheen>0,qt=d.transmission>0,Kt=he&&!!d.anisotropyMap,L=W&&!!d.clearcoatMap,T=W&&!!d.clearcoatNormalMap,j=W&&!!d.clearcoatRoughnessMap,mt=Et&&!!d.diffuseRoughnessMap,ot=_t&&!!d.iridescenceMap,Mt=_t&&!!d.iridescenceThicknessMap,wt=ve&&!!d.sheenColorMap,ut=ve&&!!d.sheenRoughnessMap,ht=!!d.specularMap,Rt=!!d.specularColorMap,U=!!d.specularIntensityMap,dt=qt&&!!d.transmissionMap,ct=qt&&!!d.thicknessMap,Ct=!!d.gradientMap,At=!!d.alphaMap,Pt=d.alphaTest>0,Jt=!!d.alphaHash,ce=!!d.extensions;let yt=hi;d.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(yt=i.toneMapping);const $t=nt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,ae={shaderID:J,shaderType:d.type,shaderName:d.name,vertexShader:$,fragmentShader:k,defines:d.defines,customVertexShaderID:K,customFragmentShaderID:F,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:q,batching:lt,batchingColor:lt&&C._colorsTexture!==null,instancing:G,instancingColor:G&&C.instanceColor!==null,instancingMorph:G&&C.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ft,matcap:vt,envMap:gt,envMapMode:gt&&D.mapping,envMapPMREM:nt,envMapMaxLod:nt?$t.length-1:null,envMapSize:nt?$t[0].width:null,aoMap:Q,lightMap:st,bumpMap:pt,normalMap:at,displacementMap:Nt,emissiveMap:Bt,normalMapObjectSpace:at&&d.normalMapType===od,normalMapTangentSpace:at&&d.normalMapType===wa,packedNormalMap:at&&d.normalMapType===wa&&mx(d.normalMap.format),metalnessMap:se,roughnessMap:ne,anisotropy:he,anisotropyMap:Kt,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:Et,diffuseRoughnessMap:mt,dispersion:Tt,retroreflection:Xt,iridescence:_t,iridescenceMap:ot,iridescenceThicknessMap:Mt,sheen:ve,sheenColorMap:wt,sheenRoughnessMap:ut,specularMap:ht,specularColorMap:Rt,specularIntensityMap:U,transmission:qt,transmissionMap:dt,thicknessMap:ct,gradientMap:Ct,opaque:d.transparent===!1&&d.blending===or&&d.alphaToCoverage===!1,alphaMap:At,alphaTest:Pt,alphaHash:Jt,combine:d.combine,mapUv:ft&&u(d.map.channel),aoMapUv:Q&&u(d.aoMap.channel),lightMapUv:st&&u(d.lightMap.channel),bumpMapUv:pt&&u(d.bumpMap.channel),normalMapUv:at&&u(d.normalMap.channel),displacementMapUv:Nt&&u(d.displacementMap.channel),emissiveMapUv:Bt&&u(d.emissiveMap.channel),metalnessMapUv:se&&u(d.metalnessMap.channel),roughnessMapUv:ne&&u(d.roughnessMap.channel),anisotropyMapUv:Kt&&u(d.anisotropyMap.channel),clearcoatMapUv:L&&u(d.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&u(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&u(d.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&u(d.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&u(d.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&u(d.sheenColorMap.channel),sheenRoughnessMapUv:ut&&u(d.sheenRoughnessMap.channel),specularMapUv:ht&&u(d.specularMap.channel),specularColorMapUv:Rt&&u(d.specularColorMap.channel),specularIntensityMapUv:U&&u(d.specularIntensityMap.channel),transmissionMapUv:dt&&u(d.transmissionMap.channel),thicknessMapUv:ct&&u(d.thicknessMap.channel),alphaMapUv:At&&u(d.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(at||he),vertexNormals:!!P.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(ft||At),fog:!!z,useFog:d.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||P.attributes.normal===void 0&&at===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Z,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:V,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:I.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:ft&&d.map.isVideoTexture===!0&&pe.getTransfer(d.map.colorSpace)===Se,decodeVideoTextureEmissive:Bt&&d.emissiveMap.isVideoTexture===!0&&pe.getTransfer(d.emissiveMap.colorSpace)===Se,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ie,flipSided:d.side===dn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:ce&&d.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&d.extensions.multiDraw===!0||lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return ae.vertexUv1s=l.has(1),ae.vertexUv2s=l.has(2),ae.vertexUv3s=l.has(3),l.clear(),ae}function M(d){const S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(const R in d.defines)S.push(R),S.push(d.defines[R]);return d.isRawShaderMaterial===!1&&(p(S,d),g(S,d),S.push(i.outputColorSpace)),S.push(d.customProgramCacheKey),S.join()}function p(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbes),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function g(d,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function x(d){const S=f[d.type];let R;if(S){const E=qn[S];R=Oh.clone(E.uniforms)}else R=d.uniforms;return R}function y(d,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new hx(i,S,d,s),c.push(R),h.set(S,R)),R}function v(d){if(--d.usedTimes===0){const S=c.indexOf(d);c[S]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function w(d){o.remove(d)}function b(){o.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:x,acquireProgram:y,releaseProgram:v,releaseShaderCache:w,programs:c,dispose:b}}function _x(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function xx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function o(f,u,_,M,p,g){let x=i[t];return x===void 0?(x={id:f.id,object:f,geometry:u,material:_,materialVariant:a(f),groupOrder:M,renderOrder:f.renderOrder,z:p,group:g},i[t]=x):(x.id=f.id,x.object=f,x.geometry=u,x.material=_,x.materialVariant=a(f),x.groupOrder=M,x.renderOrder=f.renderOrder,x.z=p,x.group=g),t++,x}function l(f,u,_,M,p,g,x){x.reversedDepth===!0&&(p=-p);const y=o(f,u,_,M,p,g);_.transmission>0?n.push(y):_.transparent===!0?s.push(y):e.push(y)}function c(f,u,_,M,p,g){const x=o(f,u,_,M,p,g);_.transmission>0?n.unshift(x):_.transparent===!0?s.unshift(x):e.unshift(x)}function h(f,u){e.length>1&&e.sort(f||xx),n.length>1&&n.sort(u||Pu),s.length>1&&s.sort(u||Pu)}function m(){for(let f=t,u=i.length;f<u;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function vx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Lu,i.set(n,[a])):s>=r.length?(a=new Lu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new St};break;case"SpotLight":e={position:new H,direction:new H,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Sx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let yx=0;function bx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wx(i){const t=new Mx,e=Sx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);const s=new H,r=new te,a=new te;function o(c){let h=0,m=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let u=0,_=0,M=0,p=0,g=0,x=0,y=0,v=0,w=0,b=0,d=0,S=0,R=0,E=0;c.sort(bx);for(let I=0,z=c.length;I<z;I++){const P=c[I],N=P.color,B=P.intensity,D=P.distance;let J=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ki?J=P.shadow.map.texture:J=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*B,m+=N.g*B,f+=N.b*B;else if(P.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(P.sh.coefficients[q],B);E++}else if(P.isSunLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const O=P.shadow,Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[_]=Y,n.sunShadowMap[_]=J;const V=O.getViewportCount();for(let $=0;$<V;$++)n.sunShadowMatrix[M+$]=O.getMatrix($),n.sunShadowCascade[M+$]=O._cascadeData[$];M+=V,_++}n.sun[u]=q,u++}else if(P.isDirectionalLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const O=P.shadow,Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=P.shadow.matrix,w++}n.directional[p]=q,p++}else if(P.isSpotLight){const q=t.get(P);q.position.setFromMatrixPosition(P.matrixWorld),q.color.copy(N).multiplyScalar(B),q.distance=D,q.coneCos=Math.cos(P.angle),q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),q.decay=P.decay,n.spot[x]=q;const O=P.shadow;if(P.map&&(n.spotLightMap[S]=P.map,S++,O.updateMatrices(P),P.castShadow&&R++),n.spotLightMatrix[x]=O.matrix,P.castShadow){const Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=J,d++}x++}else if(P.isRectAreaLight){const q=t.get(P);q.color.copy(N).multiplyScalar(B),q.halfWidth.set(P.width*.5,0,0),q.halfHeight.set(0,P.height*.5,0),n.rectArea[y]=q,y++}else if(P.isPointLight){const q=t.get(P);if(q.color.copy(P.color).multiplyScalar(P.intensity),q.distance=P.distance,q.decay=P.decay,P.castShadow){const O=P.shadow,Y=e.get(P);Y.shadowIntensity=O.intensity,Y.shadowBias=O.bias,Y.shadowNormalBias=O.normalBias,Y.shadowRadius=O.radius,Y.shadowMapSize=O.mapSize,Y.shadowCameraNear=O.camera.near,Y.shadowCameraFar=O.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=q,g++}else if(P.isHemisphereLight){const q=t.get(P);q.skyColor.copy(P.color).multiplyScalar(B),q.groundColor.copy(P.groundColor).multiplyScalar(B),n.hemi[v]=q,v++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=f;const C=n.hash;(C.sunLength!==u||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==y||C.hemiLength!==v||C.numSunShadows!==_||C.numDirectionalShadows!==w||C.numPointShadows!==b||C.numSpotShadows!==d||C.numSpotMaps!==S||C.numLightProbes!==E)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=y,n.point.length=g,n.hemi.length=v,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=E,C.sunLength=u,C.directionalLength=p,C.pointLength=g,C.spotLength=x,C.rectAreaLength=y,C.hemiLength=v,C.numSunShadows=_,C.numDirectionalShadows=w,C.numPointShadows=b,C.numSpotShadows=d,C.numSpotMaps=S,C.numLightProbes=E,n.version=yx++)}function l(c,h){let m=0,f=0,u=0,_=0,M=0,p=0;const g=h.matrixWorldInverse;for(let x=0,y=c.length;x<y;x++){const v=c[x];if(v.isSunLight){const w=n.sun[m];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),m++}else if(v.isDirectionalLight){const w=n.directional[f];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),f++}else if(v.isSpotLight){const w=n.spot[_];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),_++}else if(v.isRectAreaLight){const w=n.rectArea[M];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(v.isPointLight){const w=n.point[u];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){const w=n.hemi[p];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Iu(i){const t=new wx(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){t.setupView(e,m)}const h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ex(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Iu(i),t.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ax=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Rx=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Cx=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Du=new te,tr=new H,Co=new H;function Px(i,t,e){let n=new Sr;const s=new xt,r=new xt,a=new Ae,o=new zh,l=new Gp,c={},h=e.maxTextureSize,m={[Ji]:dn,[dn]:Ji,[Ie]:Ie},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Tx,fragmentShader:Ax}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const _=new we;_.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ee(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let g=this.type;this.render=function(b,d,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Of&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);const R=i.getRenderTarget(),E=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Cs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const z=g!==this.type;z&&d.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(N=>N.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,N=b.length;P<N;P++){const B=b[P],D=B.shadow;if(D===void 0){Qt("WebGLShadowMap:",B,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const J=D.getFrameExtents();s.multiply(J),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/J.x),s.x=r.x*J.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/J.y),s.y=r.y*J.y,D.mapSize.y=r.y));const q=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=q,D.map===null||z===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===nr){if(B.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Bn(s.x,s.y,{format:Ki,type:yn,minFilter:an,magFilter:an,generateMipmaps:!1}),D.map.texture.name=B.name+".shadowMap",D.map.depthTexture=new Ns(s.x,s.y,Fn),D.map.depthTexture.name=B.name+".shadowMapDepth",D.map.depthTexture.format=Pi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=$e,D.map.depthTexture.magFilter=$e}else B.isPointLight?(D.map=new jl(s.x),D.map.depthTexture=new Th(s.x,Kn)):(D.map=new Bn(s.x,s.y),D.map.depthTexture=new Ns(s.x,s.y,Kn)),D.map.depthTexture.name=B.name+".shadowMap",D.map.depthTexture.format=Pi,this.type===ar?(D.map.depthTexture.compareFunction=q?hh:uh,D.map.depthTexture.minFilter=an,D.map.depthTexture.magFilter=an):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=$e,D.map.depthTexture.magFilter=$e);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);const O=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();B.isPointLight!==!0&&D.updateMatrices(B,S);const Y=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:S.layers;for(let V=0;V<O;V++){const $=D.getCamera(V);if(B.isPointLight){const k=D.camera,K=D.matrix,F=B.distance||k.far;F!==k.far&&(k.far=F,k.updateProjectionMatrix()),tr.setFromMatrixPosition(B.matrixWorld),k.position.copy(tr),Co.copy(k.position),Co.add(Rx[V]),k.up.copy(Cx[V]),k.lookAt(Co),k.updateMatrixWorld(),K.makeTranslation(-tr.x,-tr.y,-tr.z),Du.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Du,k.coordinateSystem,k.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,V),i.clear();else{V===0&&(i.setRenderTarget(D.map),i.clear());const k=D.getViewport(V);a.set(r.x*k.x,r.y*k.y,r.x*k.z,r.y*k.w),I.viewport(a)}n=D.getFrustum(V),v(d,S,$,B,Y,this.type)}D.isPointLightShadow!==!0&&this.type===nr&&x(D,S),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,E,C)};function x(b,d){const S=t.update(M);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Bn(s.x,s.y,{format:Ki,type:yn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(d,null,S,f,M,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(d,null,S,u,M,null)}function y(b,d,S,R){let E=null;const C=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)E=C;else if(E=S.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){const I=E.uuid,z=d.uuid;let P=c[I];P===void 0&&(P={},c[I]=P);let N=P[z];N===void 0&&(N=E.clone(),P[z]=N,d.addEventListener("dispose",w)),E=N}if(E.visible=d.visible,E.wireframe=d.wireframe,R===nr?E.side=d.shadowSide!==null?d.shadowSide:d.side:E.side=d.shadowSide!==null?d.shadowSide:m[d.side],E.alphaMap=d.alphaMap,E.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,E.map=d.map,E.clipShadows=d.clipShadows,E.clippingPlanes=d.clippingPlanes,E.clipIntersection=d.clipIntersection,E.displacementMap=d.displacementMap,E.displacementScale=d.displacementScale,E.displacementBias=d.displacementBias,E.wireframeLinewidth=d.wireframeLinewidth,E.linewidth=d.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=i.properties.get(E);I.light=S}return E}function v(b,d,S,R,E,C){if(b.visible===!1)return;if(b.layers.test(E)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===nr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);const P=t.update(b),N=b.material;if(Array.isArray(N)){const B=P.groups;for(let D=0,J=B.length;D<J;D++){const q=B[D],O=N[q.materialIndex];if(O&&O.visible){const Y=y(b,O,R,C);b.onBeforeShadow(i,b,d,S,P,Y,q),i.renderBufferDirect(S,null,P,Y,b,q),b.onAfterShadow(i,b,d,S,P,Y,q)}}}else if(N.visible){const B=y(b,N,R,C);b.onBeforeShadow(i,b,d,S,P,B,null),i.renderBufferDirect(S,null,P,B,b,null),b.onAfterShadow(i,b,d,S,P,B,null)}}const z=b.children;for(let P=0,N=z.length;P<N;P++)v(z[P],d,S,R,E,C)}function w(b){b.target.removeEventListener("dispose",w);for(const S in c){const R=c[S],E=b.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function Lx(i,t){function e(){let U=!1;const dt=new Ae;let ct=null;const Ct=new Ae(0,0,0,0);return{setMask:function(At){ct!==At&&!U&&(i.colorMask(At,At,At,At),ct=At)},setLocked:function(At){U=At},setClear:function(At,Pt,Jt,ce,yt){yt===!0&&(At*=ce,Pt*=ce,Jt*=ce),dt.set(At,Pt,Jt,ce),Ct.equals(dt)===!1&&(i.clearColor(At,Pt,Jt,ce),Ct.copy(dt))},reset:function(){U=!1,ct=null,Ct.set(-1,0,0,0)}}}function n(){let U=!1,dt=!1,ct=null,Ct=null,At=null;return{setReversed:function(Pt){if(dt!==Pt){const Jt=t.get("EXT_clip_control");Pt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),dt=Pt;const ce=At;At=null,this.setClear(ce)}},getReversed:function(){return dt},setTest:function(Pt){Pt?Z(i.DEPTH_TEST):G(i.DEPTH_TEST)},setMask:function(Pt){ct!==Pt&&!U&&(i.depthMask(Pt),ct=Pt)},setFunc:function(Pt){if(dt&&(Pt=xd[Pt]),Ct!==Pt){switch(Pt){case Lo:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Do:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case No:i.depthFunc(i.EQUAL);break;case Uo:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ct=Pt}},setLocked:function(Pt){U=Pt},setClear:function(Pt){At!==Pt&&(At=Pt,dt&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){U=!1,ct=null,Ct=null,At=null,dt=!1}}}function s(){let U=!1,dt=null,ct=null,Ct=null,At=null,Pt=null,Jt=null,ce=null,yt=null;return{setTest:function($t){U||($t?Z(i.STENCIL_TEST):G(i.STENCIL_TEST))},setMask:function($t){dt!==$t&&!U&&(i.stencilMask($t),dt=$t)},setFunc:function($t,ae,Ut){(ct!==$t||Ct!==ae||At!==Ut)&&(i.stencilFunc($t,ae,Ut),ct=$t,Ct=ae,At=Ut)},setOp:function($t,ae,Ut){(Pt!==$t||Jt!==ae||ce!==Ut)&&(i.stencilOp($t,ae,Ut),Pt=$t,Jt=ae,ce=Ut)},setLocked:function($t){U=$t},setClear:function($t){yt!==$t&&(i.clearStencil($t),yt=$t)},reset:function(){U=!1,dt=null,ct=null,Ct=null,At=null,Pt=null,Jt=null,ce=null,yt=null}}}const r=new e,a=new n,o=new s;let l={};const c=new WeakMap;let h={},m={},f={},u=new WeakMap,_=[],M=null,p=!1,g=null,x=null,y=null,v=null,w=null,b=null,d=null,S=new St(0,0,0),R=0,E=!1,C=null,I=null,z=null,P=null,N=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,J=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),D=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),D=J>=2);let O=null,Y={};const V=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),k=new Ae().fromArray(V),K=new Ae().fromArray($);function F(U,dt,ct,Ct){const At=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(U,Pt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<ct;Jt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(dt,0,i.RGBA,1,1,Ct,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(dt+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Pt}const it={};it[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Z(i.DEPTH_TEST),a.setFunc(pr),pt(!1),at(wc),Z(i.CULL_FACE),Q(Cs);function Z(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function G(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function lt(U,dt){return f[U]!==dt?(i.bindFramebuffer(U,dt),f[U]=dt,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=dt),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=dt),!0):!1}function ft(U,dt){let ct=_,Ct=!1;if(U){ct=u.get(dt),ct===void 0&&(ct=[],u.set(dt,ct));const At=U.textures;if(ct.length!==At.length||ct[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Jt=At.length;Pt<Jt;Pt++)ct[Pt]=i.COLOR_ATTACHMENT0+Pt;ct.length=At.length,Ct=!0}}else ct[0]!==i.BACK&&(ct[0]=i.BACK,Ct=!0);Ct&&i.drawBuffers(ct)}function vt(U){return M!==U?(i.useProgram(U),M=U,!0):!1}const gt={[bs]:i.FUNC_ADD,[Bf]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};gt[Gf]=i.MIN,gt[Hf]=i.MAX;const nt={[Vf]:i.ZERO,[Wf]:i.ONE,[Xf]:i.SRC_COLOR,[Ju]:i.SRC_ALPHA,[$f]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[Ku]:i.ONE_MINUS_SRC_ALPHA,[Kf]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function Q(U,dt,ct,Ct,At,Pt,Jt,ce,yt,$t){if(U===Cs){p===!0&&(G(i.BLEND),p=!1);return}if(p===!1&&(Z(i.BLEND),p=!0),U!==zf){if(U!==g||$t!==E){if((x!==bs||w!==bs)&&(i.blendEquation(i.FUNC_ADD),x=bs,w=bs),$t)switch(U){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ec:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ac:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:me("WebGLState: Invalid blending: ",U);break}else switch(U){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ec:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Tc:me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:me("WebGLState: Invalid blending: ",U);break}y=null,v=null,b=null,d=null,S.set(0,0,0),R=0,g=U,E=$t}return}At=At||dt,Pt=Pt||ct,Jt=Jt||Ct,(dt!==x||At!==w)&&(i.blendEquationSeparate(gt[dt],gt[At]),x=dt,w=At),(ct!==y||Ct!==v||Pt!==b||Jt!==d)&&(i.blendFuncSeparate(nt[ct],nt[Ct],nt[Pt],nt[Jt]),y=ct,v=Ct,b=Pt,d=Jt),(ce.equals(S)===!1||yt!==R)&&(i.blendColor(ce.r,ce.g,ce.b,yt),S.copy(ce),R=yt),g=U,E=!1}function st(U,dt){U.side===Ie?G(i.CULL_FACE):Z(i.CULL_FACE);let ct=U.side===dn;dt&&(ct=!ct),pt(ct),U.blending===or&&U.transparent===!1?Q(Cs):Q(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const Ct=U.stencilWrite;o.setTest(Ct),Ct&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Bt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):G(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(U){C!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),C=U)}function at(U){U!==Uf?(Z(i.CULL_FACE),U!==I&&(U===wc?i.cullFace(i.BACK):U===Ff?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):G(i.CULL_FACE),I=U}function Nt(U){U!==z&&(D&&i.lineWidth(U),z=U)}function Bt(U,dt,ct){U?(Z(i.POLYGON_OFFSET_FILL),(P!==dt||N!==ct)&&(P=dt,N=ct,a.getReversed()&&(dt=-dt,ct=-ct),i.polygonOffset(dt,ct))):G(i.POLYGON_OFFSET_FILL)}function se(U){U?Z(i.SCISSOR_TEST):G(i.SCISSOR_TEST)}function ne(U){U===void 0&&(U=i.TEXTURE0+B-1),O!==U&&(i.activeTexture(U),O=U)}function he(U,dt,ct){ct===void 0&&(O===null?ct=i.TEXTURE0+B-1:ct=O);let Ct=Y[ct];Ct===void 0&&(Ct={type:void 0,texture:void 0},Y[ct]=Ct),(Ct.type!==U||Ct.texture!==dt)&&(O!==ct&&(i.activeTexture(ct),O=ct),i.bindTexture(U,dt||it[U]),Ct.type=U,Ct.texture=dt)}function W(){const U=Y[O];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Et(){try{i.compressedTexImage2D(...arguments)}catch(U){me("WebGLState:",U)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(U){me("WebGLState:",U)}}function Xt(){try{i.texSubImage2D(...arguments)}catch(U){me("WebGLState:",U)}}function _t(){try{i.texSubImage3D(...arguments)}catch(U){me("WebGLState:",U)}}function ve(){try{i.compressedTexSubImage2D(...arguments)}catch(U){me("WebGLState:",U)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(U){me("WebGLState:",U)}}function Kt(){try{i.texStorage2D(...arguments)}catch(U){me("WebGLState:",U)}}function L(){try{i.texStorage3D(...arguments)}catch(U){me("WebGLState:",U)}}function T(){try{i.texImage2D(...arguments)}catch(U){me("WebGLState:",U)}}function j(){try{i.texImage3D(...arguments)}catch(U){me("WebGLState:",U)}}function mt(U){return m[U]!==void 0?m[U]:i.getParameter(U)}function ot(U,dt){m[U]!==dt&&(i.pixelStorei(U,dt),m[U]=dt)}function Mt(U){k.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),k.copy(U))}function wt(U){K.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),K.copy(U))}function ut(U,dt){let ct=c.get(dt);ct===void 0&&(ct=new WeakMap,c.set(dt,ct));let Ct=ct.get(U);Ct===void 0&&(Ct=i.getUniformBlockIndex(dt,U.name),i.uniformBlockBinding(dt,Ct,Ct),ct.set(U,Ct))}function ht(U,dt,ct){const At=c.get(dt).get(U);l[At]!==ct&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,ct),l[At]=ct)}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},O=null,Y={},f={},l={},u=new WeakMap,_=[],M=null,p=!1,g=null,x=null,y=null,v=null,w=null,b=null,d=null,S=new St(0,0,0),R=0,E=!1,C=null,I=null,z=null,P=null,N=null,k.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Z,disable:G,bindFramebuffer:lt,drawBuffers:ft,useProgram:vt,setBlending:Q,setMaterial:st,setFlipSided:pt,setCullFace:at,setLineWidth:Nt,setPolygonOffset:Bt,setScissorTest:se,activeTexture:ne,bindTexture:he,unbindTexture:W,compressedTexImage2D:Et,compressedTexImage3D:Tt,texImage2D:T,texImage3D:j,pixelStorei:ot,getParameter:mt,updateUBOMapping:ut,uniformBlockBinding:ht,texStorage2D:Kt,texStorage3D:L,texSubImage2D:Xt,texSubImage3D:_t,compressedTexSubImage2D:ve,compressedTexSubImage3D:qt,scissor:Mt,viewport:wt,reset:Rt}}function Ix(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,m=new Set;let f;const u=new WeakMap,_=new Set,M=new FinalizationRegistry(L=>_.delete(L));let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,T){return p?new OffscreenCanvas(L,T):Aa("canvas")}function x(L,T,j){let mt=1;const ot=Kt(L);if((ot.width>j||ot.height>j)&&(mt=j/Math.max(ot.width,ot.height)),mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Mt=Math.floor(mt*ot.width),wt=Math.floor(mt*ot.height);f===void 0&&(f=g(Mt,wt));const ut=T?g(Mt,wt):f;return ut.width=Mt,ut.height=wt,ut.getContext("2d").drawImage(L,0,0,Mt,wt),Qt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Mt+"x"+wt+")."),ut}else return"data"in L&&Qt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function y(L){return L.generateMipmaps}function v(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(L,T,j,mt,ot,Mt=!1){if(L!==null){if(i[L]!==void 0)return i[L];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt;mt&&(wt=t.get("EXT_texture_norm16"),wt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=T;if(T===i.RED&&(j===i.FLOAT&&(ut=i.R32F),j===i.HALF_FLOAT&&(ut=i.R16F),j===i.UNSIGNED_BYTE&&(ut=i.R8),j===i.UNSIGNED_SHORT&&wt&&(ut=wt.R16_EXT),j===i.SHORT&&wt&&(ut=wt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ut=i.R8UI),j===i.UNSIGNED_SHORT&&(ut=i.R16UI),j===i.UNSIGNED_INT&&(ut=i.R32UI),j===i.BYTE&&(ut=i.R8I),j===i.SHORT&&(ut=i.R16I),j===i.INT&&(ut=i.R32I)),T===i.RG&&(j===i.FLOAT&&(ut=i.RG32F),j===i.HALF_FLOAT&&(ut=i.RG16F),j===i.UNSIGNED_BYTE&&(ut=i.RG8),j===i.UNSIGNED_SHORT&&wt&&(ut=wt.RG16_EXT),j===i.SHORT&&wt&&(ut=wt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ut=i.RG8UI),j===i.UNSIGNED_SHORT&&(ut=i.RG16UI),j===i.UNSIGNED_INT&&(ut=i.RG32UI),j===i.BYTE&&(ut=i.RG8I),j===i.SHORT&&(ut=i.RG16I),j===i.INT&&(ut=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),j===i.UNSIGNED_INT&&(ut=i.RGB32UI),j===i.BYTE&&(ut=i.RGB8I),j===i.SHORT&&(ut=i.RGB16I),j===i.INT&&(ut=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),j===i.UNSIGNED_INT&&(ut=i.RGBA32UI),j===i.BYTE&&(ut=i.RGBA8I),j===i.SHORT&&(ut=i.RGBA16I),j===i.INT&&(ut=i.RGBA32I)),T===i.RGB&&(j===i.UNSIGNED_SHORT&&wt&&(ut=wt.RGB16_EXT),j===i.SHORT&&wt&&(ut=wt.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),T===i.RGBA){const ht=Mt?Ta:pe.getTransfer(ot);j===i.FLOAT&&(ut=i.RGBA32F),j===i.HALF_FLOAT&&(ut=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ut=ht===Se?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&wt&&(ut=wt.RGBA16_EXT),j===i.SHORT&&wt&&(ut=wt.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function d(L,T){let j;return L?T===null||T===Kn||T===Ds?j=i.DEPTH24_STENCIL8:T===Fn?j=i.DEPTH32F_STENCIL8:T===gr&&(j=i.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Kn||T===Ds?j=i.DEPTH_COMPONENT24:T===Fn?j=i.DEPTH_COMPONENT32F:T===gr&&(j=i.DEPTH_COMPONENT16),j}function S(L,T){return y(L)===!0||L.isFramebufferTexture&&L.minFilter!==$e&&L.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){const T=new WeakRef(L);n.get(L).__ref=T,_.add(T),M.register(L,T,T)}function E(L){const T=n.get(L).__ref;T!==void 0&&(_.delete(T),M.unregister(T))}function C(L){z(L.target)}function I(L){P(L.target)}function z(L){L.removeEventListener("dispose",C),E(L),B(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&m.delete(L)}function P(L){L.removeEventListener("dispose",I),E(L),J(L)}function N(){for(const L of _){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):z(T))}_.clear(),m.clear()}function B(L){const T=n.get(L);if(T.__webglInit===void 0)return;const j=L.source,mt=u.get(j);if(mt){const ot=mt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&D(L),Object.keys(mt).length===0&&u.delete(j)}n.remove(L)}function D(L){const T=n.get(L);i.deleteTexture(T.__webglTexture);const j=L.source,mt=u.get(j);delete mt[T.__cacheKey],a.memory.textures--}function J(L){const T=n.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const j=L.depthTexture;if(j&&j.renderTarget===L&&z(j),L.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let Mt=0;Mt<T.__webglFramebuffer[ot].length;Mt++)i.deleteFramebuffer(T.__webglFramebuffer[ot][Mt]);else i.deleteFramebuffer(T.__webglFramebuffer[ot]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)i.deleteFramebuffer(T.__webglFramebuffer[ot]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)T.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ot]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const mt=L.textures;for(let ot=0,Mt=mt.length;ot<Mt;ot++){const wt=n.get(mt[ot]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(mt[ot])}n.remove(L)}let q=0;function O(){q=0}function Y(){return q}function V(L){q=L}function $(){const L=q;return L>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,L}function k(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function K(L,T){const j=n.get(L);if(L.isVideoTexture&&ve(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&j.__version!==L.version){const mt=L.image;if(mt===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{st(j,L,T);return}}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function F(L,T){const j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){st(j,L,T);return}else L.isExternalTexture&&(j.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function it(L,T){const j=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){st(j,L,T);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function Z(L,T){const j=n.get(L);if(L.version>0&&j.__version!==L.version){pt(j,L,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}const G={[zo]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[Bo]:i.MIRRORED_REPEAT},lt={[$e]:i.NEAREST,[sd]:i.NEAREST_MIPMAP_NEAREST,[Or]:i.NEAREST_MIPMAP_LINEAR,[an]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},ft={[cd]:i.NEVER,[fh]:i.ALWAYS,[ud]:i.LESS,[uh]:i.LEQUAL,[hd]:i.EQUAL,[hh]:i.GEQUAL,[fd]:i.GREATER,[dd]:i.NOTEQUAL};function vt(L,T){if(T.type===Fn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===an||T.magFilter===to||T.magFilter===Or||T.magFilter===Ri||T.minFilter===an||T.minFilter===to||T.minFilter===Or||T.minFilter===Ri)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,G[T.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,G[T.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,G[T.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,lt[T.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,lt[T.minFilter]),T.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ft[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$e||T.minFilter!==Or&&T.minFilter!==Ri||T.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function gt(L,T){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",C),R(T));const mt=T.source;let ot=u.get(mt);ot===void 0&&(ot={},u.set(mt,ot));const Mt=k(T);if(Mt!==L.__cacheKey){ot[Mt]===void 0&&(ot[Mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ot[Mt].usedTimes++;const wt=ot[L.__cacheKey];wt!==void 0&&(ot[L.__cacheKey].usedTimes--,wt.usedTimes===0&&D(T)),L.__cacheKey=Mt,L.__webglTexture=ot[Mt].texture}return j}function nt(L,T,j){return Math.floor(Math.floor(L/j)/T)}function Q(L,T,j,mt){const Mt=L.updateRanges;if(Mt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,j,mt,T.data);else{Mt.sort((U,dt)=>U.start-dt.start);let wt=0;for(let U=1;U<Mt.length;U++){const dt=Mt[wt],ct=Mt[U],Ct=dt.start+dt.count,At=nt(ct.start,T.width,4),Pt=nt(dt.start,T.width,4);ct.start<=Ct+1&&At===Pt&&nt(ct.start+ct.count-1,T.width,4)===At?dt.count=Math.max(dt.count,ct.start+ct.count-dt.start):(++wt,Mt[wt]=ct)}Mt.length=wt+1;const ut=e.getParameter(i.UNPACK_ROW_LENGTH),ht=e.getParameter(i.UNPACK_SKIP_PIXELS),Rt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let U=0,dt=Mt.length;U<dt;U++){const ct=Mt[U],Ct=Math.floor(ct.start/4),At=Math.ceil(ct.count/4),Pt=Ct%T.width,Jt=Math.floor(Ct/T.width),ce=At,yt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Jt,ce,yt,j,mt,T.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ut),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function st(L,T,j){let mt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=i.TEXTURE_3D);const ot=gt(L,T),Mt=T.source;e.bindTexture(mt,L.__webglTexture,i.TEXTURE0+j);const wt=n.get(Mt);if(Mt.version!==wt.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const yt=pe.getPrimaries(pe.workingColorSpace),$t=T.colorSpace===Ai?null:pe.getPrimaries(T.colorSpace),ae=T.colorSpace===Ai||yt===$t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ht=x(T.image,!1,s.maxTextureSize);ht=qt(T,ht);const Rt=r.convert(T.format,T.colorSpace),U=r.convert(T.type);let dt=b(T.internalFormat,Rt,U,T.normalized,T.colorSpace,T.isVideoTexture);vt(mt,T);let ct;const Ct=T.mipmaps,At=T.isVideoTexture!==!0,Pt=wt.__version===void 0||ot===!0,Jt=Mt.dataReady,ce=S(T,ht);if(T.isDepthTexture)dt=d(T.format===Ci,T.type),Pt&&(At?e.texStorage2D(i.TEXTURE_2D,1,dt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,dt,ht.width,ht.height,0,Rt,U,null));else if(T.isDataTexture)if(Ct.length>0){At&&Pt&&e.texStorage2D(i.TEXTURE_2D,ce,dt,Ct[0].width,Ct[0].height);for(let yt=0,$t=Ct.length;yt<$t;yt++)ct=Ct[yt],At?Jt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ct.width,ct.height,Rt,U,ct.data):e.texImage2D(i.TEXTURE_2D,yt,dt,ct.width,ct.height,0,Rt,U,ct.data);T.generateMipmaps=!1}else At?(Pt&&e.texStorage2D(i.TEXTURE_2D,ce,dt,ht.width,ht.height),Jt&&Q(T,ht,Rt,U)):e.texImage2D(i.TEXTURE_2D,0,dt,ht.width,ht.height,0,Rt,U,ht.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){At&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,dt,Ct[0].width,Ct[0].height,ht.depth);for(let yt=0,$t=Ct.length;yt<$t;yt++)if(ct=Ct[yt],T.format!==Zn)if(Rt!==null)if(At){if(Jt)if(T.layerUpdates.size>0){const ae=fu(ct.width,ct.height,T.format,T.type);for(const Ut of T.layerUpdates){const Me=ct.data.subarray(Ut*ae/ct.data.BYTES_PER_ELEMENT,(Ut+1)*ae/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,Ut,ct.width,ct.height,1,Rt,Me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,ct.width,ct.height,ht.depth,Rt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,yt,dt,ct.width,ct.height,ht.depth,0,ct.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,yt,0,0,0,ct.width,ct.height,ht.depth,Rt,U,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,yt,dt,ct.width,ct.height,ht.depth,0,Rt,U,ct.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{At&&Pt&&e.texStorage2D(i.TEXTURE_2D,ce,dt,Ct[0].width,Ct[0].height);for(let yt=0,$t=Ct.length;yt<$t;yt++)ct=Ct[yt],T.format!==Zn?Rt!==null?At?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,yt,0,0,ct.width,ct.height,Rt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,yt,dt,ct.width,ct.height,0,ct.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Jt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,ct.width,ct.height,Rt,U,ct.data):e.texImage2D(i.TEXTURE_2D,yt,dt,ct.width,ct.height,0,Rt,U,ct.data)}else if(T.isDataArrayTexture)if(At){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ce,dt,ht.width,ht.height,ht.depth),Jt)if(T.layerUpdates.size>0){const yt=fu(ht.width,ht.height,T.format,T.type);for(const $t of T.layerUpdates){const ae=ht.data.subarray($t*yt/ht.data.BYTES_PER_ELEMENT,($t+1)*yt/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$t,ht.width,ht.height,1,Rt,U,ae)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,Rt,U,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,dt,ht.width,ht.height,ht.depth,0,Rt,U,ht.data);else if(T.isData3DTexture)At?(Pt&&e.texStorage3D(i.TEXTURE_3D,ce,dt,ht.width,ht.height,ht.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,Rt,U,ht.data)):e.texImage3D(i.TEXTURE_3D,0,dt,ht.width,ht.height,ht.depth,0,Rt,U,ht.data);else if(T.isFramebufferTexture){if(Pt)if(At)e.texStorage2D(i.TEXTURE_2D,ce,dt,ht.width,ht.height);else{let yt=ht.width,$t=ht.height;for(let ae=0;ae<ce;ae++)e.texImage2D(i.TEXTURE_2D,ae,dt,yt,$t,0,Rt,U,null),yt>>=1,$t>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){const yt=i.canvas;if(yt.hasAttribute("layoutsubtree")||yt.setAttribute("layoutsubtree","true"),ht.parentNode!==yt){yt.appendChild(ht),m.add(T),yt.onpaint=$t=>{const ae=$t.changedElements;for(const Ut of m)ae.includes(Ut.image)&&(Ut.needsUpdate=!0)},yt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ht);else{const ae=i.RGBA,Ut=i.RGBA,Me=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ae,Ut,Me,ht)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(At&&Pt){const yt=Kt(Ct[0]);e.texStorage2D(i.TEXTURE_2D,ce,dt,yt.width,yt.height)}for(let yt=0,$t=Ct.length;yt<$t;yt++)ct=Ct[yt],At?Jt&&e.texSubImage2D(i.TEXTURE_2D,yt,0,0,Rt,U,ct):e.texImage2D(i.TEXTURE_2D,yt,dt,Rt,U,ct);T.generateMipmaps=!1}else if(At){if(Pt){const yt=Kt(ht);e.texStorage2D(i.TEXTURE_2D,ce,dt,yt.width,yt.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Rt,U,ht)}else e.texImage2D(i.TEXTURE_2D,0,dt,Rt,U,ht);y(T)&&T.mipmapsAutoUpdate===!0&&v(mt),wt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function pt(L,T,j){if(T.image.length!==6)return;const mt=gt(L,T),ot=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+j);const Mt=n.get(ot);if(ot.version!==Mt.__version||mt===!0){e.activeTexture(i.TEXTURE0+j);const wt=pe.getPrimaries(pe.workingColorSpace),ut=T.colorSpace===Ai?null:pe.getPrimaries(T.colorSpace),ht=T.colorSpace===Ai||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);const Rt=T.isCompressedTexture||T.image[0].isCompressedTexture,U=T.image[0]&&T.image[0].isDataTexture,dt=[];for(let Ut=0;Ut<6;Ut++)!Rt&&!U?dt[Ut]=x(T.image[Ut],!0,s.maxCubemapSize):dt[Ut]=U?T.image[Ut].image:T.image[Ut],dt[Ut]=qt(T,dt[Ut]);const ct=dt[0],Ct=r.convert(T.format,T.colorSpace),At=r.convert(T.type);let Pt=b(T.internalFormat,Ct,At,T.normalized,T.colorSpace);const Jt=T.isVideoTexture!==!0,ce=Mt.__version===void 0||mt===!0,yt=ot.dataReady;let $t=S(T,ct);vt(i.TEXTURE_CUBE_MAP,T);let ae;if(T.isDepthTexture){if(Pt=d(T.format===Ci,T.type),ce)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,ct.width,ct.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Pt,ct.width,ct.height,0,Ct,At,null)}else if(Rt){Jt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Pt,ct.width,ct.height);for(let Ut=0;Ut<6;Ut++){ae=dt[Ut].mipmaps;for(let Me=0;Me<ae.length;Me++){const Xe=ae[Me];T.format!==Zn?Ct!==null?Jt?yt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Me,0,0,Xe.width,Xe.height,Ct,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Me,Pt,Xe.width,Xe.height,0,Xe.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Me,0,0,Xe.width,Xe.height,Ct,At,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Me,Pt,Xe.width,Xe.height,0,Ct,At,Xe.data)}}}else{if(ae=T.mipmaps,Jt&&ce){ae.length>0&&$t++;const Ut=Kt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,$t,Pt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(U){Jt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,dt[Ut].width,dt[Ut].height,Ct,At,dt[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Pt,dt[Ut].width,dt[Ut].height,0,Ct,At,dt[Ut].data);for(let Me=0;Me<ae.length;Me++){const gi=ae[Me].image[Ut].image;Jt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Me+1,0,0,gi.width,gi.height,Ct,At,gi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Me+1,Pt,gi.width,gi.height,0,Ct,At,gi.data)}}else{Jt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Ct,At,dt[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Pt,Ct,At,dt[Ut]);for(let Me=0;Me<ae.length;Me++){const Xe=ae[Me];Jt?yt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Me+1,0,0,Ct,At,Xe.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,Me+1,Pt,Ct,At,Xe.image[Ut])}}}y(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),Mt.__version=ot.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function at(L,T,j,mt,ot,Mt){const wt=r.convert(j.format,j.colorSpace),ut=r.convert(j.type),ht=b(j.internalFormat,wt,ut,j.normalized,j.colorSpace),Rt=n.get(T),U=n.get(j);if(U.__renderTarget=T,!Rt.__hasExternalTextures){const dt=Math.max(1,T.width>>Mt),ct=Math.max(1,T.height>>Mt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,Mt,ht,dt,ct,T.depth,0,wt,ut,null):e.texImage2D(ot,Mt,ht,dt,ct,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),_t(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ot,U.__webglTexture,0,Xt(T)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,ot,U.__webglTexture,Mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(L,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,L),T.depthBuffer){const mt=T.depthTexture,ot=mt&&mt.isDepthTexture?mt.type:null,Mt=d(T.stencilBuffer,ot),wt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_t(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(T),Mt,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(T),Mt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,L)}else{const mt=T.textures;for(let ot=0;ot<mt.length;ot++){const Mt=mt[ot],wt=r.convert(Mt.format,Mt.colorSpace),ut=r.convert(Mt.type),ht=b(Mt.internalFormat,wt,ut,Mt.normalized,Mt.colorSpace);_t(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xt(T),ht,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt(T),ht,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ht,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(L,T,j){const mt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ot=n.get(T.depthTexture);ot.__renderTarget=T;const Mt=mt?T.depthTexture.image[0]:T.depthTexture.image;(!ot.__webglTexture||Mt.width!==T.width||Mt.height!==T.height)&&(Mt.width=T.width,Mt.height=T.height,T.depthTexture.needsUpdate=!0),mt?Z(T.depthTexture,0):K(T.depthTexture,0);const wt=ot.__webglTexture,ut=Xt(T),ht=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Rt=T.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Pi)_t(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ht,wt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ht,wt,0);else if(T.depthTexture.format===Ci)_t(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Rt,ht,wt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,Rt,ht,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function se(L){const T=n.get(L),j=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const mt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",ot)};mt.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=mt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let mt=0;mt<6;mt++)Bt(T.__webglFramebuffer[mt],L,mt);else L.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],L,0):Bt(T.__webglFramebuffer,L,0);else if(j){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=i.createRenderbuffer(),Nt(T.__webglDepthbuffer[mt],L,!1);else{const ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Mt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Nt(T.__webglDepthbuffer,L,!1);else{const ot=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(L,T,j){const mt=n.get(L);T!==void 0&&at(mt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&se(L)}function he(L){const T=L.texture,j=n.get(L),mt=n.get(T);L.addEventListener("dispose",I),R(L);const ot=L.textures,Mt=L.isWebGLCubeRenderTarget===!0,wt=ot.length>1;if(wt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=T.version,a.memory.textures++),Mt){j.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(T.mipmaps.length>0){j.__webglFramebuffer[ut]=[];for(let ht=0;ht<T.mipmaps.length;ht++)j.__webglFramebuffer[ut][ht]=i.createFramebuffer()}else j.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let ut=0;ut<T.mipmaps.length;ut++)j.__webglFramebuffer[ut]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,ht=ot.length;ut<ht;ut++){const Rt=n.get(ot[ut]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&_t(L)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ut=0;ut<ot.length;ut++){const ht=ot[ut];j.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ut]);const Rt=r.convert(ht.format,ht.colorSpace),U=r.convert(ht.type),dt=b(ht.internalFormat,Rt,U,ht.normalized,ht.colorSpace,L.isXRRenderTarget===!0),ct=Xt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,dt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,j.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),vt(i.TEXTURE_CUBE_MAP,T);for(let ut=0;ut<6;ut++)if(T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)at(j.__webglFramebuffer[ut][ht],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,ht);else at(j.__webglFramebuffer[ut],L,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);y(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let ut=0,ht=ot.length;ut<ht;ut++){const Rt=ot[ut],U=n.get(Rt);let dt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,U.__webglTexture),vt(dt,Rt),at(j.__webglFramebuffer,L,Rt,i.COLOR_ATTACHMENT0+ut,dt,0),y(Rt)&&v(dt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ut=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,mt.__webglTexture),vt(ut,T),T.mipmaps.length>0)for(let ht=0;ht<T.mipmaps.length;ht++)at(j.__webglFramebuffer[ht],L,T,i.COLOR_ATTACHMENT0,ut,ht);else at(j.__webglFramebuffer,L,T,i.COLOR_ATTACHMENT0,ut,0);y(T)?v(ut):T.mipmaps.length>0&&i.texParameteri(ut,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&se(L)}function W(L){const T=L.textures;for(let j=0,mt=T.length;j<mt;j++){const ot=T[j];if(y(ot)&&ot.mipmapsAutoUpdate===!0){const Mt=w(L),wt=n.get(ot).__webglTexture;e.bindTexture(Mt,wt),v(Mt),e.unbindTexture()}}}const Et=[];function Tt(L){if(L.samples>0){if(_t(L)===!1){const T=L.textures,j=L.width,mt=L.height;let ot=i.COLOR_BUFFER_BIT;const Mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(L),ut=T.length>1;if(ut)for(let Rt=0;Rt<T.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Rt=0;Rt<T.length;Rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);const U=n.get(T[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,j,mt,0,0,j,mt,ot,i.NEAREST),l===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+Rt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Et.push(Mt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Rt=0;Rt<T.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Rt]);const U=n.get(T[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,U,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Xt(L){return Math.min(s.maxSamples,L.samples)}function _t(L){const T=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ve(L){const T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function qt(L,T){const j=L.colorSpace,mt=L.format,ot=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||j!==Ea&&j!==Ai&&(pe.getTransfer(j)===Se?(mt!==Zn||ot!==Sn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):me("WebGLTextures: Unsupported texture color space:",j)),T}function Kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=O,this.getTextureUnits=Y,this.setTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=F,this.setTexture3D=it,this.setTextureCube=Z,this.rebindTextures=ne,this.setupRenderTarget=he,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=at,this.useMultisampledRTT=_t,this.dispose=N}function Dx(i,t){function e(n,s=Ai){let r;const a=pe.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===zl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===sh)return i.BYTE;if(n===rh)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===Ol)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===ch)return i.RGB;if(n===Zn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===_r)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===Ki)return i.RG;if(n===Gl)return i.RG_INTEGER;if(n===Hl)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===_a)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ko||n===Go||n===Ho||n===Vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===ya||n===Jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ya)return r.COMPRESSED_RG11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ko||n===$o||n===Qo||n===jo||n===tl||n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ko)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ul||n===hl||n===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ul)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===pl||n===ba||n===ml)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ux=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Fx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Ah(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qn({vertexShader:Nx,fragmentShader:Ux,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ox extends es{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,f=null,u=null,_=null;const M=typeof XRWebGLBinding<"u",p=new Fx,g={},x=e.getContextAttributes();let y=null,v=null;const w=[],b=[],d=new xt;let S=null,R=null;const E=new Un;E.viewport=new Ae;const C=new Un;C.viewport=new Ae;const I=[E,C],z=new Yp;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let K=w[k];return K===void 0&&(K=new oo,w[k]=K),K.getTargetRaySpace()},this.getControllerGrip=function(k){let K=w[k];return K===void 0&&(K=new oo,w[k]=K),K.getGripSpace()},this.getHand=function(k){let K=w[k];return K===void 0&&(K=new oo,w[k]=K),K.getHandSpace()};function B(k){const K=b.indexOf(k.inputSource);if(K===-1)return;const F=w[K];F!==void 0&&(F.update(k.inputSource,k.frame,c||a),F.dispatchEvent({type:k.type,data:k.inputSource}))}function D(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",J);for(let k=0;k<w.length;k++){const K=b[k];K!==null&&(b[k]=null,w[k].disconnect(K))}P=null,N=null,p.reset();for(const k in g)delete g[k];if(t.setRenderTarget(y),u=null,f=null,m=null,s=null,v=null,$.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(d.width,d.height,!1),R!==null){const k=R.camera;k.fov=R.fov,k.zoom=R.zoom,k.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){o=k,n.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return m===null&&M&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",D),s.addEventListener("inputsourceschange",J),x.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(d),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let F=null,it=null,Z=null;x.depth&&(Z=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,F=x.stencil?Ci:Pi,it=x.stencil?Ds:Kn);const G={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(G),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Bn(f.textureWidth,f.textureHeight,{format:Zn,type:Sn,depthTexture:new Ns(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,F),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const F={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,F),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Bn(u.framebufferWidth,u.framebufferHeight,{format:Zn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(k){for(let K=0;K<k.removed.length;K++){const F=k.removed[K],it=b.indexOf(F);it>=0&&(b[it]=null,w[it].disconnect(F))}for(let K=0;K<k.added.length;K++){const F=k.added[K];let it=b.indexOf(F);if(it===-1){for(let G=0;G<w.length;G++)if(G>=b.length){b.push(F),it=G;break}else if(b[G]===null){b[G]=F,it=G;break}if(it===-1)break}const Z=w[it];Z&&Z.connect(F)}}function q(k,K){K===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(K.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let K=k.near,F=k.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(F=p.depthFar)),z.near=C.near=E.near=K,z.far=C.far=E.far=F,(P!==z.near||N!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,N=z.far),z.layers.mask=k.layers.mask|6,E.layers.mask=z.layers.mask&-5,C.layers.mask=z.layers.mask&-3;const it=k.parent,Z=z.cameras;q(z,it);for(let G=0;G<Z.length;G++)q(Z[G],it);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&k.isPerspectiveCamera&&(R={camera:k,fov:k.fov,zoom:k.zoom}),O(k,z,it)};function O(k,K,F){F===null?k.matrix.copy(K.matrixWorld):(k.matrix.copy(F.matrixWorld),k.matrix.invert(),k.matrix.multiply(K.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(K.projectionMatrix),k.projectionMatrixInverse.copy(K.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=vr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=k)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(z)},this.getCameraTexture=function(k){return g[k]};let Y=null;function V(k,K){if(h=K.getViewerPose(c||a),_=K,h!==null){const F=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let it=!1;F.length!==z.cameras.length&&(z.cameras.length=0,it=!0);for(let ft=0;ft<F.length;ft++){const vt=F[ft];let gt=null;if(u!==null)gt=u.getViewport(vt);else{const Q=m.getViewSubImage(f,vt);gt=Q.viewport,ft===0&&(t.setRenderTargetTextures(v,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(v))}let nt=I[ft];nt===void 0&&(nt=new Un,nt.layers.enable(ft),nt.viewport=new Ae,I[ft]=nt),nt.matrix.fromArray(vt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(vt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(gt.x,gt.y,gt.width,gt.height),ft===0&&(z.matrix.copy(nt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),it===!0&&z.cameras.push(nt)}const Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){m=n.getBinding();const ft=m.getDepthInformation(F[0]);ft&&ft.isValid&&ft.texture&&p.init(ft,s.renderState)}if(Z&&Z.includes("camera-access")&&M){t.state.unbindTexture(),m=n.getBinding();for(let ft=0;ft<F.length;ft++){const vt=F[ft].camera;if(vt){let gt=g[vt];gt||(gt=new Ah,g[vt]=gt);const nt=m.getCameraImage(vt);gt.sourceTexture=nt}}}}for(let F=0;F<w.length;F++){const it=b[F],Z=w[F];it!==null&&Z!==void 0&&Z.update(it,K,c||a)}Y&&Y(k,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),_=null}const $=new Hh;$.setAnimationLoop(V),this.setAnimationLoop=function(k){Y=k},this.dispose=function(){}}}const zx=new te,Qh=new ie;Qh.set(-1,0,0,0,1,0,0,0,1);function Bx(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Fh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,y,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),m(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),_(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),M(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===dn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===dn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=t.get(g),y=x.envMap,v=x.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(v)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Qh),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function m(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,g){g.matcap&&(p.matcap.value=g.matcap)}function M(p,g){const x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function kx(i,t,e,n){let s={},r={};function a(x,y){const v=y.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,y){let v=s[x.id];v===void 0&&(_(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",p));const w=y.program;n.updateUBOMapping(x,w);const b=t.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){const y=i.createBuffer(),v=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(x){const y=s[x.id],v=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,d=v.length;b<d;b++){const S=v[b];if(Array.isArray(S))for(let R=0,E=S.length;R<E;R++)h(S[R],b,R,w);else h(S,b,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,y,v,w){if(f(x,y,v,w)===!0){const b=x.__offset,d=x.value;if(Array.isArray(d)){let S=0;for(let R=0;R<d.length;R++){const E=d[R],C=M(E,!0);m(E,x.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else m(d,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function m(x,y,v){typeof x=="number"||typeof x=="boolean"?y[v]=x:x.isMatrix3?(y[v]=x.elements[0],y[v+1]=x.elements[1],y[v+2]=x.elements[2],y[v+3]=0,y[v+4]=x.elements[3],y[v+5]=x.elements[4],y[v+6]=x.elements[5],y[v+7]=0,y[v+8]=x.elements[6],y[v+9]=x.elements[7],y[v+10]=x.elements[8],y[v+11]=0):ArrayBuffer.isView(x)?y.set(x.subarray(0,y.length-v),v):x.toArray(y,v)}function f(x,y,v,w){const b=x.value,d=y+"_"+v;if(Array.isArray(b)){w[d]===void 0&&(w[d]=[]);const S=w[d];let R=!1;for(let E=0;E<b.length;E++)u(b[E],S,E)===!0&&(R=!0);return R}return u(b,w,d)}function u(x,y,v){if(y[v]===void 0)return typeof x=="number"||typeof x=="boolean"?y[v]=x:ArrayBuffer.isView(x)?y[v]=x.slice():y[v]=x.clone(),!0;{const w=y[v];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return y[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function _(x){const y=x.uniforms;let v=0;const w=16;for(let d=0,S=y.length;d<S;d++){const R=Array.isArray(y[d])?y[d]:[y[d]];for(let E=0,C=R.length;E<C;E++){const I=R[E],z=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(y[d])||Array.isArray(I.value);let N=v;for(let D=0,J=z.length;D<J;D++){const q=z[D],O=M(q,P),Y=v%w,V=Y%O.boundary,$=Y+V;v+=V,$!==0&&w-$<O.storage&&(v+=w-$),D===0&&(N=v),v+=O.storage}const B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((v-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}const b=v%w;return b>0&&(v+=w-b),x.__size=v,x.__cache={},this}function M(x,y){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),y===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){const y=x.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}const Gx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Vn=null;function Hx(){return Vn===null&&(Vn=new Ca(Gx,16,16,Ki,yn),Vn.name="DFG_LUT",Vn.minFilter=an,Vn.magFilter=an,Vn.wrapS=ui,Vn.wrapT=ui,Vn.generateMipmaps=!1,Vn.needsUpdate=!0),Vn}class Vx{constructor(t={}){const{canvas:e=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Sn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;const M=u,p=new Set([Hl,Gl,kl]),g=new Set([Sn,Kn,gr,Ds,zl,Bl]),x=new Uint32Array(4),y=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]};let w=null,b=null;const d=[],S=[];let R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let C=!1,I=null,z=null,P=null,N=null;this._outputColorSpace=mn;let B=0,D=0,J=null,q=-1,O=null;const Y=new Ae,V=new Ae;let $=null;const k=new St(0);let K=0,F=e.width,it=e.height,Z=1,G=null,lt=null;const ft=new Ae(0,0,F,it),vt=new Ae(0,0,F,it);let gt=!1;const nt=new Sr,Q=new Zl;let st=!1,pt=!1;const at=new te,Nt=new H,Bt=new Ae,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ne=!1;function he(){return J===null?Z:1}let W=n;function Et(A,X){return e.getContext(A,X)}let Tt,Xt,_t,ve,qt,Kt,L,T,j,mt,ot,Mt,wt,ut,ht,Rt,U,dt,ct,Ct,At,Pt,Jt;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Nl}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),W===null){const X="webgl2";if(W=Et(X,A),W===null)throw Et(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(A){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),me("WebGLRenderer: "+A.message),A}function ce(){Tt=new qg(W),Tt.init(),At=new Dx(W,Tt),Xt=new Ug(W,Tt,t,At),_t=new Lx(W,Tt),Xt.reversedDepthBuffer&&f&&_t.buffers.depth.setReversed(!0),z=W.createFramebuffer(),P=W.createFramebuffer(),N=W.createFramebuffer(),ve=new Jg(W),qt=new _x,Kt=new Ix(W,Tt,_t,qt,Xt,At,ve),L=new Xg(E),T=new $p(W),Pt=new Dg(W,T),j=new Yg(W,T,ve,Pt),mt=new $g(W,j,T,Pt,ve),dt=new Kg(W,Xt,Kt),ht=new Fg(qt),ot=new gx(E,L,Tt,Xt,Pt,ht),Mt=new Bx(E,qt),wt=new vx,ut=new Ex(Tt),U=new Ig(E,L,_t,mt,_,l),Rt=new Px(E,mt,Xt),Jt=new kx(W,ve,Xt,_t),ct=new Ng(W,Tt,ve),Ct=new Zg(W,Tt,ve),ve.programs=ot.programs,E.capabilities=Xt,E.extensions=Tt,E.properties=qt,E.renderLists=wt,E.shadowMap=Rt,E.state=_t,E.info=ve}M!==Sn&&(R=new jg(M,e.width,e.height,o,s,r));const yt=new Ox(E,W);this.xr=yt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const A=Tt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Tt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(A){A!==void 0&&(Z=A,this.setSize(F,it,!1))},this.getSize=function(A){return A.set(F,it)},this.setSize=function(A,X,rt=!0){if(yt.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}F=A,it=X,e.width=Math.floor(A*Z),e.height=Math.floor(X*Z),rt===!0&&(e.style.width=A+"px",e.style.height=X+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(F*Z,it*Z).floor()},this.setDrawingBufferSize=function(A,X,rt){F=A,it=X,Z=rt,e.width=Math.floor(A*rt),e.height=Math.floor(X*rt),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(M===Sn){me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(ft)},this.setViewport=function(A,X,rt,tt){A.isVector4?ft.set(A.x,A.y,A.z,A.w):ft.set(A,X,rt,tt),_t.viewport(Y.copy(ft).multiplyScalar(he()).round())},this.getScissor=function(A){return A.copy(vt)},this.setScissor=function(A,X,rt,tt){A.isVector4?vt.set(A.x,A.y,A.z,A.w):vt.set(A,X,rt,tt),_t.scissor(V.copy(vt).multiplyScalar(he()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){_t.setScissorTest(gt=A)},this.setOpaqueSort=function(A){G=A},this.setTransparentSort=function(A){lt=A},this.getClearColor=function(A){return A.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,rt=!0){let tt=0;if(A){let et=!1;if(J!==null){const Dt=J.texture.format;et=p.has(Dt)}if(et){const Dt=J.texture.type,Ht=g.has(Dt),It=U.getClearColor(),zt=U.getClearAlpha(),Yt=It.r,re=It.g,fe=It.b;Ht?(x[0]=Yt,x[1]=re,x[2]=fe,x[3]=zt,W.clearBufferuiv(W.COLOR,0,x)):(y[0]=Yt,y[1]=re,y[2]=fe,y[3]=zt,W.clearBufferiv(W.COLOR,0,y))}else tt|=W.COLOR_BUFFER_BIT}X&&(tt|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(tt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&W.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),U.dispose(),wt.dispose(),ut.dispose(),Kt.dispose(),qt.dispose(),L.dispose(),mt.dispose(),j.dispose(),Pt.dispose(),Jt.dispose(),ot.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",pc),yt.removeEventListener("sessionend",mc),Ni.stop()};function $t(A){A.preventDefault(),Ra("WebGLRenderer: Context Lost."),C=!0}function ae(){Ra("WebGLRenderer: Context Restored."),C=!1;const A=ve.autoReset,X=Rt.enabled,rt=Rt.autoUpdate,tt=Rt.needsUpdate,et=Rt.type;ce(),ve.autoReset=A,Rt.enabled=X,Rt.autoUpdate=rt,Rt.needsUpdate=tt,Rt.type=et}function Ut(A){me("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Me(A){const X=A.target;X.removeEventListener("dispose",Me),Xe(X)}function Xe(A){gi(A),qt.remove(A)}function gi(A){const X=qt.get(A).programs;X!==void 0&&(X.forEach(function(rt){ot.releaseProgram(rt)}),A.isShaderMaterial&&ot.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,rt,tt,et,Dt){X===null&&(X=se);const Ht=et.isMesh&&et.matrixWorld.determinantAffine()<0,It=If(A,X,rt,tt,et);_t.setMaterial(tt,Ht);let zt=rt.index,Yt=1;if(tt.wireframe===!0){if(zt=j.getWireframeAttribute(rt),zt===void 0)return;Yt=2}const re=rt.drawRange,fe=rt.attributes.position;let Vt=re.start*Yt,de=(re.start+re.count)*Yt;Dt!==null&&(Vt=Math.max(Vt,Dt.start*Yt),de=Math.min(de,(Dt.start+Dt.count)*Yt)),zt!==null?(Vt=Math.max(Vt,0),de=Math.min(de,zt.count)):fe!=null&&(Vt=Math.max(Vt,0),de=Math.min(de,fe.count));const ke=de-Vt;if(ke<0||ke===1/0)return;Pt.setup(et,tt,It,rt,zt);let Ce,Ee=ct;if(zt!==null&&(Ce=T.get(zt),Ee=Ct,Ee.setIndex(Ce)),et.isMesh)tt.wireframe===!0?(_t.setLineWidth(tt.wireframeLinewidth*he()),Ee.setMode(W.LINES)):Ee.setMode(W.TRIANGLES);else if(et.isLine){let je=tt.linewidth;je===void 0&&(je=1),_t.setLineWidth(je*he()),et.isLineSegments?Ee.setMode(W.LINES):et.isLineLoop?Ee.setMode(W.LINE_LOOP):Ee.setMode(W.LINE_STRIP)}else et.isPoints?Ee.setMode(W.POINTS):et.isSprite&&Ee.setMode(W.TRIANGLES);if(et.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const je=et._multiDrawStarts,Wt=et._multiDrawCounts,ln=et._multiDrawCount,xe=zt?T.get(zt).bytesPerElement:1,Ui=qt.get(tt).currentProgram.getUniforms();for(let tn=0;tn<ln;tn++)Ui.setValue(W,"_gl_DrawID",tn),Ee.render(je[tn]/xe,Wt[tn])}else if(et.isInstancedMesh)Ee.renderInstances(Vt,ke,et.count);else if(rt.isInstancedBufferGeometry){const je=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Wt=Math.min(rt.instanceCount,je);Ee.renderInstances(Vt,ke,Wt)}else Ee.render(Vt,ke)};function dc(A,X,rt,tt){I!==null&&A.isNodeMaterial&&I.setObject(tt,A),st===!0&&ht.setState(A,rt,!1),A.transparent===!0&&A.side===Ie&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,Ws(A,X,tt),A.side=Ji,A.needsUpdate=!0,Ws(A,X,tt),A.side=Ie):Ws(A,X,tt)}this.compile=function(A,X,rt=null){rt===null&&(rt=A),I!==null&&I.renderStart(A,X,rt),b=ut.get(rt),b.init(X),S.push(b),rt.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),A!==rt&&A.traverseVisible(function(et){et.isLight&&et.layers.test(X.layers)&&(b.pushLight(et),et.castShadow&&b.pushShadow(et))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),pt=this.localClippingEnabled,st=ht.init(this.clippingPlanes,pt),st===!0&&ht.setGlobalState(this.clippingPlanes,X),I!==null&&Rt.render(b.state.shadowsArray,rt,X);const tt=new Set;return A.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Dt=et.material;if(Dt)if(Array.isArray(Dt))for(let Ht=0;Ht<Dt.length;Ht++){const It=Dt[Ht];dc(It,rt,X,et),tt.add(It)}else dc(Dt,rt,X,et),tt.add(Dt)}),b=S.pop(),I!==null&&I.renderEnd(),tt},this.compileAsync=function(A,X,rt=null){const tt=this.compile(A,X,rt);return new Promise(et=>{function Dt(){if(tt.forEach(function(Ht){const zt=qt.get(Ht).currentProgram;(zt===void 0||zt.isReady())&&tt.delete(Ht)}),tt.size===0){et(A);return}setTimeout(Dt,10)}Tt.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let Ka=null;function Pf(A){Ka&&Ka(A)}function pc(){Ni.stop()}function mc(){Ni.start()}const Ni=new Hh;Ni.setAnimationLoop(Pf),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(A){Ka=A,yt.setAnimationLoop(A),A===null?Ni.stop():Ni.start()},yt.addEventListener("sessionstart",pc),yt.addEventListener("sessionend",mc),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(A,X);const rt=yt.enabled===!0&&yt.isPresenting===!0,tt=R!==null&&(J===null||rt)&&R.begin(E,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(X),X=yt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,X,J),b=ut.get(A,S.length),b.init(X),b.state.textureUnits=Kt.getTextureUnits(),S.push(b),at.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?Q.setFromArrayCamera(X):nt.setFromProjectionMatrix(at,On,X.reversedDepth),pt=this.localClippingEnabled,st=ht.init(this.clippingPlanes,pt),w=wt.get(A,d.length),w.init(),d.push(w),this.info.render.frame++,yt.enabled===!0&&yt.isPresenting===!0){const Ht=E.xr.getDepthSensingMesh();Ht!==null&&$a(Ht,X,-1/0,E.sortObjects)}$a(A,X,0,E.sortObjects),w.finish(),I!==null&&I.updateLights(b.state.lightsArray),E.sortObjects===!0&&w.sort(G,lt),ne=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,ne&&U.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),st===!0&&ht.beginShadows();const et=b.state.shadowsArray;if(Rt.render(et,A,X),st===!0&&ht.endShadows(),(tt&&R.hasRenderPass())===!1){const Ht=w.opaque,It=w.transmissive;if(b.setupLights(),X.isArrayCamera){const zt=X.cameras;if(It.length>0)for(let Yt=0,re=zt.length;Yt<re;Yt++){const fe=zt[Yt];_c(Ht,It,A,fe)}ne&&U.render(A);for(let Yt=0,re=zt.length;Yt<re;Yt++){const fe=zt[Yt];gc(w,A,fe,fe.viewport)}}else It.length>0&&_c(Ht,It,A,X),ne&&U.render(A),gc(w,A,X)}J!==null&&D===0&&(Kt.updateMultisampleRenderTarget(J),Kt.updateRenderTargetMipmap(J)),tt&&R.end(E),A.isScene===!0&&A.onAfterRender(E,A,X),Pt.resetDefaultState(),q=-1,O=null,S.pop(),S.length>0?(b=S[S.length-1],Kt.setTextureUnits(b.state.textureUnits),st===!0&&ht.setGlobalState(E.clippingPlanes,b.state.camera)):b=null,d.pop(),d.length>0?w=d[d.length-1]:w=null,I!==null&&I.renderEnd()};function $a(A,X,rt,tt){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){const Ht=X.isArrayCamera?Q:nt;if(!A.frustumCulled||A.intersectsFrustum(Ht)){tt&&Bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(at);const It=mt.update(A),zt=A.material;zt.visible&&w.push(A,It,zt,rt,Bt.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){const Ht=X.isArrayCamera?Q:nt;if(!A.frustumCulled||A.intersectsFrustum(Ht)){const It=mt.update(A),zt=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Bt.copy(A.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Bt.copy(It.boundingSphere.center)),Bt.applyMatrix4(A.matrixWorld).applyMatrix4(at)),Array.isArray(zt)){const Yt=It.groups;for(let re=0,fe=Yt.length;re<fe;re++){const Vt=Yt[re],de=zt[Vt.materialIndex];de&&de.visible&&w.push(A,It,de,rt,Bt.z,Vt,X)}}else zt.visible&&w.push(A,It,zt,rt,Bt.z,null,X)}}}const Dt=A.children;for(let Ht=0,It=Dt.length;Ht<It;Ht++)$a(Dt[Ht],X,rt,tt)}function gc(A,X,rt,tt){const{opaque:et,transmissive:Dt,transparent:Ht}=A;b.setupLightsView(rt),st===!0&&ht.setGlobalState(E.clippingPlanes,rt),tt&&_t.viewport(Y.copy(tt)),et.length>0&&Ur(et,X,rt),Dt.length>0&&Ur(Dt,X,rt),Ht.length>0&&Ur(Ht,X,rt),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function _c(A,X,rt,tt){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[tt.id]===void 0){const Vt=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[tt.id]=new Bn(1,1,{generateMipmaps:!0,type:Vt?yn:Sn,minFilter:Ri,samples:Math.max(4,Xt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}const Dt=b.state.transmissionRenderTarget[tt.id],Ht=tt.viewport||Y;Dt.setSize(Ht.z*E.transmissionResolutionScale,Ht.w*E.transmissionResolutionScale);const It=E.getRenderTarget(),zt=E.getActiveCubeFace(),Yt=E.getActiveMipmapLevel();E.setRenderTarget(Dt),E.getClearColor(k),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),ne&&U.render(rt);const re=E.toneMapping;E.toneMapping=hi;const fe=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),b.setupLightsView(tt),st===!0&&ht.setGlobalState(E.clippingPlanes,tt),Ur(A,rt,tt),Kt.updateMultisampleRenderTarget(Dt),Kt.updateRenderTargetMipmap(Dt),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let de=0,ke=X.length;de<ke;de++){const Ce=X[de],{object:Ee,geometry:je,material:Wt,group:ln}=Ce;if(Wt.side===Ie&&Ee.layers.test(tt.layers)){const xe=Wt.side;Wt.side=dn,Wt.needsUpdate=!0,xc(Ee,rt,tt,je,Wt,ln),Wt.side=xe,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Kt.updateMultisampleRenderTarget(Dt),Kt.updateRenderTargetMipmap(Dt))}E.setRenderTarget(It,zt,Yt),E.setClearColor(k,K),fe!==void 0&&(tt.viewport=fe),E.toneMapping=re}function Ur(A,X,rt){const tt=X.isScene===!0?X.overrideMaterial:null;for(let et=0,Dt=A.length;et<Dt;et++){const Ht=A[et],{object:It,geometry:zt,group:Yt}=Ht;let re=Ht.material;re.allowOverride===!0&&tt!==null&&(re=tt),It.layers.test(rt.layers)&&xc(It,X,rt,zt,re,Yt)}}function xc(A,X,rt,tt,et,Dt){I!==null&&et.isNodeMaterial&&I.setObject(A,et),A.onBeforeRender(E,X,rt,tt,et,Dt),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),et.onBeforeRender(E,X,rt,tt,A,Dt),et.transparent===!0&&et.side===Ie&&et.forceSinglePass===!1?(et.side=dn,et.needsUpdate=!0,E.renderBufferDirect(rt,X,tt,et,A,Dt),et.side=Ji,et.needsUpdate=!0,E.renderBufferDirect(rt,X,tt,et,A,Dt),et.side=Ie):E.renderBufferDirect(rt,X,tt,et,A,Dt),A.onAfterRender(E,X,rt,tt,et,Dt)}function vc(A){let X=0;for(const rt of A)rt.texture!==null&&X++;return X}function Ws(A,X,rt){X.isScene!==!0&&(X=se);const tt=qt.get(A),et=b.state.lights,Dt=b.state.shadowsArray,Ht=et.state.version,It=ot.getParameters(A,et.state,Dt,X,rt,b.state.lightProbeGridArray),zt=ot.getProgramCacheKey(It);let Yt=tt.programs;tt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,tt.fog=X.fog;const re=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;tt.envMap=L.get(A.envMap||tt.environment,re),tt.envMapRotation=tt.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Yt===void 0&&(A.addEventListener("dispose",Me),Yt=new Map,tt.programs=Yt,tt.programVariants=new Map);let fe=Yt.get(zt);if(fe!==void 0){if(tt.currentProgram===fe&&tt.lightsStateVersion===Ht)return Sc(A,It),fe}else It.uniforms=ot.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,rt,It),A.onBeforeCompile(It,E),fe=ot.acquireProgram(It,zt),Yt.set(zt,fe),tt.uniforms=It.uniforms;const Vt=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Vt.clippingPlanes=ht.uniform),Sc(A,It),tt.needsLights=Nf(A),tt.lightsStateVersion=Ht,tt.needsLights&&(Vt.ambientLightColor.value=et.state.ambient,Vt.lightProbe.value=et.state.probe,Vt.sunLights.value=et.state.sun,Vt.sunLightShadows.value=et.state.sunShadow,Vt.directionalLights.value=et.state.directional,Vt.directionalLightShadows.value=et.state.directionalShadow,Vt.spotLights.value=et.state.spot,Vt.spotLightShadows.value=et.state.spotShadow,Vt.rectAreaLights.value=et.state.rectArea,Vt.ltc_1.value=et.state.rectAreaLTC1,Vt.ltc_2.value=et.state.rectAreaLTC2,Vt.pointLights.value=et.state.point,Vt.pointLightShadows.value=et.state.pointShadow,Vt.hemisphereLights.value=et.state.hemi,Vt.sunShadowMatrix.value=et.state.sunShadowMatrix,Vt.sunShadowCascade.value=et.state.sunShadowCascade,Vt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Vt.spotLightMatrix.value=et.state.spotLightMatrix,Vt.spotLightMap.value=et.state.spotLightMap,Vt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=vc(b.state.lightProbeGridArray),tt.currentProgram=fe,tt.uniformsList=null,fe}function Lf(A,X,rt,tt,et){const Dt=qt.get(A),Ht=Dt.currentProgram.id+","+tt+","+et;let It=Dt.programVariants.get(Ht);return It===void 0?(It=Ws(A,X,rt),Dt.programVariants.set(Ht,It)):(Dt.currentProgram=It,Dt.uniformsList=null,Dt.outputColorSpace=tt,Dt.toneMapping=et),It}function Mc(A){if(A.uniformsList===null){const X=A.currentProgram.getUniforms();A.uniformsList=xa.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Sc(A,X){const rt=qt.get(A);rt.outputColorSpace=X.outputColorSpace,rt.batching=X.batching,rt.batchingColor=X.batchingColor,rt.instancing=X.instancing,rt.instancingColor=X.instancingColor,rt.instancingMorph=X.instancingMorph,rt.skinning=X.skinning,rt.morphTargets=X.morphTargets,rt.morphNormals=X.morphNormals,rt.morphColors=X.morphColors,rt.morphTargetsCount=X.morphTargetsCount,rt.numClippingPlanes=X.numClippingPlanes,rt.numIntersection=X.numClipIntersection,rt.vertexAlphas=X.vertexAlphas,rt.vertexTangents=X.vertexTangents,rt.toneMapping=X.toneMapping}function If(A,X,rt,tt,et){X.isScene!==!0&&(X=se),Kt.resetTextureUnits();const Dt=X.fog,Ht=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?X.environment:null,It=J===null?E.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:pe.workingColorSpace,zt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,Yt=L.get(tt.envMap||Ht,zt),re=tt.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,fe=!!rt.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Vt=!!rt.morphAttributes.position,de=!!rt.morphAttributes.normal,ke=!!rt.morphAttributes.color;let Ce=hi;tt.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ce=E.toneMapping);const Ee=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,je=Ee!==void 0?Ee.length:0,Wt=qt.get(tt),ln=b.state.lights;if(st===!0&&(pt===!0||A!==O)){const De=A===O&&tt.id===q;ht.setState(tt,A,De)}let xe=!1,Ui=!1;tt.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==ln.state.version||et.isBatchedMesh&&Wt.batching===!1||!et.isBatchedMesh&&Wt.batching===!0||et.isBatchedMesh&&Wt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Wt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Wt.instancing===!1||!et.isInstancedMesh&&Wt.instancing===!0||et.isSkinnedMesh&&Wt.skinning===!1||!et.isSkinnedMesh&&Wt.skinning===!0||et.isInstancedMesh&&Wt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Wt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Wt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Wt.instancingMorph===!1&&et.morphTexture!==null||Wt.envMap!==Yt||tt.fog===!0&&Wt.fog!==Dt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==ht.numPlanes||Wt.numIntersection!==ht.numIntersection)||Wt.vertexAlphas!==re||Wt.vertexTangents!==fe||Wt.morphTargets!==Vt||Wt.morphNormals!==de||Wt.morphColors!==ke||Wt.morphTargetsCount!==je||Wt.numLightProbeGrids!==vc(b.state.lightProbeGridArray)?xe=!0:(Wt.outputColorSpace!==It||Wt.toneMapping!==Ce)&&(Ui=!0):(xe=!0,Wt.__version=tt.version);let tn=Wt.currentProgram;(xe===!0||Ui===!0)&&(tn=Ui===!0?Lf(tt,X,et,It,Ce):Ws(tt,X,et),I&&tt.isNodeMaterial&&I.onUpdateProgram(tt,tn,Wt));let Fr=!1,_i=!1,Fi=!1;const ge=tn.getUniforms(),Je=Wt.uniforms;if(_t.useProgram(tn.program)&&(Fr=!0,_i=!0,Fi=!0),tt.id!==q&&(q=tt.id,_i=!0),Fr||O!==A){_t.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ge.setValue(W,"projectionMatrix",A.projectionMatrix),ge.setValue(W,"viewMatrix",A.matrixWorldInverse);const qe=ge.map.cameraPosition;qe!==void 0&&qe.setValue(W,Nt.setFromMatrixPosition(A.matrixWorld)),Xt.logarithmicDepthBuffer&&ge.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&ge.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,_i=!0,Fi=!0)}if(Wt.needsLights&&(ln.state.sunShadowMap.length>0&&ge.setValue(W,"sunShadowMap",ln.state.sunShadowMap,Kt),ln.state.directionalShadowMap.length>0&&ge.setValue(W,"directionalShadowMap",ln.state.directionalShadowMap,Kt),ln.state.spotShadowMap.length>0&&ge.setValue(W,"spotShadowMap",ln.state.spotShadowMap,Kt),ln.state.pointShadowMap.length>0&&ge.setValue(W,"pointShadowMap",ln.state.pointShadowMap,Kt)),et.isSkinnedMesh){ge.setOptional(W,et,"bindMatrix"),ge.setOptional(W,et,"bindMatrixInverse");const De=et.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ge.setValue(W,"boneTexture",De.boneTexture,Kt))}et.isBatchedMesh&&(ge.setOptional(W,et,"batchingTexture"),ge.setValue(W,"batchingTexture",et._matricesTexture,Kt),ge.setOptional(W,et,"batchingIdTexture"),ge.setValue(W,"batchingIdTexture",et._indirectTexture,Kt),ge.setOptional(W,et,"batchingColorTexture"),et._colorsTexture!==null&&ge.setValue(W,"batchingColorTexture",et._colorsTexture,Kt));const Cn=rt.morphAttributes;if((Cn.position!==void 0||Cn.normal!==void 0||Cn.color!==void 0)&&dt.update(et,rt,tn),(_i||Wt.receiveShadow!==et.receiveShadow)&&(Wt.receiveShadow=et.receiveShadow,ge.setValue(W,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&X.environment!==null&&(Je.envMapIntensity.value=X.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=Hx()),_i){if(ge.setValue(W,"toneMappingExposure",E.toneMappingExposure),Wt.needsLights&&Df(Je,Fi),Dt&&tt.fog===!0&&Mt.refreshFogUniforms(Je,Dt),Mt.refreshMaterialUniforms(Je,tt,Z,it,b.state.transmissionRenderTarget[A.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){const De=v;let qe=0;for(const ti of b.state.lightProbeGridArray)ti.texture!==null&&(De.textures[qe]=ti.texture,De.min[qe]=ti.boundingBox.min,De.max[qe]=ti.boundingBox.max,De.resolution[qe]=ti.resolution,qe++);for(const ti in De)De[ti].length=qe;Je.probesSH.value=De.textures,Je.probesMin.value=De.min,Je.probesMax.value=De.max,Je.probesResolution.value=De.resolution}xa.upload(W,Mc(Wt),Je,Kt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(xa.upload(W,Mc(Wt),Je,Kt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&ge.setValue(W,"center",et.center),ge.setValue(W,"modelViewMatrix",et.modelViewMatrix),ge.setValue(W,"normalMatrix",et.normalMatrix),ge.setValue(W,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){const De=tt.uniformsGroups;for(let qe=0,ti=De.length;qe<ti;qe++){const bc=De[qe];Jt.update(bc,tn),Jt.bind(bc,tn)}}return tn}function Df(A,X){A.ambientLightColor.needsUpdate=X,A.lightProbe.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function Nf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,X,rt){const tt=qt.get(A);tt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),qt.get(A.texture).__webglTexture=X,qt.get(A.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:rt,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){const rt=qt.get(A);rt.__webglFramebuffer=X,rt.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,rt=0){J=A,B=X,D=rt;let tt=null,et=!1,Dt=!1;if(A){const It=qt.get(A);if(It.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(W.FRAMEBUFFER,It.__webglFramebuffer),Y.copy(A.viewport),V.copy(A.scissor),$=A.scissorTest,_t.viewport(Y),_t.scissor(V),_t.setScissorTest($),q=-1;return}else if(It.__webglFramebuffer===void 0)Kt.setupRenderTarget(A);else if(It.__hasExternalTextures)Kt.rebindTextures(A,qt.get(A.texture).__webglTexture,qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const re=A.depthTexture;if(It.__boundDepthTexture!==re){if(re!==null&&qt.has(re)&&(A.width!==re.image.width||A.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(A)}}const zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Dt=!0);const Yt=qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Yt[X])?tt=Yt[X][rt]:tt=Yt[X],et=!0):A.samples>0&&Kt.useMultisampledRTT(A)===!1?tt=qt.get(A).__webglMultisampledFramebuffer:Array.isArray(Yt)?tt=Yt[rt]:tt=Yt,Y.copy(A.viewport),V.copy(A.scissor),$=A.scissorTest}else Y.copy(ft).multiplyScalar(Z).floor(),V.copy(vt).multiplyScalar(Z).floor(),$=gt;if(rt!==0&&(tt=z),_t.bindFramebuffer(W.FRAMEBUFFER,tt)&&_t.drawBuffers(A,tt),_t.viewport(Y),_t.scissor(V),_t.setScissorTest($),et){const It=qt.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,rt)}else if(Dt){const It=X;for(let zt=0;zt<A.textures.length;zt++){const Yt=qt.get(A.textures[zt]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+zt,Yt.__webglTexture,rt,It)}}else if(A!==null&&rt!==0){const It=qt.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,It.__webglTexture,rt)}q=-1};function yc(A){const X=qt.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Xt.textureFormatReadable(A.format),X.__typeReadable=Xt.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,rt,tt,et,Dt,Ht,It=0){if(!(A&&A.isWebGLRenderTarget)){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt){_t.bindFramebuffer(W.FRAMEBUFFER,zt);try{const Yt=A.textures[It],re=Yt.format,fe=Yt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It);const Vt=yc(Yt);if(Vt.__formatReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-tt&&rt>=0&&rt<=A.height-et&&W.readPixels(X,rt,tt,et,At.convert(re),At.convert(fe),Dt)}finally{const Yt=J!==null?qt.get(J).__webglFramebuffer:null;_t.bindFramebuffer(W.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(A,X,rt,tt,et,Dt,Ht,It=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt)if(X>=0&&X<=A.width-tt&&rt>=0&&rt<=A.height-et){_t.bindFramebuffer(W.FRAMEBUFFER,zt);const Yt=A.textures[It],re=Yt.format,fe=Yt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+It);const Vt=yc(Yt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const de=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,de),W.bufferData(W.PIXEL_PACK_BUFFER,Dt.byteLength,W.STREAM_READ),W.readPixels(X,rt,tt,et,At.convert(re),At.convert(fe),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const ke=J!==null?qt.get(J).__webglFramebuffer:null;_t.bindFramebuffer(W.FRAMEBUFFER,ke);const Ce=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await _d(W,Ce,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,de),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Dt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(de),W.deleteSync(Ce),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,rt=0){const tt=Math.pow(2,-rt),et=Math.floor(A.image.width*tt),Dt=Math.floor(A.image.height*tt),Ht=X!==null?X.x:0,It=X!==null?X.y:0;Kt.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,rt,0,0,Ht,It,et,Dt),_t.unbindTexture()},this.copyTextureToTexture=function(A,X,rt=null,tt=null,et=0,Dt=0){let Ht,It,zt,Yt,re,fe,Vt,de,ke;const Ce=A.isCompressedTexture?A.mipmaps[Dt]:A.image;if(rt!==null)Ht=rt.max.x-rt.min.x,It=rt.max.y-rt.min.y,zt=rt.isBox3?rt.max.z-rt.min.z:1,Yt=rt.min.x,re=rt.min.y,fe=rt.isBox3?rt.min.z:0;else{const ge=Math.pow(2,-et);Ht=Math.floor(Ce.width*ge),It=Math.floor(Ce.height*ge),A.isDataArrayTexture?zt=Ce.depth:A.isData3DTexture?zt=Math.floor(Ce.depth*ge):zt=1,Yt=0,re=0,fe=0}tt!==null?(Vt=tt.x,de=tt.y,ke=tt.z):(Vt=0,de=0,ke=0);const Ee=At.convert(X.format),je=At.convert(X.type);let Wt;X.isData3DTexture?(Kt.setTexture3D(X,0),Wt=W.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Kt.setTexture2DArray(X,0),Wt=W.TEXTURE_2D_ARRAY):(Kt.setTexture2D(X,0),Wt=W.TEXTURE_2D),_t.activeTexture(W.TEXTURE0),_t.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),_t.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),_t.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment);const ln=_t.getParameter(W.UNPACK_ROW_LENGTH),xe=_t.getParameter(W.UNPACK_IMAGE_HEIGHT),Ui=_t.getParameter(W.UNPACK_SKIP_PIXELS),tn=_t.getParameter(W.UNPACK_SKIP_ROWS),Fr=_t.getParameter(W.UNPACK_SKIP_IMAGES);_t.pixelStorei(W.UNPACK_ROW_LENGTH,Ce.width),_t.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ce.height),_t.pixelStorei(W.UNPACK_SKIP_PIXELS,Yt),_t.pixelStorei(W.UNPACK_SKIP_ROWS,re),_t.pixelStorei(W.UNPACK_SKIP_IMAGES,fe);const _i=A.isDataArrayTexture||A.isData3DTexture,Fi=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){const ge=qt.get(A),Je=qt.get(X),Cn=qt.get(ge.__renderTarget),De=qt.get(Je.__renderTarget);_t.bindFramebuffer(W.READ_FRAMEBUFFER,Cn.__webglFramebuffer),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let qe=0;qe<zt;qe++)_i&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.get(A).__webglTexture,et,fe+qe),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,qt.get(X).__webglTexture,Dt,ke+qe)),W.blitFramebuffer(Yt,re,Yt+Ht,re+It,Vt,de,Vt+Ht,de+It,W.DEPTH_BUFFER_BIT,W.NEAREST);_t.bindFramebuffer(W.READ_FRAMEBUFFER,null),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(et!==0||A.isRenderTargetTexture||qt.has(A)){const ge=qt.get(A),Je=qt.get(X);_t.bindFramebuffer(W.READ_FRAMEBUFFER,P),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,N);for(let Cn=0;Cn<zt;Cn++)_i?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,ge.__webglTexture,et,fe+Cn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,ge.__webglTexture,et),Fi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Je.__webglTexture,Dt,ke+Cn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Je.__webglTexture,Dt),et!==0?W.blitFramebuffer(Yt,re,Yt+Ht,re+It,Vt,de,Vt+Ht,de+It,W.COLOR_BUFFER_BIT,W.NEAREST):Fi?W.copyTexSubImage3D(Wt,Dt,Vt,de,ke+Cn,Yt,re,Ht,It):W.copyTexSubImage2D(Wt,Dt,Vt,de,Yt,re,Ht,It);_t.bindFramebuffer(W.READ_FRAMEBUFFER,null),_t.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Fi?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(Wt,Dt,Vt,de,ke,Ht,It,zt,Ee,je,Ce.data):X.isCompressedArrayTexture?W.compressedTexSubImage3D(Wt,Dt,Vt,de,ke,Ht,It,zt,Ee,Ce.data):W.texSubImage3D(Wt,Dt,Vt,de,ke,Ht,It,zt,Ee,je,Ce):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Dt,Vt,de,Ht,It,Ee,je,Ce.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Dt,Vt,de,Ce.width,Ce.height,Ee,Ce.data):W.texSubImage2D(W.TEXTURE_2D,Dt,Vt,de,Ht,It,Ee,je,Ce);_t.pixelStorei(W.UNPACK_ROW_LENGTH,ln),_t.pixelStorei(W.UNPACK_IMAGE_HEIGHT,xe),_t.pixelStorei(W.UNPACK_SKIP_PIXELS,Ui),_t.pixelStorei(W.UNPACK_SKIP_ROWS,tn),_t.pixelStorei(W.UNPACK_SKIP_IMAGES,Fr),Dt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&W.generateMipmap(Wt),_t.unbindTexture()},this.initRenderTarget=function(A){qt.get(A).__webglFramebuffer===void 0&&Kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Kt.setTextureCube(A,0):A.isData3DTexture?Kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Kt.setTexture2DArray(A,0):Kt.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){B=0,D=0,J=null,_t.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}}const bt=H,Ot=(i,t,e)=>new bt(i,t,e),{lerp:Gt,clamp:Re,smoothstep:Lt,damp:wi}=gl;function Vs(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Nu=(i,t,e)=>{let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1274126177);return n=Math.imul(n^n>>>13,1103515245),((n^n>>>16)>>>0)/4294967296};function be(i,t=0,e=0){const n=Math.floor(i),s=Math.floor(t),r=Math.floor(e),a=m=>m*m*(3-2*m),o=a(i-n),l=a(t-s),c=a(e-r),h=(m,f)=>Gt(Nu(n,s+m,r+f),Nu(n+1,s+m,r+f),o);return Gt(Gt(h(0,0),h(1,0),l),Gt(h(0,1),h(1,1),l),c)}const fr=(i,t,e)=>be(i,t,e)*.55+be(i*2.1+9,t*2.1,e*2.1)*.3+be(i*4.3,t*4.3+5,e*4.3)*.15,jt=(i,t,e={})=>({kind:0,c:i,r:t,k:.2,...e}),_e=(i,t,e,n,s={})=>({kind:1,a:i,b:t,ra:e,rb:n,k:.2,...s});function tc(i,t,e,n){if(i.kind===0){let m=t-i.c[0],f=e-i.c[1],u=n-i.c[2];if(i.tilt){const[y,v,w,b]=i.trig||=[Math.cos(i.tilt[1]),Math.sin(i.tilt[1]),Math.cos(i.tilt[0]),Math.sin(i.tilt[0])],d=w*f+b*u;u=w*u-b*f,f=y*d-v*m,m=y*m+v*d}const[_,M,p]=i.r,g=Math.hypot(m/_,f/M,u/p),x=Math.hypot(m/(_*_),f/(M*M),u/(p*p));return x<1e-6?-Math.min(_,M,p):g*(g-1)/x}const s=i.b[0]-i.a[0],r=i.b[1]-i.a[1],a=i.b[2]-i.a[2],o=t-i.a[0],l=e-i.a[1],c=n-i.a[2],h=Re((o*s+l*r+c*a)/(s*s+r*r+a*a),0,1);return Math.hypot(o-s*h,l-r*h,c-a*h)-(i.ra+(i.rb-i.ra)*h)}function jh(i,t){return(e,n,s)=>{let r=1e3;for(const a of i){const o=tc(a,e,n,s),l=a.k;if(a.cut){const c=Math.max(l-Math.abs(-o-r),0)/l;r=Math.max(r,-o)+c*c*l*.25}else{const c=Math.max(l-Math.abs(o-r),0)/l;r=Math.min(r,o)-c*c*l*.25}}return t?r+t(e,n,s,r):r}}function La(i,t,e=new bt,n=.004){return e.set(i(t.x+n,t.y,t.z)-i(t.x-n,t.y,t.z),i(t.x,t.y+n,t.z)-i(t.x,t.y-n,t.z),i(t.x,t.y,t.z+n)-i(t.x,t.y,t.z-n)).normalize()}function Zi(i,t,e=0,n=new bt){for(let s=0,r;s<5&&Math.abs(r=i(t.x,t.y,t.z))>.002;s++)t.addScaledVector(La(i,t,n),-r);return t.addScaledVector(La(i,t,n),e)}function tf(i,t){const e=new Di;for(const n of i)if(!n.cut)if(n.kind===0){const s=n.tilt?Array(3).fill(Math.max(...n.r)):n.r;e.expandByPoint(Ot(n.c[0]-s[0],n.c[1]-s[1],n.c[2]-s[2])),e.expandByPoint(Ot(n.c[0]+s[0],n.c[1]+s[1],n.c[2]+s[2]))}else for(const[s,r]of[[n.a,n.ra],[n.b,n.rb]])e.expandByPoint(Ot(s[0]-r,s[1]-r,s[2]-r)),e.expandByPoint(Ot(s[0]+r,s[1]+r,s[2]+r));return e.expandByScalar(t)}function ef(i,t,e){const n=t.getSize(new bt).divideScalar(e).ceil().addScalar(1),s=n.x,r=n.y,a=n.z,o=t.min,l=new Float32Array(s*r*a),c=4,h=(w,b,d)=>w+s*(b+r*d);for(let w=0;w<a;w+=c)for(let b=0;b<r;b+=c)for(let d=0;d<s;d+=c){const S=i(o.x+(d+1.5)*e,o.y+(b+1.5)*e,o.z+(w+1.5)*e),R=Math.abs(S)<e*6.5;for(let E=w;E<Math.min(a,w+c);E++)for(let C=b;C<Math.min(r,b+c);C++)for(let I=d;I<Math.min(s,d+c);I++)l[h(I,C,E)]=R?i(o.x+I*e,o.y+C*e,o.z+E*e):S}const m=new Int32Array(l.length).fill(-1),f=[],u=[],_=[0,1,s,s+1,s*r,s*r+1,s*r+s,s*r+s+1],M=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let w=0;w<a-1;w++)for(let b=0;b<r-1;b++)for(let d=0;d<s-1;d++){const S=h(d,b,w);let R=0;for(let P=0;P<8;P++)l[S+_[P]]<0&&(R|=1<<P);if(!R||R===255)continue;let E=0,C=0,I=0,z=0;for(const[P,N]of M){const B=l[S+_[P]],D=l[S+_[N]];if(B<0==D<0)continue;const J=B/(B-D);E+=Gt(P&1,N&1,J),C+=Gt(P>>1&1,N>>1&1,J),I+=Gt(P>>2,N>>2,J),z++}m[S]=f.length/3,f.push(o.x+(d+E/z)*e,o.y+(b+C/z)*e,o.z+(w+I/z)*e)}const p=(w,b,d,S,R)=>R?u.push(w,d,b,w,S,d):u.push(w,b,d,w,d,S);for(let w=1;w<a-1;w++)for(let b=1;b<r-1;b++)for(let d=1;d<s-1;d++){const S=h(d,b,w),R=l[S]<0,E=s,C=s*r;R!==l[S+1]<0&&p(m[S-E-C],m[S-C],m[S],m[S-E],!R),R!==l[S+E]<0&&p(m[S-1-C],m[S-1],m[S],m[S-C],!R),R!==l[S+C]<0&&p(m[S-1-E],m[S-E],m[S],m[S-1],!R)}const g=new Float32Array(f.length),x=new bt,y=new bt;for(let w=0;w<f.length;w+=3){x.fromArray(f,w);for(let b=0;b<2;b++)La(i,x,y),x.addScaledVector(y,-Re(i(x.x,x.y,x.z),-e,e));La(i,x,y).toArray(g,w),x.toArray(f,w)}const v=new we;return v.setAttribute("position",new Zt(f,3)),v.setAttribute("normal",new pn(g,3)),v.setIndex(u),v}function nf(i,t,e,n=.5){let s=0;for(let r=1;r<=4;r++){const a=n*r*r/16;s+=Math.max(0,a-i(t.x+e.x*a,t.y+e.y*a,t.z+e.z*a))/a/4}return 1-Re(s,0,1)}const ha=new St,er=new St;function Wx(i,t,e=14){let n=0;er.setRGB(0,0,0);for(const s of i){if(!s.color)continue;const r=Math.exp(-e*Math.max(-.4,tc(s,t.x,t.y,t.z)));n+=r,ha.set(s.color),er.r+=ha.r*r,er.g+=ha.g*r,er.b+=ha.b*r}return er.multiplyScalar(1/Math.max(n,1e-9))}function Gn(i,{cell:t=.05,bump:e,paint:n,reach:s=.3,sharp:r=14,shade:a=.62}={}){const o=jh(i,e),l=ef(o,tf(i,t*3),t),{position:c,normal:h}=l.attributes,m=new Float32Array(c.count*3),f=new bt,u=new bt;for(let _=0;_<c.count;_++){f.fromBufferAttribute(c,_),u.fromBufferAttribute(h,_);const M=Wx(i,f,r);n&&n(f,u,M),M.multiplyScalar(Gt(a,1,nf(o,f,u,s))).toArray(m,_*3)}return l.setAttribute("color",new pn(m,3)),l.userData.f=o,l}const ye={base:Ot(0,3.62,.98),lift:.73,length:3.75,joints:16},As=Ot(0,-.02,1.86),ec=2+ye.joints,bl=ec+1,ws={yaw:1.75,low:-.63,high:1},Bs=(i,t,e=new bt)=>e.set(Math.sin(i)*Math.cos(t),Math.sin(t),Math.cos(i)*Math.cos(t)),sf=(i,t)=>{if(i<=t[0][0])return t[0][1];for(let e=1;e<t.length;e++)if(i<t[e][0])return Gt(t[e-1][1],t[e][1],Lt(i,t[e-1][0],t[e][0]));return t.at(-1)[1]},rf=i=>1-Lt(i,-.55,.05),af=i=>sf(i,[[-.6,-.72],[-.3,-.42],[.05,-.12],[.6,-.1],[1.12,0]]),of=i=>sf(i,[[-.6,.5],[.2,.5],[.8,.36],[1.1,.2]]),fa=[2.9,.4],Xx=i=>{const t=rf(i),e=t*.2,n=ye.base.y-fa[0],s=ye.base.z-fa[1];return[fa[0]+n*Math.cos(e)-s*Math.sin(e)-t*.32,fa[1]+n*Math.sin(e)+s*Math.cos(e)+t*.26]},Uu=Array.from({length:41},(i,t)=>{const e=Gt(-.75,1.25,t/40),n=af(e),s=of(e),[r,a]=Xx(e);let o=2.5,l=7;for(let c=0;c<24;c++){const h=(o+l)/2,m=ye.base.y+h*Math.sin(e)-As.y*Math.cos(n)-As.z*Math.sin(n),f=ye.base.z+h*Math.cos(e)+As.y*Math.sin(n)-As.z*Math.cos(n);Math.hypot(m-r,f-a)<ye.length*Math.sin(s)/s?o=h:l=h}return o}),lf=i=>{const t=Re((i+.75)/2,0,.9999)*40,e=Math.floor(t);return Gt(Uu[e],Uu[e+1],t-e)};function cf(i){i.lift=Re(i.lift,ws.low,ws.high),i.yaw=Re(i.yaw,-.72,ws.yaw);const{yaw:t,lift:e}=i;i.yaw=Math.max(t,-.72+.58*Lt(e,.18,.45)*(1-Lt(e,.86,.94)));const n=Gt(ws.low,-.2,Lt(t,.7,1.1));return i.lift=Math.max(e,Gt(n,.12,Lt(t,1.5,ws.yaw))),i}const uf=ye.base;function hf(i,t,e=new bt){return Bs(i,t,e).multiplyScalar(lf(t)).add(uf)}const qx=(i,t,e)=>{const n=Bs(i,t),s=Ot(Math.cos(i),0,-Math.sin(i));return e.makeBasis(s,n.clone().cross(s),n)},pi=(i,t=new bt)=>Bs(0,ye.lift,t).multiplyScalar(i*ye.length).add(ye.base),ks=i=>Gt(.64,.44,Lt(i,0,.8))+.2*Math.max(0,1-i*5)**2;function Yx(){const i=Array.from({length:bl},()=>new te),t=Array.from({length:ye.joints},(g,x)=>qx(0,ye.lift,new te).setPosition(pi(x/(ye.joints-1))).invert()),e=new te().makeTranslation(...pi(1).negate()),n=t.map(()=>new te),s=new te,r=i[1],a=[new bt,new bt,new bt,new bt],o=new bt,l=new bt,c=new te,h=Array.from({length:49},()=>new bt),m=new Float32Array(49),f=new bt,u=(g,x)=>{const y=1-g;return x.set(0,0,0).addScaledVector(a[0],y*y*y).addScaledVector(a[1],3*y*y*g).addScaledVector(a[2],3*y*g*g).addScaledVector(a[3],g*g*g)},_={frames:i,joints:n,head:s,nose:f,flat:0,slope:0,stretch:1};_.solve=({yaw:g,lift:x,breath:y=0,nod:v=0,turn:w=0,roll:b=0})=>{const d=rf(x);c.makeRotationY(g*.07),r.makeRotationX(d*.2+y*.006).premultiply(c),o.set(0,2.9,.4),l.copy(o).applyMatrix4(r),r.setPosition(o.x-l.x,o.y-l.y-d*.32+y*.02,o.z-l.z+d*.26),a[0].copy(ye.base).applyMatrix4(r);const S=af(x)+v,R=g*1.08+w;hf(g,x,f),s.makeRotationFromEuler(new bn(-S,R,b,"YXZ")),o.copy(As).applyMatrix4(s),a[3].copy(f).sub(o);const E=o.copy(a[3]).sub(a[0]).length();E>ye.length*.985&&a[3].copy(a[0]).addScaledVector(o,ye.length*.985/E),s.setPosition(a[3]),f.copy(As).applyMatrix4(s),o.copy(a[3]).sub(a[0]);const C=Math.atan2(o.y,Math.hypot(o.x,o.z)),I=Math.atan2(o.x,o.z),z=of(x),P=Bs(Gt(I,g*.3,.5),C+z),N=Bs(I,C-z);let B=.1,D=1.25;for(let $=0;$<13;$++){const k=(B+D)/2*ye.length;a[1].copy(a[0]).addScaledVector(P,k),a[2].copy(a[3]).addScaledVector(N,-k);let K=0;l.copy(a[0]);for(let F=1;F<=48;F++)u(F/48,h[F]),K+=l.distanceTo(h[F]),m[F]=K,l.copy(h[F]);K<ye.length?B=(B+D)/2:D=(B+D)/2}h[0].copy(a[0]),_.stretch=m[48]/ye.length;let J=1;const q=new bt,O=new bt,Y=new bt,V=R;for(let $=0;$<ye.joints;$++){const k=$/(ye.joints-1),K=k*m[48];for(;J<48&&m[J]<K;)J++;const F=(J-1+(K-m[J-1])/Math.max(1e-6,m[J]-m[J-1]))/48;u(F,o),u(Re(F+.01,0,1),Y).sub(u(Re(F-.01,0,1),O)).normalize();const it=Gt(g*.3,V,Lt(k,0,1));q.set(Math.cos(it),0,-Math.sin(it)),q.addScaledVector(Y,-q.dot(Y)).normalize(),O.crossVectors(Y,q),n[$].makeBasis(q,O,Y).setPosition(o),i[2+$].multiplyMatrices(n[$],t[$])}return i[ec].multiplyMatrices(s,e),_.slope=Math.asin(Re((a[3].y-a[0].y)/Math.max(.1,a[3].distanceTo(a[0])),-1,1)),_.flat=1-Lt(_.slope,.32,.72),_};const M=new bt,p=new bt;return _.skin=(g,x,y=new bt)=>{const v=Math.min(bl-2,Math.floor(x)),w=x-v;return M.copy(g).applyMatrix4(i[v]),p.copy(g).applyMatrix4(i[v+1]),y.lerpVectors(M,p,w)},_}const ff=i=>`
uniform vec4 uFrame[${i*3}];
uniform vec3 uChew;
vec3 bone(int i,vec4 p){ return vec3(dot(uFrame[i],p),dot(uFrame[i+1],p),dot(uFrame[i+2],p)); }
vec3 skinned(vec4 p,float c){
  int i=int(min(floor(c),float(${i-2})));
  return mix(bone(i*3,p),bone(i*3+3,p),c-float(i));
}`;function Zx(i){const t=Array.from({length:i*3},()=>new Ae);return{count:i,uniforms:{uFrame:{value:t},uChew:{value:new H}},write(e){e.forEach((n,s)=>{const r=n.elements;for(let a=0;a<3;a++)t[s*3+a].set(r[a],r[4+a],r[8+a],r[12+a])})}}}function wl(i,t,e){return i.onBeforeCompile=n=>{Object.assign(n.uniforms,t.uniforms),n.vertexShader="attribute vec2 aSkin;"+ff(t.count)+`
`+n.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(skinned(vec4(normal,0.),aSkin.x));").replace("#include <begin_vertex>","vec3 transformed=skinned(vec4(position+aSkin.y*uChew,1.),aSkin.x);")},i.customProgramCacheKey=()=>"flex"+t.count,i}const Fu=[-1,0,0,1,0,0,-.8,.5,0,.8,.5,0,0,1,0];function Li(i,{rig:t,width:e=.02,lift:n=.55,rim:s="#ffcba8",rimAmount:r=.3,root:a=.55,tip:o=1.12,wind:l=0,seg:c=1,facing:h=.22}={}){const m=i.length/16,f=new qp;f.setAttribute("position",new Zt(Fu,3)),f.setAttribute("normal",new Zt(Fu.map((x,y)=>+(y%3===2)),3)),f.setIndex([0,1,2,2,1,3,2,3,4]);const u=new Zp(i instanceof Float32Array?i:new Float32Array(i),16);for(const[x,y,v]of[["aRoot",3,0],["aNor",3,3],["aLay",3,6],["color",3,9],["aMix",4,12]])f.setAttribute(x,new Mr(u,y,v));f.instanceCount=m;const _={uTime:{value:0},uGust:{value:1},uWidth:{value:e}},M=new _n({vertexColors:!0,side:Ie}),p=new St(s).multiplyScalar(r);M.onBeforeCompile=x=>{Object.assign(x.uniforms,_,t?.uniforms);const y=(v,w)=>t?`skinned(vec4(${v},${w}),aMix.x)`:`(${v})`;x.vertexShader=`attribute vec3 aRoot,aNor,aLay; attribute vec4 aMix;
      uniform float uTime,uGust,uWidth; varying float vTip;
      ${t?ff(t.count):""}
`+x.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        vTip=position.y;
        vColor.rgb*=mix(${a.toFixed(2)},${o.toFixed(2)},vTip);`).replace("#include <beginnormal_vertex>",`
        vec3 sRoot=${y(t?"aRoot+aMix.w*uChew":"aRoot","1.")};
        vec3 sNor=normalize(${y("aNor","0.")});
        vec3 sLay=normalize(${y("aLay","0.")});
        float h=position.y;
        vec3 bend=sNor*(${n.toFixed(3)}*(h-.32*h*h))+sLay*(h*.4+.6*h*h)*${(1-n*.45).toFixed(3)};
        ${l?`float gust=sin(uTime*1.7+sRoot.x*.9+sRoot.z*.7)+.5*sin(uTime*3.1+sRoot.x*2.3+aMix.z*6.);
        bend+=vec3(.8,0.,.45)*gust*uGust*h*h*${l.toFixed(3)};`:""}
        vec3 eye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
        vec3 aside=normalize(cross(sNor*.4+bend,eye-sRoot));
        vec3 objectNormal=normalize(sNor+aside*position.x*${h.toFixed(2)}+(aMix.z-.5)*.35*sLay);`).replace("#include <begin_vertex>","vec3 transformed=sRoot-sNor*.012+bend*aMix.y+aside*position.x*uWidth*(.7+.6*aMix.z);"),x.fragmentShader=`varying float vTip;
`+x.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`
        float edge=pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
        outgoingLight+=vec3(${p.r.toFixed(3)},${p.g.toFixed(3)},${p.b.toFixed(3)})*edge*vTip;
        #include <opaque_fragment>`)},M.customProgramCacheKey=()=>["strand",t?.count,n,s,r,a,o,l,h].join();const g=new ee(f,M);return g.frustumCulled=!1,g.receiveShadow=!0,g.userData.strands=m,{mesh:g,uniforms:_}}function df(i,t,e,n){const s=i.attributes.position,r=i.attributes.normal,a=i.index.array,o=new Float32Array(a.length/3),l=new H,c=new H,h=new H,m=new H,f=new H,u=new H;let _=0;for(let p=0;p<o.length;p++)l.fromBufferAttribute(s,a[p*3]),c.fromBufferAttribute(s,a[p*3+1]).sub(l),h.fromBufferAttribute(s,a[p*3+2]).sub(l),o[p]=_+=c.cross(h).length();let M=0;for(let p=0;p<t;p++){const g=(p+e())/t*_;for(;M<o.length-1&&o[M]<g;)M++;let x=e(),y=e();x+y>1&&(x=1-x,y=1-y);const v=1-x-y,[w,b,d]=[a[M*3],a[M*3+1],a[M*3+2]];m.set(0,0,0).addScaledVector(l.fromBufferAttribute(s,w),v).addScaledVector(c.fromBufferAttribute(s,b),x).addScaledVector(h.fromBufferAttribute(s,d),y),f.set(0,0,0).addScaledVector(u.fromBufferAttribute(r,w),v).addScaledVector(u.fromBufferAttribute(r,b),x).addScaledVector(u.fromBufferAttribute(r,d),y).normalize(),n(m,f,p,[w,b,d],[v,x,y])}}const Tn=pi(1),Wn=(i,t,e)=>[i,t+Tn.y,e+Tn.z],El=i=>[i(1),i(-1)],pf=[jt([0,3.12,-.1],[1.02,.98,1.62],{k:.3}),jt([0,3.2,.82],[.88,.95,.86],{k:.35}),jt([0,3.2,-1.05],[.98,1,.88],{k:.35})],mf=El(i=>[_e([i*.5,2.75,.92],[i*.54,1.42,1],.44,.255,{k:.3}),_e([i*.54,1.42,1],[i*.55,.22,.98],.265,.235,{k:.12}),_e([i*.56,2.8,-1.1],[i*.57,1.5,-1.3],.56,.28,{k:.35}),_e([i*.57,1.5,-1.3],[i*.57,.22,-1.14],.28,.24,{k:.12})]).flat(),gf=Array.from({length:9},(i,t)=>{const e=pi(t/9),n=pi((t+1)/9);return _e(e.toArray(),n.toArray(),ks(t/9),ks((t+1)/9),{k:t?.04:.42})}),Xa=[jt(Wn(0,.2,.2),[.62,.57,.66],{k:.3}),jt(Wn(0,.3,.55),[.5,.36,.42],{k:.2}),_e(Wn(0,.1,.55),Wn(0,-.07,1.26),.44,.4,{k:.25}),jt(Wn(0,-.04,1.44),[.5,.36,.38],{k:.2}),jt(Wn(0,-.17,1.52),[.42,.24,.32],{k:.12}),...El(i=>jt(Wn(i*.35,-.08,.66),[.3,.32,.38],{k:.2})),...El(i=>_e(Wn(i*.23,.6,0),Wn(i*.27,1.12,-.1),.12,.085,{k:.18}))],_f=[jt(Wn(0,-.43,1.2),[.34,.17,.42],{k:.07})],xf=[...pf,...mf,...gf,...Xa,..._f],ci=jh(xf),Wi=(i,t)=>{let e=1e3;for(let n=0;n<i.length;n++)e=Math.min(e,tc(i[n],t.x,t.y,t.z));return e},Ei=Bs(0,ye.lift),Jx=new bt,Hi=i=>Jx.copy(i).sub(ye.base).dot(Ei)/ye.length;function Xi(i){const t=Wi(Xa,i),e=Wi(gf,i),n=Math.min(Wi(pf,i),Wi(mf,i)),s=Hi(i),r=Lt(i.y,.25,2.5);let a=r;if(i.y>2.2){const o=1+Lt(s,-.16,.05)+15*Re(s,0,1),l=Lt(n-e,-.32,.12);a=Gt(r,o,s>.22?1:l)}return s>.72&&(a=Gt(a,ec,Lt(e-t,-.2,.16)*Lt(s,.72,.95))),a}const Kx=i=>i.z>Tn.z+.5?Lt(Wi(Xa,i)-Wi(_f,i),-.05,.05):0,Ou=new St("#ffeddd"),zu=new St("#ffba98"),Bu=new St("#fff0e4"),Ia=["#f69873","#fbaa88","#f28d6c","#fcb596"].map(i=>new St(i)),$x=new St("#ff8f86");function Qx({quality:i=1}={}){const t=Vs(7),e=new Pe,n=Yx(),s=Zx(bl),r=ef(ci,tf(xf,.2),.068),a=r.attributes.position,o=r.attributes.normal,l=a.count,c=new bt,h=new bt,m=new bt,f=new Float32Array(l*2),u=new Float32Array(l),_=new Float32Array(l);for(let V=0;V<l;V++)c.fromBufferAttribute(a,V),h.fromBufferAttribute(o,V),f[V*2]=Xi(c),f[V*2+1]=Kx(c),u[V]=nf(ci,c,h,.9),_[V]=Hi(c)>.8&&Wi(Xa,c)<.14?1:0;r.setAttribute("aSkin",new pn(f,2));const M=[],p=V=>{const $=Hi(V);return V.y<2.2?.42:$>.08?Gt(.66,.5,$):.74};for(let V=0;V<9e3;V++){const $=Math.floor(t()*l);if(c.fromBufferAttribute(a,$),c.y<1.15||Hi(c)>.9&&_[$])continue;const k=p(c);M.every(K=>K.p.distanceTo(c)>(k+K.s)*.5)&&M.push({p:c.clone(),s:k,tone:Math.floor(t()*4)})}const g={edge:0,seed:null},x=new Map,y=(V,$,k)=>{const K=Math.floor(V*2),F=Math.floor($*2),it=Math.floor(k*2),Z=K*4096+F*64+it;let G=x.get(Z);if(!G){const lt=K/2+.25,ft=F/2+.25,vt=it/2+.25;G=M.filter(gt=>Math.hypot(gt.p.x-lt,gt.p.y-ft,gt.p.z-vt)<1.35),x.set(Z,G)}return G},v=(V,$,k)=>{V+=.07*(be(V*4,$*4,k*4)-.5)*2,$+=.07*(be(V*4+9,$*4,k*4)-.5)*2;let F=9,it=9;for(const Z of y(V,$,k)){const G=Math.hypot(Z.p.x-V,Z.p.y-$,Z.p.z-k)/Z.s;G<F?(it=F,F=G,g.seed=Z):G<it&&(it=G)}return g.edge=it-F,g},w=(V,$,k)=>{const K=V.x,F=V.y-Tn.y,it=V.z-Tn.z;if(k)return $.copy(zu),$.lerp(Ou,Lt(it+(F<0?.25:0)+.12*be(K*6,F*6,2),.95,1.3)*.85),$.lerp(Bu,Lt(-F,.12,.42)*.6),$.lerp($x,.62*Lt(.3-Math.hypot(Math.abs(K)-.58,F+.08,(it-.72)*.9),0,.2)),F>.68&&$.lerp(Ia[2],Lt(F,.68,1.02)),0;const{edge:Z,seed:G}=v(V.x,V.y,V.z),lt=Lt(V.y,1,1.45),ft=Lt(-h.y,.45,.8)*Lt(V.y,1.9,2.3),vt=Lt(Z,.1,.15)*lt*(1-ft)*(1-Lt(G.p.distanceTo(V),.6,.75));return $.copy(Ou).lerp(zu,.28),V.y<1.1&&$.lerp(Bu,.5),$.lerp(Ia[G.tone],vt),vt},b=[[1,3.35,-.45],[1,2.95,.4],[.95,2.75,-1.1],[.9,3.4,-1.4],[-1,3.35,-.45],[-1,2.95,.4],[-.95,2.75,-1.1],[-.9,3.4,-1.4],[.25,3.3,-2]].map(V=>Ot(...V));for(const[V,$]of[[.3,.6],[.4,-1.1],[.62,.9],[.66,-.9]]){const k=pi(V),K=Ot(0,-Ei.z,Ei.y);b.push(k.addScaledVector(K,Math.cos($)*.55).addScaledVector(Ot(1,0,0),Math.sin($)*.55))}const d=[];for(const V of b){const $=M.reduce((lt,ft)=>lt.p.distanceTo(V)<ft.p.distanceTo(V)?lt:ft);if(d.some(lt=>lt.seed===$))continue;const k=Zi(ci,$.p.clone(),0,h).clone(),K=h.clone(),F=Ot(0,1,0).addScaledVector(K,-K.y);Hi(k)>.1&&F.lerp(Ei,.75).addScaledVector(K,-F.dot(K)),F.normalize();const it=F.clone().cross(K),Z=[];for(let lt=0;lt<40;lt++){const ft=lt/40*Math.PI*2;let vt=.05;for(;vt<.46;vt+=.012){m.copy(k).addScaledVector(it,Math.cos(ft)*vt).addScaledVector(F,Math.sin(ft)*vt),Zi(ci,m);const gt=v(m.x,m.y,m.z);if(gt.seed!==$||gt.edge<.13)break}Z.push(vt)}for(let lt=0;lt<3;lt++)for(let ft=0;ft<40;ft++)Z[ft]=(Z[(ft+39)%40]+2*Z[ft]+Z[(ft+1)%40])/4;const G=Z.reduce((lt,ft)=>lt+ft)/40;G<.17||d.push({seed:$,c:k,out:K,up:F,right:it,rim:Z,size:G,chain:Xi(k)})}const S=V=>{for(const $ of d){const k=m.copy(V).sub($.c);if(k.lengthSq()>.25)continue;const K=k.dot($.right),F=k.dot($.up),it=(Math.atan2(F,K)/Math.PI/2+1)%1*40;if(Math.hypot(K,F)<$.rim[Math.floor(it)%40]*.8+.01)return!0}return!1},R=new Float32Array(l*3),E=new St;for(let V=0;V<l;V++)c.fromBufferAttribute(a,V),h.fromBufferAttribute(o,V),w(c,E,_[V]),E.multiplyScalar((Hi(c)>.85?.98:.84)*Gt(.5,1,u[V])).toArray(R,V*3);r.setAttribute("color",new pn(R,3));const C=new ee(r,wl(new _n({vertexColors:!0}),s));C.castShadow=C.receiveShadow=!0,C.frustumCulled=!1,C.customDepthMaterial=wl(new zh({depthPacking:ad}),s),e.add(C);const I=[],z=new bt,P=(V,$,k,K,F,it,Z)=>I.push(V.x,V.y,V.z,$.x,$.y,$.z,k.x,k.y,k.z,K.r,K.g,K.b,F,it,t(),Z);df(r,Math.round(23e4*i),t,(V,$,k,K,F)=>{if(V.y<.36||S(V))return;const it=Hi(V),Z=V.y-Tn.y,G=V.z-Tn.z,lt=_[K[0]]*F[0]+_[K[1]]*F[1]+_[K[2]]*F[2]>.5;let ft=.1;lt?(ft=Gt(.075,.035,Lt(G,.5,1.2)),Z>.62&&(ft=Gt(.07,.1,Lt(Z,.62,1.1))),z.set(V.x*.6,Z>.5?.6:.15+Z*.5,G>.9?-1:-.8)):it>.05?(ft=.09,z.copy(Ei).negate().addScaledVector(Ot(1,0,0),.25*Math.sin(V.y*7))):V.y<2.1?(ft=.07,z.set(0,-1,-.15)):z.set(.12*Math.sin(V.z*6),-.65,-.85);const vt=be(V.x*5,V.y*5,V.z*5)-.5;z.addScaledVector(m.crossVectors($,z),vt*1.1+(t()-.5)*.5),z.addScaledVector($,-z.dot($)).normalize(),w(V,E,lt);const gt=u[K[0]]*F[0]+u[K[1]]*F[1]+u[K[2]]*F[2];E.multiplyScalar(Gt(.55,1.04,gt)*(.9+t()*.2+vt*.16));const nt=Q=>f[K[0]*2+Q]*F[0]+f[K[1]*2+Q]*F[1]+f[K[2]*2+Q]*F[2];P(V,$,z,E,nt(0),ft*(.7+t()*.6),nt(1))});const N=Li(I,{rig:s,width:.017/Math.sqrt(Math.max(i,.25)),lift:.5,rim:"#ffd3b0",rimAmount:.34,root:.6,tip:1.1});e.add(N.mesh),I.length=0;const B=Ot(0,Ei.z,-Ei.y),D=new St("#b8452f"),J=new St("#ff9a5c");for(let V=0;V<9e3*Math.sqrt(i);V++){const $=t()*1.05-.02,k=t()+t()-1;c.copy(pi($)).addScaledVector(B,ks(Math.max(0,$))).addScaledVector(Ot(1,0,0),k*.17),$>.95&&c.set(k*.17,Tn.y+.72-(1.05-$)*1.1,Tn.z-.32+($-.95)*3.4),Zi(ci,c,0,h),h.addScaledVector(Ot(1,0,0),k*.7).normalize(),z.copy(Ei).multiplyScalar(-.6).addScaledVector(Ot(1,0,0),k*.6+(t()-.5)*.4);const K=be($*26,3);E.copy(D).lerp(J,Re(.15+K*.5+t()*.3,0,1)),P(c,h,z.normalize(),E,Xi(c),(.2+K*.16)*(1-Math.abs(k)*.4)*Lt($,-.03,.12),0)}const q=Li(I,{rig:s,width:.026,lift:.92,rim:"#ffb36b",rimAmount:.4,root:.5,tip:1.2});e.add(q.mesh),e.add(nv(d,s,t));const O=iv(N,t);e.add(O.group);for(const[V,$]of[[.55,.98],[-.55,.98],[.57,-1.14],[-.57,-1.14]]){const k=new ee(tv(),new le({color:"#6b3b43",roughness:.42}));k.position.set(V,0,$),k.castShadow=k.receiveShadow=!0,e.add(k)}const Y=new Pe;return e.add(Y),Y.matrixAutoUpdate=!1,{root:e,spine:n,rig:s,face:O,saddle:Y,panes:d,skin:r,pose(V,$){n.solve(V),s.write(n.frames),s.uniforms.uChew.value.copy($),O.group.matrix.copy(n.head),Y.matrix.copy(n.frames[1]),e.updateMatrixWorld(!0)}}}const jx=i=>{let t;return()=>t||=i()},tv=jx(()=>{const i=[[0,0],[.3,0],[.315,.05],[.29,.2],[.25,.33],[.2,.36]].map(([t,e])=>new xt(t,e));return new Ha(i,28)});function ev(){const i=document.createElement("canvas");i.width=1024,i.height=256;const t=i.getContext("2d"),e=["#e2576a","#2f9f9a","#f4f0e0","#7c6bc4"];for(let s=0;s<4;s++){t.save(),t.translate(s*256,0),t.beginPath(),t.rect(0,0,256,256),t.clip();const r=t.createRadialGradient(128,105,8,128,128,170);if(r.addColorStop(0,"#fff6c4"),r.addColorStop(.45,"#ffd070"),r.addColorStop(1,"#e98a3c"),t.fillStyle=r,t.fillRect(0,0,256,256),t.fillStyle="#a8553c",t.fillRect(0,186,256,70),t.fillStyle="#7b3d3a",s===0){t.fillRect(96,146,64,40),t.fillStyle="#4b9b74";for(let a=-2;a<3;a++)t.beginPath(),t.ellipse(128+a*14,122-(2-Math.abs(a))*10,9,28,a*.35,0,7),t.fill()}else if(s===1)for(let a=0;a<7;a++)t.fillStyle=["#cf5a55","#3f8f94","#f3e6c4","#66599b"][a%4],t.fillRect(74+a*16,134-a%3*8,13,52+a%3*8);else s===2?(t.beginPath(),t.ellipse(128,170,34,28,0,0,7),t.arc(128,132,22,0,7),t.moveTo(108,124),t.lineTo(108,98),t.lineTo(124,112),t.lineTo(134,112),t.lineTo(148,98),t.lineTo(148,124),t.fill()):(t.fillRect(124,90,8,96),t.fillStyle="#fff3b8",t.beginPath(),t.moveTo(96,118),t.lineTo(160,118),t.lineTo(146,76),t.lineTo(110,76),t.fill());for(const a of[-1,1]){t.fillStyle=e[s],t.beginPath(),t.moveTo(128+a*128,0),t.lineTo(128+a*18,0),t.quadraticCurveTo(128+a*40,120,128+a*84,150),t.quadraticCurveTo(128+a*66,200,128+a*82,256),t.lineTo(128+a*128,256),t.fill(),t.strokeStyle="#0002",t.lineWidth=5;for(let o=1;o<5;o++)t.beginPath(),t.moveTo(128+a*(24+o*22),0),t.quadraticCurveTo(128+a*(54+o*14),120,128+a*(84+o*9),150),t.stroke()}t.restore()}const n=new Jl(i);return n.colorSpace=mn,n.anisotropy=4,n}function nv(i,t,e){const n=new Pe,s={p:[],c:[],s:[],i:[]},r={p:[],u:[],s:[],i:[]},a=new bt,o=new St,l=(f,u,_,M,p)=>Zi(ci,a.copy(f.c).addScaledVector(f.right,u).addScaledVector(f.up,_),M)&&a.toArray(p,p.length),c=["#fff0d6","#fbe3c2","#ffe9da"];i.forEach((f,u)=>{const _=c[u%3],M=s.p.length/3,p=40,g=[[.83,-.03,.62],[.835,.045,.92],[.81,.07,1.05],[.755,.072,1.05],[.72,.055,.95],[.705,.008,.6]];for(const[b,d,S]of g)for(let R=0;R<p;R++){const E=R/p*Math.PI*2;l(f,Math.cos(E)*f.rim[R]*b,Math.sin(E)*f.rim[R]*b,d,s.p),o.set(_).multiplyScalar(S).toArray(s.c,s.c.length),s.s.push(Xi(a),0)}for(let b=0;b<g.length-1;b++)for(let d=0;d<p;d++){const S=M+b*p+d,R=M+b*p+(d+1)%p;s.i.push(S,R,S+p,R,R+p,S+p)}const x=b=>{const d=(b/Math.PI/2%1+1)%1*p,S=Math.floor(d);return Gt(f.rim[S%p],f.rim[(S+1)%p],d-S)*.73};for(const b of[Math.PI/2,0]){const d=s.p.length/3,S=x(b),R=x(b+Math.PI),E=Math.cos(b),C=Math.sin(b);for(let I=0;I<=8;I++){const z=Gt(-R,S,I/8);for(const[P,N,B]of[[-.014,.008,.65],[-.009,.036,1],[.009,.036,1],[.014,.008,.65]])l(f,E*z-C*P,C*z+E*P+(b?0:.03),N,s.p),o.set(_).multiplyScalar(B).toArray(s.c,s.c.length),s.s.push(Xi(a),0)}for(let I=0;I<8;I++)for(let z=0;z<3;z++){const P=d+I*4+z;s.i.push(P,P+4,P+1,P+1,P+4,P+5)}}{const b=s.p.length/3,d=f.size*.62,S=-f.rim[30]*.8;for(let R=0;R<=10;R++){const E=Gt(-d,d,R/10);for(const[C,I,z]of[[.03,.03,.8],[.03,.13,1.1],[-.012,.135,.95],[-.03,.02,.6]])l(f,E,S+C,I,s.p),o.set("#ffe0b0").multiplyScalar(z).toArray(s.c,s.c.length),s.s.push(Xi(a),0)}for(let R=0;R<10;R++)for(let E=0;E<3;E++){const C=b+R*4+E;s.i.push(C,C+1,C+4,C+1,C+5,C+4)}for(const R of[0,10]){const E=b+R*4;R?s.i.push(E,E+1,E+2,E,E+2,E+3):s.i.push(E,E+2,E+1,E,E+3,E+2)}}const y=r.p.length/3,v=Math.floor(e()*4),w=Math.max(...f.rim)*.72;for(let b=0;b<=5;b++)for(let d=0;d<p;d++){const S=d/p*Math.PI*2,R=f.rim[d]*.74*b/5,E=Math.cos(S)*R,C=Math.sin(S)*R;l(f,E,C,.022,r.p),r.u.push((v+.5+E/w*.46)/4,.5+C/w*.48),r.s.push(Xi(a),0)}for(let b=0;b<5;b++)for(let d=0;d<p;d++){const S=y+b*p+d,R=y+b*p+(d+1)%p;r.i.push(S,S+p,R,R,S+p,R+p)}});const h=(f,u)=>{const _=new we;_.setAttribute("position",new Zt(f.p,3)),_.setAttribute("aSkin",new Zt(f.s,2)),f.c&&_.setAttribute("color",new Zt(f.c,3)),f.u&&_.setAttribute("uv",new Zt(f.u,2)),_.setIndex(f.i),_.computeVertexNormals();const M=new ee(_,wl(u,t));return M.frustumCulled=!1,n.add(M),M},m=ev();return h(s,new le({vertexColors:!0,roughness:.6,side:Ie})).receiveShadow=!0,n.userData.glass=h(r,new le({map:m,emissiveMap:m,emissive:"#ffffff",emissiveIntensity:.7,color:"#9a8f88",roughness:.12,metalness:0})),n}function iv(i,t){const e=new Pe,n=new bt,s=new bt;e.matrixAutoUpdate=!1;const r=(M,p,g)=>Ot(M,p+Tn.y,g+Tn.z),a=(M,p,g,x=0)=>(s.copy(r(M,p,g)),Zi(ci,s,x,n),s.clone().sub(Tn));new zs({color:"#2a1420",roughness:.08,clearcoat:1,clearcoatRoughness:.04});const o=new zs({roughness:.1,clearcoat:1,clearcoatRoughness:.03,map:sv()}),l=new _n({color:"#f59a78"}),c=new le({color:"#3a1b25",roughness:.6}),h=new Ba({color:"#ffffff"}),m=[],f=[];for(const M of[1,-1]){const p=new Pe,g=a(M*.56,.24,.74),x=n.clone().addScaledVector(Ot(0,0,1),.55).addScaledVector(Ot(0,1,0),-.05).normalize();p.position.copy(g).addScaledVector(n,-.085),p.quaternion.setFromRotationMatrix(new te().lookAt(x,Ot(0,0,0),Ot(0,1,0)));const y=.25,v=new ee(new Oe(y,40,28),o);v.scale.set(.92,1.1,.9),v.rotation.y=-Math.PI/2,p.add(v);for(const[B,D,J]of[[-.075,.1,.056],[.07,-.085,.028]]){const q=new ee(new Oe(J,16,12),h);q.position.set(B,D,Math.sqrt(y*y-B*B-D*D)*.93),q.scale.z=.4,p.add(q)}const w=new Pe,b=new ee(new Oe(y*1.09,36,18,0,Math.PI*2,0,Math.PI/2),l);b.scale.set(.96,1.17,1.02),w.add(b);for(let B=0;B<6;B++){const D=Gt(-1.05,1.05,B/5)+M*.12,J=y*1.1,q=Ot(Math.sin(D)*J*.95,.004,Math.cos(D)*J*.95),O=.13+.05*(1-Math.abs(D-M*.45)),Y=q.clone().multiplyScalar(1+O/J).add(Ot(0,.075,0)),V=q.clone().lerp(Y,.55).add(Ot(0,-.032,0)),$=new ji(new yr(q,V,Y),8,.0135,6),k=$.attributes.position,K=new yr(q,V,Y);for(let F=0;F<=8;F++){const it=K.getPointAt(F/8);for(let Z=0;Z<=6;Z++){const G=F*7+Z;s.fromBufferAttribute(k,G).sub(it).multiplyScalar(1.25-F/8*1.1).add(it),k.setXYZ(G,s.x,s.y,s.z)}}w.add(new ee($,c))}p.add(w),m.push(w),e.add(p);const d=new ee(new Oe(.055,18,12),new le({color:"#8f4146",roughness:.7}));d.position.copy(a(M*.19,.12,1.72,-.012)),d.quaternion.setFromUnitVectors(Ot(0,0,1),n),d.rotateZ(M*.5),d.scale.set(1,.66,.35),e.add(d);const S=new ee(new Oe(.135,20,14),new _n({color:"#8f3a30"}));S.position.set(M*.275,1.2,-.11),S.castShadow=!0,e.add(S);const R=[],E=new St("#a5432f"),C=new St("#e87a4c"),I=new bt,z=new bt,P=new St;for(let B=0;B<1500;B++)I.set(t()-.5,t()-.5,t()-.5).normalize(),z.set(t()-.5,t()-.2,t()-.5).addScaledVector(I,-z.dot(I)).normalize(),P.copy(E).lerp(C,t()),R.push(S.position.x+I.x*.13,S.position.y+I.y*.13,S.position.z+I.z*.13,I.x,I.y,I.z,z.x,z.y,z.z,P.r,P.g,P.b,0,.09+t()*.04,t(),0);e.add(Li(R,{width:.013,lift:.95,rim:"#ffb27a",rimAmount:.4,root:.55,tip:1.2}).mesh);const N=rv(M,t);N.position.set(M*.5,.46,-.06),e.add(N),f.push(N)}const u=[];for(let M=0;M<=28;M++){const p=Gt(-1,1,M/28),g=Math.abs(p)**3;u.push(a(Math.sin(p*1.25)*.52,-.3+g*.14,1.32+Math.cos(p*1.35)*.55,.004))}const _=new ee(new ji(new Ir(u),60,.0165,6),new le({color:"#8a3a3f",roughness:.8}));return e.add(_),{group:e,ears:f,blink(M){for(const p of m)p.rotation.x=Gt(-.62,.6,M)}}}function sv(){const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#2b131c",t.fillRect(0,0,256,256);const e=t.createRadialGradient(128,158,6,128,140,64);e.addColorStop(0,"#b5623a"),e.addColorStop(.55,"#6e2f2b"),e.addColorStop(1,"#2b131c"),t.fillStyle=e,t.beginPath(),t.ellipse(128,138,40,62,0,0,7),t.fill(),t.fillStyle="#16070d",t.beginPath(),t.ellipse(128,122,20,34,0,0,7),t.fill();const n=new Jl(i);return n.colorSpace=mn,n}function rv(i,t){const e=new Pe,n=[jt([0,.36,0],[.19,.4,.075],{k:.05,color:"#ffb185"}),_e([0,-.06,0],[0,.12,0],.085,.1,{k:.12,color:"#ffb185"}),jt([0,.36,.1],[.125,.3,.075],{k:.05,cut:!0})],s=Gn(n,{cell:.032,reach:.12,paint(c,h,m){const f=h.z>.2&&(c.x/.14)**2+((c.y-.36)/.31)**2<1;m.set(f?"#ff9f93":"#ffb58c"),c.y>.66&&m.lerp(Ia[2],.7)}}),r=new ee(s,new _n({vertexColors:!0}));r.castShadow=!0,e.add(r);const a=[],o=new St,l=new bt;return df(s,5200,t,(c,h)=>{const m=h.z>.1&&(c.x/.13)**2+((c.y-.36)/.3)**2<1;m&&t()<.72||(o.set(m?"#ffd9c4":"#ffbb90"),c.y>.6&&o.lerp(Ia[2],Lt(c.y,.6,.74)*.8),o.multiplyScalar(.88+t()*.24),l.set(c.x*1.6+(t()-.5)*.4,1,0).addScaledVector(h,-l.dot(h)).normalize(),a.push(c.x,c.y,c.z,h.x,h.y,h.z,l.x,l.y,l.z,o.r,o.g,o.b,0,m?.12:.06+t()*.03,t(),0))}),e.add(Li(a,{width:.012,lift:.5,rim:"#ffd3b0",rimAmount:.4,root:.62,tip:1.12}).mesh),e.rotation.order="ZYX",e.userData.side=i,e}const av=2,Gi=56,bi=66,ov=[[0,.76,.06],[0,.74,.32],[0,.66,.58],[0,.5,.86],[0,.4,1.14],[0,.36,1.42],[0,.22,1.7],[0,.02,1.88]];function lv(i){const t=pi(1),e=new bt,n=ov.map(x=>({p:Zi(ci,Ot(...x).add(t),.02,e).sub(t),n:e.clone()})),s=Gi+1+n.length,r=Array.from({length:s},()=>new bt),a=r.map(()=>new bt),o=r.map(()=>new bt),l=new Float32Array(s),c=new bt,h=new bt,m=new bt,f=new bt,u=new bt,_=Ot(0,1,0),M=[new bt,new bt,new bt,new bt,new bt,new bt],p={length:0,count:s,pos:r};p.update=()=>{const{joints:x,flat:y,head:v}=i;for(let w=0;w<=Gi;w++){const b=w/Gi,d=b*(ye.joints-1),S=Math.min(ye.joints-2,Math.floor(d)),R=d-S;x[S].extractBasis(M[0],M[1],M[2]),x[S+1].extractBasis(M[3],M[4],M[5]),c.lerpVectors(M[0],M[3],R).normalize(),h.lerpVectors(M[1],M[4],R).normalize(),f.setFromMatrixPosition(x[S]).lerp(u.setFromMatrixPosition(x[S+1]),R);const E=Math.PI*2*av*b*(1-y);m.copy(h).multiplyScalar(Math.cos(E)).addScaledVector(c,-Math.sin(E)),r[w].copy(f).addScaledVector(m,ks(b)+Gt(.2,.075,y)),a[w].copy(_).addScaledVector(m,-m.y).normalize().lerp(m,Math.max(y,1-Math.min(1,b*9))).normalize(),o[w].copy(m)}n.forEach((w,b)=>{const d=Gi+1+b;r[d].copy(w.p).applyMatrix4(v),a[d].copy(w.n).transformDirection(v),o[d].set(1,0,0).transformDirection(v)}),l[0]=0;for(let w=1;w<s;w++)l[w]=l[w-1]+r[w].distanceTo(r[w-1]);p.length=l[s-1]};const g=x=>x<=1?x*Gi:Gi+(x-1)*n.length;return p.at=(x,y)=>{const v=Re(g(x),0,s-1.001),w=Math.floor(v),b=v-w;return y.pos.lerpVectors(r[w],r[w+1],b),y.up.lerpVectors(a[w],a[w+1],b).normalize(),y.dir.subVectors(r[w+1],r[w]),y.pace=y.dir.length()*(x<=1?Gi:n.length),w>0&&y.dir.lerp(f.subVectors(r[w],r[w-1]),.5*(1-b)),y.dir.normalize(),y.out?.lerpVectors(o[w],o[w+1],b).normalize(),y},p.sample=()=>({pos:new bt,up:new bt,dir:new bt,out:new bt,pace:1}),p}function cv(i,t){const e=new Pe,n=.19,s=new Ga;s.moveTo(-n,.045),s.quadraticCurveTo(-n-.035,.05,-n-.03,0),s.quadraticCurveTo(-n,-.045,-.1,-.03),s.lineTo(.1,-.03),s.quadraticCurveTo(n,-.045,n+.03,0),s.quadraticCurveTo(n+.035,.042,n,.045),s.quadraticCurveTo(n-.03,.042,n-.045,.02),s.quadraticCurveTo(n-.08,0,0,-.004),s.quadraticCurveTo(-n+.08,0,-n+.045,.02),s.quadraticCurveTo(-n+.03,.05,-n,.045);const r=new Dr(s,{depth:.13,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:2,curveSegments:6});r.translate(0,0,-.065);const a=new kn(r,new le({roughness:.5}),bi),o=["#ffdca8","#f8cd94","#ffdca8","#f8cd94","#ffdca8","#35b3a8"].map(v=>new St(v)),l=new Be(.014,.018,.26,7).translate(0,.13,0),c=new kn(l,new le({color:"#c9803f",roughness:.5}),bi/3),h=new Be(.011,.011,1,6).rotateX(Math.PI/2),m=new kn(h,new le({color:"#f7e2b8",roughness:.9}),bi);for(let v=0;v<bi;v++)a.setColorAt(v,o[v%o.length]);for(const v of[a,c,m])v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,e.add(v);const f=i.sample(),u=new te,_=new bt,M=new bt,p=new bt,g=new bt,x=new bt,y=new bt;return{root:e,update(){const{flat:v}=t;for(let w=0;w<bi;w++){if(i.at((w+.6)/bi,f),p.copy(f.dir).addScaledVector(f.up,-f.dir.dot(f.up)).normalize(),_.crossVectors(f.up,p),M.copy(f.up).addScaledVector(p,.16*v).normalize(),p.crossVectors(_,M),u.makeBasis(_,M,p).setPosition(f.pos),a.setMatrixAt(w,u),w%3)continue;const b=_.dot(f.out)>-.2?1:-1;if(g.copy(f.pos).addScaledVector(_,b*.2).addScaledVector(M,.03),u.makeBasis(_,M,p).setPosition(g),c.setMatrixAt(w/3,u),g.addScaledVector(M,.25),w){y.lerpVectors(x,g,.5).addScaledVector(f.up,-.035*(1-v*.6));for(const[d,S,R]of[[0,x,y],[1,y,g]]){p.subVectors(R,S);const E=p.length();p.divideScalar(E),_.crossVectors(M,p).normalize();const C=p.clone().cross(_);u.makeBasis(_,C,p.multiplyScalar(E)).setPosition(S.clone().lerp(R,.5)),m.setMatrixAt((w/3-1)*2+d,u)}}x.copy(g)}u.makeScale(0,0,0);for(let w=(bi/3-1)*2;w<bi;w++)m.setMatrixAt(w,u);for(const w of[a,c,m])w.instanceMatrix.needsUpdate=!0}}}function ku(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const m=i[h];let f=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in m.attributes){if(!n.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;r[_]===void 0&&(r[_]=[]),r[_].push(m.attributes[_]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in m.morphAttributes){if(!s.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[_].length!==i[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;a[_]===void 0&&(a[_]=[]),a[_].push(m.morphAttributes[_]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let _;if(e)_=m.index.count;else if(m.attributes.position!==void 0)_=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,_,h),c+=_}}if(e){let h=0;const m=[];for(let f=0;f<i.length;++f){const u=i[f].index;for(let _=0;_<u.count;++_)m.push(u.getX(_)+h);h+=i[f].attributes.position.count}l.setIndex(m)}for(const h in r){const m=Gu(r[h]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,m)}for(const h in a){const m=a[h][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<m;++f){const u=[];for(let M=0;M<a[h].length;++M)u.push(a[h][M][f]);const _=Gu(u);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(_)}}}return l}function Gu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new pn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const m=l/e;for(let f=0,u=h.count;f<u;f++)for(let _=0;_<e;_++){const M=h.getComponent(f,_);o.setComponent(f+m,_,M)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Qe={x:2,y:.2,z:-1.7,turn:-.75},hn={x:-1.55,z:2.35,rx:3.75,rz:2.55,level:0},Fe={x:7.5,z:6.7},uv={nest:Ot(-1.18,7.34,-.5)},sn=Vs(21),Ne=(i,t)=>i+sn()*(t-i),zn=new Ir([[-4.55,2.45],[-5.45,1.75],[-6.05,.4],[-6,-1.3],[-5.2,-3],[-3.85,-4.25],[-2.2,-4.95],[-.7,-5.05]].map(([i,t])=>Ot(i,0,t))),Tl=96,Hu=zn.getSpacedPoints(Tl),Al=zn.getLength(),nc=i=>Gt(.05,-.2,Lt(i,0,.85));function Rl(i,t){let e=99,n=0;for(let s=0;s<=Tl;s++){const r=(Hu[s].x-i)**2+(Hu[s].z-t)**2;r<e&&(e=r,n=s)}return[Math.sqrt(e),n/Tl]}const qi=(i,t)=>{const e=Math.atan2(t-hn.z,i-hn.x);return Math.hypot((i-hn.x)/hn.rx,(t-hn.z)/hn.rz)*(1+.055*Math.sin(e*3+1)+.035*Math.sin(e*5+2.2))},hv=[[.55,.98],[-.55,.98],[.57,-1.14],[-.57,-1.14]].map(([i,t])=>{const e=Math.cos(Qe.turn),n=Math.sin(Qe.turn);return[Qe.x+i*e+t*n,Qe.z-i*n+t*e]}),Da=[.15,-5];function Te(i,t){const e=Math.hypot(i/Fe.x,t/Fe.z);let n=.3+(fr(i*.7+4,1,t*.7)-.5)*.3;n+=(1-Lt(e,.8,.97))*2.7*Math.exp(-(((i-2.6)/2.1)**2+((t+5.1)/1.25)**2)),n+=.35*Math.exp(-(((i+3.5)/1.3)**2+((t+1.7)/1.2)**2));for(const[l,c]of hv)n=Gt(n,.2,1-Lt(Math.hypot(i-l,t-c),.35,.8));n=Gt(n,.3,1-Lt(Math.hypot(i-4.24,t+3.37),.5,1.2));const s=qi(i,t);s<1.15&&(n=Gt(-.9,n,Lt(s,.5,1.13)**.8));const[r,a]=Rl(i,t);if(r<1.1){const l=nc(a)+(r/.55)**2*.24;n=Math.min(n,Gt(l,n,Lt(r,.55,1.05)))}const o=Math.hypot((i-Da[0])/1.25,(t-Da[1])/.72);return n=Gt(n,Math.min(n,-.08),Lt(-t,4.9,5.7)*(1-Lt(Math.abs(i-.35),.95,1.75))),o<1.3&&(n=Gt(-.42,n,Lt(o,.4,1.3))),n-.5*Lt(e,.93,1)**2}function fv(i,{quality:t=1}={}){const e=new Pe;i.add(e);const n=["#58b98a","#7ccf8c","#a3dc86"].map(N=>new St(N)),s=new St("#ffe3c4"),r=new St("#d9b596"),a=new St("#4aa79c"),o=["#c6b4dc","#f4d3cf","#a996cc","#fbe6da","#b9a5d6","#8f7fbb"].map(N=>new St(N)),l=new St,c=118,h=260,m=34,f=[],u=[],_=[],M=(N,B,D)=>{const[J]=Rl(N,B),q=qi(N,B),O=Math.hypot((N-Da[0])/1.25,(B-Da[1])/.72),Y=be(N*2.2,3,B*2.2)*.12;return Lt(q+Y,1.02,1.11)*Lt(J+Y,.55,.72)*Lt(O+Y,1.05,1.25)*Lt(Math.hypot(N-1.25,(B+5.35)*.9)+Y,.42,.6)};for(let N=0;N<=c+m;N++)for(let B=0;B<=h;B++){const D=B/h*Math.PI*2,J=Math.cos(D),q=Math.sin(D),O=1+.03*Math.sin(D*3+.5)+.018*Math.sin(D*7+1)+.03*(be(J*3+9,q*3+9)-.5);if(N<=c){const Y=(N/c)**.72*O,V=J*Y*Fe.x,$=q*Y*Fe.z,k=Te(V,$);f.push(V,k,$);const K=M(V,$),F=fr(V*.8,7,$*.8);l.copy(n[0]).lerp(n[1],Lt(F,.3,.55)).lerp(n[2],Lt(F,.55,.75)),l.multiplyScalar(.8);const it=s.clone().lerp(r,1-Lt(k,-.02,.1)).lerp(a,1-Lt(k,-.55,-.05));it.multiplyScalar(.94+.12*be(V*14,$*14)),it.lerp(l,K).toArray(u,u.length)}else{const Y=(N-c)/m,V=Math.abs((Y*6+.35*be(J*2+5,q*2+5))%1-.5),$=(1-Y**1.7)*(1+.035*(V-.25)+.11*(be(J*2.6+3,Y*2.5,q*2.6+3)-.5)*Lt(Y,0,.2)),k=J*O*Fe.x*$,K=q*O*Fe.z*$,F=Te(J*O*Fe.x,q*O*Fe.z),it=Gt(F,-3.45+.7*(.5-be(J*4,q*4))*(1-Lt(Y,.5,1)),Y**.9);f.push(k,it,K);const Z=(-it*1.9+.7*be(J*2,q*2)+10)%6,G=Math.floor(Z);l.copy(o[G]).lerp(o[(G+1)%6],Lt(Z-G,.7,1)).multiplyScalar(.86+.2*be(J*20,it*6,q*20)),Y<.05&&l.lerp(n[0],1-Y/.05),l.multiplyScalar(Gt(1,.72,Y)).toArray(u,u.length)}if(N&&B){const Y=N*(h+1)+B,V=Y-h-1;_.push(V-1,V,Y-1,Y-1,V,Y)}}const p=new we;p.setAttribute("position",new Zt(f,3)),p.setAttribute("color",new Zt(u,3)),p.setIndex(_),p.computeVertexNormals();const g=new ee(p,new le({vertexColors:!0,roughness:.95}));g.receiveShadow=!0,e.add(g);const x=new le({vertexColors:!0,roughness:.82}),y=(N,B,D,J,q=1,O=0,Y=!0)=>{const V=new ee(N,x);return V.position.set(B,D,J),V.rotation.y=O,V.scale.setScalar(q),V.castShadow=V.receiveShadow=Y,e.add(V),V},v=[0,1,2,3].map(N=>Gn([jt([0,.1,0],[.5,.3+N*.05,.4],{k:.2,color:["#c9b9dd","#e9d3d6","#b3a4d0","#d8c8e2"][N]}),jt([.25,.05,.12],[.3,.22,.3],{k:.18,color:"#bcaed6"})],{cell:.07,bump:(B,D,J)=>(fr(B*3+N*7,D*3,J*3)-.5)*.16,paint:(B,D,J)=>D.y>.55&&N%2&&J.lerp(new St("#7dc98c"),Lt(D.y+(be(B.x*9,B.z*9)-.5)*.5,.6,.85))})),w=v.map(()=>[]),b=(N,B,D,J=.05)=>w[Math.floor(sn()*4)].push([N,Te(N,B)-J*D,B,D,sn()*6.3]);for(let N=0;N<64;N++){const B=N/64*Math.PI*2+Ne(-.04,.04),D=Ne(.98,1.06),J=hn.x+Math.cos(B)*hn.rx*D,q=hn.z+Math.sin(B)*hn.rz*D;Rl(J,q)[0]<.7||B>-.1&&B<.75||B>4.9&&B<5.75||sn()<.3||b(J,q,Ne(.28,.75))}for(let N=0;N<74;N++){const B=Ne(.04,.95),D=zn.getPointAt(B),J=zn.getTangentAt(B),q=N%2?1:-1,O=Ne(.62,.86);b(D.x+J.z*q*O,D.z-J.x*q*O,Ne(.16,.5))}for(let N=0;N<26;N++)b(Ne(-6,6),Ne(-6,5.5),Ne(.12,.35));for(let N=0;N<260;N++){const B=Ne(.03,1),D=zn.getPointAt(B),J=zn.getTangentAt(B),q=Ne(-.45,.45);b(D.x+J.z*q,D.z-J.x*q,Ne(.05,.13),0)}const d=new te,S=new bn,R=new Rn;w.forEach((N,B)=>{const D=new kn(v[B],x,N.length);N.forEach(([J,q,O,Y,V],$)=>D.setMatrixAt($,d.compose(Ot(J,q,O),R.setFromEuler(S.set(0,V,0)),Ot(Y,Y*Ne(.8,1.15),Y)))),D.castShadow=D.receiveShadow=!0,e.add(D)});const E=[],C=new bt,I=new St,z=Math.round(62e3*t);for(let N=0;N<z;N++){const B=sn()*Math.PI*2,D=Math.sqrt(sn())*.975,J=Math.cos(B)*D*Fe.x,q=Math.sin(B)*D*Fe.z,O=M(J,q);if(O<.35||Math.hypot(J+3.55,q+1.75)<.45)continue;const Y=Te(J,q),V=fr(J*.8,7,q*.8),$=be(J*3.4,1,q*3.4);C.set(Te(J-.05,q)-Te(J+.05,q),.1,Te(J,q-.05)-Te(J,q+.05)).normalize(),l.copy(n[0]).lerp(n[1],Lt(V,.3,.55)).lerp(n[2],Lt(V,.55,.75)),l.lerp(I.set("#d3ea8d"),sn()*sn()*.5).multiplyScalar(.82+sn()*.24);const k=Gt(.1,.27,$)*Gt(.6,1.15,sn())*O,K=sn()*6.3;E.push(J,Y,q,C.x,C.y,C.z,Math.cos(K),.1,Math.sin(K),l.r,l.g,l.b,0,k,sn(),0)}const P=Li(E,{width:.02,lift:1.05,wind:.16,rim:"#eaffb0",rimAmount:.12,root:.62,tip:1.2,facing:.35});return e.add(P.mesh),dv(e,M),pv(e),{root:e,ground:g,meadow:P,add:y,clay:x,lushness:M}}function dv(i,t){const e=(m,f,u)=>{const _=new $n(f,m,2,4);_.translate(0,m/2,0);const M=_.attributes.position;for(let p=0;p<M.count;p++){const g=M.getY(p)/m;M.setX(p,M.getX(p)*Math.sin(Math.PI*(.16+.76*g))),M.setZ(p,u*g*g*m-Math.abs(M.getX(p))*.3)}return _.rotateX(-Math.PI/2)},n=(m,f,u,_,M,p)=>{const g=[];for(let E=0;E<m;E++)g.push(e(f,u,_).rotateY(E/m*Math.PI*2));const x=ku(g),y=[],v=new St(M),w=new St(p),b=new St;for(let E=0;E<x.attributes.position.count;E++)b.copy(w).lerp(v,Lt(Math.hypot(x.attributes.position.getX(E),x.attributes.position.getZ(E))/f,.1,.55)).toArray(y,E*3);const d=new Oe(f*.24,10,6).scale(1,.6,1).translate(0,f*.08,0),S=d.attributes.position.count;for(let E=0;E<S;E++)new St("#ffc94d").toArray(y,y.length);const R=ku([x,d]);return R.setAttribute("color",new Zt(y,3)),R.computeVertexNormals(),R},s=[n(6,.1,.085,.35,"#ffffff","#fff3c9"),n(5,.095,.1,.7,"#ff8f9c","#ffd3b8"),n(7,.085,.06,.2,"#a08be8","#e8dcff")],r=s.map(()=>[]);for(let m=0;m<900;m++){const f=Ne(-6.8,6.8),u=Ne(-6,6.1);Math.hypot(f/Fe.x,u/Fe.z)>.93||t(f,u)<.8||be(f*.75+30,u*.75)<.5||r[Math.floor(be(f*.5,9,u*.5)*6)%3].push([f,Te(f,u),u])}const a=new le({vertexColors:!0,roughness:.7,side:Ie}),o=new _n({color:"#4fa56f"}),l=new te,c=new Rn,h=new bn;s.forEach((m,f)=>{const u=new kn(m,a,r[f].length),_=new kn(new Be(.008,.012,1,5).translate(0,-.5,0),o,r[f].length);r[f].forEach(([M,p,g],x)=>{const y=Ne(.2,.36),v=Ne(.8,1.35);u.setMatrixAt(x,l.compose(Ot(M,p+y,g),c.setFromEuler(h.set(Ne(0,.6),sn()*6,Ne(-.3,.3))),Ot(v,v,v))),_.setMatrixAt(x,l.compose(Ot(M,p+y,g),c.identity(),Ot(1,y,1)))}),u.castShadow=!0,i.add(u,_)})}function pv(i){const t=[],e=new St,n=[];for(const[l,c,h]of[[-4.3,3.9,26],[-3,.35,16],[1.55,3.7,20],[-5,1.15,10],[-1.25,-4.15,14]])for(let m=0;m<h;m++){const f=l+Ne(-.45,.45),u=c+Ne(-.35,.35),_=sn()*6.3,M=Te(f,u);for(let p=0;p<3;p++)e.set("#3f9f86").lerp(new St("#a6d77f"),sn()*.8),t.push(f,M,u,0,1,0,Math.cos(_+p*2),0,Math.sin(_+p*2),e.r,e.g,e.b,0,Ne(.5,1.05),sn(),0);m%3===0&&n.push([f,M,u,Ne(.75,1.15)])}const s=Li(t,{width:.032,lift:1.25,wind:.09,rim:"#eaffb0",rimAmount:.1,root:.6,tip:1.15});i.add(s.mesh);const r=new kn(new Be(.009,.013,1,6).translate(0,.5,0),new _n({color:"#5aa57a"}),n.length),a=new kn(new $i(.036,.15,6,12),new _n({color:"#a4594a"}),n.length),o=new te;n.forEach(([l,c,h,m],f)=>{r.setMatrixAt(f,o.makeScale(1,m,1).setPosition(l,c,h)),a.setMatrixAt(f,o.makeTranslation(l,c+m,h))}),a.castShadow=!0,i.add(r,a)}const dr=Vs(5),Nn=(i,t)=>i+dr()*(t-i);function vf(i,t,e,n=.16){const s=new we;s.setAttribute("position",new Zt([0,0,0,-.42,.45,.1,0,.5,0,.42,.45,.1,0,1,.06],3)),s.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]),s.computeVertexNormals();const r=new _n({side:Ie});r.onBeforeCompile=x=>{x.uniforms.uTime=r.userData.time={value:0},x.vertexShader=`attribute vec3 puff; uniform float uTime;
`+x.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(puff);").replace("#include <defaultnormal_vertex>","vec3 transformedNormal=normalMatrix*objectNormal;").replace("#include <project_vertex>",`
        vec4 mvPosition=instanceMatrix*vec4(transformed,1.);
        mvPosition.xyz+=.035*vec3(sin(uTime*1.3+mvPosition.x*1.7+mvPosition.y),.4*sin(uTime*1.9+mvPosition.z*3.),cos(uTime*1.1+mvPosition.z*1.6))*position.y;
        mvPosition=modelViewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`),x.fragmentShader=x.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal;")};const a=new kn(s,r,t),o=new Float32Array(t*3),l=i.map(x=>x.r[0]*x.r[2]),c=l.reduce((x,y)=>x+y),h=new bt,m=new bt,f=new Rn,u=new Rn,_=new te,M=new St,p=e.map(x=>new St(x));let g=0;for(;g<t;){let x=dr()*c,y=0;for(;(x-=l[y])>0&&y<i.length-1;)y++;const v=i[y];if(h.set(Nn(-1,1),Nn(-1,1),Nn(-1,1)),h.lengthSq()>1||h.lengthSq()<.01||(h.normalize(),h.y<-.35&&dr()<.75))continue;const w=.86+.24*be(h.x*3+y*5,h.y*3,h.z*3),b=w*Nn(.86,1.04);if(m.set(v.c[0]+h.x*v.r[0]*b,v.c[1]+h.y*v.r[1]*b,v.c[2]+h.z*v.r[2]*b),i.some((E,C)=>C!==y&&((m.x-E.c[0])/E.r[0])**2+((m.y-E.c[1])/E.r[1])**2+((m.z-E.c[2])/E.r[2])**2<.6))continue;h.set(h.x/v.r[0],h.y/v.r[1],h.z/v.r[2]).normalize(),h.toArray(o,g*3),f.setFromUnitVectors(Ot(0,0,1),h.clone().add(Ot(Nn(-.6,.6),Nn(-.2,.7),Nn(-.6,.6))).normalize()),f.multiply(u.setFromAxisAngle(Ot(0,0,1),dr()*6.3));const S=n*Nn(.7,1.3);a.setMatrixAt(g,_.compose(m,f,Ot(S,S,S)));const R=Lt(h.y,-.5,.9)*.75+(w-.86)*1.4+Nn(-.12,.12);M.copy(p[0]).lerp(p[1],Lt(R,0,.55)).lerp(p[2],Lt(R,.6,1.1)),a.setColorAt(g++,M)}return s.setAttribute("puff",new _l(o,3)),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,a}function mv(i,t){const e=new Pe,n=-3.6,s=-1.75,r=Te(n,s);e.position.set(n,r,s),i.add(e);const a="#a87a78",o="#d9ab98",l={k:.22,color:a},c=Gn([_e([0,0,0],[.12,1.4,.05],.42,.27,l),_e([.12,1.4,.05],[-.12,3.2,0],.27,.23,l),_e([-.12,3.2,0],[.1,4.6,.1],.23,.21,l),...[0,1,2,3,4].map(g=>_e([0,.25,0],[Math.cos(g*1.26)*.75,-.14,Math.sin(g*1.26)*.75],.2,.07,l)),_e([.1,4.5,.1],[-1.2,6.2,-.2],.17,.09,l),_e([.1,4.5,.1],[.05,6.4,-.9],.17,.08,l),_e([.05,4.2,.1],[.95,5.6,.55],.2,.15,l),_e([.95,5.6,.55],[1.55,6.52,.9],.15,.1,l),_e([.5,4.95,.35],[.35,6.4,.3],.12,.07,l)],{cell:.075,reach:.4,bump:(g,x,y)=>.035*Math.sin(Math.atan2(y,g)*9+x*2.4+2*be(g*3,x*1.4,y*3)),paint:(g,x,y)=>y.lerp(new St(o),.65*be(g.x*9,g.y*2.2,g.z*9))}),h=new ee(c,t);h.castShadow=h.receiveShadow=!0,e.add(h);const m=[{c:[-1.35,6.75,-.25],r:[1.55,.62,1.25]},{c:[.1,7.25,-1],r:[1.6,.66,1.2]},{c:[-.55,6.95,.85],r:[1.1,.46,.85]},{c:[-2.35,6.2,.5],r:[.85,.38,.75]},{c:[1.5,6.85,-1.35],r:[.95,.42,.8]}],f=new _n({color:"#2f7f70"});for(const g of m){const x=new ee(new Oe(1,24,14),f);x.position.set(...g.c),x.scale.set(g.r[0]*.84,g.r[1]*.8,g.r[2]*.84),x.castShadow=!0,e.add(x)}const u=vf(m,15e3,["#2c8a78","#58b886","#c3e58d"],.19);e.add(u);const _=new kn(new Tr(.075,2),new _n({color:"#fff0a8"}),130),M=new te;for(let g=0;g<130;g++){const x=m[g%5],y=dr()*6.3,v=Nn(.05,1),w=Math.sqrt(1-v*v),b=1.03,d=Nn(.6,1.2);_.setMatrixAt(g,M.makeScale(d,d,d).setPosition(x.c[0]+Math.cos(y)*w*x.r[0]*b,x.c[1]+v*x.r[1]*b,x.c[2]+Math.sin(y)*w*x.r[2]*b))}_.castShadow=!0,e.add(_);const p=gv();return p.root.position.copy(uv.nest).add(Ot(-.98,-.36,-.32)),i.add(p.root),{root:e,house:p,update:g=>u.material.userData.time&&(u.material.userData.time.value=g)}}const rn=(i,t=.68)=>new le({color:i,roughness:t});function Rs(i,t,e,n,s,r,a,o){const l=new Ga,c=Math.min(t,e)*.22;l.moveTo(-t/2+c,-e/2).lineTo(t/2-c,-e/2).quadraticCurveTo(t/2,-e/2,t/2,-e/2+c).lineTo(t/2,e/2-c).quadraticCurveTo(t/2,e/2,t/2-c,e/2).lineTo(-t/2+c,e/2).quadraticCurveTo(-t/2,e/2,-t/2,e/2-c).lineTo(-t/2,-e/2+c).quadraticCurveTo(-t/2,-e/2,-t/2+c,-e/2);const h=new ee(new Dr(l,{depth:n,bevelEnabled:!1,curveSegments:3}).translate(0,0,-n/2),s);return h.position.set(r,a,o),h.castShadow=h.receiveShadow=!0,i.add(h),h}function gv(){const i=new Pe,t=rn("#fff0d8"),e=rn("#d99b6c"),n=rn("#2fa9a4",.45),s=rn("#5cc7bb",.45),r=rn("#ff8a76",.5);for(let d=-4;d<=4;d++){const S=2*Math.sqrt(Math.max(.05,.92-(d*.2)**2));Rs(i,.185,.07,S,d%2?e:rn("#e6ae7e"),d*.2,0,0)}const a=new ee(new fn(.93,.035,8,48).rotateX(Math.PI/2),rn("#b97950"));a.position.y=-.06,a.castShadow=!0,i.add(a);for(let d=0;d<15;d++){const S=.72+d/14*5,R=new ee(new Be(.018,.024,.32,8),t);R.position.set(Math.cos(S)*.86,.19,Math.sin(S)*.86),R.castShadow=!0,i.add(R)}const o=new ee(new fn(.86,.023,8,60,5),r);o.rotation.set(Math.PI/2,0,-.72,"XYZ"),o.rotation.set(-Math.PI/2,0,-.72-5),o.position.y=.36,o.castShadow=!0,i.add(o);const l=new Pe;l.position.set(-.26,.04,-.12),l.rotation.y=.75,i.add(l);const c=.46,h=.62,m=new ee(new Be(c,c*.93,h,36,1),t);m.position.y=h/2,m.castShadow=m.receiveShadow=!0,l.add(m);for(let d=0;d<18;d++){const S=d/18*Math.PI*2,R=Rs(l,.018,h-.04,.02,rn("#ecd3ae"),Math.sin(S)*c*.972,h/2,Math.cos(S)*c*.972);R.rotation.y=S}const f=new Be(.088,.088,.028,16,1,!1,-Math.PI/2,Math.PI).rotateX(0);for(let d=0;d<7;d++){const S=d/6,R=Gt(.68,.06,S),E=h-.05+S*.56+.05*Math.sin(S*3),C=Math.max(4,Math.round(R*Math.PI*2/.145));for(let I=0;I<C;I++){const z=(I+d%2/2)/C*Math.PI*2,P=new ee(f,d%2?s:n);P.position.set(Math.sin(z)*R,E,Math.cos(z)*R),P.rotation.set(.74,z,0,"YXZ"),P.scale.set(1,1,1.35),P.castShadow=P.receiveShadow=!0,l.add(P)}}const u=new ee(new ka(.64,.56,36,1,!0),n);u.position.y=h+.2,l.add(u);const _=new ee(new Oe(.07,18,12),r);_.position.y=h+.58,_.castShadow=!0,l.add(_);const M=new le({color:"#4b3440",roughness:.9,emissive:"#ffb648",emissiveIntensity:0}),p=new ee(new Us(.175,32),M);p.position.set(0,.29,c*.985+.012),l.add(p);const g=new ee(new fn(.182,.028,10,36),r);g.position.copy(p.position),l.add(g);const x=[M];for(const d of[1.15,-1.15]){const S=new Pe,R=new le({color:"#5b6f86",roughness:.15,emissive:"#ffc65a",emissiveIntensity:0});S.position.set(Math.sin(d)*c*.975,.36,Math.cos(d)*c*.975),S.rotation.y=d;const E=new ee(new Us(.095,24),R);E.position.z=.014;const C=new ee(new fn(.1,.018,8,28),e);C.position.z=.014,S.add(E,C),Rs(S,.014,.19,.012,e,0,0,.02),Rs(S,.19,.014,.012,e,0,0,.02),l.add(S),x.push(R)}for(const d of[-1,1]){const S=Ot(d*.55,-.06,.25),R=Ot(-.32,-.62,-.25),E=R.clone().sub(S),C=new ee(new Be(.035,.045,E.length(),10),e);C.position.copy(S).addScaledVector(E,.5),C.quaternion.setFromUnitVectors(Ot(0,1,0),E.normalize()),C.castShadow=!0,i.add(C)}const y=new Pe,v=new yr(Ot(.42,.95,-.5),Ot(.5,.62,.15),Ot(0,.98,.72));y.add(new ee(new ji(v,20,.008,5),rn("#fff3d8")));for(const d of[v.v0,v.v2]){const S=new ee(new Be(.015,.02,d.y,8),e);S.position.set(d.x,d.y/2,d.z),y.add(S)}const w=[];for(let d=0;d<7;d++){const S=v.getPoint((d+.5)/7),R=v.getTangent((d+.5)/7),E=new we;E.setAttribute("position",new Zt([-.06,0,0,.06,0,0,0,-.14,0],3)),E.computeVertexNormals();const C=new ee(E,new le({color:["#ff8a76","#ffd166","#43b8ae","#a08be8"][d%4],side:Ie,roughness:.8}));C.position.copy(S),C.rotation.y=Math.atan2(-R.z,R.x),y.add(C),w.push(C)}i.add(y),y.scale.setScalar(.001);const b=Ot();return{root:i,hut:l,lights:x,party:y,flags:w,entry:()=>l.localToWorld(b.set(0,.06,c+.16)).clone(),inside:()=>l.localToWorld(b.set(0,.12,.1)).clone(),chimney:()=>l.localToWorld(b.set(0,h+.72,0)).clone()}}class qa extends ee{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;const n=this,s=e.color!==void 0?new St(e.color):new St(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||qa.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,h=new Xn,m=new H,f=new H,u=new H,_=new te,M=new H(0,0,-1),p=new Ae,g=new H,x=new H,y=new Ae,v=new te,w=new Bn(r,a,{samples:c,type:yn}),b=new Qn({name:l.name!==void 0?l.name:"unspecified",uniforms:Oh.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});b.uniforms.tDiffuse.value=w.texture,b.uniforms.color.value=s,b.uniforms.textureMatrix.value=v,this.material=b,this.onBeforeRender=function(d,S,R){const E=this.getReflectionCamera(R);if(f.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(R.matrixWorld),_.extractRotation(n.matrixWorld),m.set(0,0,1),m.applyMatrix4(_),g.subVectors(f,u),g.dot(m)>0===!0&&this.forceUpdate===!1)return;g.reflect(m).negate(),g.add(f),_.extractRotation(R.matrixWorld),M.set(0,0,-1),M.applyMatrix4(_),M.add(u),x.subVectors(f,M),x.reflect(m).negate(),x.add(f),E.position.copy(g),E.up.set(0,1,0),E.up.applyMatrix4(_),E.up.reflect(m),E.lookAt(x),E.far=R.far,E.updateMatrixWorld(),E.projectionMatrix.copy(R.projectionMatrix),E.projectionMatrix.elements[8]*=-1,E.projectionMatrix.elements[12]*=-1,v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(E.projectionMatrix),v.multiply(E.matrixWorldInverse),v.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(m,f),h.applyMatrix4(E.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);const I=E.projectionMatrix;E.isOrthographicCamera?(y.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],y.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],y.z=-R.far,y.w=1):(y.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],y.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],y.z=-1,y.w=(1+I.elements[10])/I.elements[14]),p.multiplyScalar(2/p.dot(y)),I.elements[2]=p.x,I.elements[6]=p.y,E.isOrthographicCamera?(I.elements[10]=p.z-o,I.elements[14]=p.w-1):(I.elements[10]=p.z+1-o,I.elements[14]=p.w),n.visible=!1;const z=d.getRenderTarget(),P=d.xr.enabled,N=d.shadowMap.autoUpdate;d.xr.enabled=!1,d.shadowMap.autoUpdate=!1,d.setRenderTarget(w),d.state.buffers.depth.setMask(!0),d.autoClear===!1&&d.clear(),d.render(S,E),d.xr.enabled=P,d.shadowMap.autoUpdate=N,d.setRenderTarget(z);const B=R.viewport;B!==void 0&&d.state.viewport(B),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()},this.getReflectionCamera=function(d){let S=this._reflectionCameras.get(d);return S===void 0&&(S=d.clone(),this._reflectionCameras.set(d,S)),S}}}qa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const Es=8,Mf=`
float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float web(vec2 p,float t){vec2 q=p+.5*vec2(noise(p*.8+t*.21),noise(p*.8-t*.18+7.));float a=abs(noise(q*1.7+t*.16)-.5),b=abs(noise(q*2.9-t*.2+11.)-.5);return pow(clamp(1.-min(a,b*1.2)*7.,0.,1.),2.4);}
`,_v={name:"Pond",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uBed:{value:null},uTime:{value:0},uLevel:{value:0},uSpan:{value:new xt(Fe.x*2,Fe.z*2)},uRing:{value:Array.from({length:Es},()=>new Ae(0,0,-99,0))}},vertexShader:`uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vPos;
    uniform vec4 uRing[${Es}]; uniform float uTime,uLevel;
    void main(){
      vec4 w=modelMatrix*vec4(position,1.);
      w.y+=uLevel;
      for(int i=0;i<${Es};i++){float t=uTime-uRing[i].z;float d=distance(w.xz,uRing[i].xy);float x=d-t*1.55;
        w.y+=uRing[i].w*exp(-x*x*5.)*sin(x*7.)*.14*exp(-t*.75);}
      vPos=w.xyz;
      vUv=textureMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*viewMatrix*w;
    }`,fragmentShader:`uniform sampler2D tDiffuse,uBed; uniform float uTime,uLevel; uniform vec2 uSpan; uniform vec4 uRing[${Es}];
    varying vec4 vUv; varying vec3 vPos; ${Mf}
    void main(){
      float bed=texture2D(uBed,vPos.xz/uSpan+.5).r;
      float depth=vPos.y-bed;
      if(depth<.004) discard;
      vec2 p=vPos.xz;
      vec2 g=vec2(noise(p*2.1+uTime*.32)-noise(p*2.1+vec2(.35,0.)+uTime*.32),noise(p*2.1+uTime*.32)-noise(p*2.1+vec2(0.,.35)+uTime*.32))*.55;
      g+=vec2(noise(p*6.-uTime*.5)-noise(p*6.+vec2(.4,0.)-uTime*.5),noise(p*6.-uTime*.5)-noise(p*6.+vec2(0.,.4)-uTime*.5))*.2;
      float crest=0.;
      for(int i=0;i<${Es};i++){
        float t=uTime-uRing[i].z; if(t>6.||t<0.) continue;
        vec2 e=p-uRing[i].xy; float d=length(e)+1e-3,x=d-t*1.55;
        float a=uRing[i].w*exp(-x*x*4.)*exp(-t*.62);
        g+=e/d*cos(x*13.)*a*1.3; crest+=a*pow(max(0.,cos(x*13.)),6.);
      }
      vec3 n=normalize(vec3(g.x,1.,g.y)),view=normalize(cameraPosition-vPos);
      vec4 uv=vUv; uv.xy+=n.xz*uv.w*.075;
      vec3 mirror=texture2DProj(tDiffuse,uv).rgb;
      float k=1.-exp(-depth*3.1);
      vec3 water=mix(vec3(.40,.95,.78),vec3(.01,.55,.50),k);
      water=mix(water,vec3(.0,.34,.37),smoothstep(.5,.95,depth)*.7);
      water+=vec3(.42,.62,.5)*web(p*1.7,uTime)*(1.-.72*k)*.72;
      float fresnel=.13+.67*pow(1.-max(dot(view,n),0.),2.6);
      vec3 col=mix(water,mirror,clamp(fresnel,0.,.85));
      vec3 h=normalize(view+normalize(vec3(-6.,11.,7.)));
      col+=vec3(1.,.95,.84)*pow(max(dot(n,h),0.),420.)*1.6;
      float lap=depth+.022*sin(uTime*1.4+noise(p*2.5)*7.);
      float foam=smoothstep(.062,.03,lap)*smoothstep(.004,.02,depth)+smoothstep(.022,.008,abs(lap-.115+.02*noise(p*9.)))*.45;
      col=mix(col,vec3(.93,1.,.97),clamp(foam*.75+crest*.8,0.,.92));
      gl_FragColor=vec4(col,smoothstep(.004,.05,depth)*mix(.62,.97,smoothstep(0.,.45,depth)));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`};function xv(i,{mirror:t=1024}={}){const s=new Float32Array(132096);for(let I=0;I<344;I++)for(let z=0;z<384;z++){const P=((z+.5)/384-.5)*Fe.x*2,N=((I+.5)/344-.5)*Fe.z*2;s[I*384+z]=Math.hypot(P/Fe.x,N/Fe.z)>.94?1:Te(P,N)}const r=new Uint16Array(s.length);for(let I=0;I<r.length;I++)r[I]=Hc.toHalfFloat(s[I]);const a=new Ca(r,384,344,_r,yn);a.minFilter=a.magFilter=an,a.needsUpdate=!0;const o=new $n(hn.rx*2.6,hn.rz*2.7,110,80),l=new qa(o,{textureWidth:t,textureHeight:Math.round(t*.7),clipBias:.002,shader:_v,multisample:0});l.rotation.x=-Math.PI/2,l.position.set(hn.x,hn.level,hn.z),l.material.transparent=!0;const c=l.material.uniforms;c.uBed.value=a,i.add(l);const h=64,m=new Float32Array(h),f=new Float32Array(h+1),u=new Uint16Array(h),_=new Ca(u,h,1,_r,yn);_.minFilter=_.magFilter=an;const M=[],p=[],g=[],x=150,y=8;for(let I=0;I<=x;I++){const z=I/x,P=zn.getPointAt(z),N=zn.getTangentAt(z);for(let B=0;B<=y;B++){const D=(B/y-.5)*1.5;if(M.push(P.x-N.z*D,nc(z),P.z+N.x*D),p.push(z,D),I&&B){const J=I*(y+1)+B,q=J-y-1;g.push(q-1,q,J-1,J-1,q,J)}}}const v=new we;v.setAttribute("position",new Zt(M,3)),v.setAttribute("uv",new Zt(p,2)),v.setIndex(g);const w=new ee(v,new Qn({transparent:!0,depthWrite:!1,side:Ie,uniforms:{uTime:c.uTime,uDepth:{value:_},uBed:{value:a},uSpan:c.uSpan},vertexShader:`uniform sampler2D uDepth; varying vec2 vUv; varying vec3 vPos;
      void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);w.y+=texture2D(uDepth,vec2(uv.x,.5)).r;vPos=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform sampler2D uDepth,uBed; uniform float uTime; uniform vec2 uSpan; varying vec2 vUv; varying vec3 vPos; ${Mf}
      void main(){
        float wet=texture2D(uDepth,vec2(vUv.x,.5)).r;
        float depth=vPos.y-texture2D(uBed,vPos.xz/uSpan+.5).r;
        if(wet<.012||depth<.002) discard;
        vec2 p=vec2(vUv.x*${Al.toFixed(1)}-uTime*1.5,vUv.y);
        float k=1.-exp(-depth*5.);
        vec3 col=mix(vec3(.50,.97,.86),vec3(.03,.58,.60),k);
        col+=vec3(.45,.6,.5)*web(p*vec2(1.5,3.),uTime)*.6;
        float ahead=texture2D(uDepth,vec2(vUv.x+.022,.5)).r;
        float foam=smoothstep(.03,.0,ahead)*.9+smoothstep(.045,.015,depth)*.7+smoothstep(.72,.95,noise(p*vec2(3.,9.)))*.4;
        col=mix(col,vec3(.95,1.,.98),clamp(foam,0.,.95));
        gl_FragColor=vec4(col,smoothstep(.012,.05,wet)*smoothstep(.002,.03,depth)*.93);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));w.frustumCulled=!1,i.add(w);let b=0,d=0,S=0,R=0;const E=Al/h,C=2.3;return{pond:l,stream:w,depth:m,get arrived(){return S},get surge(){return d},ripple(I,z,P){c.uRing.value[b].set(I,z,R,P),b=(b+1)%Es},overflow(I){d=Math.min(4,d+I)},at(I){return m[Re(Math.floor(I*h),0,h-1)]},speed:C,reset(){m.fill(0),d=S=c.uLevel.value=0;for(const I of c.uRing.value)I.set(0,0,-99,0)},update(I,z){R=c.uTime.value=I;for(let P=z;P>1e-5;P-=1/60){const N=Math.min(P,.016666666666666666),B=Math.min(d,N*.75);d-=B,f[0]=B;for(let D=0;D<h;D++)f[D+1]=Math.min(m[D]*E,m[D]*C*N);for(let D=0;D<h;D++)m[D]=Math.max(0,m[D]+(f[D]-f[D+1])/E-N*.012);S=Math.max(0,S+f[h]-N*.006)}c.uLevel.value=Gt(c.uLevel.value,Math.min(.09,d*.08),1-Math.exp(-z*5));for(let P=0;P<h;P++)u[P]=Hc.toHalfFloat(Math.min(.3,m[P]));_.needsUpdate=!0}}}function vv(i){const t=new Qn({side:dn,depthWrite:!1,depthTest:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec3 dir; void main(){dir=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`varying vec3 dir; uniform float uTime;
      float hash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
        return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+1.),f.x),f.y),f.z);}
      float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+7.;a*=.5;}return s;}
      float puff(vec3 d){vec3 p=d*vec3(3.1,6.2,3.1)+vec3(uTime*.012,0.,0.);return fbm(p+.5*fbm(p*1.7));}
      void main(){
        vec3 d=normalize(dir);
        float h=d.y;
        vec3 col=mix(vec3(.46,.78,.90),vec3(.20,.56,.82),smoothstep(-.2,.35,h));
        col=mix(col,vec3(.83,.88,.93),smoothstep(-.1,-.36,h)*.9);
        col=mix(col,vec3(.95,.80,.82),smoothstep(-.3,-.62,h)*.8);
        float mask=smoothstep(-.6,-.3,h)*smoothstep(.2,-.12,h);
        float c=puff(d),lit=puff(d+normalize(vec3(-.5,.8,.4))*.055);
        float a=smoothstep(.54,.68,c+mask*.10-.05)*mask;
        vec3 cloud=mix(vec3(.70,.80,.92),vec3(.97,.98,.99),smoothstep(-.05,.10,c-lit));
        col=mix(col,cloud,a*.88);
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}),e=new ee(new Oe(1,48,32),t);return e.frustumCulled=!1,e.renderOrder=-10,i.add(e),{dome:e,update:n=>t.uniforms.uTime.value=n}}function Mv(i){const t=new xh,e=new Gs,n=(a,o,l,c)=>{const h=new ee(e,new Ba({color:new St(a).multiplyScalar(o),side:Ie}));h.position.set(...l),h.scale.set(...c),t.add(h)};n("#a9d8ea",.75,[0,0,0],[40,40,40]),n("#ffffff",5,[-6,9,6],[6,.2,5]),n("#ffe5cf",2.4,[8,5,6],[.2,5,6]),n("#79c79a",.8,[0,-9,0],[30,.2,30]);const s=new Ar(i),r=s.fromScene(t,.03).texture;return s.dispose(),r}const Sv=new le({vertexColors:!0,roughness:.78}),Sf=new zs({color:"#23131c",roughness:.12,clearcoat:1}),yv=new Ba({color:"#ffffff"}),kt=(i,t,e=Sv,n=0,s=0,r=0)=>{const a=new ee(t,e);return a.position.set(n,s,r),a.castShadow=a.receiveShadow=!0,i.add(a),a},Le=(i,t=0,e=0,n=0)=>{const s=new Pe;return s.position.set(t,e,n),i.add(s),s},Cl=new Oe(1,16,12);function Ya(i,t,e,n,s){const r=[];for(const a of[-1,1]){const o=Le(i,a*t,e,n);kt(o,Cl,Sf).scale.set(s,s*1.2,s*.8),kt(o,Cl,yv,-.3*s,.5*s,.62*s).scale.setScalar(s*.34),r.push(o)}return a=>r.forEach(o=>o.scale.y=a)}const Vu=new Map,Jn=(i,t,e)=>Vu.get(i)||Vu.set(i,Gn(t(),e)).get(i);function bv(){const i=new Pe,t=Le(i),e="#8db4ea",n="#b4d0f5",s="#ffb2bf";kt(t,Gn([jt([0,.36,-.05],[.245,.235,.3],{color:e}),jt([0,.29,.02],[.2,.17,.24],{color:n,k:.1}),_e([0,.42,-.32],[0,.27,-.42],.026,.02,{color:e,k:.06})],{cell:.032}));const r=[[.13,.13],[-.13,.13],[.13,-.2],[-.13,-.2]].map(([u,_])=>{const M=Le(t,u,.24,_);return kt(M,Jn("e-leg",()=>[_e([0,.02,0],[0,-.17,0],.095,.085,{color:e}),jt([0,-.2,.012],[.1,.042,.105],{color:"#a8c6f1",k:.05}),...[-1,0,1].map(p=>jt([p*.048,-.205,.095],[.02,.022,.014],{color:"#fff3e6",k:.01}))],{cell:.02})),M}),a=Le(t,0,.53,.2);kt(a,Gn([jt([0,.03,.05],[.205,.195,.19],{color:e}),jt([0,-.05,.13],[.15,.11,.1],{color:n,k:.08}),_e([0,0,.2],[0,-.1,.32],.075,.056,{color:e,k:.09}),_e([0,-.1,.32],[0,-.06,.43],.056,.048,{color:e,k:.05}),_e([0,-.06,.43],[0,.05,.47],.048,.05,{color:s,k:.05})],{cell:.026,paint:(u,_,M)=>{const p=Math.hypot(Math.abs(u.x)-.145,u.y+.025,u.z-.16);M.lerp(new St("#ff9fae"),.8*(1-Lt(p,.03,.07)))}}));const o=Ya(a,.1,.055,.215,.027),l=[1,-1].map(u=>{const _=Le(a,u*.16,.08,0);return kt(_,Jn("e-ear"+u,()=>[jt([u*.15,0,0],[.18,.2,.035],{color:e,k:.04}),jt([u*.15,-.01,.045],[.13,.15,.035],{cut:!0,k:.02})],{cell:.022,paint:(M,p,g)=>p.z>.35&&Math.hypot((M.x-u*.15)/.135,(M.y+.01)/.155)<1&&g.set(s)})),_}),c=kt(t,new fn(.255,.06,14,48),new le({vertexColors:!0,roughness:.32}),0,.34,-.09),h=[],m=new St("#fff7ec"),f=new St("#ff6f6b");for(let u=0;u<c.geometry.attributes.position.count;u++)(Math.floor(u%49/6)%2?m:f).toArray(h,u*3);return c.geometry.setAttribute("color",new Zt(h,3)),{root:i,tilt:t,head:a,pose(u,_,M){r.forEach((p,g)=>p.rotation.x=Gt(Math.sin(_+(g%3?Math.PI:0))*(_?.5:0),g<2?-1.1:.9,M)),t.position.y=(_?Math.abs(Math.sin(_))*.03:Math.sin(u*2)*.006)-M*.13,t.rotation.z=_?Math.sin(_)*.05:0,l.forEach((p,g)=>p.rotation.y=(g?1:-1)*(-.5+.25*Math.sin(u*(2+M*12))+M*.6)),a.rotation.x=-M*.32+.05*Math.sin(u*1.7),o(M>.5?.35:u%3.7<.12?.1:1)}}}const Wu=["#ff7d6b","#3dbbaf","#ffc94d"];function wv(i){const t=new Pe,e=Le(t),n="#8a4b45",s="#ffdcc0";kt(e,Jn("m-body",()=>[jt([0,.215,0],[.098,.125,.088],{color:n}),jt([0,.2,.05],[.07,.095,.055],{color:s,k:.04})],{cell:.018}));const r=Le(e,0,.42,.01);kt(r,Jn("m-head",()=>[jt([0,0,0],[.138,.125,.12],{color:n}),jt([.05,.01,.07],[.062,.06,.06],{color:s,k:.02}),jt([-.05,.01,.07],[.062,.06,.06],{color:s,k:.02}),jt([0,-.045,.085],[.075,.05,.06],{color:s,k:.03}),...[1,-1].map(p=>jt([p*.145,.01,0],[.045,.052,.026],{color:s,k:.03})),jt([0,.125,0],[.03,.045,.035],{color:n,k:.05})],{cell:.018,sharp:40,paint:(p,g,x)=>x.lerp(new St("#ff9f93"),.7*(1-Lt(Math.hypot(Math.abs(p.x)-.082,p.y+.035,(p.z-.1)*.5),.012,.035)))}));const a=Ya(r,.046,.014,.126,.0185);kt(r,Cl,new le({color:"#6b2f35"}),0,-.028,.143).scale.set(.012,.008,.008);const o=kt(r,new fn(.026,.005,6,14,Math.PI),new le({color:"#8d3a3e"}),0,-.044,.139);o.rotation.z=Math.PI;const l=(p,g,x,y,v,w)=>Jn(p,()=>[_e(g,x,y,v,{color:n,k:.03}),jt(x,[v*1.35,v*1.2,v*1.35],{color:w,k:.02})],{cell:.014}),c=[1,-1].map(p=>{const g=Le(e,p*.088,.285,0);return kt(g,l("m-arm",[0,0,0],[0,-.155,.01],.031,.027,s)),g}),h=[1,-1].map(p=>{const g=Le(e,p*.048,.13,0);return kt(g,l("m-leg",[0,0,0],[0,-.1,.012],.038,.031,s)),g}),m=kt(e,new ji(new Ir([[0,.14,-.07],[0,.13,-.17],[0,.22,-.25],[0,.34,-.21],[0,.35,-.14],[0,.29,-.15]].map(p=>Ot(...p))),24,.0145,8),new le({color:n,roughness:.8}));kt(e,new fn(.083,.024,10,28),new le({color:Wu[i],roughness:.85}),0,.318,0).rotation.x=Math.PI/2;const f=Le(e,0,.23,-.125),u=new le({color:["#d98a4e","#5b8ed0","#c2607a"][i],roughness:.55}),_=new le({color:"#ffe0a3",roughness:.4});kt(f,new $i(.05,.11,6,16).rotateZ(Math.PI/2).scale(1,1.25,.85),u);for(const p of[-.05,.05])kt(f,new fn(.058,.006,6,24).rotateY(Math.PI/2).scale(1,1.12,.8),_,p);const M=kt(f,new $i(.031,.13,6,14).rotateZ(Math.PI/2),new le({color:Wu[(i+1)%3],roughness:.9}),0,.087,0);return{root:t,tilt:e,head:r,bag:f,pose(p,g,x){p+=i*1.7,h.forEach((y,v)=>y.rotation.x=g?Math.sin(g+v*Math.PI)*.85:0),c.forEach((y,v)=>{const w=v?-1:1;y.rotation.set(g?-Math.sin(g+v*Math.PI)*.7:-.15,0,w*Gt(.28,2.6+.3*Math.sin(p*9+v),x))}),e.position.y=g?Math.abs(Math.sin(g))*.035:x*Math.abs(Math.sin(p*5))*.07+Math.sin(p*2.2)*.004,e.rotation.z=g?Math.sin(g)*.07:0,m.rotation.y=.3*Math.sin(p*2.4),r.rotation.set(-.05,g?0:.35*Math.sin(p*.7),g?0:.1*Math.sin(p*1.1)),M.visible=f.visible,a(p%3.1<.11?.1:1)}}}function yf(i=1,t=["#d9774f","#ffcf7a"]){const e=new Pe,n=Le(e);e.scale.setScalar(i);const s="#6fc08a",r=new St(t[0]),a=new St(t[1]),o=[];for(let m=0;m<16;m++){const f=1-(m+.3)/13,u=Math.sqrt(Math.max(0,1-f*f)),_=m*2.39996;o.push([Math.cos(_)*u,f,Math.sin(_)*u])}kt(n,Jn("t-shell"+t[0],()=>[jt([0,.12,0],[.225,.17,.265],{color:"#fff",k:.03}),jt([0,.1,0],[.265,.045,.305],{color:"#fff",k:.05}),jt([0,.045,0],[.2,.05,.24],{color:"#ffe7b5",k:.03})],{cell:.02,paint(m,f,u){if(m.y<.075)return;let _=9,M=9;const p=m.x/.225,g=(m.y-.1)/.19,x=m.z/.265;for(const y of o){const v=Math.hypot(p-y[0],g-y[1],x-y[2]);v<_?(M=_,_=v):v<M&&(M=v)}u.copy(a).lerp(r,Lt(M-_,.05,.16)),m.y<.125&&u.lerp(a,.7)}}));const l=Le(n,0,.13,.27);kt(l,Jn("t-head",()=>[_e([0,-.02,-.06],[0,.04,.06],.06,.07,{color:s}),jt([0,.06,.09],[.088,.08,.09],{color:s,k:.06})],{cell:.018,paint:(m,f,u)=>u.lerp(new St("#ff9f93"),.7*(1-Lt(Math.hypot(Math.abs(m.x)-.075,m.y-.035,m.z-.12),.01,.035)))}));const c=Ya(l,.056,.085,.15,.0165),h=[[1,.17],[-1,.17],[1,-.18],[-1,-.18]].map(([m,f])=>{const u=Le(n,m*.19,.07,f);return kt(u,Jn("t-fin"+m,()=>[_e([0,0,0],[m*.12,-.035,.02],.05,.045,{color:s}),jt([m*.13,-.045,.03],[.05,.025,.06],{color:"#8bd39d",k:.03})],{cell:.018})),u});return{root:e,body:n,pose(m,f,u=0){h.forEach((_,M)=>_.rotation.y=Math.sin(f+(M%3?0:Math.PI))*.55),l.position.z=.27+.018*Math.sin(m*1.3),l.rotation.set(-.12-u*.25+.05*Math.sin(m*1.9),.22*Math.sin(m*.8),0),n.position.y=u*Math.abs(Math.sin(m*6))*.09,c(m%4.3<.13?.1:1)}}}function Ev(){const i=new Pe;return kt(i,Jn("chick",()=>[jt([0,.07,0],[.085,.082,.075],{color:"#ffdf6b"}),jt([0,.175,.012],[.068,.064,.062],{color:"#ffe680",k:.05}),_e([0,.165,.065],[0,.158,.1],.02,.006,{color:"#ff8f4a",k:.008}),_e([0,.23,.01],[.012,.265,-.012],.014,.006,{color:"#ffd04a",k:.02})],{cell:.014,sharp:60})),Ya(i,.035,.185,.062,.0115),i}function Tv(){const i=new Pe;kt(i,Jn("mouse",()=>[jt([0,.05,-.06],[.07,.055,.11],{color:"#b9a8dc"}),jt([0,.075,.08],[.058,.052,.065],{color:"#c6b7e6",k:.03}),jt([0,.066,.145],[.014,.012,.012],{color:"#ff8f9c",k:.01}),...[1,-1].map(t=>jt([t*.05,.125,.055],[.036,.036,.012],{color:"#ffc2cb",k:.012}))],{cell:.013,sharp:40}));for(const t of[1,-1]){const e=kt(i,new fn(.0125,.003,5,10,Math.PI),Sf,t*.03,.082,.132);e.rotation.z=Math.PI}return i}const ai=4.42,En=Ot(.5,0,-2.75),Ss=5.35;function Av(i){const{saddle:t,spine:e,root:n,panes:s}=i,r=Vs(3),a=rn("#d99b6c"),o=rn("#f0be8a"),l=rn("#fff0d8"),c=rn("#ff8a76",.5),h=rn("#38b2a8",.5),m=[],f=[],u=[],_=34,M=22,p=new bt,g=new St,x=["#ff8d78","#fff1da","#36b0a6","#fff1da","#ffc75f","#fff1da"];for(let Et=0;Et<=M;Et++)for(let Tt=0;Tt<=_;Tt++){const Xt=Gt(-1.02,1.02,Tt/_),_t=Gt(-1.42,.42,Et/M);p.set(Math.sin(Xt)*1.2,3.1+Math.cos(Xt)*1.25,_t),Zi(ci,p,.1+.012*Math.sin(_t*14)*Math.abs(Xt)),m.push(p.x,p.y,_t);const ve=Tt<2||Tt>_-2||Et<1||Et>M-1;if(g.set(ve?"#e8644f":x[Math.floor(Et/M*11.99)%6]).toArray(f,f.length),Tt&&Et){const qt=Et*(_+1)+Tt,Kt=qt-_-1;u.push(Kt-1,qt-1,Kt,Kt,qt-1,qt)}}const y=new we;y.setAttribute("position",new Zt(m,3)),y.setAttribute("color",new Zt(f,3)),y.setIndex(u),y.computeVertexNormals(),kt(t,y,new le({vertexColors:!0,roughness:.95,side:Ie}));for(const Et of[0,_])for(let Tt=1;Tt<M;Tt+=2){const Xt=(Tt*(_+1)+Et)*3,_t=kt(t,new ka(.03,.12,8),h,m[Xt]*1.01,m[Xt+1]-.05,m[Xt+2]);_t.castShadow=!1}for(let Et=0;Et<11;Et++)Rs(t,1.24,.06,.142,Et%2?o:a,0,ai-.03,-1.32+Et*.152);for(const Et of[-1,1]){Rs(t,.07,.12,1.72,a,Et*.6,ai-.09,-.56);for(let Xt=0;Xt<8;Xt++)kt(t,new Be(.018,.022,.28,8),l,Et*.585,ai+.14,-1.33+Xt*.22);const Tt=kt(t,new $i(.026,1.6,6,12),c,Et*.585,ai+.29,-.56);Tt.rotation.x=Math.PI/2}const v=(Et,Tt,Xt,_t=.13)=>{const ve=kt(t,new Oe(_t,22,14),Xt,Et,ai+.05,Tt);ve.scale.y=.42};v(.38,-1.12,c),v(.2,-1.2,h,.11);const w=kt(t,new Be(.045,.06,Ss-ai+.3,12),a,En.x,(ai+Ss)/2,-1.38),b=kt(t,new $i(.045,1.5,6,12),a,En.x,Ss,(En.z-1.3)/2);b.rotation.x=Math.PI/2;const d=kt(t,new Be(.03,.03,.85,10),c,En.x,Ss-.26,-1.68);d.rotation.x=-.92;const S=kt(t,new fn(.12,.03,10,28),h,En.x,Ss-.13,En.z);S.rotation.y=Math.PI/2,w.castShadow=b.castShadow=!0;const R=Le(n),E=new le({color:"#e0a568",roughness:.85});kt(R,new Be(.36,.31,.05,30),o,0,.03,0);for(let Et=0;Et<5;Et++)kt(R,new fn(.325+Et*.012,.034,8,40).rotateX(Math.PI/2),E,0,.07+Et*.056,0);kt(R,new fn(.385,.036,8,40).rotateX(Math.PI/2),c,0,.35,0);const C=[0,1,2,3].map(()=>kt(n,new Be(.0095,.0095,1,6),l)),I=kt(n,new Be(.013,.013,1,6),l),z=18,P=9,N=new we,B=new Float32Array((z+1)*(P+1)*3),D=[],J=[];for(let Et=0;Et<=z;Et++)for(let Tt=0;Tt<=P;Tt++)if(g.set("#fbaa88").lerp(new St("#e8784f"),Lt(Et/z,.5,1)).toArray(D,D.length),Et&&Tt){const Xt=Et*(P+1)+Tt,_t=Xt-P-1;J.push(_t-1,_t,Xt-1,Xt-1,_t,Xt)}N.setAttribute("position",new pn(B,3)),N.setAttribute("color",new Zt(D,3)),N.setIndex(J),kt(n,N,new le({vertexColors:!0,roughness:.9,side:Ie})).frustumCulled=!1;const q=Le(n),O=[];for(let Et=0;Et<520;Et++){const Tt=r()*6.3,Xt=r();g.set("#b8452f").lerp(new St("#ff9a5c"),r()*.8),O.push(Math.cos(Tt)*.045,-Xt*.12,Math.sin(Tt)*.045,Math.cos(Tt),-.5,Math.sin(Tt),Math.cos(Tt)*.2,-1,Math.sin(Tt)*.2,g.r,g.g,g.b,0,.26+r()*.16,r(),0)}q.add(Li(O,{width:.018,lift:.35,rim:"#ffb36b",rimAmount:.4,root:.55,tip:1.2}).mesh);const Y=Le(n),V=new le({color:"#ffc64a",roughness:.22,metalness:.75,envMapIntensity:2.6}),$=[[0,0],[.05,-.004],[.075,-.04],[.085,-.12],[.115,-.185],[.13,-.2],[.118,-.2],[.09,-.17],[0,-.16]].map(([Et,Tt])=>new xt(Et,Tt));kt(Y,new Ha($,32),V),kt(Y,new Oe(.03,14,10),V,0,-.21,0);for(const Et of[-1,1]){const Tt=kt(Y,new Oe(.075,16,12),c,Et*.075,.03,0);Tt.scale.set(1,.62,.42),Tt.rotation.z=Et*.35}kt(Y,new Oe(.036,14,10),c,0,.025,0);const k=20,K=6,F=new $n(1,1,k,K),it=[];for(let Et=0;Et<=K;Et++)for(let Tt=0;Tt<=k;Tt++)g.set(Math.floor(Et)%2?"#fff1da":"#36b0a6").toArray(it,it.length);F.setAttribute("color",new Zt(it,3));const Z=kt(n,F,new le({vertexColors:!0,roughness:.95,side:Ie}));Z.frustumCulled=!1;const G=Tv(),lt=kt(G,new Oe(.082,20,12,0,6.3,0,1.6),c,0,.035,-.085);lt.scale.set(1,.95,1.35),G.scale.setScalar(1.35),n.add(G);const ft=[0,1].map(()=>kt(n,new Be(.008,.008,1,6),l)),vt=s.filter((Et,Tt)=>Tt%2===0||Tt>8).map(Et=>{const Tt=Ev();n.add(Tt),Tt.visible=!1;const Xt=Et.out.clone().multiplyScalar(.8).add(Ot(0,.12,0)).normalize();return{chick:Tt,pane:Et,a:Et.c.clone().addScaledVector(Et.up,-Et.rim[30]*.66).addScaledVector(Et.out,.05),b:Xt}}),gt={bell:0,swing:0,spin:0,ring:-99,y:.05,deckY:0},nt=new bt,Q=new bt,st=new bt,pt=new te,at=new bt,Nt=new bt,Bt=new bt,se=(Et,Tt,Xt)=>{Nt.subVectors(Xt,Tt);const _t=Nt.length();Et.position.lerpVectors(Tt,Xt,.5),Et.quaternion.setFromUnitVectors(Q.set(0,1,0),Nt.normalize()),Et.scale.set(1,_t,1)},ne=(Et,Tt,Xt)=>(Xt.copy(pi(Et)).addScaledVector(nt.set(0,Math.cos(ye.lift),-Math.sin(ye.lift)),Math.cos(1.2)*(ks(Et)+Tt)),Xt.x-=Math.sin(1.2)*(ks(Et)+Tt),e.skin(Xt,2+15*Et,Xt)),he=new bt,W=new bt;return{state:gt,basket:R,bell:Y,ring(){gt.ring=0,gt.swing=1},reset(){gt.ring=-99,gt.swing=0,gt.y=.05},bellWorld:Et=>Y.getWorldPosition(Et),update(Et,Tt){st.set(En.x,Ss-.26,En.z).applyMatrix4(t.matrix),gt.deckY=nt.set(0,ai,-1.3).applyMatrix4(t.matrix).y,R.position.set(st.x,gt.y,st.z);const Xt=he.set(st.x,gt.y+.85,st.z);se(I,Xt,st),C.forEach((mt,ot)=>{const Mt=ot/4*6.283+.785;se(mt,W.set(st.x+Math.cos(Mt)*.36,gt.y+.35,st.z+Math.sin(Mt)*.36),Xt)}),S.rotation.x=-gt.y*6,gt.ring+=Tt,gt.swing*=Math.exp(-Tt*1.1);const _t=Math.sin(Et*1.25)*.16+Math.sin(Et*.53)*.08,ve=gt.swing*Math.sin(gt.ring*15)*.22,qt=nt.set(0,3.62,-1.98).applyMatrix4(t.matrix),Kt=qt.clone();for(let mt=0;mt<=z;mt++){const ot=mt/z,Mt=1.75,wt=Kt.x+(_t+ve)*ot*ot*1.4,ut=Kt.y+.06*Math.sin(ot*3)-ot*Mt*(.55+.45*ot),ht=Kt.z-.42*Math.sin(Math.min(1,ot*1.25)*1.75)+.05*Math.sin(Et+ot*4)*ot,Rt=Gt(.105,.045,Lt(ot,0,.8));for(let U=0;U<=P;U++){const dt=U/P*Math.PI*2,ct=(mt*(P+1)+U)*3,Ct=1-ot;B[ct]=wt+Math.cos(dt)*Rt,B[ct+1]=ut+Math.sin(dt)*Rt*Ct,B[ct+2]=ht+Math.sin(dt)*Rt*(1-Ct*.5)}mt===z&&q.position.set(wt,ut+.02,ht),mt===z-3&&Y.position.set(wt,ut,ht-.075)}N.attributes.position.needsUpdate=!0,N.computeVertexNormals(),q.rotation.z=-(_t+ve)*1.2,Y.rotation.z=-(_t+ve)*1.4+gt.swing*Math.sin(gt.ring*21)*.5,ne(.2,.1,he),ne(.47,.1,W),at.subVectors(W,he),at.length(),at.normalize(),Bt.set(-1,0,0).applyMatrix4(pt.extractRotation(e.joints[5]));const L=F.attributes.position,T=.2*Math.max(.4,1-Math.abs(at.y)*.75);for(let mt=0;mt<=K;mt++)for(let ot=0;ot<=k;ot++){const Mt=Gt(.13,.87,ot/k),wt=(mt/K-.5)*2,ut=Math.sin(Mt*Math.PI);nt.lerpVectors(he,W,Mt).addScaledVector(Bt,.1+.19*ut*(wt+.55)),nt.y-=T*ut*(1-.5*wt*wt)+.02*Math.sin(Et*1.4),L.setXYZ(mt*(k+1)+ot,nt.x,nt.y,nt.z)}L.needsUpdate=!0,F.computeVertexNormals();const j=nt.fromBufferAttribute(L,3*(k+1)+9);G.position.copy(j),Nt.set(0,1,0).addScaledVector(at,-at.y).normalize(),pt.makeBasis(st.crossVectors(Nt,at),Nt,at),G.quaternion.setFromRotationMatrix(pt),lt.scale.y=.95+.06*Math.sin(Et*1.6),se(ft[0],he,st.fromBufferAttribute(L,3*(k+1))),se(ft[1],W,st.fromBufferAttribute(L,3*(k+1)+k)),vt.forEach((mt,ot)=>{const Mt=Re((gt.ring-.12*ot)*4,0,1)*Re((4.2+.1*ot-gt.ring)*3,0,1);if(mt.chick.visible=Mt>.01,!mt.chick.visible)return;e.skin(mt.a,mt.pane.chain,mt.chick.position);const wt=e.frames[Math.min(18,Math.floor(mt.pane.chain))];Bt.copy(mt.b).transformDirection(wt),at.set(0,1,0).cross(Bt).normalize(),Nt.crossVectors(Bt,at),mt.chick.quaternion.setFromRotationMatrix(pt.makeBasis(at,Nt,Bt)),mt.chick.scale.setScalar(Mt*(1+.08*Math.sin(gt.ring*11+ot)))})}}}const Ti=Vs(77),da=(i,t)=>i+Ti()*(t-i),Yi={x:5.2,z:3.7,top:2.52},bf=Array.from({length:8},(i,t)=>{const e=Gt(-.75,-2.75,t/7),n=Gt(.86,1.3,t/7);return Ot(Yi.x+Math.cos(e)*n,Gt(2.24,.5,t/7),Yi.z+Math.sin(e)*n)});function Xu(i,t,e,n,s,r,a,o,l=.12){const c=Le(i,t,e,n);c.rotation.z=l,kt(c,new Be(.02,.024,s,10),rn("#fff0d8"),0,s/2,0);const h=48,m=7,f=[],u=[],_=[],M=new St;for(let g=0;g<=m;g++)for(let x=0;x<=h;x++){const y=x/h*8,v=g/m,w=Math.abs(Math.sin(y*Math.PI)),b=r*Math.sin(v*1.25)/Math.sin(1.25)*(1-.045*(1-w)*v);if(f.push(Math.cos(x/h*6.2832)*b,s+.32*r*(Math.cos(v*1.5)*1.5)-.02*(1-w)*v,Math.sin(x/h*6.2832)*b),M.set(Math.floor(y+1e-4)%2?a:o).toArray(u,u.length),x&&g){const d=g*(h+1)+x,S=d-h-1;_.push(S-1,S,d-1,d-1,S,d)}}const p=new we;return p.setAttribute("position",new Zt(f,3)),p.setAttribute("color",new Zt(u,3)),p.setIndex(_),p.computeVertexNormals(),kt(c,p,new le({vertexColors:!0,roughness:.75,side:Ie})),kt(c,new Oe(.035,14,10),rn("#ffc75f",.4),0,s+.5*r,0),c}function Rv(i,t){const e=new Pe;i.add(e);const n=[],{x:s,z:r,top:a}=Yi,o=Te(s,r)-.12,l=a-o,c="#b7a4d6",h="#ecd0d4",m="#f7e4da",f=new St("#79cc8b"),u=[c,h,"#a28fc8",m,c].map(F=>new St(F)),_=[[0,.3,0,.98,.42,.95],[.07,.82,-.04,.78,.4,.8],[-.05,1.3,.05,.86,.38,.8],[.03,1.75,0,.78,.36,.84],[0,l-.21,0,.95,.215,.92]],p=kt(e,Gn(_.map(([F,it,Z,G,lt,ft])=>jt([F,it,Z],[G,lt,ft],{k:.16,color:c})),{cell:.065,reach:.35,bump:(F,it,Z)=>(fr(F*2.4,it*2.4,Z*2.4)-.5)*.17*(1-Lt(it,l-.2,l-.08)),paint:(F,it,Z)=>{const G=(F.y*2.3+10+be(F.x*2,F.z*2)*.8)%5,lt=Math.floor(G);Z.copy(u[lt]).lerp(u[(lt+1)%5],Lt(G-lt,.65,1)).multiplyScalar(.92+.16*be(F.x*15,F.y*7,F.z*15)),Z.lerp(f,.95*Lt(it.y+.45*(be(F.x*7,F.y*5,F.z*7)-.5),.5,.72))}}),t,s,o,r).geometry.userData.f,g=(F,it)=>{let Z=l+.2;for(;Z>l-.6&&p(F-s,Z,it-r)>0;)Z-=.01;return Z+o};bf.forEach((F,it)=>kt(e,Gn([jt([0,-.1,0],[.31,.105,.26],{color:it%2?"#d9c7e4":"#eed6d8"})],{cell:.05,bump:(Z,G,lt)=>(be(Z*5+it,G*5,lt*5)-.5)*.06,paint:(Z,G,lt)=>lt.lerp(f,.6*Lt(G.y+(be(Z.x*9+it,Z.z*9)-.5)*.7,.85,1.05))}),t,F.x,F.y,F.z));const x=[],y=new St,v=(F,it,Z,G)=>{y.set("#58b98a").lerp(new St("#b5e283"),Ti()).multiplyScalar(.8+Ti()*.25);const lt=Ti()*6.3;x.push(F,it,Z,0,1,0,Math.cos(lt),.1,Math.sin(lt),y.r,y.g,y.b,0,G,Ti(),0)};for(let F=0;F<1500;F++){const it=Ti()*6.3,Z=.86*Math.sqrt(Ti());if(Z<.62&&Ti()<.8)continue;const G=s+Math.cos(it)*Z,lt=r+Math.sin(it)*Z;v(G,g(G,lt),lt,da(.07,.17))}for(let F=0;F<9e3;F++){const it=da(-.3,5.8),Z=da(-6.4,-3.7),G=Math.hypot(Te(it+.06,Z)-Te(it-.06,Z),Te(it,Z+.06)-Te(it,Z-.06))/.12;Math.hypot(it/7.5,Z/6.7)>.97||G<.35||Te(it,Z)<.45||Math.hypot(it-1.25,(Z+5.35)*.9)<.55||v(it,Te(it,Z),Z,da(.12,.27))}const w=Li(x,{width:.02,lift:1.05,wind:.13,rim:"#eaffb0",rimAmount:.12,root:.62,tip:1.2,facing:.35});e.add(w.mesh),n.push(F=>w.uniforms.uTime.value=F),Xu(e,s+.42,g(s+.42,r+.38),r+.38,1.15,.72,"#ff8a76","#fff3df",-.1);const b=new $n(.95,.72,8,6),d=[];for(let F=0;F<b.attributes.position.count;F++)y.set((Math.floor(F/9)+F%9)%2?"#fff3df":"#48bdb1").toArray(d,F*3);b.setAttribute("color",new Zt(d,3)),kt(e,b.rotateX(-Math.PI/2),new le({vertexColors:!0,roughness:.95}),s+.2,g(s+.2,r+.1)+.018,r+.1).rotation.y=.4;const S=new le({color:"#ff5d5f",roughness:.45}),R=new le({color:"#3f9e6b",roughness:.5}),E=[0,1,2].map(F=>{const it=Le(e,s+.42+.16*(F-1),g(s+.4,r+.1)+.045,r+.24-.13*F),Z=new Ga;return Z.moveTo(-.13,.13).lineTo(.13,.13).absarc(0,.13,.13,0,-Math.PI,!0),kt(it,new Dr(Z,{depth:.035,bevelEnabled:!1}),S),kt(it,new fn(.133,.021,8,24,Math.PI).rotateZ(Math.PI),R,0,.13,.0175),it.rotation.set(-.25,.5+F*.4,0),it}),C=2.5,I=-5,z=Te(C,I),P={k:.14,color:"#8d6473"};kt(e,Gn([_e([0,-.1,0],[.12,.75,.05],.19,.12,P),_e([.12,.75,.05],[-.3,1.45,.1],.11,.07,P),_e([.12,.75,.05],[.5,1.5,-.1],.1,.06,P)],{cell:.05,bump:(F,it,Z)=>.015*Math.sin(Math.atan2(Z,F)*7+it*6)}),t,C,z,I);const N=[{c:[-.45,1.75,.12],r:[.72,.52,.62]},{c:[.45,1.85,-.1],r:[.75,.55,.66]},{c:[0,2.2,.05],r:[.65,.48,.58]}];for(const F of N)kt(e,new Oe(1,20,14),new _n({color:"#d9739a"}),C+F.c[0],z+F.c[1],I+F.c[2]).scale.set(F.r[0]*.82,F.r[1]*.8,F.r[2]*.82);const B=vf(N,4200,["#dd6f97","#ff9fbb","#ffdbe2"],.15);B.position.set(C,z,I),e.add(B),n.push(F=>B.material.userData.time&&(B.material.userData.time.value=F)),Xu(e,1.72,Te(1.72,-5.02),-5.02,.95,.55,"#ffc75f","#fff3df",.14);const D=[[1.12,-4.92,-2.2],[1.5,-5.3,-1.9],[1.15,-5.68,-1.5]].map(([F,it,Z],G)=>{const lt=yf(.8,[["#4aa7b8","#bdf0dc"],["#e0698a","#ffd3dc"],["#7d72cf","#dcd3ff"]][G]);return lt.root.position.set(F,Math.max(Te(F,it),-.12),it),lt.root.rotation.y=Z,e.add(lt.root),lt}),J=new Us(1,40,.18,Math.PI*2-.36),q=[];for(let F=0;F<J.attributes.position.count;F++){const it=J.attributes.position.getX(F),Z=J.attributes.position.getY(F),G=Math.hypot(it,Z);J.attributes.position.setZ(F,G>.5?.05:0),y.set(F%5===0?"#4cae7f":"#7ad08d").multiplyScalar(G>.5?1:.8).toArray(q,F*3)}J.setAttribute("color",new Zt(q,3)),J.computeVertexNormals();const O=new le({vertexColors:!0,roughness:.5,side:Ie}),Y=new $n(.15,.27,4,6).translate(0,.135,0),V=Y.attributes.position,$=[];for(let F=0;F<V.count;F++){const it=V.getY(F)/.27;V.setX(F,V.getX(F)*Math.sin(Math.PI*(.13+.85*it))),V.setZ(F,.09*Math.sin(it*1.8)-V.getX(F)**2*5),y.set("#fff2e6").lerp(new St("#ff7fa6"),Lt(it,.3,1)).toArray($,F*3)}Y.setAttribute("color",new Zt($,3)),Y.computeVertexNormals();const k=new le({vertexColors:!0,roughness:.55,side:Ie}),K=[[.75,3.95,.34,1],[1.2,3.35,.26,0],[-.05,4.2,.3,1],[.2,3.65,.22,0],[1.35,2.75,.23,1],[-4.35,1.35,.27,0],[-3.95,.95,.2,0]].map(([F,it,Z,G],lt)=>{const ft=Le(e,F,.02,it),vt=kt(ft,J,O);vt.rotation.set(-Math.PI/2,0,lt*1.9),vt.scale.setScalar(Z);const gt={g:ft,x:F,z:it,i:lt,open:0,target:0,petals:[]};if(G){const nt=Le(ft,.04,.07,.02);kt(nt,new Oe(.05,14,10),new le({color:"#ffd05c",roughness:.7}),0,.03,0);for(let Q=0;Q<13;Q++){const st=Le(nt),pt=kt(st,Y,k);st.rotation.y=Q*2.39996,pt.position.z=.012,gt.petals.push([pt,Q<5?0:1])}}return gt});return n.push((F,it)=>{for(const Z of K){Z.g.position.y=.018+.008*Math.sin(F*1.3+Z.i*2),Z.g.rotation.y=.05*Math.sin(F*.5+Z.i),Z.open+=(Z.target-Z.open)*(1-Math.exp(-it*1.5));for(const[G,lt]of Z.petals)G.rotation.x=Gt(.04,lt?1.12:.5,Z.open)}}),{root:e,slices:E,babies:D,lilies:K,topAt:g,wave(F,it,Z){for(const G of K)G.petals.length&&Math.hypot(G.x-F,G.z-it)<1.1+Z*1.7&&(G.target=1)},reset(){for(const F of K)F.open=F.target=0;E.forEach(F=>F.visible=!0)},update(F,it){for(const Z of n)Z(F,it)}}}function Cv(i){const t=new Pe,e=Le(t);t.scale.setScalar(.86),i.add(t);const n=new Ir([Ot(0,.34,0),Ot(.03,.12,.02),Ot(-.03,-.14,.05),Ot(.05,-.42,.02)]);kt(e,new ji(n,20,.021,7),new le({color:"#8a6a4c",roughness:.8}));const s=new $n(.2,.4,4,8).translate(0,.2,0),r=s.attributes.position,a=[],o=new St;for(let v=0;v<r.count;v++){const w=r.getY(v)/.4,b=r.getX(v)*Math.sin(Math.PI*Math.min(1,.1+.9*w))**.8;r.setX(v,b),r.setZ(v,.12*Math.sin(w*2.2)+Math.abs(b)*.45),o.set("#4fbb55").lerp(new St("#d6f56b"),Math.abs(b)<.012?1:w*.65).toArray(a,v*3)}s.setAttribute("color",new Zt(a,3)),s.computeVertexNormals();const l=new le({vertexColors:!0,roughness:.42,side:Ie,emissive:"#4c8f1e",emissiveIntensity:.22}),c=Array.from({length:11},(v,w)=>{const b=.14+w/10*.86,d=Le(e);d.position.copy(n.getPoint(b)),d.rotation.set(0,w*2.4,0);const S=kt(d,s,l);return S.rotation.x=w===10?2.9:1.15+b*.7,S.scale.setScalar(Gt(.72,1.08,Math.sin(b*2.6))),S}),h=new zs({color:"#ff5b5b",roughness:.2,clearcoat:1});for(let v=0;v<4;v++)kt(e,new Oe(.04,16,12),h,.07*Math.cos(v*2.1),.06-v*.09,.07*Math.sin(v*2.1)+.03);const m=Le(t,0,.52,0),f="#4b9fe6";kt(m,Gn([jt([0,0,0],[.105,.1,.15],{color:f}),jt([0,-.035,.035],[.08,.075,.11],{color:"#ffd9a8",k:.03}),jt([0,.085,.115],[.085,.08,.08],{color:f,k:.05}),_e([0,.075,.18],[0,.06,.235],.022,.006,{color:"#ffb648",k:.008}),_e([0,.02,-.12],[0,.05,-.29],.05,.035,{color:"#2f7cc9",k:.05})],{cell:.02,sharp:40}));for(const v of[-1,1])kt(m,new Oe(.0145,12,8),new zs({color:"#1c1020",roughness:.1,clearcoat:1}),v*.058,.1,.17);const u=[1,-1].map(v=>{const w=Le(m,v*.07,.045,0);return kt(w,Gn([jt([v*.16,0,-.02],[.18,.018,.09],{color:"#6bb8f2"}),jt([v*.25,0,-.06],[.12,.014,.07],{color:"#2f7cc9",k:.05})],{cell:.02})),w});for(const v of[-1,1])kt(m,new Be(.006,.006,.12,5),new le({color:"#ff9b45"}),v*.03,-.13,0);const _=document.createElement("canvas");_.width=_.height=128;const M=_.getContext("2d"),p=M.createRadialGradient(64,64,46,64,64,62);p.addColorStop(0,"#fff0"),p.addColorStop(.5,"#fffc"),p.addColorStop(.7,"#fff5"),p.addColorStop(1,"#fff0"),M.fillStyle=p,M.fillRect(0,0,128,128);const g=new np(new yh({map:new Jl(_),transparent:!0,depthWrite:!1,depthTest:!1,opacity:.7}));g.position.y=-.05,t.add(g);const x=new bt,y=new bt;return{root:t,halo:g,leaves:c,update(v,w,b,d,S,R){x.copy(t.position),t.position.lerp(b,1-Math.exp(-w*16)),t.position.y+=Math.sin(v*2.6)*.0015,y.lerp(x.subVectors(t.position,x).divideScalar(Math.max(w,.001)),.15),e.rotation.set(gl.clamp(-y.z*.09,-.6,.6)+.07*Math.sin(v*2.1),0,gl.clamp(y.x*.09,-.6,.6)+.06*Math.sin(v*1.7)),m.rotation.y=S;const E=Math.sin(v*17);u.forEach((I,z)=>I.rotation.z=(z?-1:1)*(.25+.75*E)),m.position.y=.52-.02*E,c.forEach((I,z)=>I.visible=z>=R);const C=.5+.5*Math.sin(v*3);g.material.opacity=d?.95:.35+.4*C,g.scale.setScalar(d?1.05:1.2+.14*C)}}}const ze=Vs(99);function Po(i,t,e,n){const s=new kn(t,e,n),r=Array.from({length:n},()=>({life:0,age:0,p:new bt,v:new bt,s:1,g:7,spin:0}));s.frustumCulled=!1,s.instanceMatrix.setUsage(pd),i.add(s);const a=new te,o=new Rn,l=new bn,c=new bt;let h=0;return{mesh:s,items:r,add(m,f,u,_,M){const p=r[h=(h+1)%n];p.p.copy(m),p.v.copy(f),Object.assign(p,{s:u,life:_,age:0,g:M,spin:ze()*9})},clear(){for(const m of r)m.life=0},update(m,f){r.forEach((u,_)=>{u.age+=m;const M=u.life?u.age/u.life:1;M>=1&&(u.life=0),u.v.y-=u.g*m,u.p.addScaledVector(u.v,m);const p=u.life?u.s*f(M):0;s.setMatrixAt(_,a.compose(u.p,o.setFromEuler(l.set(u.spin+u.age*4,u.spin,u.age*3)),c.setScalar(p)))}),s.instanceMatrix.needsUpdate=!0}}}function Pv(i){const t=Po(i,new Tr(1,1),new zs({color:"#c8fff1",roughness:.08,clearcoat:1,transparent:!0,opacity:.88,emissive:"#4fd8c4",emissiveIntensity:.25}),300),e=Po(i,new Us(1,5),new _n({color:"#8fd957",side:Ie}),40),n=Po(i,new Tr(1,2),new _n({color:"#ffffff",transparent:!0,opacity:.6,depthWrite:!1}),14),s=new bt,r=new bt;return{splash(a,o,l,c){const h=Math.round(60+170*l);for(let m=0;m<h;m++){const f=ze()*6.283,u=.12+ze()*.3,_=ze();s.set(a+Math.cos(f)*u,.05,o+Math.sin(f)*u),r.set(Math.cos(f)*(.5+ze()*1.6),1.6+_*3.6*(.45+l*.75),Math.sin(f)*(.5+ze()*1.6)).multiplyScalar(.55+.45*l),c&&r.addScaledVector(c,.25*ze()),t.add(s,r,.022+ze()*ze()*.075,.9+ze()*.7,6.5)}},drip(a){t.add(a,r.set((ze()-.5)*.4,.3,(ze()-.5)*.4),.018,.6,6)},nibble(a){for(let o=0;o<2;o++)e.add(s.copy(a).add(r.set(ze()-.5,ze()-.3,ze()-.5).multiplyScalar(.25)),r.set((ze()-.5)*.9,.5+ze()*.6,(ze()-.5)*.9),.035+ze()*.02,1.3,2.6)},puff(a){n.add(a,r.set(.12+ze()*.08,.34,.03),.07+ze()*.05,3.2,-.02)},clear(){t.clear(),e.clear(),n.clear()},update(a){for(const o of t.items)if(o.life&&o.v.y<0){const l=qi(o.p.x,o.p.z)<1?0:Te(o.p.x,o.p.z);o.p.y<l&&(o.life=0)}t.update(a,o=>1-o*o*.7),e.update(a,o=>1-o*o),n.update(a,o=>Math.sin(Math.min(1,o*1.15)*Math.PI)**.7*(.8+o*1.3))}}}const He=Ot(0,1,0),Pl=Ot(0,0,0);{const i=Math.cos(Qe.turn),t=Math.sin(Qe.turn);Pl.set(Qe.x+En.x*i+En.z*t,0,Qe.z-En.x*t+En.z*i)}const Lv=Ot(2.35,0,2.05),qu=zn.getPointAt(0),Iv=[[-4.9,4.25],[-2.6,5.5],[.4,5.55],[2.7,4.3],[3.1,2.1],[4.15,.1],[4.95,-1.9]],Dv=[[-4.4,-.7],[-2.7,-.5],[-.8,-1.9],[.7,-3.15],[2.3,-3.85],[3.4,-3.95]];function Nv(i,{giraffe:t,way:e,luggage:n,water:s,props:r,tree:a,effects:o,say:l}){const{root:c,spine:h,saddle:m}=t,f=e.sample(),u=new bt,_=new bt,M=new bt,p=new te,g=(G,lt,ft,vt=He,gt=1)=>{G.position.copy(lt);const nt=M.crossVectors(vt,ft);if(nt.lengthSq()<1e-6)return;nt.normalize();const Q=new bt().crossVectors(nt,vt).normalize(),st=new Rn().setFromRotationMatrix(p.makeBasis(nt,vt,Q));gt<1?G.quaternion.slerp(st,gt):G.quaternion.copy(st)},x=(G,lt,ft)=>c.localToWorld(ft.set(G,ai,lt).applyMatrix4(m.matrix)),y=G=>(e.at(G,f),c.localToWorld(f.pos),f.up.transformDirection(c.matrixWorld),f.dir.transformDirection(c.matrixWorld),f),v=(G,lt,ft,vt,gt)=>gt.lerpVectors(G,lt,ft).addScaledVector(He,Math.sin(ft*Math.PI)*vt),w=(G,lt)=>Math.max(Te(G,lt),-.2),b=bv(),d={state:"deck",k:0,w:0,v:0,walk:0,glee:0,rest:0,from:Ot(),to:Ot(),vel:Ot(),route:[],slides:0,picnics:0,power:0};b.root.scale.setScalar(1.08),i.add(b.root);const S=[.14,-.05],R=G=>Object.assign(d,{state:G,k:0}),E=G=>{let lt=1e9,ft=[],vt=0;for(const gt of[Iv,Dv])gt.forEach(([nt,Q],st)=>{let pt=Math.hypot(nt-G.x,Q-G.z);for(let at=st;at<gt.length-1;at++)pt+=.35*Math.hypot(gt[at+1][0]-gt[at][0],gt[at+1][1]-gt[at][1]);for(let at=.1;at<.95;at+=.1)qi(Gt(G.x,nt,at),Gt(G.z,Q,at))<1&&(pt+=3);pt<lt&&(lt=pt,ft=gt,vt=st)});d.route=ft.slice(vt).map(([gt,nt])=>Ot(gt,0,nt)),d.route.push(Pl.clone()),R("walk")},C=(G,lt,ft)=>{u.copy(G).sub(b.root.position).setY(0);const vt=u.length();return u.divideScalar(Math.max(vt,1e-4)),_.copy(b.root.position).addScaledVector(u,Math.min(vt,lt*ft)),[vt,u.clone(),_.clone()]},I=(G,lt,ft)=>{d.k+=lt;let vt=0,gt=0;switch(d.state){case"deck":{x(...S,u),g(b.root,u,_.set(0,0,1).transformDirection(m.matrix).transformDirection(c.matrixWorld),He,1-Math.exp(-lt*8));const Q=ft.steady&&h.flat>.9&&ft.noseY<2.25,st=ft.dock==="ledge";d.rest=Q||st?d.rest+lt:0,d.rest>.35&&(d.from.copy(b.root.position),R("mount"),l(Q?"小象要滑下去了":"小象走上脖子桥"));break}case"mount":{const Q=Math.min(1,d.k/.5);y(0),v(x(...S,_),f.pos,Q,.16,u),g(b.root,u.clone(),f.dir,He,.2),vt=1,Q===1&&Object.assign(d,{state:"way",w:0,v:1.1});break}case"way":{y(d.w);const Q=f.dir.y,st=-6.6*Q;let pt;if(ft.dock==="ledge"?pt=(1.45-d.v)*5:h.flat<.55?pt=st-.5*d.v:(pt=st-.42*d.v,ft.noseY<2.4&&d.w<1.6&&d.v<1.2&&d.v>-.5?pt+=(1.2-d.v)*6:Math.abs(d.v)<.5&&Math.abs(Q)<.3&&ft.noseY>=2.4&&(pt=(-1.1-d.v)*4)),d.v=Re(d.v+pt*lt,-3.2,5.4),d.w+=d.v*lt/Math.max(1,f.pace),d.w<=0){d.w=0,d.from.copy(f.pos),R("back");break}const at=d.w>=1.97;y(Math.min(d.w,1.97)),gt=d.v>1.7||d.v<-1.5?1:0,vt=gt?0:Math.abs(d.v),u.copy(f.up).lerp(He,gt?0:.55).normalize(),g(b.root,f.pos,_.copy(f.dir).multiplyScalar(d.v<-.2&&!gt?-1:1),u,1-Math.exp(-lt*14)),at&&(ft.dock==="ledge"?(d.from.copy(b.root.position),d.to.set(Yi.x+.02,r.topAt(Yi.x+.02,Yi.z-.02),Yi.z-.02),R("land")):d.v>.9?(d.vel.copy(f.dir).multiplyScalar(d.v),R("air")):(d.w=1.97,d.v=Math.min(d.v,0)-.2));break}case"back":{const Q=Math.min(1,d.k/.5);v(d.from,x(...S,_),Q,.14,u),b.root.position.copy(u),vt=1,Q===1&&(d.rest=-.8,R("deck"));break}case"air":{gt=1,d.vel.y-=7.5*lt;const Q=b.root.position.addScaledVector(d.vel,lt);Math.hypot(Q.x/Fe.x,Q.z/Fe.z)>.84&&(d.vel.x*=.8,d.vel.z*=.8);const pt=qi(Q.x,Q.z)<.97;if(Q.y<(pt?-.02:w(Q.x,Q.z))){const at=d.vel.length(),Nt=Re((at/4.6)**2,.12,1);if(pt){d.slides++,d.power=Nt,s.ripple(Q.x,Q.z,.45+Nt),o.splash(Q.x,Q.z,Nt,d.vel),r.wave(Q.x,Q.z,Nt),u.set(qu.x-Q.x,0,qu.z-Q.z);const Bt=u.length(),se=Re(.5+.5*u.dot(_.copy(d.vel).setY(0).normalize())/Bt,0,1),ne=Nt*(1-Lt(Bt,3.5,5.2))*Gt(.55,1.1,se);d.spill=ne,ne>.05&&s.overflow(ne*1.35),l(ne>.5?"池水漫进了干溪":ne>.05?"只漫过去一点点水":"浪花推开了荷花"),R("swim")}else Q.y=w(Q.x,Q.z),l("小象滚进了花丛"),R("tumble")}break}case"swim":{const[Q,st,pt]=C(Lv,1.15,lt),at=Math.exp(-d.k*2.6)*Math.cos(d.k*6),Nt=Lt(qi(pt.x,pt.z),.75,1.02);pt.y=Gt(-.16-.34*at+.025*Math.sin(G*4),Math.max(-.16,Te(pt.x,pt.z)),Nt),g(b.root,pt,st,He,1-Math.exp(-lt*4)),vt=.9,d.k>.5&&Math.floor(d.k/.8)!==Math.floor((d.k-lt)/.8)&&s.ripple(pt.x,pt.z,.16),Math.random()<lt*6*Nt&&o.drip(_.copy(pt).add(u.set(0,.5,0))),Q<.1&&E(pt);break}case"tumble":{const Q=Math.min(1,d.k/1),st=b.root.position;u.copy(d.vel).setY(0),u.lengthSq()>.01&&(st.addScaledVector(u,lt*.35*(1-Q)),(qi(st.x,st.z)<1.06||Math.hypot(st.x/Fe.x,st.z/Fe.z)>.86)&&st.addScaledVector(u,-lt*.35*(1-Q))),st.y=w(st.x,st.z)+Math.sin(Q*Math.PI)*.12,b.tilt.rotation.x=Math.PI*2*Lt(Q,0,1),b.tilt.position.y=.3*Math.sin(Q*Math.PI),gt=1-Q,Q===1&&(b.tilt.rotation.x=0,E(st));break}case"walk":{const Q=d.route[0],st=d.route.length===1,[pt,at,Nt]=C(Q,2,lt);Nt.y=st?Gt(w(Nt.x,Nt.z),c.localToWorld(u.set(0,n.state.y+.06,0)).y,1-Lt(pt,.3,.55)):w(Nt.x,Nt.z),g(b.root,Nt,at,He,1-Math.exp(-lt*7)),vt=1,pt<(st?.05:.3)&&(d.route.shift(),d.route.length||(n.ring(),R("lift")));break}case"lift":{const Q=Lt(d.k,.55,2.9);n.state.y=Gt(.05,n.state.deckY,Q),n.update(G,0),n.basket.getWorldPosition(u),u.y+=.06,g(b.root,u.clone(),_.set(Qe.x-u.x,0,Qe.z-u.z).normalize(),He,.1),d.k>3.05&&(d.from.copy(b.root.position),R("board"));break}case"board":{const Q=Math.min(1,d.k/.9);v(d.from,x(...S,_),Q,.3,u),g(b.root,u.clone(),_.sub(d.from).setY(0).normalize(),He,.12),vt=1,n.state.y=Gt(n.state.deckY,.05,Lt(d.k,.35,.9)),Q===1&&(d.rest=-.4,n.state.y=.05,R("deck"));break}case"land":{const Q=Math.min(1,d.k/.55);v(d.from,d.to,Q,.22,u),b.root.position.copy(u),g(b.root,u.clone(),_.set(.6,0,.75),He,.1),Q===1&&(d.picnics++,l("小象在岩台上吃西瓜"),R("picnic"));break}case"picnic":{r.slices.forEach((Q,st)=>Q.visible=d.k<1.4+st*1.2),gt=.65+.3*Math.sin(G*6),d.k>5.4&&(d.route=[...bf.map(Q=>Q.clone()),Ot(4.15,0,1.6),Ot(4.3,0,-.1),Ot(4.95,0,-1.9),Pl.clone()],R("steps"));break}case"steps":{const Q=d.route[0],st=d.route.length>4,[pt,at,Nt]=C(Q,st?.95:2,lt);st?(d.span||=Math.max(pt,.05),Nt.y=wi(b.root.position.y,Q.y,9,lt)):Nt.y=wi(b.root.position.y,w(Nt.x,Nt.z),10,lt),g(b.root,Nt,at,He,1-Math.exp(-lt*6)),vt=1,(pt<.06||!st&&pt<.3)&&(d.route.shift(),d.route.length===3&&(R("walk"),r.slices.forEach(Bt=>Bt.visible=!0)));break}}d.walk=vt?d.walk+lt*Gt(5,11,Math.min(1,vt)):0,d.glee=wi(d.glee,gt,9,lt);const nt=b.tilt.rotation.x;b.pose(G,d.walk,d.glee),b.tilt.rotation.x=d.state==="tumble"?nt:0,d.state==="tumble"&&(b.tilt.position.y+=.3*Math.sin(Math.min(1,d.k)*Math.PI))},z=[[-.32,-.12],[.36,-.55],[-.28,-.72]],P=a.house,N=[Ot(.22,.05,.59),Ot(.68,.05,-.14)],B=z.map((G,lt)=>{const ft=wv(lt);return ft.root.scale.setScalar(1.12),i.add(ft.root),{M:ft,s:G,i:lt,state:"deck",k:0,w:0,walk:0,lost:0,cheer:0,from:Ot()}});let D=0,J=-9;const q=B,O=(G,lt,ft,vt)=>{const{M:gt}=G,nt=gt.root;G.k+=ft;let Q=0,st=0;const pt=at=>(G.state=at,G.k=0,G.from.copy(nt.position));switch(G.state){case"deck":x(...G.s,u),u.y+=.005,g(nt,u.clone(),_.set(Math.sin(Qe.turn+(G.i-1)*.7),0,Math.cos(Qe.turn+(G.i-1)*.7)),He,1-Math.exp(-ft*6)),vt.dock==="nest"&&lt-J>.75&&(q.every(at=>at.state==="deck")&&l("颈梯接上树屋，猴子们搬家了"),J=lt,pt("mount"));break;case"mount":{const at=Math.min(1,G.k/.45);y(0),v(x(...G.s,_),f.pos,at,.12,u),g(nt,u.clone(),f.dir,He,.2),Q=1,at===1&&(G.w=0,G.lost=0,pt("way"));break}case"way":{G.lost=vt.dock==="nest"?0:G.lost+ft;const at=G.lost===0?1:G.lost<1.4?0:-1;y(G.w),G.w=Re(G.w+at*1.95*ft/Math.max(.8,f.pace),0,1.97),y(G.w),u.copy(He).lerp(f.up,h.flat>.5?.75:.25).normalize(),g(nt,f.pos,_.copy(f.dir).multiplyScalar(at<0?-1:1),u,1-Math.exp(-ft*12)),Q=Math.abs(at),at<0&&G.w<=0&&pt("back"),G.w>=1.97&&vt.dock==="nest"&&pt("leap");break}case"back":{const at=Math.min(1,G.k/.45);v(G.from,x(...G.s,_),at,.12,u),nt.position.copy(u),Q=1,at===1&&pt("deck");break}case"leap":{const at=Math.min(1,G.k/.5);P.root.localToWorld(_.set(.62,.045,.2)),v(G.from,_,at,.2,u),g(nt,u.clone(),M.copy(_).sub(G.from).setY(0).normalize().clone(),He,.2),at===1&&pt("home");break}case"home":{const at=P.entry(),Nt=Math.min(1,G.k/.8);u.lerpVectors(G.from,at,Nt),g(nt,u.clone(),_.copy(at).sub(G.from).setY(0).normalize(),He,.2),Q=1,Nt===1&&(D++,G.order=D,gt.bag.visible=!1,l(D===3?"三只猴子都安了家":"鸟屋亮起了灯"),pt(D<3?"porch":"indoors"));break}case"porch":{P.root.localToWorld(_.copy(N[G.order-1]));const at=Math.min(1,G.k/.7);u.lerpVectors(G.from,_,at);const Nt=M.set(.35,0,1).normalize().clone();g(nt,u.clone(),at<1?_.sub(G.from).setY(0).normalize():Nt,He,.12),Q=at<1?1:0,st=at<1?0:.5+.5*Lt(Math.sin(lt*.9+G.i*2),-.2,.4);break}case"indoors":{P.hut.localToWorld(_.set(0,.06,.4));const at=Math.min(1,G.k/.6);nt.position.lerpVectors(G.from,_,at),g(nt,nt.position.clone(),M.set(0,0,1).transformDirection(P.hut.matrixWorld).clone(),He,.15),st=at<1?0:.35;break}}G.walk=Q?G.walk+ft*13:0,G.cheer=wi(G.cheer,st,7,ft),gt.pose(lt,G.walk,G.cheer)};let Y=0,V=0,$=0;const k=yf(1.12),K={s:.03,state:"wait",swim:0,joy:0,moved:0};i.add(k.root);const F=Ot(.52,0,-5.28),it=(G,lt)=>{const ft=K.s,vt=zn.getPointAt(ft),gt=zn.getTangentAt(ft),nt=s.at(ft);let Q=0;if(K.state!=="home"){const st=Lt(nt,.045,.1);st>0?(K.state==="wait"&&l("乌龟跟着溪水出发了"),K.state="swim",K.s=Math.min(1,ft+st*1.95*lt/Al),Q=st):K.state==="swim"&&nt<.03&&(K.state="stuck",l("水不够了，乌龟停在半路")),u.copy(vt),u.y=Math.max(Te(vt.x,vt.z)+.02,nc(ft)+nt-.04),g(k.root,u.clone(),gt,He,1-Math.exp(-lt*6)),K.s>.985&&(K.state="home",K.t=0,K.from=k.root.position.clone(),l("乌龟到后山了，转过去看看"))}else{K.t+=lt;const st=Math.min(1,K.t/1.6);u.lerpVectors(K.from,F,st),u.y=Math.max(Te(u.x,u.z),-.14),g(k.root,u.clone(),_.copy(F).sub(K.from).setY(0).normalize(),He,1-Math.exp(-lt*5)),Q=st<1?1:0,K.joy=wi(K.joy,st===1?1:0,3,lt)}K.swim=Q?K.swim+lt*9:0,k.pose(G,K.swim,K.joy*Lt(Math.sin(G*.8),.1,.5)),r.babies.forEach((st,pt)=>st.pose(G+pt*1.3,K.joy?G*6:0,K.joy*(.4+.6*Lt(Math.sin(G*.9+pt),-.3,.3))))};return{reset:()=>{Object.assign(d,{state:"deck",k:0,w:0,v:0,rest:0,glee:0,slides:0,picnics:0,power:0,spill:0}),b.tilt.rotation.x=0,D=Y=V=$=0,J=-9;for(const G of B)Object.assign(G,{state:"deck",k:0,w:0,lost:0,cheer:0}),G.M.bag.visible=!0;Object.assign(K,{s:.03,state:"wait",joy:0})},get state(){return{elephant:{state:d.state,w:+d.w.toFixed(3),v:+d.v.toFixed(2),slides:d.slides,picnics:d.picnics,power:d.power,spill:d.spill||0,at:b.root.position.toArray().map(G=>+G.toFixed(2))},monkeys:B.map(G=>({state:G.state,w:+G.w.toFixed(3)})),settled:D,turtle:{state:K.state,s:+K.s.toFixed(3)}}},update(G,lt,ft){I(G,lt,ft);for(const vt of B)O(vt,G,lt,ft);it(G,lt),Y=wi(Y,Math.min(1,D*.5),3,lt),P.lights.forEach((vt,gt)=>vt.emissiveIntensity=Y*(gt?1.25:.55)),V=wi(V,D>1?1:0,4,lt),P.party.scale.setScalar(Math.max(.001,V)),P.party.visible=V>.01,P.flags.forEach((vt,gt)=>vt.rotation.x=.35*Math.sin(G*3+gt)),D>2&&G-$>.42&&($=G,o.puff(P.chimney()))}}}const Uv=Math.PI*2,ys={home:{az:.06,el:.225,zoom:1,aim:Ot(0,3.28,0)},back:{az:3.2,el:.24,zoom:1.08,aim:Ot(.9,2.95,-1.2)}};function Fv(i,t,e,{giraffe:n,sprig:s,target:r,idle:a,docks:o,onBell:l,bell:c,onReset:h}){const m=new Jp,f=new xt,u=new bt,_=new bt,M=new te,p={az:0,el:0,zoom:1,aim:Ot()},g=new Map;let x=null,y=null,v=1,w=!1;const b={o:new bt,d:new bt},d=(O,Y)=>(f.set(2*O/innerWidth-1,1-2*Y/innerHeight),m.setFromCamera(f,t),m.ray),S=(O,Y)=>{const V=d(O,Y);M.copy(n.root.matrixWorld).invert(),b.o.copy(V.origin).applyMatrix4(M).sub(uf),b.d.copy(V.direction).transformDirection(M);const $=-b.o.dot(b.d),k=[],K=Z=>{u.copy(b.o).addScaledVector(b.d,Z);const G=u.length();return{yaw:Math.atan2(u.x,u.z),lift:Math.asin(Re(u.y/G,-1,1)),gap:G-lf(Math.asin(Re(u.y/G,-1,1)))}};let F=K($-7);for(let Z=1;Z<=112;Z++){const G=$-7+Z*.125,lt=K(G);F.gap>0!=lt.gap>0&&k.push(K(G-.125*(lt.gap/(lt.gap-F.gap)))),F=lt}k.length||k.push(K($));const it=Z=>Math.abs(Z.yaw-r.yaw)*Math.cos(Z.lift)+Math.abs(Z.lift-r.lift)+2*Math.max(0,Z.yaw-ws.yaw,-.72-Z.yaw);return k.sort((Z,G)=>it(Z)-it(G))[0]},R=O=>(u.copy(O).project(t),u.z>1?[1e5,1e5]:[(u.x+1)*innerWidth/2,(1-u.y)*innerHeight/2]),E=(O,Y,V)=>{const $=Math.max(V?50:40,.62*C()),[k,K]=R(s.root.position);if(Math.hypot(k-O,K-Y)<$)return"sprig";const[F,it]=R(c(_));return n.root.localToWorld(_.set(0,0,-1)).sub(n.root.position),_.dot(u.copy(t.position).sub(n.root.position))>0&&Math.hypot(F-O,it-Y)<Math.max(V?40:28,.3*C())?"bell":(d(O,Y),n.root.localToWorld(_.set(0,.12,.75).applyMatrix4(n.spine.head)),m.ray.distanceToPoint(_)<.72?"sprig":null)},C=()=>innerHeight/2/Math.tan(t.fov*Math.PI/360)/t.position.distanceTo(p.aim)*t.zoom,I=()=>{x=null;for(const O of g.keys())i.hasPointerCapture(O)&&i.releasePointerCapture(O);g.clear(),i.classList.remove("holding")},z=()=>{I();const O=innerWidth,Y=innerHeight;e.setPixelRatio(Math.min(devicePixelRatio,2,Math.sqrt(3e6/(O*Y)))),e.setSize(O,Y,!1),t.aspect=O/Y,t.updateProjectionMatrix()};addEventListener("resize",z),addEventListener("blur",I),document.addEventListener("visibilitychange",I);const P=()=>{const[O,Y]=g.values();return Math.max(1,Math.hypot(O.x-Y.x,O.y-Y.y))},N=(O,Y,V)=>{if(y=null,O=Re(O,.8,3.6),O>p.zoom){const $=new Xn().setFromNormalAndCoplanarPoint(t.getWorldDirection(u),p.aim);d(Y,V).intersectPlane($,_)&&p.aim.lerp(_.clamp(Ot(-6,0,-5.5),Ot(6,8.2,5)),1-p.zoom/O)}else p.zoom>1&&p.aim.lerp(ys.home.aim,Re((p.zoom-O)/(p.zoom-.8),0,1));p.zoom=O},B=(O,Y)=>{const V=S(O,Y);x.offset||(x.offset={yaw:r.yaw-V.yaw,lift:r.lift-V.lift});const $={yaw:V.lift>1.2?r.yaw:V.yaw+x.offset.yaw,lift:V.lift+x.offset.lift};for(const k of o){const K=1-Lt(Math.hypot(($.yaw-k.yaw)*.8,$.lift-k.lift),.11,.27);$.yaw=Gt($.yaw,k.yaw,K),$.lift=Gt($.lift,k.lift,K)}Object.assign(r,cf($))};i.onpointerdown=O=>{if(!(O.button||g.size>1)){if(y=null,i.setPointerCapture(O.pointerId),g.set(O.pointerId,{x:O.clientX,y:O.clientY}),g.size===2){x=null,v=P();return}x={kind:E(O.clientX,O.clientY,O.pointerType==="touch"),x:O.clientX,y:O.clientY},x.kind==="sprig"&&(w=!0,B(O.clientX,O.clientY),i.classList.add("holding"))}},i.onpointermove=O=>{const Y=g.get(O.pointerId);if(!Y){O.pointerType==="mouse"&&(i.style.cursor=E(O.clientX,O.clientY)?"pointer":"");return}const V=O.clientX-Y.x,$=O.clientY-Y.y;if(g.set(O.pointerId,{x:O.clientX,y:O.clientY}),g.size===2){const k=P(),[K,F]=g.values();N(p.zoom*k/v,(K.x+F.x)/2,(K.y+F.y)/2),v=k}else x?.kind==="sprig"?B(O.clientX,O.clientY):x&&!x.kind&&(p.az-=V*Uv/Math.min(innerWidth*1.15,1150),p.el=Re(p.el+$*.0048,.02,1.25))},i.onpointerup=O=>{g.has(O.pointerId)&&(x?.kind==="bell"&&Math.hypot(O.clientX-x.x,O.clientY-x.y)<9&&l(),g.delete(O.pointerId),x=null,i.classList.remove("holding"))},i.onpointercancel=I,i.onlostpointercapture=O=>g.has(O.pointerId)&&I(),i.onwheel=O=>{O.preventDefault(),N(p.zoom*Math.exp(-O.deltaY*.0012),O.clientX,O.clientY)};const D=O=>{Object.assign(p,{az:O.az,el:O.el,zoom:O.zoom}),p.aim.copy(O.aim)},J=document.querySelector("#back"),q=()=>Math.cos(p.az-ys.back.az)>.35;return J.onclick=()=>{I();const O=q()?ys.home:ys.back,Y=O.az-p.az;y={k:0,from:{...p,aim:p.aim.clone()},to:O,turn:Math.atan2(Math.sin(Y),Math.cos(Y))}},document.querySelector("#reset").onclick=()=>{I(),y=null,w=!1,D(ys.home),Object.assign(r,a),h()},D(ys.home),z(),{view:p,jump:D,screen:R,pick:S,get holding(){return x?.kind==="sprig"},get touched(){return w},update(O){if(y){const $=y;$.k=Math.min(1,$.k+O/1.5);const k=Lt($.k,0,1);p.az=$.from.az+$.turn*k,p.el=Gt($.from.el,$.to.el,k),p.zoom=Gt($.from.zoom,$.to.zoom,k),p.aim.lerpVectors($.from.aim,$.to.aim,k),$.k===1&&(y=null)}const Y=Math.max(27.2,27.5/t.aspect**.98);t.zoom=p.zoom,t.position.set(Math.sin(p.az)*Math.cos(p.el),Math.sin(p.el),Math.cos(p.az)*Math.cos(p.el)).multiplyScalar(Y).add(p.aim),t.lookAt(p.aim),t.updateProjectionMatrix(),t.updateMatrixWorld();const V=q()?"回正面":"看后山";J.textContent!==V&&(J.textContent=V)}}}const wf=document.querySelector("canvas"),Ll=document.querySelector("footer strong"),ic=matchMedia("(pointer:coarse)").matches||Math.min(innerWidth,innerHeight)<520,Ef=ic?.42:1,Ii=new Vx({canvas:wf,antialias:!0,powerPreference:"high-performance"});Ii.shadowMap.enabled=!0;Ii.shadowMap.type=ar;Ii.toneMapping=Fl;const xn=new xh,sc=new Un(28,1,.5,90);xn.environment=Mv(Ii);xn.environmentIntensity=.35;const is=new Xp("#fff0dc",2.5);is.position.set(-6,12,8);is.castShadow=!0;is.shadow.mapSize.setScalar(ic?1536:3072);Object.assign(is.shadow.camera,{left:-9,right:9,top:10,bottom:-8,near:.5,far:34});is.shadow.normalBias=.035;is.shadow.radius=4;xn.add(is,new Hp("#e4f3ff","#f2cdbb",1.75));const Ov=vv(xn),Za=fv(xn,{quality:Ef}),Tf=mv(xn,Za.clay),ts=xv(xn,{mirror:ic?512:1024}),gn=Qx({quality:Ef}),{spine:Rr}=gn;gn.root.position.set(Qe.x,Qe.y,Qe.z);gn.root.rotation.y=Qe.turn;xn.add(gn.root);const rc=lv(Rr),Af=cv(rc,Rr);gn.root.add(Af.root);const di=Av(gn),Ja=Rv(xn,Za.clay),Cr=Cv(xn),Na=Pv(xn),Pr={yaw:.5,lift:.8},Il=[{name:"nest",yaw:-.58,lift:.95},{name:"ledge",yaw:1.45,lift:-.19}],oi={...Pr},Ke={yaw:Pr.yaw,lift:Pr.lift,vy:0,vl:0};let Ua=0,ac="",oc=-9,va=0,rr=0,Ma=0,Vi=null;const Rf=i=>(ac=i,oc=Ua),lc=Nv(xn,{giraffe:gn,way:rc,luggage:di,water:ts,props:Ja,tree:Tf,effects:Na,say:Rf}),Yn=Fv(wf,sc,Ii,{giraffe:gn,sprig:Cr,target:oi,idle:Pr,docks:Il,bell:i=>di.bellWorld(i),onBell(){di.ring(),Rf("叮铃，邻居们都探出头来")},onReset:Cf}),Sa=new bt,Dn=new bt,Yu=new bt;function Cf(){Object.assign(Ke,{...Pr,vy:0,vl:0}),Ua=0,ac="",oc=-9,va=rr=Ma=0,Vi=null,ts.reset(),Ja.reset(),di.reset(),Na.clear(),lc.reset(),Dl(0),Cr.root.position.copy(Dn),Dl(0)}function zv(i){for(let t=i;t>1e-5;t-=1/90){const e=Math.min(t,.011111111111111112),n=5.2;for(const[s,r]of[["yaw","vy"],["lift","vl"]])Ke[r]=Re(Ke[r]+(n*n*(oi[s]-Ke[s])-2*n*Ke[r])*e,-1.9,1.9),Ke[s]+=Ke[r]*e;cf(Ke)}}function Dl(i){Ua+=i;const t=Ua;zv(i);const e=Math.hypot(Ke.vy,Ke.vl),n=Yn.holding?1:0;Ma=e<.12?Ma+i:0,va=wi(va,e<.5?1:.15,4,i);const s=Math.sin(t*5.4)*(.5+.5*Lt(Math.sin(t*.55),-.5,.1))*va;Yu.set(s*.05,-Math.abs(s)*.05-.005,0);const r=Lt(Ma,.2,1.2)*(Vi?.25:1);gn.pose({yaw:Ke.yaw,lift:Ke.lift,breath:Math.sin(t*1.5),nod:r*(.02*Math.sin(t*.9)+.012*s),turn:r*.05*Math.sin(t*.43),roll:r*.035*Math.sin(t*.61)-Ke.vy*.07},Yu),rc.update(),Af.update();const a=(t+1.4)%4.6,o=Math.max(1-Math.abs(a-.09)/.09,t%13.8<4.6?1-Math.abs(a-.36)/.09:0,0);if(gn.face.blink(Re(o,0,1)-n*.12),gn.face.ears.forEach((_,M)=>{const p=_.userData.side,g=Math.max(0,Math.sin(t*.9+M*2.4)-.93)*14*Math.sin(t*34)+di.state.swing*.35*Math.sin(t*28);_.rotation.set(-.15+n*.12,p*(.35+.1*n),-p*(1.15-n*.18+.05*Math.sin(t*1.1+M)+g*.22))}),gn.root.localToWorld(Sa.copy(Rr.nose)),Vi=null,e<.16)for(const _ of Il)Math.hypot(Ke.yaw-_.yaw,Ke.lift-_.lift)<.055&&Math.hypot(oi.yaw-_.yaw,oi.lift-_.lift)<.055&&(Vi=_.name);di.update(t,i),ts.update(t,i),lc.update(t,i,{dock:Vi,steady:e<.2,noseY:Rr.nose.y}),hf(oi.yaw,oi.lift,Dn);const l=oi.yaw,c=.72*Lt(l,-.35,.2),h=.42;Dn.x+=Math.sin(l)*h-Math.cos(l)*c,Dn.z+=Math.cos(l)*h+Math.sin(l)*c,gn.root.localToWorld(Dn),Dn.y=Math.max(Dn.y-.1*c,.62);const m=Il[0],f=1-Lt(Math.hypot(l-m.yaw,oi.lift-m.lift),.06,.34);Dn.x+=.55*f,Dn.y+=1.46*f,Dn.z+=.6*f,Sa.distanceTo(Cr.root.position)<1.05&&Math.floor(t/1.3)!==Math.floor((t-i)/1.3)&&(rr=rr>4?0:rr+1,Na.nibble(Sa)),Cr.update(t,i,Dn,Yn.holding,Qe.turn+l+Math.PI,rr),Ja.update(t,i),Na.update(i),Tf.update(t),Ov.update(t),Za.meadow.uniforms.uTime.value=t;const u=t-oc<5?ac:Yn.holding?Vi?"接上了，看看谁会过来":"举高、放平、压低，都能搭桥":"拖动嫩枝，逗长颈鹿弯脖子";Ll.textContent!==u&&(Ll.textContent=u),Yn.update(i)}const Fa=[];gn.root.traverse(i=>i.userData.strands>5e3&&Fa.push(i));Fa.push(Za.meadow.mesh);const Bv=ts.pond.onBeforeRender;ts.pond.onBeforeRender=(...i)=>{for(const t of Fa)t.geometry.instanceCount=Math.round(t.userData.strands*.2);Bv.apply(ts.pond,i);for(const t of Fa)t.geometry.instanceCount=t.userData.strands};window.giraffeBridge=()=>({view:{az:Yn.view.az,el:Yn.view.el,zoom:Yn.view.zoom},pose:{yaw:Ke.yaw,lift:Ke.lift},target:{...oi},dock:Vi,holding:Yn.holding,flat:Rr.flat,nose:Sa.toArray(),sprig:Yn.screen(Cr.root.position),bell:Yn.screen(di.bellWorld(new bt)),ringing:di.state.ring>=0&&di.state.ring<4,lotus:Ja.lilies.filter(i=>i.target).length,creek:ts.at(.3),...lc.state,note:Ll.textContent});Cf();Ii.render(xn,sc);window.__GAME_LOADING__?.ready();let Zu=performance.now();Ii.setAnimationLoop(i=>{const t=Re((i-Zu)/1e3,0,.08);Zu=i,!(document.hidden||window.qa?.paused)&&(Dl(t),Ii.render(xn,sc))});
