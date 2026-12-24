var Du=Object.defineProperty,Uu=Object.defineProperties;var Nu=Object.getOwnPropertyDescriptors;var Pa=Object.getOwnPropertySymbols;var Fu=Object.prototype.hasOwnProperty,Ou=Object.prototype.propertyIsEnumerable;var Ia=Math.pow,La=(i,t,e)=>t in i?Du(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e,_n=(i,t)=>{for(var e in t||(t={}))Fu.call(t,e)&&La(i,e,t[e]);if(Pa)for(var e of Pa(t))Ou.call(t,e)&&La(i,e,t[e]);return i},Gn=(i,t)=>Uu(i,Nu(t));var tn=(i,t,e)=>new Promise((n,r)=>{var s=c=>{try{o(e.next(c))}catch(l){r(l)}},a=c=>{try{o(e.throw(c))}catch(l){r(l)}},o=c=>c.done?n(c.value):Promise.resolve(c.value).then(s,a);o((e=e.apply(i,t)).next())});typeof Object.fromEntries!="function"&&(Object.fromEntries=function(t){const e={};if(!t)return e;if(typeof t.forEach=="function")return t.forEach(n=>{n&&n.length>=2&&(e[n[0]]=n[1])}),e;if(typeof t[Symbol.iterator]=="function"){for(const n of t)n&&n.length>=2&&(e[n[0]]=n[1]);return e}for(const n of Object.keys(t))e[n]=t[n];return e});if(typeof window!="undefined"&&typeof window.AbortController!="function"){class i{constructor(){this.aborted=!1,this.reason=void 0,this.onabort=null,this._listeners=[]}addEventListener(n,r){n==="abort"&&typeof r=="function"&&this._listeners.push(r)}removeEventListener(n,r){if(n!=="abort")return;const s=this._listeners.indexOf(r);s>=0&&this._listeners.splice(s,1)}dispatchEvent(){if(typeof this.onabort=="function")try{this.onabort()}catch(r){}const n=this._listeners.slice();for(const r of n)try{r({type:"abort",target:this})}catch(s){}}}window.AbortSignalPolyfill=i,window.AbortController=class{constructor(){this.signal=new i}abort(n){this.signal.aborted||(this.signal.aborted=!0,this.signal.reason=n!==void 0?n:new Error("Aborted"),this.signal.dispatchEvent())}};const t=window.fetch?window.fetch.bind(window):null;t&&(window.fetch=function(n,r){const s=r&&r.signal;if(!s||typeof s.addEventListener!="function")return t(n,r);if(s.aborted){const a=new Error("Aborted");return a.name="AbortError",Promise.reject(a)}return new Promise((a,o)=>{let c=!1;const l=()=>{if(c)return;c=!0;const u=new Error("Aborted");u.name="AbortError",o(u)};s.addEventListener("abort",l),t(n,r).then(u=>{c||(c=!0,s.removeEventListener("abort",l),a(u))},u=>{c||(c=!0,s.removeEventListener("abort",l),o(u))})})})}const ea="162",Xi={ROTATE:0,DOLLY:1,PAN:2},si={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bu=0,Da=1,zu=2,Sl=1,ku=2,Yn=3,ui=0,Ye=1,on=2,ci=0,mr=1,Ua=2,Na=3,Fa=4,Gu=5,Ti=100,Hu=101,Vu=102,Oa=103,Ba=104,Wu=200,Xu=201,qu=202,Yu=203,Go=204,Ho=205,$u=206,Qu=207,ju=208,Zu=209,Ku=210,Ju=211,th=212,eh=213,nh=214,ih=0,rh=1,sh=2,Rs=3,oh=4,ah=5,ch=6,lh=7,na=0,uh=1,hh=2,jn=0,fh=1,dh=2,ph=3,mh=4,gh=5,_h=6,xh=7,El=300,_r=301,xr=302,Vo=303,Wo=304,Fs=306,Xo=1e3,Cn=1001,qo=1002,Be=1003,za=1004,Ir=1005,Xe=1006,to=1007,Pi=1008,li=1009,vh=1010,Mh=1011,ia=1012,bl=1013,ai=1014,Fn=1015,Yr=1016,wl=1017,Tl=1018,Li=1020,Ah=1021,Rn=1023,yh=1024,Sh=1025,Ii=1026,vr=1027,Cl=1028,Rl=1029,Eh=1030,Pl=1031,Ll=1033,eo=33776,no=33777,io=33778,ro=33779,ka=35840,Ga=35841,Ha=35842,Va=35843,Il=36196,Wa=37492,Xa=37496,qa=37808,Ya=37809,$a=37810,Qa=37811,ja=37812,Za=37813,Ka=37814,Ja=37815,tc=37816,ec=37817,nc=37818,ic=37819,rc=37820,sc=37821,so=36492,oc=36494,ac=36495,bh=36283,cc=36284,lc=36285,uc=36286,wh=3200,Th=3201,Dl=0,Ch=1,oi="",wn="srgb",pi="srgb-linear",ra="display-p3",Os="display-p3-linear",Ps="linear",Se="srgb",Ls="rec709",Is="p3",qi=7680,hc=519,Rh=512,Ph=513,Lh=514,Ul=515,Ih=516,Dh=517,Uh=518,Nh=519,fc=35044,dc="300 es",Yo=1035,Qn=2e3,Ds=2001;class Di{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const r=n.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ts=Math.PI/180,$o=180/Math.PI;function $r(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function Fh(i,t){return(i%t+t)%t}function oo(i,t,e){return(1-e)*i+e*t}function pc(i){return(i&i-1)===0&&i!==0}function Qo(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Oh={DEG2RAD:Ts};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*r+t.x,this.y=s*r+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class oe{constructor(t,e,n,r,s,a,o,c,l){oe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l)}set(t,e,n,r,s,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],p=n[2],m=n[5],g=n[8],v=r[0],d=r[3],h=r[6],y=r[1],M=r[4],S=r[7],D=r[2],w=r[5],b=r[8];return s[0]=a*v+o*y+c*D,s[3]=a*d+o*M+c*w,s[6]=a*h+o*S+c*b,s[1]=l*v+u*y+f*D,s[4]=l*d+u*M+f*w,s[7]=l*h+u*S+f*b,s[2]=p*v+m*y+g*D,s[5]=p*d+m*M+g*w,s[8]=p*h+m*S+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*s*u+n*o*c+r*s*l-r*a*c}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=u*a-o*l,p=o*c-u*s,m=l*s-a*c,g=e*f+n*p+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=f*v,t[1]=(r*l-u*n)*v,t[2]=(o*n-r*a)*v,t[3]=p*v,t[4]=(u*e-r*c)*v,t[5]=(r*s-o*e)*v,t[6]=m*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ao.makeScale(t,e)),this}rotate(t){return this.premultiply(ao.makeRotation(-t)),this}translate(t,e){return this.premultiply(ao.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ao=new oe;function Nl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Us(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bh(){const i=Us("canvas");return i.style.display="block",i}const mc={};function zh(i){i in mc||(mc[i]=!0,console.warn(i))}const gc=new oe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_c=new oe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),es={[pi]:{transfer:Ps,primaries:Ls,toReference:i=>i,fromReference:i=>i},[wn]:{transfer:Se,primaries:Ls,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Os]:{transfer:Ps,primaries:Is,toReference:i=>i.applyMatrix3(_c),fromReference:i=>i.applyMatrix3(gc)},[ra]:{transfer:Se,primaries:Is,toReference:i=>i.convertSRGBToLinear().applyMatrix3(_c),fromReference:i=>i.applyMatrix3(gc).convertLinearToSRGB()}},kh=new Set([pi,Os]),Me={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!kh.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=es[t].toReference,r=es[e].fromReference;return r(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return es[i].primaries},getTransfer:function(i){return i===oi?Ps:es[i].transfer}};function gr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yi;class Fl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yi===void 0&&(Yi=Us("canvas")),Yi.width=t.width,Yi.height=t.height;const n=Yi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){const e=Us("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=gr(s[a]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gr(e[n]/255)*255):e[n]=gr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gh=0;class Ol{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gh++}),this.uuid=$r(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(lo(r[a].image)):s.push(lo(r[a]))}else s=lo(r);n.url=s}return e||(t.images[this.uuid]=n),n}}function lo(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Hh=0;class Ke extends Di{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,n=Cn,r=Cn,s=Xe,a=Pi,o=Rn,c=li,l=Ke.DEFAULT_ANISOTROPY,u=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=$r(),this.name="",this.source=new Ol(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==El)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xo:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case qo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xo:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case qo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=El;Ke.DEFAULT_ANISOTROPY=1;class Ne{constructor(t=0,e=0,n=0,r=1){Ne.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*r+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s;const c=t.elements,l=c[0],u=c[4],f=c[8],p=c[1],m=c[5],g=c[9],v=c[2],d=c[6],h=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-d)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+d)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,S=(m+1)/2,D=(h+1)/2,w=(u+p)/4,b=(f+v)/4,L=(g+d)/4;return M>S&&M>D?M<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(M),r=w/n,s=b/n):S>D?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=w/r,s=L/r):D<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),n=b/s,r=L/s),this.set(n,r,s,e),this}let y=Math.sqrt((d-g)*(d-g)+(f-v)*(f-v)+(p-u)*(p-u));return Math.abs(y)<.001&&(y=1),this.x=(d-g)/y,this.y=(f-v)/y,this.z=(p-u)/y,this.w=Math.acos((l+m+h-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vh extends Di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ne(0,0,t,e),this.scissorTest=!1,this.viewport=new Ne(0,0,t,e);const r={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);const s=new Ke(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,r=t.textures.length;n<r;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ol(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hi extends Vh{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Bl extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Be,this.minFilter=Be,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wh extends Ke{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Be,this.minFilter=Be,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fi{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,a,o){let c=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3];const p=s[a+0],m=s[a+1],g=s[a+2],v=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=p,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(f!==v||c!==p||l!==m||u!==g){let d=1-o;const h=c*p+l*m+u*g+f*v,y=h>=0?1:-1,M=1-h*h;if(M>Number.EPSILON){const D=Math.sqrt(M),w=Math.atan2(D,h*y);d=Math.sin(d*w)/D,o=Math.sin(o*w)/D}const S=o*y;if(c=c*d+p*S,l=l*d+m*S,u=u*d+g*S,f=f*d+v*S,d===1-o){const D=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=D,l*=D,u*=D,f*=D}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,a){const o=n[r],c=n[r+1],l=n[r+2],u=n[r+3],f=s[a],p=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+u*f+c*m-l*p,t[e+1]=c*g+u*p+l*f-o*m,t[e+2]=l*g+u*m+o*p-c*f,t[e+3]=u*g-o*f-c*p-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(r/2),f=o(s/2),p=c(n/2),m=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=p*u*f+l*m*g,this._y=l*m*f-p*u*g,this._z=l*u*g+p*m*f,this._w=l*u*f-p*m*g;break;case"YXZ":this._x=p*u*f+l*m*g,this._y=l*m*f-p*u*g,this._z=l*u*g-p*m*f,this._w=l*u*f+p*m*g;break;case"ZXY":this._x=p*u*f-l*m*g,this._y=l*m*f+p*u*g,this._z=l*u*g+p*m*f,this._w=l*u*f-p*m*g;break;case"ZYX":this._x=p*u*f-l*m*g,this._y=l*m*f+p*u*g,this._z=l*u*g-p*m*f,this._w=l*u*f+p*m*g;break;case"YZX":this._x=p*u*f+l*m*g,this._y=l*m*f+p*u*g,this._z=l*u*g-p*m*f,this._w=l*u*f-p*m*g;break;case"XZY":this._x=p*u*f-l*m*g,this._y=l*m*f-p*u*g,this._z=l*u*g+p*m*f,this._w=l*u*f+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],f=e[10],p=n+o+f;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(a-r)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(u-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+l)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(s-l)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-n*l,this._z=s*u+a*l+n*c-r*o,this._w=a*u-n*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+n*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),f=Math.sin((1-e)*u)/l,p=Math.sin(e*u)/l;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*n),u=2*(o*e-s*r),f=2*(s*n-a*e);return this.x=e+c*l+a*f-o*u,this.y=n+c*u+o*l-s*f,this.z=r+c*f+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-n*c,this.z=n*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uo.copy(this).projectOnVector(t),this.sub(uo)}reflect(t){return this.sub(uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uo=new O,xc=new fi;class Ui{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Sn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Sn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Sn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Sn):Sn.fromBufferAttribute(s,a),Sn.applyMatrix4(t.matrixWorld),this.expandByPoint(Sn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ns.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ns.copy(n.boundingBox)),ns.applyMatrix4(t.matrixWorld),this.union(ns)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Sn),Sn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),is.subVectors(this.max,Ur),$i.subVectors(t.a,Ur),Qi.subVectors(t.b,Ur),ji.subVectors(t.c,Ur),Jn.subVectors(Qi,$i),ti.subVectors(ji,Qi),vi.subVectors($i,ji);let e=[0,-Jn.z,Jn.y,0,-ti.z,ti.y,0,-vi.z,vi.y,Jn.z,0,-Jn.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-Jn.y,Jn.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return!ho(e,$i,Qi,ji,is)||(e=[1,0,0,0,1,0,0,0,1],!ho(e,$i,Qi,ji,is))?!1:(rs.crossVectors(Jn,ti),e=[rs.x,rs.y,rs.z],ho(e,$i,Qi,ji,is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Sn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Sn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Hn=[new O,new O,new O,new O,new O,new O,new O,new O],Sn=new O,ns=new Ui,$i=new O,Qi=new O,ji=new O,Jn=new O,ti=new O,vi=new O,Ur=new O,is=new O,rs=new O,Mi=new O;function ho(i,t,e,n,r){for(let s=0,a=i.length-3;s<=a;s+=3){Mi.fromArray(i,s);const o=r.x*Math.abs(Mi.x)+r.y*Math.abs(Mi.y)+r.z*Math.abs(Mi.z),c=t.dot(Mi),l=e.dot(Mi),u=n.dot(Mi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Xh=new Ui,Nr=new O,fo=new O;class Ar{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xh.setFromPoints(t).getCenter(n);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);const e=Nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Nr,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(fo)),this.expandByPoint(Nr.copy(t.center).sub(fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new O,po=new O,ss=new O,ei=new O,mo=new O,os=new O,go=new O;class Bs{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){po.copy(t).add(e).multiplyScalar(.5),ss.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(po);const s=t.distanceTo(e)*.5,a=-this.direction.dot(ss),o=ei.dot(this.direction),c=-ei.dot(ss),l=ei.lengthSq(),u=Math.abs(1-a*a);let f,p,m,g;if(u>0)if(f=a*c-o,p=a*o-c,g=s*u,f>=0)if(p>=-g)if(p<=g){const v=1/u;f*=v,p*=v,m=f*(f+a*p+2*o)+p*(a*f+p+2*c)+l}else p=s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+l;else p=-s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-a*s+o)),p=f>0?-s:Math.min(Math.max(-s,-c),s),m=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-s,-c),s),m=p*(p+2*c)+l):(f=Math.max(0,-(a*s+o)),p=f>0?s:Math.min(Math.max(-s,-c),s),m=-f*f+p*(p+2*c)+l);else p=a>0?-s:s,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(po).addScaledVector(ss,p),m}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),r=Vn.dot(Vn)-n*n,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),u>=0?(s=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(s=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||s>r||((s>n||isNaN(n))&&(n=s),(a<r||isNaN(r))&&(r=a),f>=0?(o=(t.min.z-p.z)*f,c=(t.max.z-p.z)*f):(o=(t.max.z-p.z)*f,c=(t.min.z-p.z)*f),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,r,s){mo.subVectors(e,t),os.subVectors(n,t),go.crossVectors(mo,os);let a=this.direction.dot(go),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,t);const c=o*this.direction.dot(os.crossVectors(ei,os));if(c<0)return null;const l=o*this.direction.dot(mo.cross(ei));if(l<0||c+l>a)return null;const u=-o*ei.dot(go);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ae{constructor(t,e,n,r,s,a,o,c,l,u,f,p,m,g,v,d){Ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,a,o,c,l,u,f,p,m,g,v,d)}set(t,e,n,r,s,a,o,c,l,u,f,p,m,g,v,d){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=c,h[2]=l,h[6]=u,h[10]=f,h[14]=p,h[3]=m,h[7]=g,h[11]=v,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ae().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,r=1/Zi.setFromMatrixColumn(t,0).length(),s=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,r=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const p=a*u,m=a*f,g=o*u,v=o*f;e[0]=c*u,e[4]=-c*f,e[8]=l,e[1]=m+g*l,e[5]=p-v*l,e[9]=-o*c,e[2]=v-p*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){const p=c*u,m=c*f,g=l*u,v=l*f;e[0]=p+v*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=m*o-g,e[6]=v+p*o,e[10]=a*c}else if(t.order==="ZXY"){const p=c*u,m=c*f,g=l*u,v=l*f;e[0]=p-v*o,e[4]=-a*f,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*u,e[9]=v-p*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const p=a*u,m=a*f,g=o*u,v=o*f;e[0]=c*u,e[4]=g*l-m,e[8]=p*l+v,e[1]=c*f,e[5]=v*l+p,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const p=a*c,m=a*l,g=o*c,v=o*l;e[0]=c*u,e[4]=v-p*f,e[8]=g*f+m,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*f+g,e[10]=p-v*f}else if(t.order==="XZY"){const p=a*c,m=a*l,g=o*c,v=o*l;e[0]=c*u,e[4]=-f,e[8]=l*u,e[1]=p*f+v,e[5]=a*u,e[9]=m*f-g,e[2]=g*f-m,e[6]=o*u,e[10]=v*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qh,t,Yh)}lookAt(t,e,n){const r=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),ni.crossVectors(n,hn),ni.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),ni.crossVectors(n,hn)),ni.normalize(),as.crossVectors(hn,ni),r[0]=ni.x,r[4]=as.x,r[8]=hn.x,r[1]=ni.y,r[5]=as.y,r[9]=hn.y,r[2]=ni.z,r[6]=as.z,r[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,r=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],p=n[9],m=n[13],g=n[2],v=n[6],d=n[10],h=n[14],y=n[3],M=n[7],S=n[11],D=n[15],w=r[0],b=r[4],L=r[8],W=r[12],x=r[1],T=r[5],Z=r[9],it=r[13],F=r[2],et=r[6],Y=r[10],at=r[14],tt=r[3],nt=r[7],K=r[11],lt=r[15];return s[0]=a*w+o*x+c*F+l*tt,s[4]=a*b+o*T+c*et+l*nt,s[8]=a*L+o*Z+c*Y+l*K,s[12]=a*W+o*it+c*at+l*lt,s[1]=u*w+f*x+p*F+m*tt,s[5]=u*b+f*T+p*et+m*nt,s[9]=u*L+f*Z+p*Y+m*K,s[13]=u*W+f*it+p*at+m*lt,s[2]=g*w+v*x+d*F+h*tt,s[6]=g*b+v*T+d*et+h*nt,s[10]=g*L+v*Z+d*Y+h*K,s[14]=g*W+v*it+d*at+h*lt,s[3]=y*w+M*x+S*F+D*tt,s[7]=y*b+M*T+S*et+D*nt,s[11]=y*L+M*Z+S*Y+D*K,s[15]=y*W+M*it+S*at+D*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],f=t[6],p=t[10],m=t[14],g=t[3],v=t[7],d=t[11],h=t[15];return g*(+s*c*f-r*l*f-s*o*p+n*l*p+r*o*m-n*c*m)+v*(+e*c*m-e*l*p+s*a*p-r*a*m+r*l*u-s*c*u)+d*(+e*l*f-e*o*m-s*a*f+n*a*m+s*o*u-n*l*u)+h*(-r*o*u-e*c*f+e*o*p+r*a*f-n*a*p+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],f=t[9],p=t[10],m=t[11],g=t[12],v=t[13],d=t[14],h=t[15],y=f*d*l-v*p*l+v*c*m-o*d*m-f*c*h+o*p*h,M=g*p*l-u*d*l-g*c*m+a*d*m+u*c*h-a*p*h,S=u*v*l-g*f*l+g*o*m-a*v*m-u*o*h+a*f*h,D=g*f*c-u*v*c-g*o*p+a*v*p+u*o*d-a*f*d,w=e*y+n*M+r*S+s*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/w;return t[0]=y*b,t[1]=(v*p*s-f*d*s-v*r*m+n*d*m+f*r*h-n*p*h)*b,t[2]=(o*d*s-v*c*s+v*r*l-n*d*l-o*r*h+n*c*h)*b,t[3]=(f*c*s-o*p*s-f*r*l+n*p*l+o*r*m-n*c*m)*b,t[4]=M*b,t[5]=(u*d*s-g*p*s+g*r*m-e*d*m-u*r*h+e*p*h)*b,t[6]=(g*c*s-a*d*s-g*r*l+e*d*l+a*r*h-e*c*h)*b,t[7]=(a*p*s-u*c*s+u*r*l-e*p*l-a*r*m+e*c*m)*b,t[8]=S*b,t[9]=(g*f*s-u*v*s-g*n*m+e*v*m+u*n*h-e*f*h)*b,t[10]=(a*v*s-g*o*s+g*n*l-e*v*l-a*n*h+e*o*h)*b,t[11]=(u*o*s-a*f*s-u*n*l+e*f*l+a*n*m-e*o*m)*b,t[12]=D*b,t[13]=(u*v*r-g*f*r+g*n*p-e*v*p-u*n*d+e*f*d)*b,t[14]=(g*o*r-a*v*r-g*n*c+e*v*c+a*n*d-e*o*d)*b,t[15]=(a*f*r-u*o*r+u*n*c-e*f*c-a*n*p+e*o*p)*b,this}scale(t){const e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),r=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+n,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+n,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,a){return this.set(1,n,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,f=o+o,p=s*l,m=s*u,g=s*f,v=a*u,d=a*f,h=o*f,y=c*l,M=c*u,S=c*f,D=n.x,w=n.y,b=n.z;return r[0]=(1-(v+h))*D,r[1]=(m+S)*D,r[2]=(g-M)*D,r[3]=0,r[4]=(m-S)*w,r[5]=(1-(p+h))*w,r[6]=(d+y)*w,r[7]=0,r[8]=(g+M)*b,r[9]=(d-y)*b,r[10]=(1-(p+v))*b,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){const r=this.elements;let s=Zi.set(r[0],r[1],r[2]).length();const a=Zi.set(r[4],r[5],r[6]).length(),o=Zi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],En.copy(this);const l=1/s,u=1/a,f=1/o;return En.elements[0]*=l,En.elements[1]*=l,En.elements[2]*=l,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,e.setFromRotationMatrix(En),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,r,s,a,o=Qn){const c=this.elements,l=2*s/(e-t),u=2*s/(n-r),f=(e+t)/(e-t),p=(n+r)/(n-r);let m,g;if(o===Qn)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Ds)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,a,o=Qn){const c=this.elements,l=1/(e-t),u=1/(n-r),f=1/(a-s),p=(e+t)*l,m=(n+r)*u;let g,v;if(o===Qn)g=(a+s)*f,v=-2*f;else if(o===Ds)g=s*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zi=new O,En=new Ae,qh=new O(0,0,0),Yh=new O(1,1,1),ni=new O,as=new O,hn=new O,vc=new Ae,Mc=new fi;class Pn{constructor(t=0,e=0,n=0,r=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],f=r[2],p=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mc.setFromEuler(this),this.setFromQuaternion(Mc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class sa{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let $h=0;const Ac=new O,Ki=new fi,Wn=new Ae,cs=new O,Fr=new O,Qh=new O,jh=new fi,yc=new O(1,0,0),Sc=new O(0,1,0),Ec=new O(0,0,1),Zh={type:"added"},Kh={type:"removed"},_o={type:"childadded",child:null},xo={type:"childremoved",child:null};class Le extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=$r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Le.DEFAULT_UP.clone();const t=new O,e=new Pn,n=new fi,r=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ae},normalMatrix:{value:new oe}}),this.matrix=new Ae,this.matrixWorld=new Ae,this.matrixAutoUpdate=Le.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.multiply(Ki),this}rotateOnWorldAxis(t,e){return Ki.setFromAxisAngle(t,e),this.quaternion.premultiply(Ki),this}rotateX(t){return this.rotateOnAxis(yc,t)}rotateY(t){return this.rotateOnAxis(Sc,t)}rotateZ(t){return this.rotateOnAxis(Ec,t)}translateOnAxis(t,e){return Ac.copy(t).applyQuaternion(this.quaternion),this.position.add(Ac.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yc,t)}translateY(t){return this.translateOnAxis(Sc,t)}translateZ(t){return this.translateOnAxis(Ec,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?cs.copy(t):cs.set(t,e,n);const r=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Fr,cs,this.up):Wn.lookAt(cs,Fr,this.up),this.quaternion.setFromRotationMatrix(Wn),r&&(Wn.extractRotation(r.matrixWorld),Ki.setFromRotationMatrix(Wn),this.quaternion.premultiply(Ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Zh),_o.child=t,this.dispatchEvent(_o),_o.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kh),xo.child=t,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Qh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,jh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,r=e.length;n<r;n++){const s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++){const o=r[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const f=c[l];s(t.shapes,f)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),f=a(t.shapes),p=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=r,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const r=t.children[n];this.add(r.clone())}return this}}Le.DEFAULT_UP=new O(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new O,Xn=new O,vo=new O,qn=new O,Ji=new O,tr=new O,bc=new O,Mo=new O,Ao=new O,yo=new O;class On{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),bn.subVectors(t,e),r.cross(bn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){bn.subVectors(r,e),Xn.subVectors(n,e),vo.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(Xn),c=bn.dot(vo),l=Xn.dot(Xn),u=Xn.dot(vo),f=a*l-o*o;if(f===0)return s.set(0,0,0),null;const p=1/f,m=(l*c-o*u)*p,g=(a*u-o*c)*p;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,r,s,a,o,c){return this.getBarycoord(t,e,n,r,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,qn.x),c.addScaledVector(a,qn.y),c.addScaledVector(o,qn.z),c)}static isFrontFacing(t,e,n,r){return bn.subVectors(n,e),Xn.subVectors(t,e),bn.cross(Xn).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),bn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return On.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return On.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return On.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return On.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return On.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,r=this.b,s=this.c;let a,o;Ji.subVectors(r,n),tr.subVectors(s,n),Mo.subVectors(t,n);const c=Ji.dot(Mo),l=tr.dot(Mo);if(c<=0&&l<=0)return e.copy(n);Ao.subVectors(t,r);const u=Ji.dot(Ao),f=tr.dot(Ao);if(u>=0&&f<=u)return e.copy(r);const p=c*f-u*l;if(p<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Ji,a);yo.subVectors(t,s);const m=Ji.dot(yo),g=tr.dot(yo);if(g>=0&&m<=g)return e.copy(s);const v=m*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(tr,o);const d=u*g-m*f;if(d<=0&&f-u>=0&&m-g>=0)return bc.subVectors(s,r),o=(f-u)/(f-u+(m-g)),e.copy(r).addScaledVector(bc,o);const h=1/(d+v+p);return a=v*h,o=p*h,e.copy(n).addScaledVector(Ji,a).addScaledVector(tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},ls={h:0,s:0,l:0};function So(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.toWorkingColorSpace(this,e),this}setRGB(t,e,n,r=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.toWorkingColorSpace(this,r),this}setHSL(t,e,n,r=Me.workingColorSpace){if(t=Fh(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=So(a,s,t+1/3),this.g=So(a,s,t),this.b=So(a,s,t-1/3)}return Me.toWorkingColorSpace(this,r),this}setStyle(t,e=wn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){const n=zl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Me.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ze(Ve.r*255,0,255))*65536+Math.round(Ze(Ve.g*255,0,255))*256+Math.round(Ze(Ve.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,r=Ve.g,s=Ve.b,a=Math.max(n,r,s),o=Math.min(n,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-n)/f+2;break;case s:c=(n-r)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=wn){Me.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,r=Ve.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(ls);const n=oo(ii.h,ls.h,e),r=oo(ii.s,ls.s,e),s=oo(ii.l,ls.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new ae;ae.NAMES=zl;let Jh=0;class yr extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jh++}),this.uuid=$r(),this.name="",this.type="Material",this.blending=mr,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Go,this.blendDst=Ho,this.blendEquation=Ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==mr&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Go&&(n.blendSrc=this.blendSrc),this.blendDst!==Ho&&(n.blendDst=this.blendDst),this.blendEquation!==Ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Qe extends yr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new O,us=new Ht;class mn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return zh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)us.fromBufferAttribute(this,e),us.applyMatrix3(t),this.setXY(e,us.x,us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dr(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dr(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dr(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),r=en(r,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fc&&(t.usage=this.usage),t}}class kl extends mn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gl extends mn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends mn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let tf=0;const xn=new Ae,Eo=new Le,er=new O,fn=new Ui,Or=new Ui,Ue=new O;class $e extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=$r(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nl(t)?Gl:kl)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new oe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return Eo.lookAt(t),Eo.updateMatrix(),this.applyMatrix4(Eo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(er).negate(),this.translate(er.x,er.y,er.z),this}setFromPoints(t){const e=[];for(let n=0,r=t.length;n<r;n++){const s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ve(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){const s=e[n];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(fn.min,Or.min),fn.expandByPoint(Ue),Ue.addVectors(fn.max,Or.max),fn.expandByPoint(Ue)):(fn.expandByPoint(Or.min),fn.expandByPoint(Or.max))}fn.getCenter(n);let r=0;for(let s=0,a=t.count;s<a;s++)Ue.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Ue));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ue.fromBufferAttribute(o,l),c&&(er.fromBufferAttribute(t,l),Ue.add(er)),r=Math.max(r,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new O,c[L]=new O;const l=new O,u=new O,f=new O,p=new Ht,m=new Ht,g=new Ht,v=new O,d=new O;function h(L,W,x){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,W),f.fromBufferAttribute(n,x),p.fromBufferAttribute(s,L),m.fromBufferAttribute(s,W),g.fromBufferAttribute(s,x),u.sub(l),f.sub(l),m.sub(p),g.sub(p);const T=1/(m.x*g.y-g.x*m.y);isFinite(T)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(T),d.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(T),o[L].add(v),o[W].add(v),o[x].add(v),c[L].add(d),c[W].add(d),c[x].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,W=y.length;L<W;++L){const x=y[L],T=x.start,Z=x.count;for(let it=T,F=T+Z;it<F;it+=3)h(t.getX(it+0),t.getX(it+1),t.getX(it+2))}const M=new O,S=new O,D=new O,w=new O;function b(L){D.fromBufferAttribute(r,L),w.copy(D);const W=o[L];M.copy(W),M.sub(D.multiplyScalar(D.dot(W))).normalize(),S.crossVectors(w,W);const T=S.dot(c[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,T)}for(let L=0,W=y.length;L<W;++L){const x=y[L],T=x.start,Z=x.count;for(let it=T,F=T+Z;it<F;it+=3)b(t.getX(it+0)),b(t.getX(it+1)),b(t.getX(it+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const r=new O,s=new O,a=new O,o=new O,c=new O,l=new O,u=new O,f=new O;if(t)for(let p=0,m=t.count;p<m;p+=3){const g=t.getX(p+0),v=t.getX(p+1),d=t.getX(p+2);r.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,d),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(d,l.x,l.y,l.z)}else for(let p=0,m=e.count;p<m;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,f=o.normalized,p=new l.constructor(c.length*u);let m=0,g=0;for(let v=0,d=c.length;v<d;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*u;for(let h=0;h<u;h++)p[g++]=l[m++]}return new mn(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=t(c,n);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,f=l.length;u<f;u++){const p=l[u],m=t(p,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){const m=l[f];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],f=s[l];for(let p=0,m=f.length;p<m;p++)u.push(f[p].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wc=new Ae,Ai=new Bs,hs=new Ar,Tc=new O,nr=new O,ir=new O,rr=new O,bo=new O,fs=new O,ds=new Ht,ps=new Ht,ms=new Ht,Cc=new O,Rc=new O,Pc=new O,gs=new O,_s=new O;class se extends Le{constructor(t=new $e,e=new Qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){fs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],f=s[c];u!==0&&(bo.fromBufferAttribute(f,t),a?fs.addScaledVector(bo,u):fs.addScaledVector(bo.sub(e),u))}e.add(fs)}return e}raycast(t,e){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(s),Ai.copy(t.ray).recast(t.near),!(hs.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(hs,Tc)===null||Ai.origin.distanceToSquared(Tc)>Ia(t.far-t.near,2)))&&(wc.copy(s).invert(),Ai.copy(t.ray).applyMatrix4(wc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const d=p[g],h=a[d.materialIndex],y=Math.max(d.start,m.start),M=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let S=y,D=M;S<D;S+=3){const w=o.getX(S),b=o.getX(S+1),L=o.getX(S+2);r=xs(this,h,t,n,l,u,f,w,b,L),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=g,h=v;d<h;d+=3){const y=o.getX(d),M=o.getX(d+1),S=o.getX(d+2);r=xs(this,a,t,n,l,u,f,y,M,S),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,v=p.length;g<v;g++){const d=p[g],h=a[d.materialIndex],y=Math.max(d.start,m.start),M=Math.min(c.count,Math.min(d.start+d.count,m.start+m.count));for(let S=y,D=M;S<D;S+=3){const w=S,b=S+1,L=S+2;r=xs(this,h,t,n,l,u,f,w,b,L),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=d.materialIndex,e.push(r))}}else{const g=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let d=g,h=v;d<h;d+=3){const y=d,M=d+1,S=d+2;r=xs(this,a,t,n,l,u,f,y,M,S),r&&(r.faceIndex=Math.floor(d/3),e.push(r))}}}}function ef(i,t,e,n,r,s,a,o){let c;if(t.side===Ye?c=n.intersectTriangle(a,s,r,!0,o):c=n.intersectTriangle(r,s,a,t.side===ui,o),c===null)return null;_s.copy(o),_s.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(_s);return l<e.near||l>e.far?null:{distance:l,point:_s.clone(),object:i}}function xs(i,t,e,n,r,s,a,o,c,l){i.getVertexPosition(o,nr),i.getVertexPosition(c,ir),i.getVertexPosition(l,rr);const u=ef(i,t,e,n,nr,ir,rr,gs);if(u){r&&(ds.fromBufferAttribute(r,o),ps.fromBufferAttribute(r,c),ms.fromBufferAttribute(r,l),u.uv=On.getInterpolation(gs,nr,ir,rr,ds,ps,ms,new Ht)),s&&(ds.fromBufferAttribute(s,o),ps.fromBufferAttribute(s,c),ms.fromBufferAttribute(s,l),u.uv1=On.getInterpolation(gs,nr,ir,rr,ds,ps,ms,new Ht)),a&&(Cc.fromBufferAttribute(a,o),Rc.fromBufferAttribute(a,c),Pc.fromBufferAttribute(a,l),u.normal=On.getInterpolation(gs,nr,ir,rr,Cc,Rc,Pc,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new O,materialIndex:0};On.getNormal(nr,ir,rr,f.normal),u.face=f}return u}class rn extends $e{constructor(t=1,e=1,n=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],f=[];let p=0,m=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,r,a,2),g("x","z","y",1,-1,t,n,-e,r,a,3),g("x","y","z",1,-1,t,e,n,r,s,4),g("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(u,3)),this.setAttribute("uv",new ve(f,2));function g(v,d,h,y,M,S,D,w,b,L,W){const x=S/b,T=D/L,Z=S/2,it=D/2,F=w/2,et=b+1,Y=L+1;let at=0,tt=0;const nt=new O;for(let K=0;K<Y;K++){const lt=K*T-it;for(let vt=0;vt<et;vt++){const pt=vt*x-Z;nt[v]=pt*y,nt[d]=lt*M,nt[h]=F,l.push(nt.x,nt.y,nt.z),nt[v]=0,nt[d]=0,nt[h]=w>0?1:-1,u.push(nt.x,nt.y,nt.z),f.push(vt/b),f.push(1-K/L),at+=1}}for(let K=0;K<L;K++)for(let lt=0;lt<b;lt++){const vt=p+lt+et*K,pt=p+lt+et*(K+1),$=p+(lt+1)+et*(K+1),ht=p+(lt+1)+et*K;c.push(vt,pt,ht),c.push(pt,$,ht),tt+=6}o.addGroup(m,tt,W),m+=tt,p+=at}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Mr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function je(i){const t={};for(let e=0;e<i.length;e++){const n=Mr(i[e]);for(const r in n)t[r]=n[r]}return t}function nf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hl(i){return i.getRenderTarget()===null?i.outputColorSpace:Me.workingColorSpace}const rf={clone:Mr,merge:je};var sf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends yr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sf,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vl extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ae,this.projectionMatrix=new Ae,this.projectionMatrixInverse=new Ae,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new O,Lc=new Ht,Ic=new Ht;class sn extends Vl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ts*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $o*2*Math.atan(Math.tan(Ts*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,Lc,Ic),e.subVectors(Ic,Lc)}setViewOffset(t,e,n,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ts*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*n/l,r*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const sr=-90,or=1;class af extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new sn(sr,or,t,e);r.layers=this.layers,this.add(r);const s=new sn(sr,or,t,e);s.layers=this.layers,this.add(s);const a=new sn(sr,or,t,e);a.layers=this.layers,this.add(a);const o=new sn(sr,or,t,e);o.layers=this.layers,this.add(o);const c=new sn(sr,or,t,e);c.layers=this.layers,this.add(c);const l=new sn(sr,or,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,r,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,a),t.setRenderTarget(n,2,r),t.render(e,o),t.setRenderTarget(n,3,r),t.render(e,c),t.setRenderTarget(n,4,r),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,p,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wl extends Ke{constructor(t,e,n,r,s,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:_r,super(t,e,n,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cf extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Wl(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new rn(5,5,5),s=new di({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ci});s.uniforms.tEquirect.value=e;const a=new se(r,s),o=e.minFilter;return e.minFilter===Pi&&(e.minFilter=Xe),new af(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,r);t.setRenderTarget(s)}}const wo=new O,lf=new O,uf=new oe;class $n{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const r=wo.subVectors(n,e).cross(lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||uf.getNormalMatrix(t),r=this.coplanarPoint(wo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Ar,vs=new O;class oa{constructor(t=new $n,e=new $n,n=new $n,r=new $n,s=new $n,a=new $n){this.planes=[t,e,n,r,s,a]}set(t,e,n,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],f=r[6],p=r[7],m=r[8],g=r[9],v=r[10],d=r[11],h=r[12],y=r[13],M=r[14],S=r[15];if(n[0].setComponents(c-s,p-l,d-m,S-h).normalize(),n[1].setComponents(c+s,p+l,d+m,S+h).normalize(),n[2].setComponents(c+a,p+u,d+g,S+y).normalize(),n[3].setComponents(c-a,p-u,d-g,S-y).normalize(),n[4].setComponents(c-o,p-f,d-v,S-M).normalize(),e===Qn)n[5].setComponents(c+o,p+f,d+v,S+M).normalize();else if(e===Ds)n[5].setComponents(o,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(t){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(t){const e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const r=e[n];if(vs.x=r.normal.x>0?t.max.x:t.min.x,vs.y=r.normal.y>0?t.max.y:t.min.y,vs.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(vs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Xl(){let i=null,t=!1,e=null,n=null;function r(s,a){e(s,a),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function hf(i,t){const e=t.isWebGL2,n=new WeakMap;function r(l,u){const f=l.array,p=l.usage,m=f.byteLength,g=i.createBuffer();i.bindBuffer(u,g),i.bufferData(u,f,p),l.onUploadCallback();let v;if(f instanceof Float32Array)v=i.FLOAT;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)v=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=i.SHORT;else if(f instanceof Uint32Array)v=i.UNSIGNED_INT;else if(f instanceof Int32Array)v=i.INT;else if(f instanceof Int8Array)v=i.BYTE;else if(f instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:g,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:m}}function s(l,u,f){const p=u.array,m=u._updateRange,g=u.updateRanges;if(i.bindBuffer(f,l),m.count===-1&&g.length===0&&i.bufferSubData(f,0,p),g.length!==0){for(let v=0,d=g.length;v<d;v++){const h=g[v];e?i.bufferSubData(f,h.start*p.BYTES_PER_ELEMENT,p,h.start,h.count):i.bufferSubData(f,h.start*p.BYTES_PER_ELEMENT,p.subarray(h.start,h.start+h.count))}u.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):i.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);const u=n.get(l);u&&(i.deleteBuffer(u.buffer),n.delete(l))}function c(l,u){if(l.isGLBufferAttribute){const p=n.get(l);(!p||p.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);const f=n.get(l);if(f===void 0)n.set(l,r(l,u));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,l,u),f.version=l.version}}return{get:a,remove:o,update:c}}class zs extends $e{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(r),l=o+1,u=c+1,f=t/o,p=e/c,m=[],g=[],v=[],d=[];for(let h=0;h<u;h++){const y=h*p-a;for(let M=0;M<l;M++){const S=M*f-s;g.push(S,-y,0),v.push(0,0,1),d.push(M/o),d.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){const M=y+l*h,S=y+l*(h+1),D=y+1+l*(h+1),w=y+1+l*h;m.push(M,S,w),m.push(S,D,w)}this.setIndex(m),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zs(t.width,t.height,t.widthSegments,t.heightSegments)}}var ff=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,df=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_f=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xf=`#ifdef USE_AOMAP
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
#endif`,vf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mf=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Af=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bf=`#ifdef USE_IRIDESCENCE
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
#endif`,wf=`#ifdef USE_BUMPMAP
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
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,If=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Df=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Uf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Nf=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Ff=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Of=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vf=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qf=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jf=`#ifdef USE_GRADIENTMAP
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
}`,td=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,ed=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rd=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,sd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ud=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,hd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,fd=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,md=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gd=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_d=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,xd=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,vd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Md=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yd=`#if defined( USE_POINTS_UV )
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
#endif`,Sd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ed=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wd=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Td=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Cd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Rd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Pd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ld=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Id=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ud=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nd=`#ifdef USE_NORMALMAP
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
#endif`,Fd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Od=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Hd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$d=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Zd=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Kd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jd=`#ifdef USE_SKINNING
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
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ap=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Mp=`#define DISTANCE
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
}`,Ap=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`uniform float scale;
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
}`,bp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Cp=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pp=`#define MATCAP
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
}`,Lp=`#define MATCAP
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
}`,Ip=`#define NORMAL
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
}`,Dp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Up=`#define PHONG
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
}`,Np=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Bp=`#define TOON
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
}`,zp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,kp=`uniform float size;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Vp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Wp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Xp=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:ff,alphahash_pars_fragment:df,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:_f,aomap_fragment:xf,aomap_pars_fragment:vf,batching_pars_vertex:Mf,batching_vertex:Af,begin_vertex:yf,beginnormal_vertex:Sf,bsdfs:Ef,iridescence_fragment:bf,bumpmap_pars_fragment:wf,clipping_planes_fragment:Tf,clipping_planes_pars_fragment:Cf,clipping_planes_pars_vertex:Rf,clipping_planes_vertex:Pf,color_fragment:Lf,color_pars_fragment:If,color_pars_vertex:Df,color_vertex:Uf,common:Nf,cube_uv_reflection_fragment:Ff,defaultnormal_vertex:Of,displacementmap_pars_vertex:Bf,displacementmap_vertex:zf,emissivemap_fragment:kf,emissivemap_pars_fragment:Gf,colorspace_fragment:Hf,colorspace_pars_fragment:Vf,envmap_fragment:Wf,envmap_common_pars_fragment:Xf,envmap_pars_fragment:qf,envmap_pars_vertex:Yf,envmap_physical_pars_fragment:sd,envmap_vertex:$f,fog_vertex:Qf,fog_pars_vertex:jf,fog_fragment:Zf,fog_pars_fragment:Kf,gradientmap_pars_fragment:Jf,lightmap_fragment:td,lightmap_pars_fragment:ed,lights_lambert_fragment:nd,lights_lambert_pars_fragment:id,lights_pars_begin:rd,lights_toon_fragment:od,lights_toon_pars_fragment:ad,lights_phong_fragment:cd,lights_phong_pars_fragment:ld,lights_physical_fragment:ud,lights_physical_pars_fragment:hd,lights_fragment_begin:fd,lights_fragment_maps:dd,lights_fragment_end:pd,logdepthbuf_fragment:md,logdepthbuf_pars_fragment:gd,logdepthbuf_pars_vertex:_d,logdepthbuf_vertex:xd,map_fragment:vd,map_pars_fragment:Md,map_particle_fragment:Ad,map_particle_pars_fragment:yd,metalnessmap_fragment:Sd,metalnessmap_pars_fragment:Ed,morphinstance_vertex:bd,morphcolor_vertex:wd,morphnormal_vertex:Td,morphtarget_pars_vertex:Cd,morphtarget_vertex:Rd,normal_fragment_begin:Pd,normal_fragment_maps:Ld,normal_pars_fragment:Id,normal_pars_vertex:Dd,normal_vertex:Ud,normalmap_pars_fragment:Nd,clearcoat_normal_fragment_begin:Fd,clearcoat_normal_fragment_maps:Od,clearcoat_pars_fragment:Bd,iridescence_pars_fragment:zd,opaque_fragment:kd,packing:Gd,premultiplied_alpha_fragment:Hd,project_vertex:Vd,dithering_fragment:Wd,dithering_pars_fragment:Xd,roughnessmap_fragment:qd,roughnessmap_pars_fragment:Yd,shadowmap_pars_fragment:$d,shadowmap_pars_vertex:Qd,shadowmap_vertex:jd,shadowmask_pars_fragment:Zd,skinbase_vertex:Kd,skinning_pars_vertex:Jd,skinning_vertex:tp,skinnormal_vertex:ep,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:rp,tonemapping_pars_fragment:sp,transmission_fragment:op,transmission_pars_fragment:ap,uv_pars_fragment:cp,uv_pars_vertex:lp,uv_vertex:up,worldpos_vertex:hp,background_vert:fp,background_frag:dp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:_p,depth_vert:xp,depth_frag:vp,distanceRGBA_vert:Mp,distanceRGBA_frag:Ap,equirect_vert:yp,equirect_frag:Sp,linedashed_vert:Ep,linedashed_frag:bp,meshbasic_vert:wp,meshbasic_frag:Tp,meshlambert_vert:Cp,meshlambert_frag:Rp,meshmatcap_vert:Pp,meshmatcap_frag:Lp,meshnormal_vert:Ip,meshnormal_frag:Dp,meshphong_vert:Up,meshphong_frag:Np,meshphysical_vert:Fp,meshphysical_frag:Op,meshtoon_vert:Bp,meshtoon_frag:zp,points_vert:kp,points_frag:Gp,shadow_vert:Hp,shadow_frag:Vp,sprite_vert:Wp,sprite_frag:Xp},St={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},Nn={basic:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ae(0)}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:je([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:je([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:je([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new ae(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:je([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:je([St.points,St.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:je([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:je([St.common,St.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:je([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:je([St.sprite,St.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distanceRGBA:{uniforms:je([St.common,St.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distanceRGBA_vert,fragmentShader:re.distanceRGBA_frag},shadow:{uniforms:je([St.lights,St.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Nn.physical={uniforms:je([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};const Ms={r:0,b:0,g:0},Si=new Pn,qp=new Ae;function Yp(i,t,e,n,r,s,a){const o=new ae(0);let c=s===!0?0:1,l,u,f=null,p=0,m=null;function g(d,h){let y=!1,M=h.isScene===!0?h.background:null;M&&M.isTexture&&(M=(h.backgroundBlurriness>0?e:t).get(M)),M===null?v(o,c):M&&M.isColor&&(v(M,1),y=!0);const S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),M&&(M.isCubeTexture||M.mapping===Fs)?(u===void 0&&(u=new se(new rn(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Mr(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Si.copy(h.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qp.makeRotationFromEuler(Si)),u.material.toneMapped=Me.getTransfer(M.colorSpace)!==Se,(f!==M||p!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=M,p=M.version,m=i.toneMapping),u.layers.enableAll(),d.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new se(new zs(2,2),new di({name:"BackgroundMaterial",uniforms:Mr(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,l.material.toneMapped=Me.getTransfer(M.colorSpace)!==Se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=M,p=M.version,m=i.toneMapping),l.layers.enableAll(),d.unshift(l,l.geometry,l.material,0,0,null))}function v(d,h){d.getRGB(Ms,Hl(i)),n.buffers.color.setClear(Ms.r,Ms.g,Ms.b,h,a)}return{getClearColor:function(){return o},setClearColor:function(d,h=1){o.set(d),c=h,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(d){c=d,v(o,c)},render:g}}function $p(i,t,e,n){const r=i.getParameter(i.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=d(null);let l=c,u=!1;function f(F,et,Y,at,tt){let nt=!1;if(a){const K=v(at,Y,et);l!==K&&(l=K,m(l.object)),nt=h(F,at,Y,tt),nt&&y(F,at,Y,tt)}else{const K=et.wireframe===!0;(l.geometry!==at.id||l.program!==Y.id||l.wireframe!==K)&&(l.geometry=at.id,l.program=Y.id,l.wireframe=K,nt=!0)}tt!==null&&e.update(tt,i.ELEMENT_ARRAY_BUFFER),(nt||u)&&(u=!1,L(F,et,Y,at),tt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(tt).buffer))}function p(){return n.isWebGL2?i.createVertexArray():s.createVertexArrayOES()}function m(F){return n.isWebGL2?i.bindVertexArray(F):s.bindVertexArrayOES(F)}function g(F){return n.isWebGL2?i.deleteVertexArray(F):s.deleteVertexArrayOES(F)}function v(F,et,Y){const at=Y.wireframe===!0;let tt=o[F.id];tt===void 0&&(tt={},o[F.id]=tt);let nt=tt[et.id];nt===void 0&&(nt={},tt[et.id]=nt);let K=nt[at];return K===void 0&&(K=d(p()),nt[at]=K),K}function d(F){const et=[],Y=[],at=[];for(let tt=0;tt<r;tt++)et[tt]=0,Y[tt]=0,at[tt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:Y,attributeDivisors:at,object:F,attributes:{},index:null}}function h(F,et,Y,at){const tt=l.attributes,nt=et.attributes;let K=0;const lt=Y.getAttributes();for(const vt in lt)if(lt[vt].location>=0){const $=tt[vt];let ht=nt[vt];if(ht===void 0&&(vt==="instanceMatrix"&&F.instanceMatrix&&(ht=F.instanceMatrix),vt==="instanceColor"&&F.instanceColor&&(ht=F.instanceColor)),$===void 0||$.attribute!==ht||ht&&$.data!==ht.data)return!0;K++}return l.attributesNum!==K||l.index!==at}function y(F,et,Y,at){const tt={},nt=et.attributes;let K=0;const lt=Y.getAttributes();for(const vt in lt)if(lt[vt].location>=0){let $=nt[vt];$===void 0&&(vt==="instanceMatrix"&&F.instanceMatrix&&($=F.instanceMatrix),vt==="instanceColor"&&F.instanceColor&&($=F.instanceColor));const ht={};ht.attribute=$,$&&$.data&&(ht.data=$.data),tt[vt]=ht,K++}l.attributes=tt,l.attributesNum=K,l.index=at}function M(){const F=l.newAttributes;for(let et=0,Y=F.length;et<Y;et++)F[et]=0}function S(F){D(F,0)}function D(F,et){const Y=l.newAttributes,at=l.enabledAttributes,tt=l.attributeDivisors;Y[F]=1,at[F]===0&&(i.enableVertexAttribArray(F),at[F]=1),tt[F]!==et&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](F,et),tt[F]=et)}function w(){const F=l.newAttributes,et=l.enabledAttributes;for(let Y=0,at=et.length;Y<at;Y++)et[Y]!==F[Y]&&(i.disableVertexAttribArray(Y),et[Y]=0)}function b(F,et,Y,at,tt,nt,K){K===!0?i.vertexAttribIPointer(F,et,Y,tt,nt):i.vertexAttribPointer(F,et,Y,at,tt,nt)}function L(F,et,Y,at){if(n.isWebGL2===!1&&(F.isInstancedMesh||at.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();const tt=at.attributes,nt=Y.getAttributes(),K=et.defaultAttributeValues;for(const lt in nt){const vt=nt[lt];if(vt.location>=0){let pt=tt[lt];if(pt===void 0&&(lt==="instanceMatrix"&&F.instanceMatrix&&(pt=F.instanceMatrix),lt==="instanceColor"&&F.instanceColor&&(pt=F.instanceColor)),pt!==void 0){const $=pt.normalized,ht=pt.itemSize,xt=e.get(pt);if(xt===void 0)continue;const Lt=xt.buffer,Pt=xt.type,mt=xt.bytesPerElement,P=n.isWebGL2===!0&&(Pt===i.INT||Pt===i.UNSIGNED_INT||pt.gpuType===bl);if(pt.isInterleavedBufferAttribute){const Ot=pt.data,z=Ot.stride,Te=pt.offset;if(Ot.isInstancedInterleavedBuffer){for(let Ut=0;Ut<vt.locationSize;Ut++)D(vt.location+Ut,Ot.meshPerAttribute);F.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let Ut=0;Ut<vt.locationSize;Ut++)S(vt.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Ut=0;Ut<vt.locationSize;Ut++)b(vt.location+Ut,ht/vt.locationSize,Pt,$,z*mt,(Te+ht/vt.locationSize*Ut)*mt,P)}else{if(pt.isInstancedBufferAttribute){for(let Ot=0;Ot<vt.locationSize;Ot++)D(vt.location+Ot,pt.meshPerAttribute);F.isInstancedMesh!==!0&&at._maxInstanceCount===void 0&&(at._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ot=0;Ot<vt.locationSize;Ot++)S(vt.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let Ot=0;Ot<vt.locationSize;Ot++)b(vt.location+Ot,ht/vt.locationSize,Pt,$,ht*mt,ht/vt.locationSize*Ot*mt,P)}}else if(K!==void 0){const $=K[lt];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(vt.location,$);break;case 3:i.vertexAttrib3fv(vt.location,$);break;case 4:i.vertexAttrib4fv(vt.location,$);break;default:i.vertexAttrib1fv(vt.location,$)}}}}w()}function W(){Z();for(const F in o){const et=o[F];for(const Y in et){const at=et[Y];for(const tt in at)g(at[tt].object),delete at[tt];delete et[Y]}delete o[F]}}function x(F){if(o[F.id]===void 0)return;const et=o[F.id];for(const Y in et){const at=et[Y];for(const tt in at)g(at[tt].object),delete at[tt];delete et[Y]}delete o[F.id]}function T(F){for(const et in o){const Y=o[et];if(Y[F.id]===void 0)continue;const at=Y[F.id];for(const tt in at)g(at[tt].object),delete at[tt];delete Y[F.id]}}function Z(){it(),u=!0,l!==c&&(l=c,m(l.object))}function it(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:f,reset:Z,resetDefaultState:it,dispose:W,releaseStatesOfGeometry:x,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:S,disableUnusedAttributes:w}}function Qp(i,t,e,n){const r=n.isWebGL2;let s;function a(u){s=u}function o(u,f){i.drawArrays(s,u,f),e.update(f,s,1)}function c(u,f,p){if(p===0)return;let m,g;if(r)m=i,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,u,f,p),e.update(f,s,p)}function l(u,f,p){if(p===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<p;g++)this.render(u[g],f[g]);else{m.multiDrawArraysWEBGL(s,u,0,f,0,p);let g=0;for(let v=0;v<p;v++)g+=f[v];e.update(g,s,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function jp(i,t,e){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext";let o=e.precision!==void 0?e.precision:"highp";const c=s(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);const l=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),d=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),h=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),M=p>0,S=a||t.has("OES_texture_float"),D=M&&S,w=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:r,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:d,maxVaryings:h,maxFragmentUniforms:y,vertexTextures:M,floatFragmentTextures:S,floatVertexTextures:D,maxSamples:w}}function Zp(i){const t=this;let e=null,n=0,r=!1,s=!1;const a=new $n,o=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){const m=f.length!==0||p||n!==0||r;return r=p,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){e=u(f,p,0)},this.setState=function(f,p,m){const g=f.clippingPlanes,v=f.clipIntersection,d=f.clipShadows,h=i.get(f);if(!r||g===null||g.length===0||s&&!d)s?u(null):l();else{const y=s?0:n,M=y*4;let S=h.clippingState||null;c.value=S,S=u(g,p,M,m);for(let D=0;D!==M;++D)S[D]=e[D];h.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,p,m,g){const v=f!==null?f.length:0;let d=null;if(v!==0){if(d=c.value,g!==!0||d===null){const h=m+v*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<h)&&(d=new Float32Array(h));for(let M=0,S=m;M!==v;++M,S+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(d,S),d[S+3]=a.constant}c.value=d,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}function Kp(i){let t=new WeakMap;function e(a,o){return o===Vo?a.mapping=_r:o===Wo&&(a.mapping=xr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Vo||o===Wo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new cf(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}class ql extends Vl{constructor(t=-1,e=1,n=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-t,a=n+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const hr=4,Dc=[.125,.215,.35,.446,.526,.582],Ci=20,To=new ql,Uc=new ae;let Co=null,Ro=0,Po=0;const wi=(1+Math.sqrt(5))/2,ar=1/wi,Nc=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,wi,ar),new O(0,wi,-ar),new O(ar,0,wi),new O(-ar,0,wi),new O(wi,ar,0),new O(-wi,ar,0)];class Fc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100){Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Co,Ro,Po),t.scissorTest=!1,As(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===_r||t.mapping===xr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Co=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel();const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:Yr,format:Rn,colorSpace:pi,depthBuffer:!1},r=Oc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Oc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jp(s)),this._blurMaterial=tm(s,t,e)}return r}_compileMaterial(t){const e=new se(this._lodPlanes[0],t);this._renderer.compile(e,To)}_sceneToCubeUV(t,e,n,r){const o=new sn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Uc),u.toneMapping=jn,u.autoClear=!1;const m=new Qe({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new se(new rn,m);let v=!1;const d=t.background;d?d.isColor&&(m.color.copy(d),t.background=null,v=!0):(m.color.copy(Uc),v=!0);for(let h=0;h<6;h++){const y=h%3;y===0?(o.up.set(0,c[h],0),o.lookAt(l[h],0,0)):y===1?(o.up.set(0,0,c[h]),o.lookAt(0,l[h],0)):(o.up.set(0,c[h],0),o.lookAt(0,0,l[h]));const M=this._cubeSize;As(r,y*M,h>2?M:0,M,M),u.setRenderTarget(r),v&&u.render(g,o),u.render(t,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=d}_textureToCubeUV(t,e){const n=this._renderer,r=t.mapping===_r||t.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new se(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;As(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,To)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){const s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nc[(r-1)%Nc.length];this._blur(t,r-1,r,s,a)}e.autoClear=n}_blur(t,e,n,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,r,"latitudinal",s),this._halfBlur(a,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new se(this._lodPlanes[r],l),p=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Ci-1),v=s/g,d=isFinite(s)?1+Math.floor(u*v):Ci;d>Ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Ci}`);const h=[];let y=0;for(let b=0;b<Ci;++b){const L=b/v,W=Math.exp(-L*L/2);h.push(W),b===0?y+=W:b<d&&(y+=2*W)}for(let b=0;b<h.length;b++)h[b]=h[b]/y;p.envMap.value=t.texture,p.samples.value=d,p.weights.value=h,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:M}=this;p.dTheta.value=g,p.mipInt.value=M-n;const S=this._sizeLods[r],D=3*S*(r>M-hr?r-M+hr:0),w=4*(this._cubeSize-S);As(e,D,w,3*S,2*S),c.setRenderTarget(e),c.render(f,To)}}function Jp(i){const t=[],e=[],n=[];let r=i;const s=i-hr+1+Dc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>i-hr?c=Dc[a-i+hr-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,f=1+l,p=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,v=3,d=2,h=1,y=new Float32Array(v*g*m),M=new Float32Array(d*g*m),S=new Float32Array(h*g*m);for(let w=0;w<m;w++){const b=w%3*2/3-1,L=w>2?0:-1,W=[b,L,0,b+2/3,L,0,b+2/3,L+1,0,b,L,0,b+2/3,L+1,0,b,L+1,0];y.set(W,v*g*w),M.set(p,d*g*w);const x=[w,w,w,w,w,w];S.set(x,h*g*w)}const D=new $e;D.setAttribute("position",new mn(y,v)),D.setAttribute("uv",new mn(M,d)),D.setAttribute("faceIndex",new mn(S,h)),t.push(D),r>hr&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Oc(i,t,e){const n=new hi(i,t,e);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function As(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function tm(i,t,e){const n=new Float32Array(Ci),r=new O(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function Bc(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function zc(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:aa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function aa(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function em(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Vo||c===Wo,u=c===_r||c===xr;if(l||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new Fc(i)),f=l?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{const f=o.image;if(l&&f&&f.height>0||u&&f&&r(f)){e===null&&(e=new Fc(i));const p=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,p),o.addEventListener("dispose",s),p.texture}else return null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function nm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){const r=e(n);return r===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function im(i,t,e,n){const r={},s=new WeakMap;function a(f){const p=f.target;p.index!==null&&t.remove(p.index);for(const g in p.attributes)t.remove(p.attributes[g]);for(const g in p.morphAttributes){const v=p.morphAttributes[g];for(let d=0,h=v.length;d<h;d++)t.remove(v[d])}p.removeEventListener("dispose",a),delete r[p.id];const m=s.get(p);m&&(t.remove(m),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(f,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,e.memory.geometries++),p}function c(f){const p=f.attributes;for(const g in p)t.update(p[g],i.ARRAY_BUFFER);const m=f.morphAttributes;for(const g in m){const v=m[g];for(let d=0,h=v.length;d<h;d++)t.update(v[d],i.ARRAY_BUFFER)}}function l(f){const p=[],m=f.index,g=f.attributes.position;let v=0;if(m!==null){const y=m.array;v=m.version;for(let M=0,S=y.length;M<S;M+=3){const D=y[M+0],w=y[M+1],b=y[M+2];p.push(D,w,w,b,b,D)}}else if(g!==void 0){const y=g.array;v=g.version;for(let M=0,S=y.length/3-1;M<S;M+=3){const D=M+0,w=M+1,b=M+2;p.push(D,w,w,b,b,D)}}else return;const d=new(Nl(p)?Gl:kl)(p,1);d.version=v;const h=s.get(f);h&&t.remove(h),s.set(f,d)}function u(f){const p=s.get(f);if(p){const m=f.index;m!==null&&p.version<m.version&&l(f)}else l(f);return s.get(f)}return{get:o,update:c,getWireframeAttribute:u}}function rm(i,t,e,n){const r=n.isWebGL2;let s;function a(m){s=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function u(m,g){i.drawElements(s,g,o,m*c),e.update(g,s,1)}function f(m,g,v){if(v===0)return;let d,h;if(r)d=i,h="drawElementsInstanced";else if(d=t.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[h](s,g,o,m*c,v),e.update(g,s,v)}function p(m,g,v){if(v===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let h=0;h<v;h++)this.render(m[h]/c,g[h]);else{d.multiDrawElementsWEBGL(s,g,0,o,m,0,v);let h=0;for(let y=0;y<v;y++)h+=g[y];e.update(h,s,1)}}this.setMode=a,this.setIndex=l,this.render=u,this.renderInstances=f,this.renderMultiDraw=p}function sm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function om(i,t){return i[0]-t[0]}function am(i,t){return Math.abs(t[1])-Math.abs(i[1])}function cm(i,t,e){const n={},r=new Float32Array(8),s=new WeakMap,a=new Ne,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,u,f){const p=l.morphTargetInfluences;if(t.isWebGL2===!0){const g=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,v=g!==void 0?g.length:0;let d=s.get(u);if(d===void 0||d.count!==v){let it=function(){T.dispose(),s.delete(u),u.removeEventListener("dispose",it)};var m=it;d!==void 0&&d.texture.dispose();const h=u.morphAttributes.position!==void 0,y=u.morphAttributes.normal!==void 0,M=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],D=u.morphAttributes.normal||[],w=u.morphAttributes.color||[];let b=0;h===!0&&(b=1),y===!0&&(b=2),M===!0&&(b=3);let L=u.attributes.position.count*b,W=1;L>t.maxTextureSize&&(W=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const x=new Float32Array(L*W*4*v),T=new Bl(x,L,W,v);T.type=Fn,T.needsUpdate=!0;const Z=b*4;for(let F=0;F<v;F++){const et=S[F],Y=D[F],at=w[F],tt=L*W*4*F;for(let nt=0;nt<et.count;nt++){const K=nt*Z;h===!0&&(a.fromBufferAttribute(et,nt),x[tt+K+0]=a.x,x[tt+K+1]=a.y,x[tt+K+2]=a.z,x[tt+K+3]=0),y===!0&&(a.fromBufferAttribute(Y,nt),x[tt+K+4]=a.x,x[tt+K+5]=a.y,x[tt+K+6]=a.z,x[tt+K+7]=0),M===!0&&(a.fromBufferAttribute(at,nt),x[tt+K+8]=a.x,x[tt+K+9]=a.y,x[tt+K+10]=a.z,x[tt+K+11]=at.itemSize===4?a.w:1)}}d={count:v,texture:T,size:new Ht(L,W)},s.set(u,d),u.addEventListener("dispose",it)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let h=0;for(let M=0;M<p.length;M++)h+=p[M];const y=u.morphTargetsRelative?1:1-h;f.getUniforms().setValue(i,"morphTargetBaseInfluence",y),f.getUniforms().setValue(i,"morphTargetInfluences",p)}f.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}else{const g=p===void 0?0:p.length;let v=n[u.id];if(v===void 0||v.length!==g){v=[];for(let S=0;S<g;S++)v[S]=[S,0];n[u.id]=v}for(let S=0;S<g;S++){const D=v[S];D[0]=S,D[1]=p[S]}v.sort(am);for(let S=0;S<8;S++)S<g&&v[S][1]?(o[S][0]=v[S][0],o[S][1]=v[S][1]):(o[S][0]=Number.MAX_SAFE_INTEGER,o[S][1]=0);o.sort(om);const d=u.morphAttributes.position,h=u.morphAttributes.normal;let y=0;for(let S=0;S<8;S++){const D=o[S],w=D[0],b=D[1];w!==Number.MAX_SAFE_INTEGER&&b?(d&&u.getAttribute("morphTarget"+S)!==d[w]&&u.setAttribute("morphTarget"+S,d[w]),h&&u.getAttribute("morphNormal"+S)!==h[w]&&u.setAttribute("morphNormal"+S,h[w]),r[S]=b,y+=b):(d&&u.hasAttribute("morphTarget"+S)===!0&&u.deleteAttribute("morphTarget"+S),h&&u.hasAttribute("morphNormal"+S)===!0&&u.deleteAttribute("morphNormal"+S),r[S]=0)}const M=u.morphTargetsRelative?1:1-y;f.getUniforms().setValue(i,"morphTargetBaseInfluence",M),f.getUniforms().setValue(i,"morphTargetInfluences",r)}}return{update:c}}function lm(i,t,e,n){let r=new WeakMap;function s(c){const l=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==l&&(t.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}class Yl extends Ke{constructor(t,e,n,r,s,a,o,c,l,u){if(u=u!==void 0?u:Ii,u!==Ii&&u!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ii&&(n=ai),n===void 0&&u===vr&&(n=Li),super(null,r,s,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Be,this.minFilter=c!==void 0?c:Be,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const $l=new Ke,Ql=new Yl(1,1);Ql.compareFunction=Ul;const jl=new Bl,Zl=new Wh,Kl=new Wl,kc=[],Gc=[],Hc=new Float32Array(16),Vc=new Float32Array(9),Wc=new Float32Array(4);function Sr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const r=t*e;let s=kc[r];if(s===void 0&&(s=new Float32Array(r),kc[r]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(s,o)}return s}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ks(i,t){let e=Gc[t];e===void 0&&(e=new Int32Array(t),Gc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function hm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function pm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Wc.set(n),i.uniformMatrix2fv(this.addr,!1,Wc),De(e,n)}}function mm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Vc.set(n),i.uniformMatrix3fv(this.addr,!1,Vc),De(e,n)}}function gm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Ie(e,n))return;Hc.set(n),i.uniformMatrix4fv(this.addr,!1,Hc),De(e,n)}}function _m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Am(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Em(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function bm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);const s=this.type===i.SAMPLER_2D_SHADOW?Ql:$l;e.setTexture2D(t||s,r)}function wm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||Zl,r)}function Tm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||Kl,r)}function Cm(i,t,e){const n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||jl,r)}function Rm(i){switch(i){case 5126:return um;case 35664:return hm;case 35665:return fm;case 35666:return dm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return xm;case 35668:case 35672:return vm;case 35669:case 35673:return Mm;case 5125:return Am;case 36294:return ym;case 36295:return Sm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Cm}}function Pm(i,t){i.uniform1fv(this.addr,t)}function Lm(i,t){const e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function Im(i,t){const e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Dm(i,t){const e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Um(i,t){const e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Nm(i,t){const e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fm(i,t){const e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Om(i,t){i.uniform1iv(this.addr,t)}function Bm(i,t){i.uniform2iv(this.addr,t)}function zm(i,t){i.uniform3iv(this.addr,t)}function km(i,t){i.uniform4iv(this.addr,t)}function Gm(i,t){i.uniform1uiv(this.addr,t)}function Hm(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Wm(i,t){i.uniform4uiv(this.addr,t)}function Xm(i,t,e){const n=this.cache,r=t.length,s=ks(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||$l,s[a])}function qm(i,t,e){const n=this.cache,r=t.length,s=ks(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||Zl,s[a])}function Ym(i,t,e){const n=this.cache,r=t.length,s=ks(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||Kl,s[a])}function $m(i,t,e){const n=this.cache,r=t.length,s=ks(e,r);Ie(n,s)||(i.uniform1iv(this.addr,s),De(n,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||jl,s[a])}function Qm(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Im;case 35666:return Dm;case 35674:return Um;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return km;case 5125:return Gm;case 36294:return Hm;case 36295:return Vm;case 36296:return Wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Xm;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return $m}}class jm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Rm(e.type)}}class Zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qm(e.type)}}class Km{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],n)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function Xc(i,t){i.seq.push(t),i.map[t.id]=t}function Jm(i,t,e){const n=i.name,r=n.length;for(Lo.lastIndex=0;;){const s=Lo.exec(n),a=Lo.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Xc(e,l===void 0?new jm(o,i,t):new Zm(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Km(o),Xc(e,f)),e=f}}}class Cs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);Jm(s,a,this)}}setValue(t,e,n,r){const s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){const r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const n=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&n.push(a)}return n}}function qc(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const tg=37297;let eg=0;function ng(i,t){const e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function ig(i){const t=Me.getPrimaries(Me.workingColorSpace),e=Me.getPrimaries(i);let n;switch(t===e?n="":t===Is&&e===Ls?n="LinearDisplayP3ToLinearSRGB":t===Ls&&e===Is&&(n="LinearSRGBToLinearDisplayP3"),i){case pi:case Os:return[n,"LinearTransferOETF"];case wn:case ra:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Yc(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=i.getShaderInfoLog(t).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+ng(i.getShaderSource(t),a)}else return r}function rg(i,t){const e=ig(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function sg(i,t){let e;switch(t){case fh:e="Linear";break;case dh:e="Reinhard";break;case ph:e="OptimizedCineon";break;case mh:e="ACESFilmic";break;case _h:e="AgX";break;case xh:e="Neutral";break;case gh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function og(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(fr).join(`
`)}function ag(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fr).join(`
`)}function cg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(t,r),a=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fr(i){return i!==""}function $c(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(ug,fg)}const hg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function fg(i,t){let e=re[t];if(e===void 0){const n=hg.get(t);if(n!==void 0)e=re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jo(e)}const dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(i){return i.replace(dg,pg)}function pg(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zc(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(t+=`precision ${i.precision} sampler3D;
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
		`),i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function mg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ku?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function gg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case xr:t="ENVMAP_TYPE_CUBE";break;case Fs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _g(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===xr&&(t="ENVMAP_MODE_REFRACTION"),t}function xg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case na:t="ENVMAP_BLENDING_MULTIPLY";break;case uh:t="ENVMAP_BLENDING_MIX";break;case hh:t="ENVMAP_BLENDING_ADD";break}return t}function vg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Mg(i,t,e,n){const r=i.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=mg(e),l=gg(e),u=_g(e),f=xg(e),p=vg(e),m=e.isWebGL2?"":og(e),g=ag(e),v=cg(s),d=r.createProgram();let h,y,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(fr).join(`
`),h.length>0&&(h+=`
`),y=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(fr).join(`
`),y.length>0&&(y+=`
`)):(h=[Zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fr).join(`
`),y=[m,Zc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?re.tonemapping_pars_fragment:"",e.toneMapping!==jn?sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,rg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fr).join(`
`)),a=jo(a),a=$c(a,e),a=Qc(a,e),o=jo(o),o=$c(o,e),o=Qc(o,e),a=jc(a),o=jc(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,h=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const S=M+h+a,D=M+y+o,w=qc(r,r.VERTEX_SHADER,S),b=qc(r,r.FRAGMENT_SHADER,D);r.attachShader(d,w),r.attachShader(d,b),e.index0AttributeName!==void 0?r.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function L(Z){if(i.debug.checkShaderErrors){const it=r.getProgramInfoLog(d).trim(),F=r.getShaderInfoLog(w).trim(),et=r.getShaderInfoLog(b).trim();let Y=!0,at=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,d,w,b);else{const tt=Yc(r,w,"vertex"),nt=Yc(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+Z.name+`
Material Type: `+Z.type+`

Program Info Log: `+it+`
`+tt+`
`+nt)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(F===""||et==="")&&(at=!1);at&&(Z.diagnostics={runnable:Y,programLog:it,vertexShader:{log:F,prefix:h},fragmentShader:{log:et,prefix:y}})}r.deleteShader(w),r.deleteShader(b),W=new Cs(r,d),x=lg(r,d)}let W;this.getUniforms=function(){return W===void 0&&L(this),W};let x;this.getAttributes=function(){return x===void 0&&L(this),x};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(d,tg)),T},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=eg++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=w,this.fragmentShader=b,this}let Ag=0;class yg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Sg(t),e.set(t,n)),n}}class Sg{constructor(t){this.id=Ag++,this.code=t,this.usedTimes=0}}function Eg(i,t,e,n,r,s,a){const o=new sa,c=new yg,l=new Set,u=[],f=r.isWebGL2,p=r.logarithmicDepthBuffer,m=r.vertexTextures;let g=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function h(x,T,Z,it,F){const et=it.fog,Y=F.geometry,at=x.isMeshStandardMaterial?it.environment:null,tt=(x.isMeshStandardMaterial?e:t).get(x.envMap||at),nt=tt&&tt.mapping===Fs?tt.image.height:null,K=v[x.type];x.precision!==null&&(g=r.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));const lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,vt=lt!==void 0?lt.length:0;let pt=0;Y.morphAttributes.position!==void 0&&(pt=1),Y.morphAttributes.normal!==void 0&&(pt=2),Y.morphAttributes.color!==void 0&&(pt=3);let $,ht,xt,Lt;if(K){const pe=Nn[K];$=pe.vertexShader,ht=pe.fragmentShader}else $=x.vertexShader,ht=x.fragmentShader,c.update(x),xt=c.getVertexShaderID(x),Lt=c.getFragmentShaderID(x);const Pt=i.getRenderTarget(),mt=F.isInstancedMesh===!0,P=F.isBatchedMesh===!0,Ot=!!x.map,z=!!x.matcap,Te=!!tt,Ut=!!x.aoMap,qt=!!x.lightMap,kt=!!x.bumpMap,ne=!!x.normalMap,jt=!!x.displacementMap,Gt=!!x.emissiveMap,_e=!!x.metalnessMap,C=!!x.roughnessMap,A=x.anisotropy>0,Q=x.clearcoat>0,rt=x.iridescence>0,gt=x.sheen>0,ut=x.transmission>0,$t=A&&!!x.anisotropyMap,Bt=Q&&!!x.clearcoatMap,ot=Q&&!!x.clearcoatNormalMap,Mt=Q&&!!x.clearcoatRoughnessMap,yt=rt&&!!x.iridescenceMap,_t=rt&&!!x.iridescenceThicknessMap,ce=gt&&!!x.sheenColorMap,Ct=gt&&!!x.sheenRoughnessMap,Ft=!!x.specularMap,Tt=!!x.specularColorMap,It=!!x.specularIntensityMap,R=ut&&!!x.transmissionMap,J=ut&&!!x.thicknessMap,wt=!!x.gradientMap,U=!!x.alphaMap,dt=x.alphaTest>0,H=!!x.alphaHash,ct=!!x.extensions;let Et=jn;x.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(Et=i.toneMapping);const ee={isWebGL2:f,shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:$,fragmentShader:ht,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:Lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:P,instancing:mt,instancingColor:mt&&F.instanceColor!==null,instancingMorph:mt&&F.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:pi,alphaToCoverage:!!x.alphaToCoverage,map:Ot,matcap:z,envMap:Te,envMapMode:Te&&tt.mapping,envMapCubeUVHeight:nt,aoMap:Ut,lightMap:qt,bumpMap:kt,normalMap:ne,displacementMap:m&&jt,emissiveMap:Gt,normalMapObjectSpace:ne&&x.normalMapType===Ch,normalMapTangentSpace:ne&&x.normalMapType===Dl,metalnessMap:_e,roughnessMap:C,anisotropy:A,anisotropyMap:$t,clearcoat:Q,clearcoatMap:Bt,clearcoatNormalMap:ot,clearcoatRoughnessMap:Mt,iridescence:rt,iridescenceMap:yt,iridescenceThicknessMap:_t,sheen:gt,sheenColorMap:ce,sheenRoughnessMap:Ct,specularMap:Ft,specularColorMap:Tt,specularIntensityMap:It,transmission:ut,transmissionMap:R,thicknessMap:J,gradientMap:wt,opaque:x.transparent===!1&&x.blending===mr&&x.alphaToCoverage===!1,alphaMap:U,alphaTest:dt,alphaHash:H,combine:x.combine,mapUv:Ot&&d(x.map.channel),aoMapUv:Ut&&d(x.aoMap.channel),lightMapUv:qt&&d(x.lightMap.channel),bumpMapUv:kt&&d(x.bumpMap.channel),normalMapUv:ne&&d(x.normalMap.channel),displacementMapUv:jt&&d(x.displacementMap.channel),emissiveMapUv:Gt&&d(x.emissiveMap.channel),metalnessMapUv:_e&&d(x.metalnessMap.channel),roughnessMapUv:C&&d(x.roughnessMap.channel),anisotropyMapUv:$t&&d(x.anisotropyMap.channel),clearcoatMapUv:Bt&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:ot&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&d(x.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&d(x.sheenRoughnessMap.channel),specularMapUv:Ft&&d(x.specularMap.channel),specularColorMapUv:Tt&&d(x.specularColorMap.channel),specularIntensityMapUv:It&&d(x.specularIntensityMap.channel),transmissionMapUv:R&&d(x.transmissionMap.channel),thicknessMapUv:J&&d(x.thicknessMap.channel),alphaMapUv:U&&d(x.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ne||A),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Y.attributes.uv&&(Ot||U),fog:!!et,useFog:x.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,skinning:F.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:pt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Ot&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===on,flipSided:x.side===Ye,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:ct&&x.extensions.derivatives===!0,extensionFragDepth:ct&&x.extensions.fragDepth===!0,extensionDrawBuffers:ct&&x.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&x.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ct&&x.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:f||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ee.vertexUv1s=l.has(1),ee.vertexUv2s=l.has(2),ee.vertexUv3s=l.has(3),l.clear(),ee}function y(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const Z in x.defines)T.push(Z),T.push(x.defines[Z]);return x.isRawShaderMaterial===!1&&(M(T,x),S(T,x),T.push(i.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function M(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapCubeUVHeight),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.morphAttributeCount),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function S(x,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.instancingMorph&&o.enable(4),T.matcap&&o.enable(5),T.envMap&&o.enable(6),T.normalMapObjectSpace&&o.enable(7),T.normalMapTangentSpace&&o.enable(8),T.clearcoat&&o.enable(9),T.iridescence&&o.enable(10),T.alphaTest&&o.enable(11),T.vertexColors&&o.enable(12),T.vertexAlphas&&o.enable(13),T.vertexUv1s&&o.enable(14),T.vertexUv2s&&o.enable(15),T.vertexUv3s&&o.enable(16),T.vertexTangents&&o.enable(17),T.anisotropy&&o.enable(18),T.alphaHash&&o.enable(19),T.batching&&o.enable(20),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.alphaToCoverage&&o.enable(20),x.push(o.mask)}function D(x){const T=v[x.type];let Z;if(T){const it=Nn[T];Z=rf.clone(it.uniforms)}else Z=x.uniforms;return Z}function w(x,T){let Z;for(let it=0,F=u.length;it<F;it++){const et=u[it];if(et.cacheKey===T){Z=et,++Z.usedTimes;break}}return Z===void 0&&(Z=new Mg(i,T,x,s),u.push(Z)),Z}function b(x){if(--x.usedTimes===0){const T=u.indexOf(x);u[T]=u[u.length-1],u.pop(),x.destroy()}}function L(x){c.remove(x)}function W(){c.dispose()}return{getParameters:h,getProgramCacheKey:y,getUniforms:D,acquireProgram:w,releaseProgram:b,releaseShaderCache:L,programs:u,dispose:W}}function bg(){let i=new WeakMap;function t(s){let a=i.get(s);return a===void 0&&(a={},i.set(s,a)),a}function e(s){i.delete(s)}function n(s,a,o){i.get(s)[a]=o}function r(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:r}}function wg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Kc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jc(){const i=[];let t=0;const e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function a(f,p,m,g,v,d){let h=i[t];return h===void 0?(h={id:f.id,object:f,geometry:p,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:d},i[t]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=v,h.group=d),t++,h}function o(f,p,m,g,v,d){const h=a(f,p,m,g,v,d);m.transmission>0?n.push(h):m.transparent===!0?r.push(h):e.push(h)}function c(f,p,m,g,v,d){const h=a(f,p,m,g,v,d);m.transmission>0?n.unshift(h):m.transparent===!0?r.unshift(h):e.unshift(h)}function l(f,p){e.length>1&&e.sort(f||wg),n.length>1&&n.sort(p||Kc),r.length>1&&r.sort(p||Kc)}function u(){for(let f=t,p=i.length;f<p;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function Tg(){let i=new WeakMap;function t(n,r){const s=i.get(n);let a;return s===void 0?(a=new Jc,i.set(n,[a])):r>=s.length?(a=new Jc,s.push(a)):a=s[r],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Cg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new ae};break;case"SpotLight":e={position:new O,direction:new O,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Rg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Pg=0;function Lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ig(i,t){const e=new Cg,n=Rg(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)r.probe.push(new O);const s=new O,a=new Ae,o=new Ae;function c(u,f){let p=0,m=0,g=0;for(let Z=0;Z<9;Z++)r.probe[Z].set(0,0,0);let v=0,d=0,h=0,y=0,M=0,S=0,D=0,w=0,b=0,L=0,W=0;u.sort(Lg);const x=f===!0?Math.PI:1;for(let Z=0,it=u.length;Z<it;Z++){const F=u[Z],et=F.color,Y=F.intensity,at=F.distance,tt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)p+=et.r*Y*x,m+=et.g*Y*x,g+=et.b*Y*x;else if(F.isLightProbe){for(let nt=0;nt<9;nt++)r.probe[nt].addScaledVector(F.sh.coefficients[nt],Y);W++}else if(F.isDirectionalLight){const nt=e.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity*x),F.castShadow){const K=F.shadow,lt=n.get(F);lt.shadowBias=K.bias,lt.shadowNormalBias=K.normalBias,lt.shadowRadius=K.radius,lt.shadowMapSize=K.mapSize,r.directionalShadow[v]=lt,r.directionalShadowMap[v]=tt,r.directionalShadowMatrix[v]=F.shadow.matrix,S++}r.directional[v]=nt,v++}else if(F.isSpotLight){const nt=e.get(F);nt.position.setFromMatrixPosition(F.matrixWorld),nt.color.copy(et).multiplyScalar(Y*x),nt.distance=at,nt.coneCos=Math.cos(F.angle),nt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),nt.decay=F.decay,r.spot[h]=nt;const K=F.shadow;if(F.map&&(r.spotLightMap[b]=F.map,b++,K.updateMatrices(F),F.castShadow&&L++),r.spotLightMatrix[h]=K.matrix,F.castShadow){const lt=n.get(F);lt.shadowBias=K.bias,lt.shadowNormalBias=K.normalBias,lt.shadowRadius=K.radius,lt.shadowMapSize=K.mapSize,r.spotShadow[h]=lt,r.spotShadowMap[h]=tt,w++}h++}else if(F.isRectAreaLight){const nt=e.get(F);nt.color.copy(et).multiplyScalar(Y),nt.halfWidth.set(F.width*.5,0,0),nt.halfHeight.set(0,F.height*.5,0),r.rectArea[y]=nt,y++}else if(F.isPointLight){const nt=e.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity*x),nt.distance=F.distance,nt.decay=F.decay,F.castShadow){const K=F.shadow,lt=n.get(F);lt.shadowBias=K.bias,lt.shadowNormalBias=K.normalBias,lt.shadowRadius=K.radius,lt.shadowMapSize=K.mapSize,lt.shadowCameraNear=K.camera.near,lt.shadowCameraFar=K.camera.far,r.pointShadow[d]=lt,r.pointShadowMap[d]=tt,r.pointShadowMatrix[d]=F.shadow.matrix,D++}r.point[d]=nt,d++}else if(F.isHemisphereLight){const nt=e.get(F);nt.skyColor.copy(F.color).multiplyScalar(Y*x),nt.groundColor.copy(F.groundColor).multiplyScalar(Y*x),r.hemi[M]=nt,M++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=St.LTC_FLOAT_1,r.rectAreaLTC2=St.LTC_FLOAT_2):(r.rectAreaLTC1=St.LTC_HALF_1,r.rectAreaLTC2=St.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=St.LTC_FLOAT_1,r.rectAreaLTC2=St.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=St.LTC_HALF_1,r.rectAreaLTC2=St.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=p,r.ambient[1]=m,r.ambient[2]=g;const T=r.hash;(T.directionalLength!==v||T.pointLength!==d||T.spotLength!==h||T.rectAreaLength!==y||T.hemiLength!==M||T.numDirectionalShadows!==S||T.numPointShadows!==D||T.numSpotShadows!==w||T.numSpotMaps!==b||T.numLightProbes!==W)&&(r.directional.length=v,r.spot.length=h,r.rectArea.length=y,r.point.length=d,r.hemi.length=M,r.directionalShadow.length=S,r.directionalShadowMap.length=S,r.pointShadow.length=D,r.pointShadowMap.length=D,r.spotShadow.length=w,r.spotShadowMap.length=w,r.directionalShadowMatrix.length=S,r.pointShadowMatrix.length=D,r.spotLightMatrix.length=w+b-L,r.spotLightMap.length=b,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=W,T.directionalLength=v,T.pointLength=d,T.spotLength=h,T.rectAreaLength=y,T.hemiLength=M,T.numDirectionalShadows=S,T.numPointShadows=D,T.numSpotShadows=w,T.numSpotMaps=b,T.numLightProbes=W,r.version=Pg++)}function l(u,f){let p=0,m=0,g=0,v=0,d=0;const h=f.matrixWorldInverse;for(let y=0,M=u.length;y<M;y++){const S=u[y];if(S.isDirectionalLight){const D=r.directional[p];D.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(h),p++}else if(S.isSpotLight){const D=r.spot[g];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(h),D.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(h),g++}else if(S.isRectAreaLight){const D=r.rectArea[v];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(h),o.identity(),a.copy(S.matrixWorld),a.premultiply(h),o.extractRotation(a),D.halfWidth.set(S.width*.5,0,0),D.halfHeight.set(0,S.height*.5,0),D.halfWidth.applyMatrix4(o),D.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){const D=r.point[m];D.position.setFromMatrixPosition(S.matrixWorld),D.position.applyMatrix4(h),m++}else if(S.isHemisphereLight){const D=r.hemi[d];D.direction.setFromMatrixPosition(S.matrixWorld),D.direction.transformDirection(h),d++}}}return{setup:c,setupView:l,state:r}}function tl(i,t){const e=new Ig(i,t),n=[],r=[];function s(){n.length=0,r.length=0}function a(f){n.push(f)}function o(f){r.push(f)}function c(f){e.setup(n,f)}function l(f){e.setupView(n,f)}return{init:s,state:{lightsArray:n,shadowsArray:r,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Dg(i,t){let e=new WeakMap;function n(s,a=0){const o=e.get(s);let c;return o===void 0?(c=new tl(i,t),e.set(s,[c])):a>=o.length?(c=new tl(i,t),o.push(c)):c=o[a],c}function r(){e=new WeakMap}return{get:n,dispose:r}}class Ug extends yr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ng extends yr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Og=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Bg(i,t,e){let n=new oa;const r=new Ht,s=new Ht,a=new Ne,o=new Ug({depthPacking:Th}),c=new Ng,l={},u=e.maxTextureSize,f={[ui]:Ye,[Ye]:ui,[on]:on},p=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Fg,fragmentShader:Og}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const g=new $e;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new se(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sl;let h=this.type;this.render=function(w,b,L){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||w.length===0)return;const W=i.getRenderTarget(),x=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(ci),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const it=h!==Yn&&this.type===Yn,F=h===Yn&&this.type!==Yn;for(let et=0,Y=w.length;et<Y;et++){const at=w[et],tt=at.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",at,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;r.copy(tt.mapSize);const nt=tt.getFrameExtents();if(r.multiply(nt),s.copy(tt.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/nt.x),r.x=s.x*nt.x,tt.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/nt.y),r.y=s.y*nt.y,tt.mapSize.y=s.y)),tt.map===null||it===!0||F===!0){const lt=this.type!==Yn?{minFilter:Be,magFilter:Be}:{};tt.map!==null&&tt.map.dispose(),tt.map=new hi(r.x,r.y,lt),tt.map.texture.name=at.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();const K=tt.getViewportCount();for(let lt=0;lt<K;lt++){const vt=tt.getViewport(lt);a.set(s.x*vt.x,s.y*vt.y,s.x*vt.z,s.y*vt.w),Z.viewport(a),tt.updateMatrices(at,lt),n=tt.getFrustum(),S(b,L,tt.camera,at,this.type)}tt.isPointLightShadow!==!0&&this.type===Yn&&y(tt,L),tt.needsUpdate=!1}h=this.type,d.needsUpdate=!1,i.setRenderTarget(W,x,T)};function y(w,b){const L=t.update(v);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hi(r.x,r.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(b,null,L,p,v,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(b,null,L,m,v,null)}function M(w,b,L,W){let x=null;const T=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)x=T;else if(x=L.isPointLight===!0?c:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const Z=x.uuid,it=b.uuid;let F=l[Z];F===void 0&&(F={},l[Z]=F);let et=F[it];et===void 0&&(et=x.clone(),F[it]=et,b.addEventListener("dispose",D)),x=et}if(x.visible=b.visible,x.wireframe=b.wireframe,W===Yn?x.side=b.shadowSide!==null?b.shadowSide:b.side:x.side=b.shadowSide!==null?b.shadowSide:f[b.side],x.alphaMap=b.alphaMap,x.alphaTest=b.alphaTest,x.map=b.map,x.clipShadows=b.clipShadows,x.clippingPlanes=b.clippingPlanes,x.clipIntersection=b.clipIntersection,x.displacementMap=b.displacementMap,x.displacementScale=b.displacementScale,x.displacementBias=b.displacementBias,x.wireframeLinewidth=b.wireframeLinewidth,x.linewidth=b.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const Z=i.properties.get(x);Z.light=L}return x}function S(w,b,L,W,x){if(w.visible===!1)return;if(w.layers.test(b.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Yn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const it=t.update(w),F=w.material;if(Array.isArray(F)){const et=it.groups;for(let Y=0,at=et.length;Y<at;Y++){const tt=et[Y],nt=F[tt.materialIndex];if(nt&&nt.visible){const K=M(w,nt,W,x);w.onBeforeShadow(i,w,b,L,it,K,tt),i.renderBufferDirect(L,null,it,K,w,tt),w.onAfterShadow(i,w,b,L,it,K,tt)}}}else if(F.visible){const et=M(w,F,W,x);w.onBeforeShadow(i,w,b,L,it,et,null),i.renderBufferDirect(L,null,it,et,w,null),w.onAfterShadow(i,w,b,L,it,et,null)}}const Z=w.children;for(let it=0,F=Z.length;it<F;it++)S(Z[it],b,L,W,x)}function D(w){w.target.removeEventListener("dispose",D);for(const L in l){const W=l[L],x=w.target.uuid;x in W&&(W[x].dispose(),delete W[x])}}}function zg(i,t,e){const n=e.isWebGL2;function r(){let U=!1;const dt=new Ne;let H=null;const ct=new Ne(0,0,0,0);return{setMask:function(Et){H!==Et&&!U&&(i.colorMask(Et,Et,Et,Et),H=Et)},setLocked:function(Et){U=Et},setClear:function(Et,ee,pe,xe,Ee){Ee===!0&&(Et*=xe,ee*=xe,pe*=xe),dt.set(Et,ee,pe,xe),ct.equals(dt)===!1&&(i.clearColor(Et,ee,pe,xe),ct.copy(dt))},reset:function(){U=!1,H=null,ct.set(-1,0,0,0)}}}function s(){let U=!1,dt=null,H=null,ct=null;return{setTest:function(Et){Et?mt(i.DEPTH_TEST):P(i.DEPTH_TEST)},setMask:function(Et){dt!==Et&&!U&&(i.depthMask(Et),dt=Et)},setFunc:function(Et){if(H!==Et){switch(Et){case ih:i.depthFunc(i.NEVER);break;case rh:i.depthFunc(i.ALWAYS);break;case sh:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case oh:i.depthFunc(i.EQUAL);break;case ah:i.depthFunc(i.GEQUAL);break;case ch:i.depthFunc(i.GREATER);break;case lh:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}H=Et}},setLocked:function(Et){U=Et},setClear:function(Et){ct!==Et&&(i.clearDepth(Et),ct=Et)},reset:function(){U=!1,dt=null,H=null,ct=null}}}function a(){let U=!1,dt=null,H=null,ct=null,Et=null,ee=null,pe=null,xe=null,Ee=null;return{setTest:function(ue){U||(ue?mt(i.STENCIL_TEST):P(i.STENCIL_TEST))},setMask:function(ue){dt!==ue&&!U&&(i.stencilMask(ue),dt=ue)},setFunc:function(ue,te,Vt){(H!==ue||ct!==te||Et!==Vt)&&(i.stencilFunc(ue,te,Vt),H=ue,ct=te,Et=Vt)},setOp:function(ue,te,Vt){(ee!==ue||pe!==te||xe!==Vt)&&(i.stencilOp(ue,te,Vt),ee=ue,pe=te,xe=Vt)},setLocked:function(ue){U=ue},setClear:function(ue){Ee!==ue&&(i.clearStencil(ue),Ee=ue)},reset:function(){U=!1,dt=null,H=null,ct=null,Et=null,ee=null,pe=null,xe=null,Ee=null}}}const o=new r,c=new s,l=new a,u=new WeakMap,f=new WeakMap;let p={},m={},g=new WeakMap,v=[],d=null,h=!1,y=null,M=null,S=null,D=null,w=null,b=null,L=null,W=new ae(0,0,0),x=0,T=!1,Z=null,it=null,F=null,et=null,Y=null;const at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,nt=0;const K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(K)[1]),tt=nt>=1):K.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),tt=nt>=2);let lt=null,vt={};const pt=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),ht=new Ne().fromArray(pt),xt=new Ne().fromArray($);function Lt(U,dt,H,ct){const Et=new Uint8Array(4),ee=i.createTexture();i.bindTexture(U,ee),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let pe=0;pe<H;pe++)n&&(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)?i.texImage3D(dt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(dt+pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return ee}const Pt={};Pt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Pt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),mt(i.DEPTH_TEST),c.setFunc(Rs),jt(!1),Gt(Da),mt(i.CULL_FACE),kt(ci);function mt(U){p[U]!==!0&&(i.enable(U),p[U]=!0)}function P(U){p[U]!==!1&&(i.disable(U),p[U]=!1)}function Ot(U,dt){return m[U]!==dt?(i.bindFramebuffer(U,dt),m[U]=dt,n&&(U===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=dt),U===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=dt)),!0):!1}function z(U,dt){let H=v,ct=!1;if(U){H=g.get(dt),H===void 0&&(H=[],g.set(dt,H));const Et=U.textures;if(H.length!==Et.length||H[0]!==i.COLOR_ATTACHMENT0){for(let ee=0,pe=Et.length;ee<pe;ee++)H[ee]=i.COLOR_ATTACHMENT0+ee;H.length=Et.length,ct=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,ct=!0);if(ct)if(e.isWebGL2)i.drawBuffers(H);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(H);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Te(U){return d!==U?(i.useProgram(U),d=U,!0):!1}const Ut={[Ti]:i.FUNC_ADD,[Hu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};if(n)Ut[Oa]=i.MIN,Ut[Ba]=i.MAX;else{const U=t.get("EXT_blend_minmax");U!==null&&(Ut[Oa]=U.MIN_EXT,Ut[Ba]=U.MAX_EXT)}const qt={[Wu]:i.ZERO,[Xu]:i.ONE,[qu]:i.SRC_COLOR,[Go]:i.SRC_ALPHA,[Ku]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[Ho]:i.ONE_MINUS_SRC_ALPHA,[Zu]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[Ju]:i.CONSTANT_COLOR,[th]:i.ONE_MINUS_CONSTANT_COLOR,[eh]:i.CONSTANT_ALPHA,[nh]:i.ONE_MINUS_CONSTANT_ALPHA};function kt(U,dt,H,ct,Et,ee,pe,xe,Ee,ue){if(U===ci){h===!0&&(P(i.BLEND),h=!1);return}if(h===!1&&(mt(i.BLEND),h=!0),U!==Gu){if(U!==y||ue!==T){if((M!==Ti||w!==Ti)&&(i.blendEquation(i.FUNC_ADD),M=Ti,w=Ti),ue)switch(U){case mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ua:i.blendFunc(i.ONE,i.ONE);break;case Na:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fa:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ua:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Na:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fa:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,D=null,b=null,L=null,W.set(0,0,0),x=0,y=U,T=ue}return}Et=Et||dt,ee=ee||H,pe=pe||ct,(dt!==M||Et!==w)&&(i.blendEquationSeparate(Ut[dt],Ut[Et]),M=dt,w=Et),(H!==S||ct!==D||ee!==b||pe!==L)&&(i.blendFuncSeparate(qt[H],qt[ct],qt[ee],qt[pe]),S=H,D=ct,b=ee,L=pe),(xe.equals(W)===!1||Ee!==x)&&(i.blendColor(xe.r,xe.g,xe.b,Ee),W.copy(xe),x=Ee),y=U,T=!1}function ne(U,dt){U.side===on?P(i.CULL_FACE):mt(i.CULL_FACE);let H=U.side===Ye;dt&&(H=!H),jt(H),U.blending===mr&&U.transparent===!1?kt(ci):kt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),o.setMask(U.colorWrite);const ct=U.stencilWrite;l.setTest(ct),ct&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),C(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):P(i.SAMPLE_ALPHA_TO_COVERAGE)}function jt(U){Z!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),Z=U)}function Gt(U){U!==Bu?(mt(i.CULL_FACE),U!==it&&(U===Da?i.cullFace(i.BACK):U===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):P(i.CULL_FACE),it=U}function _e(U){U!==F&&(tt&&i.lineWidth(U),F=U)}function C(U,dt,H){U?(mt(i.POLYGON_OFFSET_FILL),(et!==dt||Y!==H)&&(i.polygonOffset(dt,H),et=dt,Y=H)):P(i.POLYGON_OFFSET_FILL)}function A(U){U?mt(i.SCISSOR_TEST):P(i.SCISSOR_TEST)}function Q(U){U===void 0&&(U=i.TEXTURE0+at-1),lt!==U&&(i.activeTexture(U),lt=U)}function rt(U,dt,H){H===void 0&&(lt===null?H=i.TEXTURE0+at-1:H=lt);let ct=vt[H];ct===void 0&&(ct={type:void 0,texture:void 0},vt[H]=ct),(ct.type!==U||ct.texture!==dt)&&(lt!==H&&(i.activeTexture(H),lt=H),i.bindTexture(U,dt||Pt[U]),ct.type=U,ct.texture=dt)}function gt(){const U=vt[lt];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function _t(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(U){ht.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ht.copy(U))}function It(U){xt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),xt.copy(U))}function R(U,dt){let H=f.get(dt);H===void 0&&(H=new WeakMap,f.set(dt,H));let ct=H.get(U);ct===void 0&&(ct=i.getUniformBlockIndex(dt,U.name),H.set(U,ct))}function J(U,dt){const ct=f.get(dt).get(U);u.get(dt)!==ct&&(i.uniformBlockBinding(dt,ct,U.__bindingPointIndex),u.set(dt,ct))}function wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},lt=null,vt={},m={},g=new WeakMap,v=[],d=null,h=!1,y=null,M=null,S=null,D=null,w=null,b=null,L=null,W=new ae(0,0,0),x=0,T=!1,Z=null,it=null,F=null,et=null,Y=null,ht.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:mt,disable:P,bindFramebuffer:Ot,drawBuffers:z,useProgram:Te,setBlending:kt,setMaterial:ne,setFlipSided:jt,setCullFace:Gt,setLineWidth:_e,setPolygonOffset:C,setScissorTest:A,activeTexture:Q,bindTexture:rt,unbindTexture:gt,compressedTexImage2D:ut,compressedTexImage3D:$t,texImage2D:Ct,texImage3D:Ft,updateUBOMapping:R,uniformBlockBinding:J,texStorage2D:_t,texStorage3D:ce,texSubImage2D:Bt,texSubImage3D:ot,compressedTexSubImage2D:Mt,compressedTexSubImage3D:yt,scissor:Tt,viewport:It,reset:wt}}function kg(i,t,e,n,r,s,a){const o=r.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ht,f=new WeakMap;let p;const m=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function v(C,A){return g?new OffscreenCanvas(C,A):Us("canvas")}function d(C,A,Q,rt){let gt=1;const ut=_e(C);if((ut.width>rt||ut.height>rt)&&(gt=rt/Math.max(ut.width,ut.height)),gt<1||A===!0)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){const $t=A?Qo:Math.floor,Bt=$t(gt*ut.width),ot=$t(gt*ut.height);p===void 0&&(p=v(Bt,ot));const Mt=Q?v(Bt,ot):p;return Mt.width=Bt,Mt.height=ot,Mt.getContext("2d").drawImage(C,0,0,Bt,ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Bt+"x"+ot+")."),Mt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),C;return C}function h(C){const A=_e(C);return pc(A.width)&&pc(A.height)}function y(C){return o?!1:C.wrapS!==Cn||C.wrapT!==Cn||C.minFilter!==Be&&C.minFilter!==Xe}function M(C,A){return C.generateMipmaps&&A&&C.minFilter!==Be&&C.minFilter!==Xe}function S(C){i.generateMipmap(C)}function D(C,A,Q,rt,gt=!1){if(o===!1)return A;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ut=A;if(A===i.RED&&(Q===i.FLOAT&&(ut=i.R32F),Q===i.HALF_FLOAT&&(ut=i.R16F),Q===i.UNSIGNED_BYTE&&(ut=i.R8)),A===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.R8UI),Q===i.UNSIGNED_SHORT&&(ut=i.R16UI),Q===i.UNSIGNED_INT&&(ut=i.R32UI),Q===i.BYTE&&(ut=i.R8I),Q===i.SHORT&&(ut=i.R16I),Q===i.INT&&(ut=i.R32I)),A===i.RG&&(Q===i.FLOAT&&(ut=i.RG32F),Q===i.HALF_FLOAT&&(ut=i.RG16F),Q===i.UNSIGNED_BYTE&&(ut=i.RG8)),A===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RG16UI),Q===i.UNSIGNED_INT&&(ut=i.RG32UI),Q===i.BYTE&&(ut=i.RG8I),Q===i.SHORT&&(ut=i.RG16I),Q===i.INT&&(ut=i.RG32I)),A===i.RGBA){const $t=gt?Ps:Me.getTransfer(rt);Q===i.FLOAT&&(ut=i.RGBA32F),Q===i.HALF_FLOAT&&(ut=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ut=$t===Se?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function w(C,A,Q){return M(C,Q)===!0||C.isFramebufferTexture&&C.minFilter!==Be&&C.minFilter!==Xe?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function b(C){return C===Be||C===za||C===Ir?i.NEAREST:i.LINEAR}function L(C){const A=C.target;A.removeEventListener("dispose",L),x(A),A.isVideoTexture&&f.delete(A)}function W(C){const A=C.target;A.removeEventListener("dispose",W),Z(A)}function x(C){const A=n.get(C);if(A.__webglInit===void 0)return;const Q=C.source,rt=m.get(Q);if(rt){const gt=rt[A.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&T(C),Object.keys(rt).length===0&&m.delete(Q)}n.remove(C)}function T(C){const A=n.get(C);i.deleteTexture(A.__webglTexture);const Q=C.source,rt=m.get(Q);delete rt[A.__cacheKey],a.memory.textures--}function Z(C){const A=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(A.__webglFramebuffer[rt]))for(let gt=0;gt<A.__webglFramebuffer[rt].length;gt++)i.deleteFramebuffer(A.__webglFramebuffer[rt][gt]);else i.deleteFramebuffer(A.__webglFramebuffer[rt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[rt])}else{if(Array.isArray(A.__webglFramebuffer))for(let rt=0;rt<A.__webglFramebuffer.length;rt++)i.deleteFramebuffer(A.__webglFramebuffer[rt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let rt=0;rt<A.__webglColorRenderbuffer.length;rt++)A.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[rt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Q=C.textures;for(let rt=0,gt=Q.length;rt<gt;rt++){const ut=n.get(Q[rt]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(Q[rt])}n.remove(C)}let it=0;function F(){it=0}function et(){const C=it;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),it+=1,C}function Y(C){const A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function at(C,A){const Q=n.get(C);if(C.isVideoTexture&&jt(C),C.isRenderTargetTexture===!1&&C.version>0&&Q.__version!==C.version){const rt=C.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Q,C,A);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+A)}function tt(C,A){const Q=n.get(C);if(C.version>0&&Q.__version!==C.version){xt(Q,C,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+A)}function nt(C,A){const Q=n.get(C);if(C.version>0&&Q.__version!==C.version){xt(Q,C,A);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+A)}function K(C,A){const Q=n.get(C);if(C.version>0&&Q.__version!==C.version){Lt(Q,C,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+A)}const lt={[Xo]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[qo]:i.MIRRORED_REPEAT},vt={[Be]:i.NEAREST,[za]:i.NEAREST_MIPMAP_NEAREST,[Ir]:i.NEAREST_MIPMAP_LINEAR,[Xe]:i.LINEAR,[to]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},pt={[Rh]:i.NEVER,[Nh]:i.ALWAYS,[Ph]:i.LESS,[Ul]:i.LEQUAL,[Lh]:i.EQUAL,[Uh]:i.GEQUAL,[Ih]:i.GREATER,[Dh]:i.NOTEQUAL};function $(C,A,Q){if(A.type===Fn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Xe||A.magFilter===to||A.magFilter===Ir||A.magFilter===Pi||A.minFilter===Xe||A.minFilter===to||A.minFilter===Ir||A.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Q?(i.texParameteri(C,i.TEXTURE_WRAP_S,lt[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,lt[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,lt[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,vt[A.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,vt[A.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(A.wrapS!==Cn||A.wrapT!==Cn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,b(A.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,b(A.minFilter)),A.minFilter!==Be&&A.minFilter!==Xe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,pt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Be||A.minFilter!==Ir&&A.minFilter!==Pi||A.type===Fn&&t.has("OES_texture_float_linear")===!1||o===!1&&A.type===Yr&&t.has("OES_texture_half_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){const rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ht(C,A){let Q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",L));const rt=A.source;let gt=m.get(rt);gt===void 0&&(gt={},m.set(rt,gt));const ut=Y(A);if(ut!==C.__cacheKey){gt[ut]===void 0&&(gt[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),gt[ut].usedTimes++;const $t=gt[C.__cacheKey];$t!==void 0&&(gt[C.__cacheKey].usedTimes--,$t.usedTimes===0&&T(A)),C.__cacheKey=ut,C.__webglTexture=gt[ut].texture}return Q}function xt(C,A,Q){let rt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=i.TEXTURE_3D);const gt=ht(C,A),ut=A.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+Q);const $t=n.get(ut);if(ut.version!==$t.__version||gt===!0){e.activeTexture(i.TEXTURE0+Q);const Bt=Me.getPrimaries(Me.workingColorSpace),ot=A.colorSpace===oi?null:Me.getPrimaries(A.colorSpace),Mt=A.colorSpace===oi||Bt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const yt=y(A)&&h(A.image)===!1;let _t=d(A.image,yt,!1,r.maxTextureSize);_t=Gt(A,_t);const ce=h(_t)||o,Ct=s.convert(A.format,A.colorSpace);let Ft=s.convert(A.type),Tt=D(A.internalFormat,Ct,Ft,A.colorSpace,A.isVideoTexture);$(rt,A,ce);let It;const R=A.mipmaps,J=o&&A.isVideoTexture!==!0&&Tt!==Il,wt=$t.__version===void 0||gt===!0,U=ut.dataReady,dt=w(A,_t,ce);if(A.isDepthTexture)Tt=i.DEPTH_COMPONENT,o?A.type===Fn?Tt=i.DEPTH_COMPONENT32F:A.type===ai?Tt=i.DEPTH_COMPONENT24:A.type===Li?Tt=i.DEPTH24_STENCIL8:Tt=i.DEPTH_COMPONENT16:A.type===Fn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),A.format===Ii&&Tt===i.DEPTH_COMPONENT&&A.type!==ia&&A.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),A.type=ai,Ft=s.convert(A.type)),A.format===vr&&Tt===i.DEPTH_COMPONENT&&(Tt=i.DEPTH_STENCIL,A.type!==Li&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),A.type=Li,Ft=s.convert(A.type))),wt&&(J?e.texStorage2D(i.TEXTURE_2D,1,Tt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,Tt,_t.width,_t.height,0,Ct,Ft,null));else if(A.isDataTexture)if(R.length>0&&ce){J&&wt&&e.texStorage2D(i.TEXTURE_2D,dt,Tt,R[0].width,R[0].height);for(let H=0,ct=R.length;H<ct;H++)It=R[H],J?U&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,It.width,It.height,Ct,Ft,It.data):e.texImage2D(i.TEXTURE_2D,H,Tt,It.width,It.height,0,Ct,Ft,It.data);A.generateMipmaps=!1}else J?(wt&&e.texStorage2D(i.TEXTURE_2D,dt,Tt,_t.width,_t.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Ct,Ft,_t.data)):e.texImage2D(i.TEXTURE_2D,0,Tt,_t.width,_t.height,0,Ct,Ft,_t.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){J&&wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Tt,R[0].width,R[0].height,_t.depth);for(let H=0,ct=R.length;H<ct;H++)It=R[H],A.format!==Rn?Ct!==null?J?U&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,It.width,It.height,_t.depth,Ct,It.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,H,Tt,It.width,It.height,_t.depth,0,It.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,H,0,0,0,It.width,It.height,_t.depth,Ct,Ft,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,H,Tt,It.width,It.height,_t.depth,0,Ct,Ft,It.data)}else{J&&wt&&e.texStorage2D(i.TEXTURE_2D,dt,Tt,R[0].width,R[0].height);for(let H=0,ct=R.length;H<ct;H++)It=R[H],A.format!==Rn?Ct!==null?J?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,H,0,0,It.width,It.height,Ct,It.data):e.compressedTexImage2D(i.TEXTURE_2D,H,Tt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?U&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,It.width,It.height,Ct,Ft,It.data):e.texImage2D(i.TEXTURE_2D,H,Tt,It.width,It.height,0,Ct,Ft,It.data)}else if(A.isDataArrayTexture)J?(wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Tt,_t.width,_t.height,_t.depth),U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Ct,Ft,_t.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,_t.width,_t.height,_t.depth,0,Ct,Ft,_t.data);else if(A.isData3DTexture)J?(wt&&e.texStorage3D(i.TEXTURE_3D,dt,Tt,_t.width,_t.height,_t.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Ct,Ft,_t.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,_t.width,_t.height,_t.depth,0,Ct,Ft,_t.data);else if(A.isFramebufferTexture){if(wt)if(J)e.texStorage2D(i.TEXTURE_2D,dt,Tt,_t.width,_t.height);else{let H=_t.width,ct=_t.height;for(let Et=0;Et<dt;Et++)e.texImage2D(i.TEXTURE_2D,Et,Tt,H,ct,0,Ct,Ft,null),H>>=1,ct>>=1}}else if(R.length>0&&ce){if(J&&wt){const H=_e(R[0]);e.texStorage2D(i.TEXTURE_2D,dt,Tt,H.width,H.height)}for(let H=0,ct=R.length;H<ct;H++)It=R[H],J?U&&e.texSubImage2D(i.TEXTURE_2D,H,0,0,Ct,Ft,It):e.texImage2D(i.TEXTURE_2D,H,Tt,Ct,Ft,It);A.generateMipmaps=!1}else if(J){if(wt){const H=_e(_t);e.texStorage2D(i.TEXTURE_2D,dt,Tt,H.width,H.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Ft,_t)}else e.texImage2D(i.TEXTURE_2D,0,Tt,Ct,Ft,_t);M(A,ce)&&S(rt),$t.__version=ut.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Lt(C,A,Q){if(A.image.length!==6)return;const rt=ht(C,A),gt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Q);const ut=n.get(gt);if(gt.version!==ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+Q);const $t=Me.getPrimaries(Me.workingColorSpace),Bt=A.colorSpace===oi?null:Me.getPrimaries(A.colorSpace),ot=A.colorSpace===oi||$t===Bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);const Mt=A.isCompressedTexture||A.image[0].isCompressedTexture,yt=A.image[0]&&A.image[0].isDataTexture,_t=[];for(let H=0;H<6;H++)!Mt&&!yt?_t[H]=d(A.image[H],!1,!0,r.maxCubemapSize):_t[H]=yt?A.image[H].image:A.image[H],_t[H]=Gt(A,_t[H]);const ce=_t[0],Ct=h(ce)||o,Ft=s.convert(A.format,A.colorSpace),Tt=s.convert(A.type),It=D(A.internalFormat,Ft,Tt,A.colorSpace),R=o&&A.isVideoTexture!==!0,J=ut.__version===void 0||rt===!0,wt=gt.dataReady;let U=w(A,ce,Ct);$(i.TEXTURE_CUBE_MAP,A,Ct);let dt;if(Mt){R&&J&&e.texStorage2D(i.TEXTURE_CUBE_MAP,U,It,ce.width,ce.height);for(let H=0;H<6;H++){dt=_t[H].mipmaps;for(let ct=0;ct<dt.length;ct++){const Et=dt[ct];A.format!==Rn?Ft!==null?R?wt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ct,0,0,Et.width,Et.height,Ft,Et.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ct,It,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):R?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ct,0,0,Et.width,Et.height,Ft,Tt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ct,It,Et.width,Et.height,0,Ft,Tt,Et.data)}}}else{if(dt=A.mipmaps,R&&J){dt.length>0&&U++;const H=_e(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,U,It,H.width,H.height)}for(let H=0;H<6;H++)if(yt){R?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,_t[H].width,_t[H].height,Ft,Tt,_t[H].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,It,_t[H].width,_t[H].height,0,Ft,Tt,_t[H].data);for(let ct=0;ct<dt.length;ct++){const ee=dt[ct].image[H].image;R?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ct+1,0,0,ee.width,ee.height,Ft,Tt,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ct+1,It,ee.width,ee.height,0,Ft,Tt,ee.data)}}else{R?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,0,0,Ft,Tt,_t[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0,It,Ft,Tt,_t[H]);for(let ct=0;ct<dt.length;ct++){const Et=dt[ct];R?wt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ct+1,0,0,Ft,Tt,Et.image[H]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+H,ct+1,It,Ft,Tt,Et.image[H])}}}M(A,Ct)&&S(i.TEXTURE_CUBE_MAP),ut.__version=gt.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Pt(C,A,Q,rt,gt,ut){const $t=s.convert(Q.format,Q.colorSpace),Bt=s.convert(Q.type),ot=D(Q.internalFormat,$t,Bt,Q.colorSpace);if(!n.get(A).__hasExternalTextures){const yt=Math.max(1,A.width>>ut),_t=Math.max(1,A.height>>ut);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,ut,ot,yt,_t,A.depth,0,$t,Bt,null):e.texImage2D(gt,ut,ot,yt,_t,0,$t,Bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ne(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,gt,n.get(Q).__webglTexture,0,kt(A)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,gt,n.get(Q).__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(C,A,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer&&!A.stencilBuffer){let rt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(Q||ne(A)){const gt=A.depthTexture;gt&&gt.isDepthTexture&&(gt.type===Fn?rt=i.DEPTH_COMPONENT32F:gt.type===ai&&(rt=i.DEPTH_COMPONENT24));const ut=kt(A);ne(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,rt,A.width,A.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,rt,A.width,A.height)}else i.renderbufferStorage(i.RENDERBUFFER,rt,A.width,A.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(A.depthBuffer&&A.stencilBuffer){const rt=kt(A);Q&&ne(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,A.width,A.height):ne(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{const rt=A.textures;for(let gt=0;gt<rt.length;gt++){const ut=rt[gt],$t=s.convert(ut.format,ut.colorSpace),Bt=s.convert(ut.type),ot=D(ut.internalFormat,$t,Bt,ut.colorSpace),Mt=kt(A);Q&&ne(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Mt,ot,A.width,A.height):ne(A)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Mt,ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ot,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function P(C,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(A.depthTexture).__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),at(A.depthTexture,0);const rt=n.get(A.depthTexture).__webglTexture,gt=kt(A);if(A.depthTexture.format===Ii)ne(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(A.depthTexture.format===vr)ne(A)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Ot(C){const A=n.get(C),Q=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!A.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");P(A.__webglFramebuffer,C)}else if(Q){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]=i.createRenderbuffer(),mt(A.__webglDepthbuffer[rt],C,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer=i.createRenderbuffer(),mt(A.__webglDepthbuffer,C,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(C,A,Q){const rt=n.get(C);A!==void 0&&Pt(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Ot(C)}function Te(C){const A=C.texture,Q=n.get(C),rt=n.get(A);C.addEventListener("dispose",W);const gt=C.textures,ut=C.isWebGLCubeRenderTarget===!0,$t=gt.length>1,Bt=h(C)||o;if($t||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=A.version,a.memory.textures++),ut){Q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(o&&A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer[ot]=[];for(let Mt=0;Mt<A.mipmaps.length;Mt++)Q.__webglFramebuffer[ot][Mt]=i.createFramebuffer()}else Q.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(o&&A.mipmaps&&A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ot=0;ot<A.mipmaps.length;ot++)Q.__webglFramebuffer[ot]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if($t)if(r.drawBuffers)for(let ot=0,Mt=gt.length;ot<Mt;ot++){const yt=n.get(gt[ot]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&ne(C)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ot=0;ot<gt.length;ot++){const Mt=gt[ot];Q.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[ot]);const yt=s.convert(Mt.format,Mt.colorSpace),_t=s.convert(Mt.type),ce=D(Mt.internalFormat,yt,_t,Mt.colorSpace,C.isXRRenderTarget===!0),Ct=kt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,Q.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(Q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),$(i.TEXTURE_CUBE_MAP,A,Bt);for(let ot=0;ot<6;ot++)if(o&&A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)Pt(Q.__webglFramebuffer[ot][Mt],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Mt);else Pt(Q.__webglFramebuffer[ot],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);M(A,Bt)&&S(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let ot=0,Mt=gt.length;ot<Mt;ot++){const yt=gt[ot],_t=n.get(yt);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),$(i.TEXTURE_2D,yt,Bt),Pt(Q.__webglFramebuffer,C,yt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),M(yt,Bt)&&S(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?ot=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ot,rt.__webglTexture),$(ot,A,Bt),o&&A.mipmaps&&A.mipmaps.length>0)for(let Mt=0;Mt<A.mipmaps.length;Mt++)Pt(Q.__webglFramebuffer[Mt],C,A,i.COLOR_ATTACHMENT0,ot,Mt);else Pt(Q.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,ot,0);M(A,Bt)&&S(ot),e.unbindTexture()}C.depthBuffer&&Ot(C)}function Ut(C){const A=h(C)||o,Q=C.textures;for(let rt=0,gt=Q.length;rt<gt;rt++){const ut=Q[rt];if(M(ut,A)){const $t=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Bt=n.get(ut).__webglTexture;e.bindTexture($t,Bt),S($t),e.unbindTexture()}}}function qt(C){if(o&&C.samples>0&&ne(C)===!1){const A=C.textures,Q=C.width,rt=C.height;let gt=i.COLOR_BUFFER_BIT;const ut=[],$t=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(C),ot=A.length>1;if(ot)for(let Mt=0;Mt<A.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Mt=0;Mt<A.length;Mt++){ut.push(i.COLOR_ATTACHMENT0+Mt),C.depthBuffer&&ut.push($t);const yt=Bt.__ignoreDepthValues!==void 0?Bt.__ignoreDepthValues:!1;if(yt===!1&&(C.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),ot&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Mt]),yt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[$t]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[$t])),ot){const _t=n.get(A[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_t,0)}i.blitFramebuffer(0,0,Q,rt,0,0,Q,rt,gt,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Mt=0;Mt<A.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Mt]);const yt=n.get(A[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}}function kt(C){return Math.min(r.maxSamples,C.samples)}function ne(C){const A=n.get(C);return o&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function jt(C){const A=a.render.frame;f.get(C)!==A&&(f.set(C,A),C.update())}function Gt(C,A){const Q=C.colorSpace,rt=C.format,gt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===Yo||Q!==pi&&Q!==oi&&(Me.getTransfer(Q)===Se?o===!1?t.has("EXT_sRGB")===!0&&rt===Rn?(C.format=Yo,C.minFilter=Xe,C.generateMipmaps=!1):A=Fl.sRGBToLinear(A):(rt!==Rn||gt!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),A}function _e(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=et,this.resetTextureUnits=F,this.setTexture2D=at,this.setTexture2DArray=tt,this.setTexture3D=nt,this.setTextureCube=K,this.rebindTextures=z,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Ot,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=ne}function Gg(i,t,e){const n=e.isWebGL2;function r(s,a=oi){let o;const c=Me.getTransfer(a);if(s===li)return i.UNSIGNED_BYTE;if(s===wl)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Tl)return i.UNSIGNED_SHORT_5_5_5_1;if(s===vh)return i.BYTE;if(s===Mh)return i.SHORT;if(s===ia)return i.UNSIGNED_SHORT;if(s===bl)return i.INT;if(s===ai)return i.UNSIGNED_INT;if(s===Fn)return i.FLOAT;if(s===Yr)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===Ah)return i.ALPHA;if(s===Rn)return i.RGBA;if(s===yh)return i.LUMINANCE;if(s===Sh)return i.LUMINANCE_ALPHA;if(s===Ii)return i.DEPTH_COMPONENT;if(s===vr)return i.DEPTH_STENCIL;if(s===Yo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===Cl)return i.RED;if(s===Rl)return i.RED_INTEGER;if(s===Eh)return i.RG;if(s===Pl)return i.RG_INTEGER;if(s===Ll)return i.RGBA_INTEGER;if(s===eo||s===no||s===io||s===ro)if(c===Se)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===eo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===no)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===eo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===no)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===io)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===ro)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===ka||s===Ga||s===Ha||s===Va)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===ka)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ga)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Ha)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Va)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Il)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Wa||s===Xa)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(s===Wa)return c===Se?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===Xa)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===qa||s===Ya||s===$a||s===Qa||s===ja||s===Za||s===Ka||s===Ja||s===tc||s===ec||s===nc||s===ic||s===rc||s===sc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(s===qa)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Ya)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===$a)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Qa)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ja)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Za)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ka)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Ja)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===tc)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ec)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===nc)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ic)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===rc)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===sc)return c===Se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===so||s===oc||s===ac)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(s===so)return c===Se?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===oc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ac)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===bh||s===cc||s===lc||s===uc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(s===so)return o.COMPRESSED_RED_RGTC1_EXT;if(s===cc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===lc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===uc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Li?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[s]!==void 0?i[s]:null}return{convert:r}}class Hg extends sn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class pn extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vg={type:"move"};class Io{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const d=e.getJointPose(v,n),h=this._getHandJoint(l,v);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}const u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&p>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new pn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Wg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class qg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const r=new Ke,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}render(t,e){if(this.texture!==null){if(this.mesh===null){const n=e.cameras[0].viewport,r=new di({extensions:{fragDepth:!0},vertexShader:Wg,fragmentShader:Xg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new se(new zs(20,20),r)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}}class Yg extends Di{constructor(t,e){super();const n=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,p=null,m=null,g=null;const v=new qg,d=e.getContextAttributes();let h=null,y=null;const M=[],S=[],D=new Ht;let w=null;const b=new sn;b.layers.enable(1),b.viewport=new Ne;const L=new sn;L.layers.enable(2),L.viewport=new Ne;const W=[b,L],x=new Hg;x.layers.enable(1),x.layers.enable(2);let T=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ht=M[$];return ht===void 0&&(ht=new Io,M[$]=ht),ht.getTargetRaySpace()},this.getControllerGrip=function($){let ht=M[$];return ht===void 0&&(ht=new Io,M[$]=ht),ht.getGripSpace()},this.getHand=function($){let ht=M[$];return ht===void 0&&(ht=new Io,M[$]=ht),ht.getHandSpace()};function it($){const ht=S.indexOf($.inputSource);if(ht===-1)return;const xt=M[ht];xt!==void 0&&(xt.update($.inputSource,$.frame,l||a),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function F(){r.removeEventListener("select",it),r.removeEventListener("selectstart",it),r.removeEventListener("selectend",it),r.removeEventListener("squeeze",it),r.removeEventListener("squeezestart",it),r.removeEventListener("squeezeend",it),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",et);for(let $=0;$<M.length;$++){const ht=S[$];ht!==null&&(S[$]=null,M[$].disconnect(ht))}T=null,Z=null,v.reset(),t.setRenderTarget(h),m=null,p=null,f=null,r=null,y=null,pt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=function($){return tn(this,null,function*(){if(r=$,r!==null){if(h=t.getRenderTarget(),r.addEventListener("select",it),r.addEventListener("selectstart",it),r.addEventListener("selectend",it),r.addEventListener("squeeze",it),r.addEventListener("squeezestart",it),r.addEventListener("squeezeend",it),r.addEventListener("end",F),r.addEventListener("inputsourceschange",et),d.xrCompatible!==!0&&(yield e.makeXRCompatible()),w=t.getPixelRatio(),t.getSize(D),r.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const ht={antialias:r.renderState.layers===void 0?d.antialias:!0,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,ht),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new hi(m.framebufferWidth,m.framebufferHeight,{format:Rn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let ht=null,xt=null,Lt=null;d.depth&&(Lt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=d.stencil?vr:Ii,xt=d.stencil?Li:ai);const Pt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:s};f=new XRWebGLBinding(r,e),p=f.createProjectionLayer(Pt),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),y=new hi(p.textureWidth,p.textureHeight,{format:Rn,type:li,depthTexture:new Yl(p.textureWidth,p.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0});const mt=t.properties.get(y);mt.__ignoreDepthValues=p.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=yield r.requestReferenceSpace(o),pt.setContext(r),pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}})},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function et($){for(let ht=0;ht<$.removed.length;ht++){const xt=$.removed[ht],Lt=S.indexOf(xt);Lt>=0&&(S[Lt]=null,M[Lt].disconnect(xt))}for(let ht=0;ht<$.added.length;ht++){const xt=$.added[ht];let Lt=S.indexOf(xt);if(Lt===-1){for(let mt=0;mt<M.length;mt++)if(mt>=S.length){S.push(xt),Lt=mt;break}else if(S[mt]===null){S[mt]=xt,Lt=mt;break}if(Lt===-1)break}const Pt=M[Lt];Pt&&Pt.connect(xt)}}const Y=new O,at=new O;function tt($,ht,xt){Y.setFromMatrixPosition(ht.matrixWorld),at.setFromMatrixPosition(xt.matrixWorld);const Lt=Y.distanceTo(at),Pt=ht.projectionMatrix.elements,mt=xt.projectionMatrix.elements,P=Pt[14]/(Pt[10]-1),Ot=Pt[14]/(Pt[10]+1),z=(Pt[9]+1)/Pt[5],Te=(Pt[9]-1)/Pt[5],Ut=(Pt[8]-1)/Pt[0],qt=(mt[8]+1)/mt[0],kt=P*Ut,ne=P*qt,jt=Lt/(-Ut+qt),Gt=jt*-Ut;ht.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Gt),$.translateZ(jt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();const _e=P+jt,C=Ot+jt,A=kt-Gt,Q=ne+(Lt-Gt),rt=z*Ot/C*_e,gt=Te*Ot/C*_e;$.projectionMatrix.makePerspective(A,Q,rt,gt,_e,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function nt($,ht){ht===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ht.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;v.texture!==null&&($.near=v.depthNear,$.far=v.depthFar),x.near=L.near=b.near=$.near,x.far=L.far=b.far=$.far,(T!==x.near||Z!==x.far)&&(r.updateRenderState({depthNear:x.near,depthFar:x.far}),T=x.near,Z=x.far,b.near=T,b.far=Z,L.near=T,L.far=Z,b.updateProjectionMatrix(),L.updateProjectionMatrix(),$.updateProjectionMatrix());const ht=$.parent,xt=x.cameras;nt(x,ht);for(let Lt=0;Lt<xt.length;Lt++)nt(xt[Lt],ht);xt.length===2?tt(x,b,L):x.projectionMatrix.copy(b.projectionMatrix),K($,x,ht)};function K($,ht,xt){xt===null?$.matrix.copy(ht.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(ht.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ht.projectionMatrix),$.projectionMatrixInverse.copy(ht.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=$o*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function($){c=$,p!==null&&(p.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null};let lt=null;function vt($,ht){if(u=ht.getViewerPose(l||a),g=ht,u!==null){const xt=u.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let Lt=!1;xt.length!==x.cameras.length&&(x.cameras.length=0,Lt=!0);for(let mt=0;mt<xt.length;mt++){const P=xt[mt];let Ot=null;if(m!==null)Ot=m.getViewport(P);else{const Te=f.getViewSubImage(p,P);Ot=Te.viewport,mt===0&&(t.setRenderTargetTextures(y,Te.colorTexture,p.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(y))}let z=W[mt];z===void 0&&(z=new sn,z.layers.enable(mt),z.viewport=new Ne,W[mt]=z),z.matrix.fromArray(P.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(P.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(Ot.x,Ot.y,Ot.width,Ot.height),mt===0&&(x.matrix.copy(z.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Lt===!0&&x.cameras.push(z)}const Pt=r.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const mt=f.getDepthInformation(xt[0]);mt&&mt.isValid&&mt.texture&&v.init(t,mt,r.renderState)}}for(let xt=0;xt<M.length;xt++){const Lt=S[xt],Pt=M[xt];Lt!==null&&Pt!==void 0&&Pt.update(Lt,ht,l||a)}v.render(t,x),lt&&lt($,ht),ht.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ht}),g=null}const pt=new Xl;pt.setAnimationLoop(vt),this.setAnimationLoop=function($){lt=$},this.dispose=function(){}}}const Ei=new Pn,$g=new Ae;function Qg(i,t){function e(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function n(d,h){h.color.getRGB(d.fogColor.value,Hl(i)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function r(d,h,y,M,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(d,h):h.isMeshToonMaterial?(s(d,h),f(d,h)):h.isMeshPhongMaterial?(s(d,h),u(d,h)):h.isMeshStandardMaterial?(s(d,h),p(d,h),h.isMeshPhysicalMaterial&&m(d,h,S)):h.isMeshMatcapMaterial?(s(d,h),g(d,h)):h.isMeshDepthMaterial?s(d,h):h.isMeshDistanceMaterial?(s(d,h),v(d,h)):h.isMeshNormalMaterial?s(d,h):h.isLineBasicMaterial?(a(d,h),h.isLineDashedMaterial&&o(d,h)):h.isPointsMaterial?c(d,h,y,M):h.isSpriteMaterial?l(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,e(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===Ye&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,e(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===Ye&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,e(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,e(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);const y=t.get(h),M=y.envMap,S=y.envMapRotation;if(M&&(d.envMap.value=M,Ei.copy(S),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),d.envMapRotation.value.setFromMatrix4($g.makeRotationFromEuler(Ei)),d.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap){d.lightMap.value=h.lightMap;const D=i._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=h.lightMapIntensity*D,e(h.lightMap,d.lightMapTransform)}h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,d.aoMapTransform))}function a(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform))}function o(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function c(d,h,y,M){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*y,d.scale.value=M*.5,h.map&&(d.map.value=h.map,e(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function l(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,e(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,e(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function f(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function p(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,d.roughnessMapTransform)),t.get(h).envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function m(d,h,y){d.ior.value=h.ior,h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ye&&d.clearcoatNormalScale.value.negate())),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,h){h.matcap&&(d.matcap.value=h.matcap)}function v(d,h){const y=t.get(h).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function jg(i,t,e,n){let r={},s={},a=[];const o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,M){const S=M.program;n.uniformBlockBinding(y,S)}function l(y,M){let S=r[y.id];S===void 0&&(g(y),S=u(y),r[y.id]=S,y.addEventListener("dispose",d));const D=M.program;n.updateUBOMapping(y,D);const w=t.render.frame;s[y.id]!==w&&(p(y),s[y.id]=w)}function u(y){const M=f();y.__bindingPointIndex=M;const S=i.createBuffer(),D=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,D,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,S),S}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){const M=r[y.id],S=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,b=S.length;w<b;w++){const L=Array.isArray(S[w])?S[w]:[S[w]];for(let W=0,x=L.length;W<x;W++){const T=L[W];if(m(T,w,W,D)===!0){const Z=T.__offset,it=Array.isArray(T.value)?T.value:[T.value];let F=0;for(let et=0;et<it.length;et++){const Y=it[et],at=v(Y);typeof Y=="number"||typeof Y=="boolean"?(T.__data[0]=Y,i.bufferSubData(i.UNIFORM_BUFFER,Z+F,T.__data)):Y.isMatrix3?(T.__data[0]=Y.elements[0],T.__data[1]=Y.elements[1],T.__data[2]=Y.elements[2],T.__data[3]=0,T.__data[4]=Y.elements[3],T.__data[5]=Y.elements[4],T.__data[6]=Y.elements[5],T.__data[7]=0,T.__data[8]=Y.elements[6],T.__data[9]=Y.elements[7],T.__data[10]=Y.elements[8],T.__data[11]=0):(Y.toArray(T.__data,F),F+=at.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,M,S,D){const w=y.value,b=M+"_"+S;if(D[b]===void 0)return typeof w=="number"||typeof w=="boolean"?D[b]=w:D[b]=w.clone(),!0;{const L=D[b];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return D[b]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){const M=y.uniforms;let S=0;const D=16;for(let b=0,L=M.length;b<L;b++){const W=Array.isArray(M[b])?M[b]:[M[b]];for(let x=0,T=W.length;x<T;x++){const Z=W[x],it=Array.isArray(Z.value)?Z.value:[Z.value];for(let F=0,et=it.length;F<et;F++){const Y=it[F],at=v(Y),tt=S%D;tt!==0&&D-tt<at.boundary&&(S+=D-tt),Z.__data=new Float32Array(at.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=S,S+=at.storage}}}const w=S%D;return w>0&&(S+=D-w),y.__size=S,y.__cache={},this}function v(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function d(y){const M=y.target;M.removeEventListener("dispose",d);const S=a.indexOf(M.__bindingPointIndex);a.splice(S,1),i.deleteBuffer(r[M.id]),delete r[M.id],delete s[M.id]}function h(){for(const y in r)i.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:c,update:l,dispose:h}}class Jl{constructor(t={}){const{canvas:e=Bh(),context:n=null,depth:r=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let p;n!==null?p=n.getContextAttributes().alpha:p=a;const m=new Uint32Array(4),g=new Int32Array(4);let v=null,d=null;const h=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=wn,this._useLegacyLights=!1,this.toneMapping=jn,this.toneMappingExposure=1;const M=this;let S=!1,D=0,w=0,b=null,L=-1,W=null;const x=new Ne,T=new Ne;let Z=null;const it=new ae(0);let F=0,et=e.width,Y=e.height,at=1,tt=null,nt=null;const K=new Ne(0,0,et,Y),lt=new Ne(0,0,et,Y);let vt=!1;const pt=new oa;let $=!1,ht=!1,xt=null;const Lt=new Ae,Pt=new Ht,mt=new O,P={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ot(){return b===null?at:1}let z=n;function Te(E,k){for(let X=0;X<E.length;X++){const q=E[X],V=e.getContext(q,k);if(V!==null)return V}return null}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ea}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",dt,!1),z===null){const k=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&k.shift(),z=Te(k,E),z===null)throw Te(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ut,qt,kt,ne,jt,Gt,_e,C,A,Q,rt,gt,ut,$t,Bt,ot,Mt,yt,_t,ce,Ct,Ft,Tt,It;function R(){Ut=new nm(z),qt=new jp(z,Ut,t),Ut.init(qt),Ft=new Gg(z,Ut,qt),kt=new zg(z,Ut,qt),ne=new sm(z),jt=new bg,Gt=new kg(z,Ut,kt,jt,qt,Ft,ne),_e=new Kp(M),C=new em(M),A=new hf(z,qt),Tt=new $p(z,Ut,A,qt),Q=new im(z,A,ne,Tt),rt=new lm(z,Q,A,ne),_t=new cm(z,qt,Gt),ot=new Zp(jt),gt=new Eg(M,_e,C,Ut,qt,Tt,ot),ut=new Qg(M,jt),$t=new Tg,Bt=new Dg(Ut,qt),yt=new Yp(M,_e,C,kt,rt,p,c),Mt=new Bg(M,rt,qt),It=new jg(z,ne,qt,kt),ce=new Qp(z,Ut,ne,qt),Ct=new rm(z,Ut,ne,qt),ne.programs=gt.programs,M.capabilities=qt,M.extensions=Ut,M.properties=jt,M.renderLists=$t,M.shadowMap=Mt,M.state=kt,M.info=ne}R();const J=new Yg(M,z);this.xr=J,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=Ut.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ut.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(E){E!==void 0&&(at=E,this.setSize(et,Y,!1))},this.getSize=function(E){return E.set(et,Y)},this.setSize=function(E,k,X=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}et=E,Y=k,e.width=Math.floor(E*at),e.height=Math.floor(k*at),X===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(et*at,Y*at).floor()},this.setDrawingBufferSize=function(E,k,X){et=E,Y=k,at=X,e.width=Math.floor(E*X),e.height=Math.floor(k*X),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(x)},this.getViewport=function(E){return E.copy(K)},this.setViewport=function(E,k,X,q){E.isVector4?K.set(E.x,E.y,E.z,E.w):K.set(E,k,X,q),kt.viewport(x.copy(K).multiplyScalar(at).round())},this.getScissor=function(E){return E.copy(lt)},this.setScissor=function(E,k,X,q){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,k,X,q),kt.scissor(T.copy(lt).multiplyScalar(at).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(E){kt.setScissorTest(vt=E)},this.setOpaqueSort=function(E){tt=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(E=!0,k=!0,X=!0){let q=0;if(E){let V=!1;if(b!==null){const bt=b.texture.format;V=bt===Ll||bt===Pl||bt===Rl}if(V){const bt=b.texture.type,Dt=bt===li||bt===ai||bt===ia||bt===Li||bt===wl||bt===Tl,zt=yt.getClearColor(),Wt=yt.getClearAlpha(),Kt=zt.r,Zt=zt.g,Jt=zt.b;Dt?(m[0]=Kt,m[1]=Zt,m[2]=Jt,m[3]=Wt,z.clearBufferuiv(z.COLOR,0,m)):(g[0]=Kt,g[1]=Zt,g[2]=Jt,g[3]=Wt,z.clearBufferiv(z.COLOR,0,g))}else q|=z.COLOR_BUFFER_BIT}k&&(q|=z.DEPTH_BUFFER_BIT),X&&(q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),$t.dispose(),Bt.dispose(),jt.dispose(),_e.dispose(),C.dispose(),rt.dispose(),Tt.dispose(),It.dispose(),gt.dispose(),J.dispose(),J.removeEventListener("sessionstart",Ee),J.removeEventListener("sessionend",ue),xt&&(xt.dispose(),xt=null),te.stop()};function wt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const E=ne.autoReset,k=Mt.enabled,X=Mt.autoUpdate,q=Mt.needsUpdate,V=Mt.type;R(),ne.autoReset=E,Mt.enabled=k,Mt.autoUpdate=X,Mt.needsUpdate=q,Mt.type=V}function dt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function H(E){const k=E.target;k.removeEventListener("dispose",H),ct(k)}function ct(E){Et(E),jt.remove(E)}function Et(E){const k=jt.get(E).programs;k!==void 0&&(k.forEach(function(X){gt.releaseProgram(X)}),E.isShaderMaterial&&gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,X,q,V,bt){k===null&&(k=P);const Dt=V.isMesh&&V.matrixWorld.determinant()<0,zt=Qr(E,k,X,q,V);kt.setMaterial(q,Dt);let Wt=X.index,Kt=1;if(q.wireframe===!0){if(Wt=Q.getWireframeAttribute(X),Wt===void 0)return;Kt=2}const Zt=X.drawRange,Jt=X.attributes.position;let be=Zt.start*Kt,ze=(Zt.start+Zt.count)*Kt;bt!==null&&(be=Math.max(be,bt.start*Kt),ze=Math.min(ze,(bt.start+bt.count)*Kt)),Wt!==null?(be=Math.max(be,0),ze=Math.min(ze,Wt.count)):Jt!=null&&(be=Math.max(be,0),ze=Math.min(ze,Jt.count));const Re=ze-be;if(Re<0||Re===1/0)return;Tt.setup(V,q,zt,X,Wt);let Mn,ye=ce;if(Wt!==null&&(Mn=A.get(Wt),ye=Ct,ye.setIndex(Mn)),V.isMesh)q.wireframe===!0?(kt.setLineWidth(q.wireframeLinewidth*Ot()),ye.setMode(z.LINES)):ye.setMode(z.TRIANGLES);else if(V.isLine){let Xt=q.linewidth;Xt===void 0&&(Xt=1),kt.setLineWidth(Xt*Ot()),V.isLineSegments?ye.setMode(z.LINES):V.isLineLoop?ye.setMode(z.LINE_LOOP):ye.setMode(z.LINE_STRIP)}else V.isPoints?ye.setMode(z.POINTS):V.isSprite&&ye.setMode(z.TRIANGLES);if(V.isBatchedMesh)ye.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)ye.renderInstances(be,Re,V.count);else if(X.isInstancedBufferGeometry){const Xt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Kn=Math.min(X.instanceCount,Xt);ye.renderInstances(be,Re,Kn)}else ye.render(be,Re)};function ee(E,k,X){E.transparent===!0&&E.side===on&&E.forceSinglePass===!1?(E.side=Ye,E.needsUpdate=!0,gi(E,k,X),E.side=ui,E.needsUpdate=!0,gi(E,k,X),E.side=on):gi(E,k,X)}this.compile=function(E,k,X=null){X===null&&(X=E),d=Bt.get(X),d.init(),y.push(d),X.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),E!==X&&E.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(d.pushLight(V),V.castShadow&&d.pushShadow(V))}),d.setupLights(M._useLegacyLights);const q=new Set;return E.traverse(function(V){const bt=V.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){const zt=bt[Dt];ee(zt,X,V),q.add(zt)}else ee(bt,X,V),q.add(bt)}),y.pop(),d=null,q},this.compileAsync=function(E,k,X=null){const q=this.compile(E,k,X);return new Promise(V=>{function bt(){if(q.forEach(function(Dt){jt.get(Dt).currentProgram.isReady()&&q.delete(Dt)}),q.size===0){V(E);return}setTimeout(bt,10)}Ut.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let pe=null;function xe(E){pe&&pe(E)}function Ee(){te.stop()}function ue(){te.start()}const te=new Xl;te.setAnimationLoop(xe),typeof self!="undefined"&&te.setContext(self),this.setAnimationLoop=function(E){pe=E,J.setAnimationLoop(E),E===null?te.stop():te.start()},J.addEventListener("sessionstart",Ee),J.addEventListener("sessionend",ue),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(k),k=J.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,k,b),d=Bt.get(E,y.length),d.init(),y.push(d),Lt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),pt.setFromProjectionMatrix(Lt),ht=this.localClippingEnabled,$=ot.init(this.clippingPlanes,ht),v=$t.get(E,h.length),v.init(),h.push(v),Vt(E,k,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(tt,nt),this.info.render.frame++,$===!0&&ot.beginShadows();const X=d.state.shadowsArray;if(Mt.render(X,E,k),$===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset(),(J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1)&&yt.render(v,E),d.setupLights(M._useLegacyLights),k.isArrayCamera){const q=k.cameras;for(let V=0,bt=q.length;V<bt;V++){const Dt=q[V];Ln(v,E,Dt,Dt.viewport)}}else Ln(v,E,k);b!==null&&(Gt.updateMultisampleRenderTarget(b),Gt.updateRenderTargetMipmap(b)),E.isScene===!0&&E.onAfterRender(M,E,k),Tt.resetDefaultState(),L=-1,W=null,y.pop(),y.length>0?d=y[y.length-1]:d=null,h.pop(),h.length>0?v=h[h.length-1]:v=null};function Vt(E,k,X,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||pt.intersectsSprite(E)){q&&mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Lt);const Dt=rt.update(E),zt=E.material;zt.visible&&v.push(E,Dt,zt,X,mt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||pt.intersectsObject(E))){const Dt=rt.update(E),zt=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),mt.copy(E.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),mt.copy(Dt.boundingSphere.center)),mt.applyMatrix4(E.matrixWorld).applyMatrix4(Lt)),Array.isArray(zt)){const Wt=Dt.groups;for(let Kt=0,Zt=Wt.length;Kt<Zt;Kt++){const Jt=Wt[Kt],be=zt[Jt.materialIndex];be&&be.visible&&v.push(E,Dt,be,X,mt.z,Jt)}}else zt.visible&&v.push(E,Dt,zt,X,mt.z,null)}}const bt=E.children;for(let Dt=0,zt=bt.length;Dt<zt;Dt++)Vt(bt[Dt],k,X,q)}function Ln(E,k,X,q){const V=E.opaque,bt=E.transmissive,Dt=E.transparent;d.setupLightsView(X),$===!0&&ot.setGlobalState(M.clippingPlanes,X),bt.length>0&&Zn(V,bt,k,X),q&&kt.viewport(x.copy(q)),V.length>0&&mi(V,k,X),bt.length>0&&mi(bt,k,X),Dt.length>0&&mi(Dt,k,X),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Zn(E,k,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;const bt=qt.isWebGL2;xt===null&&(xt=new hi(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")?Yr:li,minFilter:Pi,samples:bt?4:0})),M.getDrawingBufferSize(Pt),bt?xt.setSize(Pt.x,Pt.y):xt.setSize(Qo(Pt.x),Qo(Pt.y));const Dt=M.getRenderTarget();M.setRenderTarget(xt),M.getClearColor(it),F=M.getClearAlpha(),F<1&&M.setClearColor(16777215,.5),M.clear();const zt=M.toneMapping;M.toneMapping=jn,mi(E,X,q),Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt);let Wt=!1;for(let Kt=0,Zt=k.length;Kt<Zt;Kt++){const Jt=k[Kt],be=Jt.object,ze=Jt.geometry,Re=Jt.material,Mn=Jt.group;if(Re.side===on&&be.layers.test(q.layers)){const ye=Re.side;Re.side=Ye,Re.needsUpdate=!0,Er(be,X,q,ze,Re,Mn),Re.side=ye,Re.needsUpdate=!0,Wt=!0}}Wt===!0&&(Gt.updateMultisampleRenderTarget(xt),Gt.updateRenderTargetMipmap(xt)),M.setRenderTarget(Dt),M.setClearColor(it,F),M.toneMapping=zt}function mi(E,k,X){const q=k.isScene===!0?k.overrideMaterial:null;for(let V=0,bt=E.length;V<bt;V++){const Dt=E[V],zt=Dt.object,Wt=Dt.geometry,Kt=q===null?Dt.material:q,Zt=Dt.group;zt.layers.test(X.layers)&&Er(zt,k,X,Wt,Kt,Zt)}}function Er(E,k,X,q,V,bt){E.onBeforeRender(M,k,X,q,V,bt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(M,k,X,q,E,bt),V.transparent===!0&&V.side===on&&V.forceSinglePass===!1?(V.side=Ye,V.needsUpdate=!0,M.renderBufferDirect(X,k,q,V,E,bt),V.side=ui,V.needsUpdate=!0,M.renderBufferDirect(X,k,q,V,E,bt),V.side=on):M.renderBufferDirect(X,k,q,V,E,bt),E.onAfterRender(M,k,X,q,V,bt)}function gi(E,k,X){k.isScene!==!0&&(k=P);const q=jt.get(E),V=d.state.lights,bt=d.state.shadowsArray,Dt=V.state.version,zt=gt.getParameters(E,V.state,bt,k,X),Wt=gt.getProgramCacheKey(zt);let Kt=q.programs;q.environment=E.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(E.isMeshStandardMaterial?C:_e).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",H),Kt=new Map,q.programs=Kt);let Zt=Kt.get(Wt);if(Zt!==void 0){if(q.currentProgram===Zt&&q.lightsStateVersion===Dt)return Ni(E,zt),Zt}else zt.uniforms=gt.getUniforms(E),E.onBuild(X,zt,M),E.onBeforeCompile(zt,M),Zt=gt.acquireProgram(zt,Wt),Kt.set(Wt,Zt),q.uniforms=zt.uniforms;const Jt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=ot.uniform),Ni(E,zt),q.needsLights=Xs(E),q.lightsStateVersion=Dt,q.needsLights&&(Jt.ambientLightColor.value=V.state.ambient,Jt.lightProbe.value=V.state.probe,Jt.directionalLights.value=V.state.directional,Jt.directionalLightShadows.value=V.state.directionalShadow,Jt.spotLights.value=V.state.spot,Jt.spotLightShadows.value=V.state.spotShadow,Jt.rectAreaLights.value=V.state.rectArea,Jt.ltc_1.value=V.state.rectAreaLTC1,Jt.ltc_2.value=V.state.rectAreaLTC2,Jt.pointLights.value=V.state.point,Jt.pointLightShadows.value=V.state.pointShadow,Jt.hemisphereLights.value=V.state.hemi,Jt.directionalShadowMap.value=V.state.directionalShadowMap,Jt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Jt.spotShadowMap.value=V.state.spotShadowMap,Jt.spotLightMatrix.value=V.state.spotLightMatrix,Jt.spotLightMap.value=V.state.spotLightMap,Jt.pointShadowMap.value=V.state.pointShadowMap,Jt.pointShadowMatrix.value=V.state.pointShadowMatrix),q.currentProgram=Zt,q.uniformsList=null,Zt}function br(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Cs.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Ni(E,k){const X=jt.get(E);X.outputColorSpace=k.outputColorSpace,X.batching=k.batching,X.instancing=k.instancing,X.instancingColor=k.instancingColor,X.instancingMorph=k.instancingMorph,X.skinning=k.skinning,X.morphTargets=k.morphTargets,X.morphNormals=k.morphNormals,X.morphColors=k.morphColors,X.morphTargetsCount=k.morphTargetsCount,X.numClippingPlanes=k.numClippingPlanes,X.numIntersection=k.numClipIntersection,X.vertexAlphas=k.vertexAlphas,X.vertexTangents=k.vertexTangents,X.toneMapping=k.toneMapping}function Qr(E,k,X,q,V){k.isScene!==!0&&(k=P),Gt.resetTextureUnits();const bt=k.fog,Dt=q.isMeshStandardMaterial?k.environment:null,zt=b===null?M.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:pi,Wt=(q.isMeshStandardMaterial?C:_e).get(q.envMap||Dt),Kt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Zt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Jt=!!X.morphAttributes.position,be=!!X.morphAttributes.normal,ze=!!X.morphAttributes.color;let Re=jn;q.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Re=M.toneMapping);const Mn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ye=Mn!==void 0?Mn.length:0,Xt=jt.get(q),Kn=d.state.lights;if($===!0&&(ht===!0||E!==W)){const ke=E===W&&q.id===L;ot.setState(q,E,ke)}let me=!1;q.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==Kn.state.version||Xt.outputColorSpace!==zt||V.isBatchedMesh&&Xt.batching===!1||!V.isBatchedMesh&&Xt.batching===!0||V.isInstancedMesh&&Xt.instancing===!1||!V.isInstancedMesh&&Xt.instancing===!0||V.isSkinnedMesh&&Xt.skinning===!1||!V.isSkinnedMesh&&Xt.skinning===!0||V.isInstancedMesh&&Xt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Xt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Xt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Xt.instancingMorph===!1&&V.morphTexture!==null||Xt.envMap!==Wt||q.fog===!0&&Xt.fog!==bt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ot.numPlanes||Xt.numIntersection!==ot.numIntersection)||Xt.vertexAlphas!==Kt||Xt.vertexTangents!==Zt||Xt.morphTargets!==Jt||Xt.morphNormals!==be||Xt.morphColors!==ze||Xt.toneMapping!==Re||qt.isWebGL2===!0&&Xt.morphTargetsCount!==ye)&&(me=!0):(me=!0,Xt.__version=q.version);let In=Xt.currentProgram;me===!0&&(In=gi(q,k,V));let Fi=!1,_i=!1,wr=!1;const ge=In.getUniforms(),an=Xt.uniforms;if(kt.useProgram(In.program)&&(Fi=!0,_i=!0,wr=!0),q.id!==L&&(L=q.id,_i=!0),Fi||W!==E){ge.setValue(z,"projectionMatrix",E.projectionMatrix),ge.setValue(z,"viewMatrix",E.matrixWorldInverse);const ke=ge.map.cameraPosition;ke!==void 0&&ke.setValue(z,mt.setFromMatrixPosition(E.matrixWorld)),qt.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ge.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,_i=!0,wr=!0)}if(V.isSkinnedMesh){ge.setOptional(z,V,"bindMatrix"),ge.setOptional(z,V,"bindMatrixInverse");const ke=V.skeleton;ke&&(qt.floatVertexTextures?(ke.boneTexture===null&&ke.computeBoneTexture(),ge.setValue(z,"boneTexture",ke.boneTexture,Gt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(ge.setOptional(z,V,"batchingTexture"),ge.setValue(z,"batchingTexture",V._matricesTexture,Gt));const cn=X.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0&&qt.isWebGL2===!0)&&_t.update(V,X,In),(_i||Xt.receiveShadow!==V.receiveShadow)&&(Xt.receiveShadow=V.receiveShadow,ge.setValue(z,"receiveShadow",V.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(an.envMap.value=Wt,an.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),_i&&(ge.setValue(z,"toneMappingExposure",M.toneMappingExposure),Xt.needsLights&&Ws(an,wr),bt&&q.fog===!0&&ut.refreshFogUniforms(an,bt),ut.refreshMaterialUniforms(an,q,at,Y,xt),Cs.upload(z,br(Xt),an,Gt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Cs.upload(z,br(Xt),an,Gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ge.setValue(z,"center",V.center),ge.setValue(z,"modelViewMatrix",V.modelViewMatrix),ge.setValue(z,"normalMatrix",V.normalMatrix),ge.setValue(z,"modelMatrix",V.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const ke=q.uniformsGroups;for(let Tr=0,Oi=ke.length;Tr<Oi;Tr++)if(qt.isWebGL2){const Cr=ke[Tr];It.update(Cr,In),It.bind(Cr,In)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return In}function Ws(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Xs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(E,k,X){jt.get(E.texture).__webglTexture=k,jt.get(E.depthTexture).__webglTexture=X;const q=jt.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){const X=jt.get(E);X.__webglFramebuffer=k,X.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,X=0){b=E,D=k,w=X;let q=!0,V=null,bt=!1,Dt=!1;if(E){const Wt=jt.get(E);Wt.__useDefaultFramebuffer!==void 0?(kt.bindFramebuffer(z.FRAMEBUFFER,null),q=!1):Wt.__webglFramebuffer===void 0?Gt.setupRenderTarget(E):Wt.__hasExternalTextures&&Gt.rebindTextures(E,jt.get(E.texture).__webglTexture,jt.get(E.depthTexture).__webglTexture);const Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(Dt=!0);const Zt=jt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Zt[k])?V=Zt[k][X]:V=Zt[k],bt=!0):qt.isWebGL2&&E.samples>0&&Gt.useMultisampledRTT(E)===!1?V=jt.get(E).__webglMultisampledFramebuffer:Array.isArray(Zt)?V=Zt[X]:V=Zt,x.copy(E.viewport),T.copy(E.scissor),Z=E.scissorTest}else x.copy(K).multiplyScalar(at).floor(),T.copy(lt).multiplyScalar(at).floor(),Z=vt;if(kt.bindFramebuffer(z.FRAMEBUFFER,V)&&qt.drawBuffers&&q&&kt.drawBuffers(E,V),kt.viewport(x),kt.scissor(T),kt.setScissorTest(Z),bt){const Wt=jt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Wt.__webglTexture,X)}else if(Dt){const Wt=jt.get(E.texture),Kt=k||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.__webglTexture,X||0,Kt)}L=-1},this.readRenderTargetPixels=function(E,k,X,q,V,bt,Dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=jt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(zt=zt[Dt]),zt){kt.bindFramebuffer(z.FRAMEBUFFER,zt);try{const Wt=E.texture,Kt=Wt.format,Zt=Wt.type;if(Kt!==Rn&&Ft.convert(Kt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Jt=Zt===Yr&&(Ut.has("EXT_color_buffer_half_float")||qt.isWebGL2&&Ut.has("EXT_color_buffer_float"));if(Zt!==li&&Ft.convert(Zt)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Zt===Fn&&(qt.isWebGL2||Ut.has("OES_texture_float")||Ut.has("WEBGL_color_buffer_float")))&&!Jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&X>=0&&X<=E.height-V&&z.readPixels(k,X,q,V,Ft.convert(Kt),Ft.convert(Zt),bt)}finally{const Wt=b!==null?jt.get(b).__webglFramebuffer:null;kt.bindFramebuffer(z.FRAMEBUFFER,Wt)}}},this.copyFramebufferToTexture=function(E,k,X=0){const q=Math.pow(2,-X),V=Math.floor(k.image.width*q),bt=Math.floor(k.image.height*q);Gt.setTexture2D(k,0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,E.x,E.y,V,bt),kt.unbindTexture()},this.copyTextureToTexture=function(E,k,X,q=0){const V=k.image.width,bt=k.image.height,Dt=Ft.convert(X.format),zt=Ft.convert(X.type);Gt.setTexture2D(X,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,X.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,X.unpackAlignment),k.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,q,E.x,E.y,V,bt,Dt,zt,k.image.data):k.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,q,E.x,E.y,k.mipmaps[0].width,k.mipmaps[0].height,Dt,k.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,q,E.x,E.y,Dt,zt,k.image),q===0&&X.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),kt.unbindTexture()},this.copyTextureToTexture3D=function(E,k,X,q,V=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const bt=Math.round(E.max.x-E.min.x),Dt=Math.round(E.max.y-E.min.y),zt=E.max.z-E.min.z+1,Wt=Ft.convert(q.format),Kt=Ft.convert(q.type);let Zt;if(q.isData3DTexture)Gt.setTexture3D(q,0),Zt=z.TEXTURE_3D;else if(q.isDataArrayTexture||q.isCompressedArrayTexture)Gt.setTexture2DArray(q,0),Zt=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);const Jt=z.getParameter(z.UNPACK_ROW_LENGTH),be=z.getParameter(z.UNPACK_IMAGE_HEIGHT),ze=z.getParameter(z.UNPACK_SKIP_PIXELS),Re=z.getParameter(z.UNPACK_SKIP_ROWS),Mn=z.getParameter(z.UNPACK_SKIP_IMAGES),ye=X.isCompressedTexture?X.mipmaps[V]:X.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,ye.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,E.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,E.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,E.min.z),X.isDataTexture||X.isData3DTexture?z.texSubImage3D(Zt,V,k.x,k.y,k.z,bt,Dt,zt,Wt,Kt,ye.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Zt,V,k.x,k.y,k.z,bt,Dt,zt,Wt,ye.data):z.texSubImage3D(Zt,V,k.x,k.y,k.z,bt,Dt,zt,Wt,Kt,ye),z.pixelStorei(z.UNPACK_ROW_LENGTH,Jt),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,be),z.pixelStorei(z.UNPACK_SKIP_PIXELS,ze),z.pixelStorei(z.UNPACK_SKIP_ROWS,Re),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Mn),V===0&&q.generateMipmaps&&z.generateMipmap(Zt),kt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?Gt.setTextureCube(E,0):E.isData3DTexture?Gt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Gt.setTexture2DArray(E,0):Gt.setTexture2D(E,0),kt.unbindTexture()},this.resetState=function(){D=0,w=0,b=null,kt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ra?"display-p3":"srgb",e.unpackColorSpace=Me.workingColorSpace===Os?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class Zg extends Jl{}Zg.prototype.isWebGL1Renderer=!0;class ca{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=n}clone(){return new ca(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Kg extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Jg extends Ke{constructor(t=null,e=1,n=1,r,s,a,o,c,l=Be,u=Be,f,p){super(null,a,o,c,l,u,r,s,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class el extends mn{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const cr=new Ae,nl=new Ae,ys=[],il=new Ui,t0=new Ae,Br=new se,zr=new Ar;class e0 extends se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new el(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,t0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),il.copy(t.boundingBox).applyMatrix4(cr),this.boundingBox.union(il)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cr),zr.copy(t.boundingSphere).applyMatrix4(cr),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,a=t*s+1;for(let o=0;o<n.length;o++)n[o]=r[a+o]}raycast(t,e){const n=this.matrixWorld,r=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,cr),nl.multiplyMatrices(n,cr),Br.matrixWorld=nl,Br.raycast(t,ys);for(let a=0,o=ys.length;a<o;a++){const c=ys[a];c.instanceId=s,c.object=this,e.push(c)}ys.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new el(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jg(new Float32Array(r*this.count),r,this.count,Cl,Fn));const s=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*t;s[c]=o,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}class tu extends yr{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const rl=new O,sl=new O,ol=new Ae,Do=new Bs,Ss=new Ar;class n0 extends Le{constructor(t=new $e,e=new tu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)rl.fromBufferAttribute(e,r-1),sl.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=rl.distanceTo(sl);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ss.copy(n.boundingSphere),Ss.applyMatrix4(r),Ss.radius+=s,t.ray.intersectsSphere(Ss)===!1)return;ol.copy(r).invert(),Do.copy(t.ray).applyMatrix4(ol);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new O,u=new O,f=new O,p=new O,m=this.isLineSegments?2:1,g=n.index,d=n.attributes.position;if(g!==null){const h=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let M=h,S=y-1;M<S;M+=m){const D=g.getX(M),w=g.getX(M+1);if(l.fromBufferAttribute(d,D),u.fromBufferAttribute(d,w),Do.distanceSqToSegment(l,u,p,f)>c)continue;p.applyMatrix4(this.matrixWorld);const L=t.ray.origin.distanceTo(p);L<t.near||L>t.far||e.push({distance:L,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{const h=Math.max(0,a.start),y=Math.min(d.count,a.start+a.count);for(let M=h,S=y-1;M<S;M+=m){if(l.fromBufferAttribute(d,M),u.fromBufferAttribute(d,M+1),Do.distanceSqToSegment(l,u,p,f)>c)continue;p.applyMatrix4(this.matrixWorld);const w=t.ray.origin.distanceTo(p);w<t.near||w>t.far||e.push({distance:w,point:f.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}const al=new O,cl=new O;class i0 extends n0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)al.fromBufferAttribute(e,r),cl.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+al.distanceTo(cl);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ri extends $e{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);const s=[],a=[],o=[],c=[],l=new O,u=new Ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){const m=n+f/e*r;l.x=t*Math.cos(m),l.y=t*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[p]/t+1)/2,u.y=(a[p+1]/t+1)/2,c.push(u.x,u.y)}for(let f=1;f<=e;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class dn extends $e{constructor(t=1,e=1,n=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],p=[],m=[];let g=0;const v=[],d=n/2;let h=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new ve(f,3)),this.setAttribute("normal",new ve(p,3)),this.setAttribute("uv",new ve(m,2));function y(){const S=new O,D=new O;let w=0;const b=(e-t)/n;for(let L=0;L<=s;L++){const W=[],x=L/s,T=x*(e-t)+t;for(let Z=0;Z<=r;Z++){const it=Z/r,F=it*c+o,et=Math.sin(F),Y=Math.cos(F);D.x=T*et,D.y=-x*n+d,D.z=T*Y,f.push(D.x,D.y,D.z),S.set(et,b,Y).normalize(),p.push(S.x,S.y,S.z),m.push(it,1-x),W.push(g++)}v.push(W)}for(let L=0;L<r;L++)for(let W=0;W<s;W++){const x=v[W][L],T=v[W+1][L],Z=v[W+1][L+1],it=v[W][L+1];u.push(x,T,it),u.push(T,Z,it),w+=6}l.addGroup(h,w,0),h+=w}function M(S){const D=g,w=new Ht,b=new O;let L=0;const W=S===!0?t:e,x=S===!0?1:-1;for(let Z=1;Z<=r;Z++)f.push(0,d*x,0),p.push(0,x,0),m.push(.5,.5),g++;const T=g;for(let Z=0;Z<=r;Z++){const F=Z/r*c+o,et=Math.cos(F),Y=Math.sin(F);b.x=W*Y,b.y=d*x,b.z=W*et,f.push(b.x,b.y,b.z),p.push(0,x,0),w.x=et*.5+.5,w.y=Y*.5*x+.5,m.push(w.x,w.y),g++}for(let Z=0;Z<r;Z++){const it=D+Z,F=T+Z;S===!0?u.push(F,F+1,it):u.push(F+1,F,it),L+=3}l.addGroup(h,L,S===!0?1:2),h+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class la extends dn{constructor(t=1,e=1,n=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,t,e,n,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(t){return new la(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ua extends $e{constructor(t=[],e=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:r};const s=[],a=[];o(r),l(n),u(),this.setAttribute("position",new ve(s,3)),this.setAttribute("normal",new ve(s.slice(),3)),this.setAttribute("uv",new ve(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const M=new O,S=new O,D=new O;for(let w=0;w<e.length;w+=3)m(e[w+0],M),m(e[w+1],S),m(e[w+2],D),c(M,S,D,y)}function c(y,M,S,D){const w=D+1,b=[];for(let L=0;L<=w;L++){b[L]=[];const W=y.clone().lerp(S,L/w),x=M.clone().lerp(S,L/w),T=w-L;for(let Z=0;Z<=T;Z++)Z===0&&L===w?b[L][Z]=W:b[L][Z]=W.clone().lerp(x,Z/T)}for(let L=0;L<w;L++)for(let W=0;W<2*(w-L)-1;W++){const x=Math.floor(W/2);W%2===0?(p(b[L][x+1]),p(b[L+1][x]),p(b[L][x])):(p(b[L][x+1]),p(b[L+1][x+1]),p(b[L+1][x]))}}function l(y){const M=new O;for(let S=0;S<s.length;S+=3)M.x=s[S+0],M.y=s[S+1],M.z=s[S+2],M.normalize().multiplyScalar(y),s[S+0]=M.x,s[S+1]=M.y,s[S+2]=M.z}function u(){const y=new O;for(let M=0;M<s.length;M+=3){y.x=s[M+0],y.y=s[M+1],y.z=s[M+2];const S=d(y)/2/Math.PI+.5,D=h(y)/Math.PI+.5;a.push(S,1-D)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){const M=a[y+0],S=a[y+2],D=a[y+4],w=Math.max(M,S,D),b=Math.min(M,S,D);w>.9&&b<.1&&(M<.2&&(a[y+0]+=1),S<.2&&(a[y+2]+=1),D<.2&&(a[y+4]+=1))}}function p(y){s.push(y.x,y.y,y.z)}function m(y,M){const S=y*3;M.x=t[S+0],M.y=t[S+1],M.z=t[S+2]}function g(){const y=new O,M=new O,S=new O,D=new O,w=new Ht,b=new Ht,L=new Ht;for(let W=0,x=0;W<s.length;W+=9,x+=6){y.set(s[W+0],s[W+1],s[W+2]),M.set(s[W+3],s[W+4],s[W+5]),S.set(s[W+6],s[W+7],s[W+8]),w.set(a[x+0],a[x+1]),b.set(a[x+2],a[x+3]),L.set(a[x+4],a[x+5]),D.copy(y).add(M).add(S).divideScalar(3);const T=d(D);v(w,x+0,y,T),v(b,x+2,M,T),v(L,x+4,S,T)}}function v(y,M,S,D){D<0&&y.x===1&&(a[M]=y.x-1),S.x===0&&S.z===0&&(a[M]=D/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.vertices,t.indices,t.radius,t.details)}}class ha extends ua{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ha(t.radius,t.detail)}}class qr extends $e{constructor(t=.5,e=1,n=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);const o=[],c=[],l=[],u=[];let f=t;const p=(e-t)/r,m=new O,g=new Ht;for(let v=0;v<=r;v++){for(let d=0;d<=n;d++){const h=s+d/n*a;m.x=f*Math.cos(h),m.y=f*Math.sin(h),c.push(m.x,m.y,m.z),l.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}f+=p}for(let v=0;v<r;v++){const d=v*(n+1);for(let h=0;h<n;h++){const y=h+d,M=y,S=y+n+1,D=y+n+2,w=y+1;o.push(M,S,w),o.push(S,D,w)}}this.setIndex(o),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(l,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class dr extends $e{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],f=new O,p=new O,m=[],g=[],v=[],d=[];for(let h=0;h<=n;h++){const y=[],M=h/n;let S=0;h===0&&a===0?S=.5/e:h===n&&c===Math.PI&&(S=-.5/e);for(let D=0;D<=e;D++){const w=D/e;f.x=-t*Math.cos(r+w*s)*Math.sin(a+M*o),f.y=t*Math.cos(a+M*o),f.z=t*Math.sin(r+w*s)*Math.sin(a+M*o),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),d.push(w+S,1-M),y.push(l++)}u.push(y)}for(let h=0;h<n;h++)for(let y=0;y<e;y++){const M=u[h][y+1],S=u[h][y],D=u[h+1][y],w=u[h+1][y+1];(h!==0||a>0)&&m.push(M,S,w),(h!==n-1||c<Math.PI)&&m.push(S,D,w)}this.setIndex(m),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(v,3)),this.setAttribute("uv",new ve(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class pr extends $e{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);const a=[],o=[],c=[],l=[],u=new O,f=new O,p=new O;for(let m=0;m<=n;m++)for(let g=0;g<=r;g++){const v=g/r*s,d=m/n*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(v),f.y=(t+e*Math.cos(d))*Math.sin(v),f.z=e*Math.sin(d),o.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),p.subVectors(f,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=r;g++){const v=(r+1)*m+g-1,d=(r+1)*(m-1)+g-1,h=(r+1)*(m-1)+g,y=(r+1)*m+g;a.push(v,d,y),a.push(d,h,y)}this.setIndex(a),this.setAttribute("position",new ve(o,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pr(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ce extends yr{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dl,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=na,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class eu extends Le{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}}class r0 extends eu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Uo=new Ae,ll=new O,ul=new O;class s0{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oa,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Ne(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ll.setFromMatrixPosition(t.matrixWorld),e.position.copy(ll),ul.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ul),e.updateMatrixWorld(),Uo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Uo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class o0 extends s0{constructor(){super(new ql(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hl extends eu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new o0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const fl=new Ae;class a0{constructor(t,e,n=0,r=1/0){this.ray=new Bs(t,e),this.near=n,this.far=r,this.camera=null,this.layers=new sa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return fl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fl),this}intersectObject(t,e=!0,n=[]){return Zo(t,this,n,e),n.sort(dl),n}intersectObjects(t,e=!0,n=[]){for(let r=0,s=t.length;r<s;r++)Zo(t[r],this,n,e);return n.sort(dl),n}}function dl(i,t){return i.distance-t.distance}function Zo(i,t,e,n){if(i.layers.test(t.layers)&&i.raycast(t,e),n===!0){const r=i.children;for(let s=0,a=r.length;s<a;s++)Zo(r[s],t,e,!0)}}class pl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ze(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class c0 extends i0{constructor(t=10,e=10,n=4473924,r=8947848){n=new ae(n),r=new ae(r);const s=e/2,a=t/e,o=t/2,c=[],l=[];for(let p=0,m=0,g=-o;p<=e;p++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const v=p===s?n:r;v.toArray(l,m),m+=3,v.toArray(l,m),m+=3,v.toArray(l,m),m+=3,v.toArray(l,m),m+=3}const u=new $e;u.setAttribute("position",new ve(c,3)),u.setAttribute("color",new ve(l,3));const f=new tu({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ea}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ea);const ml={type:"change"},No={type:"start"},gl={type:"end"},Es=new Bs,_l=new $n,l0=Math.cos(70*Oh.DEG2RAD);class u0 extends Di{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:si.ROTATE,TWO:si.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(R){R.addEventListener("keydown",Bt),this._domElementKeyEvents=R},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Bt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(ml),n.update(),s=r.NONE},this.update=(function(){const R=new O,J=new fi().setFromUnitVectors(t.up,new O(0,1,0)),wt=J.clone().invert(),U=new O,dt=new fi,H=new O,ct=2*Math.PI;return function(ee=null){const pe=n.object.position;R.copy(pe).sub(n.target),R.applyQuaternion(J),o.setFromVector3(R),n.autoRotate&&s===r.NONE&&Z(x(ee)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let xe=n.minAzimuthAngle,Ee=n.maxAzimuthAngle;isFinite(xe)&&isFinite(Ee)&&(xe<-Math.PI?xe+=ct:xe>Math.PI&&(xe-=ct),Ee<-Math.PI?Ee+=ct:Ee>Math.PI&&(Ee-=ct),xe<=Ee?o.theta=Math.max(xe,Math.min(Ee,o.theta)):o.theta=o.theta>(xe+Ee)/2?Math.max(xe,o.theta):Math.min(Ee,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(u,n.dampingFactor):n.target.add(u),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor);let ue=!1;if(n.zoomToCursor&&w||n.object.isOrthographicCamera)o.radius=K(o.radius);else{const te=o.radius;o.radius=K(o.radius*l),ue=te!=o.radius}if(R.setFromSpherical(o),R.applyQuaternion(wt),pe.copy(n.target).add(R),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,u.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),u.set(0,0,0)),n.zoomToCursor&&w){let te=null;if(n.object.isPerspectiveCamera){const Vt=R.length();te=K(Vt*l);const Ln=Vt-te;n.object.position.addScaledVector(S,Ln),n.object.updateMatrixWorld(),ue=!!Ln}else if(n.object.isOrthographicCamera){const Vt=new O(D.x,D.y,0);Vt.unproject(n.object);const Ln=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),ue=Ln!==n.object.zoom;const Zn=new O(D.x,D.y,0);Zn.unproject(n.object),n.object.position.sub(Zn).add(Vt),n.object.updateMatrixWorld(),te=R.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;te!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(te).add(n.object.position):(Es.origin.copy(n.object.position),Es.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(Es.direction))<l0?t.lookAt(n.target):(_l.setFromNormalAndCoplanarPoint(n.object.up,n.target),Es.intersectPlane(_l,n.target))))}else if(n.object.isOrthographicCamera){const te=n.object.zoom;n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),te!==n.object.zoom&&(n.object.updateProjectionMatrix(),ue=!0)}return l=1,w=!1,ue||U.distanceToSquared(n.object.position)>a||8*(1-dt.dot(n.object.quaternion))>a||H.distanceToSquared(n.target)>a?(n.dispatchEvent(ml),U.copy(n.object.position),dt.copy(n.object.quaternion),H.copy(n.target),!0):!1}})(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",yt),n.domElement.removeEventListener("pointerdown",Gt),n.domElement.removeEventListener("pointercancel",C),n.domElement.removeEventListener("wheel",rt),n.domElement.removeEventListener("pointermove",_e),n.domElement.removeEventListener("pointerup",C),n.domElement.getRootNode().removeEventListener("keydown",ut,{capture:!0}),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",Bt),n._domElementKeyEvents=null)};const n=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=r.NONE;const a=1e-6,o=new pl,c=new pl;let l=1;const u=new O,f=new Ht,p=new Ht,m=new Ht,g=new Ht,v=new Ht,d=new Ht,h=new Ht,y=new Ht,M=new Ht,S=new O,D=new Ht;let w=!1;const b=[],L={};let W=!1;function x(R){return R!==null?2*Math.PI/60*n.autoRotateSpeed*R:2*Math.PI/60/60*n.autoRotateSpeed}function T(R){const J=Math.abs(R*.01);return Math.pow(.95,n.zoomSpeed*J)}function Z(R){c.theta-=R}function it(R){c.phi-=R}const F=(function(){const R=new O;return function(wt,U){R.setFromMatrixColumn(U,0),R.multiplyScalar(-wt),u.add(R)}})(),et=(function(){const R=new O;return function(wt,U){n.screenSpacePanning===!0?R.setFromMatrixColumn(U,1):(R.setFromMatrixColumn(U,0),R.crossVectors(n.object.up,R)),R.multiplyScalar(wt),u.add(R)}})(),Y=(function(){const R=new O;return function(wt,U){const dt=n.domElement;if(n.object.isPerspectiveCamera){const H=n.object.position;R.copy(H).sub(n.target);let ct=R.length();ct*=Math.tan(n.object.fov/2*Math.PI/180),F(2*wt*ct/dt.clientHeight,n.object.matrix),et(2*U*ct/dt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(F(wt*(n.object.right-n.object.left)/n.object.zoom/dt.clientWidth,n.object.matrix),et(U*(n.object.top-n.object.bottom)/n.object.zoom/dt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}})();function at(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function tt(R){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=R:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function nt(R,J){if(!n.zoomToCursor)return;w=!0;const wt=n.domElement.getBoundingClientRect(),U=R-wt.left,dt=J-wt.top,H=wt.width,ct=wt.height;D.x=U/H*2-1,D.y=-(dt/ct)*2+1,S.set(D.x,D.y,1).unproject(n.object).sub(n.object.position).normalize()}function K(R){return Math.max(n.minDistance,Math.min(n.maxDistance,R))}function lt(R){f.set(R.clientX,R.clientY)}function vt(R){nt(R.clientX,R.clientX),h.set(R.clientX,R.clientY)}function pt(R){g.set(R.clientX,R.clientY)}function $(R){p.set(R.clientX,R.clientY),m.subVectors(p,f).multiplyScalar(n.rotateSpeed);const J=n.domElement;Z(2*Math.PI*m.x/J.clientHeight),it(2*Math.PI*m.y/J.clientHeight),f.copy(p),n.update()}function ht(R){y.set(R.clientX,R.clientY),M.subVectors(y,h),M.y>0?at(T(M.y)):M.y<0&&tt(T(M.y)),h.copy(y),n.update()}function xt(R){v.set(R.clientX,R.clientY),d.subVectors(v,g).multiplyScalar(n.panSpeed),Y(d.x,d.y),g.copy(v),n.update()}function Lt(R){nt(R.clientX,R.clientY),R.deltaY<0?tt(T(R.deltaY)):R.deltaY>0&&at(T(R.deltaY)),n.update()}function Pt(R){let J=!1;switch(R.code){case n.keys.UP:R.ctrlKey||R.metaKey||R.shiftKey?it(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Y(0,n.keyPanSpeed),J=!0;break;case n.keys.BOTTOM:R.ctrlKey||R.metaKey||R.shiftKey?it(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Y(0,-n.keyPanSpeed),J=!0;break;case n.keys.LEFT:R.ctrlKey||R.metaKey||R.shiftKey?Z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Y(n.keyPanSpeed,0),J=!0;break;case n.keys.RIGHT:R.ctrlKey||R.metaKey||R.shiftKey?Z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):Y(-n.keyPanSpeed,0),J=!0;break}J&&(R.preventDefault(),n.update())}function mt(R){if(b.length===1)f.set(R.pageX,R.pageY);else{const J=Tt(R),wt=.5*(R.pageX+J.x),U=.5*(R.pageY+J.y);f.set(wt,U)}}function P(R){if(b.length===1)g.set(R.pageX,R.pageY);else{const J=Tt(R),wt=.5*(R.pageX+J.x),U=.5*(R.pageY+J.y);g.set(wt,U)}}function Ot(R){const J=Tt(R),wt=R.pageX-J.x,U=R.pageY-J.y,dt=Math.sqrt(wt*wt+U*U);h.set(0,dt)}function z(R){n.enableZoom&&Ot(R),n.enablePan&&P(R)}function Te(R){n.enableZoom&&Ot(R),n.enableRotate&&mt(R)}function Ut(R){if(b.length==1)p.set(R.pageX,R.pageY);else{const wt=Tt(R),U=.5*(R.pageX+wt.x),dt=.5*(R.pageY+wt.y);p.set(U,dt)}m.subVectors(p,f).multiplyScalar(n.rotateSpeed);const J=n.domElement;Z(2*Math.PI*m.x/J.clientHeight),it(2*Math.PI*m.y/J.clientHeight),f.copy(p)}function qt(R){if(b.length===1)v.set(R.pageX,R.pageY);else{const J=Tt(R),wt=.5*(R.pageX+J.x),U=.5*(R.pageY+J.y);v.set(wt,U)}d.subVectors(v,g).multiplyScalar(n.panSpeed),Y(d.x,d.y),g.copy(v)}function kt(R){const J=Tt(R),wt=R.pageX-J.x,U=R.pageY-J.y,dt=Math.sqrt(wt*wt+U*U);y.set(0,dt),M.set(0,Math.pow(y.y/h.y,n.zoomSpeed)),at(M.y),h.copy(y);const H=(R.pageX+J.x)*.5,ct=(R.pageY+J.y)*.5;nt(H,ct)}function ne(R){n.enableZoom&&kt(R),n.enablePan&&qt(R)}function jt(R){n.enableZoom&&kt(R),n.enableRotate&&Ut(R)}function Gt(R){n.enabled!==!1&&(b.length===0&&(n.domElement.setPointerCapture(R.pointerId),n.domElement.addEventListener("pointermove",_e),n.domElement.addEventListener("pointerup",C)),!Ct(R)&&(_t(R),R.pointerType==="touch"?ot(R):A(R)))}function _e(R){n.enabled!==!1&&(R.pointerType==="touch"?Mt(R):Q(R))}function C(R){switch(ce(R),b.length){case 0:n.domElement.releasePointerCapture(R.pointerId),n.domElement.removeEventListener("pointermove",_e),n.domElement.removeEventListener("pointerup",C),n.dispatchEvent(gl),s=r.NONE;break;case 1:const J=b[0],wt=L[J];ot({pointerId:J,pageX:wt.x,pageY:wt.y});break}}function A(R){let J;switch(R.button){case 0:J=n.mouseButtons.LEFT;break;case 1:J=n.mouseButtons.MIDDLE;break;case 2:J=n.mouseButtons.RIGHT;break;default:J=-1}switch(J){case Xi.DOLLY:if(n.enableZoom===!1)return;vt(R),s=r.DOLLY;break;case Xi.ROTATE:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enablePan===!1)return;pt(R),s=r.PAN}else{if(n.enableRotate===!1)return;lt(R),s=r.ROTATE}break;case Xi.PAN:if(R.ctrlKey||R.metaKey||R.shiftKey){if(n.enableRotate===!1)return;lt(R),s=r.ROTATE}else{if(n.enablePan===!1)return;pt(R),s=r.PAN}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(No)}function Q(R){switch(s){case r.ROTATE:if(n.enableRotate===!1)return;$(R);break;case r.DOLLY:if(n.enableZoom===!1)return;ht(R);break;case r.PAN:if(n.enablePan===!1)return;xt(R);break}}function rt(R){n.enabled===!1||n.enableZoom===!1||s!==r.NONE||(R.preventDefault(),n.dispatchEvent(No),Lt(gt(R)),n.dispatchEvent(gl))}function gt(R){const J=R.deltaMode,wt={clientX:R.clientX,clientY:R.clientY,deltaY:R.deltaY};switch(J){case 1:wt.deltaY*=16;break;case 2:wt.deltaY*=100;break}return R.ctrlKey&&!W&&(wt.deltaY*=10),wt}function ut(R){R.key==="Control"&&(W=!0,n.domElement.getRootNode().addEventListener("keyup",$t,{passive:!0,capture:!0}))}function $t(R){R.key==="Control"&&(W=!1,n.domElement.getRootNode().removeEventListener("keyup",$t,{passive:!0,capture:!0}))}function Bt(R){n.enabled===!1||n.enablePan===!1||Pt(R)}function ot(R){switch(Ft(R),b.length){case 1:switch(n.touches.ONE){case si.ROTATE:if(n.enableRotate===!1)return;mt(R),s=r.TOUCH_ROTATE;break;case si.PAN:if(n.enablePan===!1)return;P(R),s=r.TOUCH_PAN;break;default:s=r.NONE}break;case 2:switch(n.touches.TWO){case si.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;z(R),s=r.TOUCH_DOLLY_PAN;break;case si.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Te(R),s=r.TOUCH_DOLLY_ROTATE;break;default:s=r.NONE}break;default:s=r.NONE}s!==r.NONE&&n.dispatchEvent(No)}function Mt(R){switch(Ft(R),s){case r.TOUCH_ROTATE:if(n.enableRotate===!1)return;Ut(R),n.update();break;case r.TOUCH_PAN:if(n.enablePan===!1)return;qt(R),n.update();break;case r.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ne(R),n.update();break;case r.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;jt(R),n.update();break;default:s=r.NONE}}function yt(R){n.enabled!==!1&&R.preventDefault()}function _t(R){b.push(R.pointerId)}function ce(R){delete L[R.pointerId];for(let J=0;J<b.length;J++)if(b[J]==R.pointerId){b.splice(J,1);return}}function Ct(R){for(let J=0;J<b.length;J++)if(b[J]==R.pointerId)return!0;return!1}function Ft(R){let J=L[R.pointerId];J===void 0&&(J=new Ht,L[R.pointerId]=J),J.set(R.pageX,R.pageY)}function Tt(R){const J=R.pointerId===b[0]?b[1]:b[0];return L[J]}n.domElement.addEventListener("contextmenu",yt),n.domElement.addEventListener("pointerdown",Gt),n.domElement.addEventListener("pointercancel",C),n.domElement.addEventListener("wheel",rt,{passive:!1}),n.domElement.getRootNode().addEventListener("keydown",ut,{passive:!0,capture:!0}),this.update()}}const kr=new O;function vn(i,t,e,n,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;kr.copy(t),kr[n]=0,kr.normalize();const l=.5*a/(a+o),u=1-kr.angleTo(i)/c;return Math.sign(kr[e])===1?u*l:o/(a+o)+l+l*(1-u)}class Dn extends rn{constructor(t=1,e=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,e/2,n/2,s),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new O,c=new O,l=new O(t,e,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,m=u.length/6,g=new O,v=.5/r;for(let d=0,h=0;d<u.length;d+=3,h+=2)switch(o.fromArray(u,d),c.copy(o),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[d+0]=l.x*Math.sign(o.x)+c.x*s,u[d+1]=l.y*Math.sign(o.y)+c.y*s,u[d+2]=l.z*Math.sign(o.z)+c.z*s,f[d+0]=c.x,f[d+1]=c.y,f[d+2]=c.z,Math.floor(d/m)){case 0:g.set(1,0,0),p[h+0]=vn(g,c,"z","y",s,n),p[h+1]=1-vn(g,c,"y","z",s,e);break;case 1:g.set(-1,0,0),p[h+0]=1-vn(g,c,"z","y",s,n),p[h+1]=1-vn(g,c,"y","z",s,e);break;case 2:g.set(0,1,0),p[h+0]=1-vn(g,c,"x","z",s,t),p[h+1]=vn(g,c,"z","x",s,n);break;case 3:g.set(0,-1,0),p[h+0]=1-vn(g,c,"x","z",s,t),p[h+1]=1-vn(g,c,"z","x",s,n);break;case 4:g.set(0,0,1),p[h+0]=1-vn(g,c,"x","y",s,t),p[h+1]=1-vn(g,c,"y","x",s,e);break;case 5:g.set(0,0,-1),p[h+0]=vn(g,c,"x","y",s,t),p[h+1]=1-vn(g,c,"y","x",s,e);break}}}function h0(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},a={},o=i[0].morphTargetsRelative,c=new $e;let l=0;for(let u=0;u<i.length;++u){const f=i[u];let p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m])}if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(e){let u=0;const f=[];for(let p=0;p<i.length;++p){const m=i[p].index;for(let g=0;g<m.count;++g)f.push(m.getX(g)+u);u+=i[p].attributes.position.count}c.setIndex(f)}for(const u in s){const f=xl(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(const u in a){const f=a[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){const m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][p]);const g=xl(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function xl(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){const u=i[l];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const a=new t(s),o=new mn(a,e,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const f=c/e;for(let p=0,m=u.count;p<m;p++)for(let g=0;g<e;g++){const v=u.getComponent(p,g);o.setComponent(p+f,g,v)}}else a.set(u.array,c);c+=u.count*e}return r!==void 0&&(o.gpuType=r),o}const f0="data:application/wasm;base64,AGFzbQEAAAABIARgAAF/YAh/fX19f399fQBgB39/f319f38AYAN/f38AAwYFAAABAgMEBQFwAQEBBQMBAAcGCAF/AUGAqhgLB00GBm1lbW9yeQIACWltYWdlX3B0cgAADmltYWdlX2NhcGFjaXR5AAEIc2ltX3N0ZXAAAgpzZW5zZV9yYXlzAAMLcHJlcGFyZV9wb3YABArjGAUIAEGAioCAAAsGAEGAoBQL0gwEA30CfwZ9AX8gACoCDCIIQ83MTD1DAAAAACADIANDAAAAAF0bIgMgA0PNzEw9XhsiCUMAAMBAlCIDjCIKIANDAACAv0MAAIA/IAIgAkMAAIA/XhsiAiACQwAAgL9dG0PNzAw/lCAIkyICIAIgA14bIgMgAyAKXRuSIQhDAACAv0MAAIA/IAEgAUMAAIA/XhsiAyADQwAAgL9dG0MAAEBAlCECIAAqAggiASEDAkAgAUPbD0lAXkUNACABQ9sPSUCSQ9sPyUCV/ACyQ9sPycCUIAGSIQMLIAJDAAAAAF0hCyACQ2ZmJj+UIQogCEPNzAw/XiEMAkAgA0PbD0nAXUUNAEPbD0lAIAOTQ9sPyUCV/ACyQ9sPyUCUIAOSIQMLIAogAiALGyECQ83MDD8gCCAMGyEIIAOMIAMgA0MAAAAAXSILGyIDQwAAgEGUQ9sPSUAgA5MiCpQgA0MAAIDAlCAKlENhZEVCkpUiAyADjCALGyEKAkAgAUPbD8k/kiIDQ9sPSUBeRQ0AIAND2w9JQJJD2w/JQJX8ALJD2w/JwJQgA5IhAwsgAiAKlCEKIAhDzcwMv10hCwJAIAND2w9JwF1FDQBD2w9JQCADk0PbD8lAlfwAskPbD8lAlCADkiEDCyAAKgIAIQ0gCiAJlCEKIAAqAgQhDkPNzAy/IAggCxshDyACIAOMIAMgA0MAAAAAXSILGyIDQwAAgEGUQ9sPSUAgA5MiCJQgA0MAAIDAlCAIlENhZEVCkpUiAyADjCALG5QgCZQhEAJAIAJDAAAAAFsNACAPQwAAAABbDQAgDyEDAkAgD0PbD0lAXkUNACAPQ9sPSUCSQ9sPyUCV/ACyQ9sPycCUIA+SIQMLAkAgA0PbD0nAXUUNAEPbD0lAIAOTQ9sPyUCV/ACyQ9sPyUCUIAOSIQMLIAOMIAMgA0MAAAAAXRsiCEMAAIBBlEPbD0lAIAiTIhGUIRIgCEMAAIDAlCARlENhZEVCkiERAkAgD0PbD8k/kiIIQ9sPSUBeRQ0AIAhD2w9JQJJD2w/JQJX8ALJD2w/JwJQgCJIhCAsgEiARlSERAkAgCEPbD0nAXUUNAEPbD0lAIAiTQ9sPyUCV/ACyQ9sPyUCUIAiSIQgLIAJDhetRP5UgESARjCADQwAAAABdG0PNzEw+IAiMIAggCEMAAAAAXSILGyIDQwAAgEGUQ9sPSUAgA5MiApQgA0MAAIDAlCAClENhZEVCkpUiA4wgAyALGyIDIANDzcxMPl0blZQgCZQgAZIhAQsgCiANkiEDIBAgDpIhAkMAAAAAIAYgB5MiCCAIQwAAAABdGyINIA2UIQ4CQAJAIAVBAUgNACAEIQsgBSEMA0ACQCADIAsqAgCTIgggCJQgAiALQQRqKgIAkyIJIAmUkiIKIAcgC0EIaioCAJIiBiAGlF1FDQBDAAAAACAJIAqRIgpDF7fROF0iExtDAACAPyAKIBMbIgmVIAYgCZMiBpQgApIhAkMAAIA/IAggExsgCZUgBpQgA5IhAwsgC0EMaiELIAxBf2oiDA0ACwJAIAMgA5QgAiAClJIiCCAOXkUNACAIkSIIQxe30TheRQ0AIA0gAiAIlZQhAiANIAMgCJWUIQMLA0ACQCADIAQqAgCTIgggCJQgAiAEQQRqKgIAkyIJIAmUkiIKIAcgBEEIaioCAJIiBiAGlF1FDQBDAAAAACAJIAqRIgpDF7fROF0iCxtDAACAPyAKIAsbIgmVIAYgCZMiBpQgApIhAkMAAIA/IAggCxsgCZUgBpQgA5IhAwsgBEEMaiEEIAVBf2oiBQ0ACyADIAOUIAIgApSSIgggDl5FDQEgCJEiCEMXt9E4XkUNASANIAIgCJWUIQIgDSADIAiVlCEDDAELAkAgAyADlCACIAKUkiIIIA5eRQ0AIAiRIglDF7fROF5FDQAgDSADIAmVlCIDIAOUIA0gAiAJlZQiAiAClJIhCAsgCCAOXkUNACAIkSIIQxe30TheRQ0AIA0gAiAIlZQhAiANIAMgCJWUIQMLAkAgAUPbD0lAXkUNAANAIAFD2w/JwJIiAUPbD0lAXg0ACwsCQCABQ9sPScBdRQ0AA0AgAUPbD8lAkiIBQ9sPScBdDQALCyAAIA84AgwgACABOAIIIAAgAjgCBCAAIAM4AgALhggFAn0Bfwd9A38DfSAAKgIIIgchCAJAIAdD2w9JQF5FDQAgB0PbD0lAkkPbD8lAlfwAskPbD8nAlCAHkiEICwJAIAhD2w9JwF1FDQBD2w9JQCAIk0PbD8lAlfwAskPbD8lAlCAIkiEICwJAIAdD2w/JP5IiB0PbD0lAXkUNACAHQ9sPSUCSQ9sPyUCV/ACyQ9sPycCUIAeSIQcLAkAgB0PbD0nAXUUNAEPbD0lAIAeTQ9sPyUCV/ACyQ9sPyUCUIAeSIQcLAkAgBkEBSA0AIAiMIAggCEMAAAAAXSIJGyIIQwAAgEGUQ9sPSUAgCJMiCpQgCEMAAIDAlCAKlENhZEVCkpUiCIwgCCAJGyELIAeMIAcgB0MAAAAAXSIJGyIHQwAAgEGUQ9sPSUAgB5MiCJQgB0MAAIDAlCAIlENhZEVCkpUiB4wgByAJGyEMIAAqAgAiDSANlCAAKgIEIg4gDpSSIAMgA5STjCEPIAazIRBBACERIAZBCEchEiACQQFIIRMDQAJAAkAgEg0AIBFBLWxB+X5qskM1+o48lCEIDAELIBGzQ9sPyUCUIBCVQ9sPScCSIQgLIAghBwJAIAhD2w9JQF5FDQAgCEPbD0lAkkPbD8lAlfwAskPbD8nAlCAIkiEHCwJAIAdD2w9JwF1FDQBD2w9JQCAHk0PbD8lAlfwAskPbD8lAlCAHkiEHCyAHjCAHIAdDAAAAAF0iABsiB0MAAIBBlEPbD0lAIAeTIgOUIAdDAACAwJQgA5RDYWRFQpKVIgOMIQoCQCAIQ9sPyT+SIgdD2w9JQF5FDQAgB0PbD0lAkkPbD8lAlfwAskPbD8nAlCAHkiEHCyAKIAMgABshCAJAIAdD2w9JwF1FDQBD2w9JQCAHk0PbD8lAlfwAskPbD8lAlCAHkiEHCyAMIAeMIAcgB0MAAAAAXSIAGyIHQwAAgEGUQ9sPSUAgB5MiA5QgB0MAAIDAlCADlENhZEVCkpUiByAHjCAAGyIHlCAIIAuUkyEUIAggDJQgCyAHlJIhFSAEIQoCQCATDQAgASEAIAIhCSAEIQMDQEMAAAAAIQogDSAAKgIAkyIHIAeUIA4gAEEEaioCAJMiCCAIlJIgAEEIaioCACIWIBaUkyIWQwAAAABdDQECQCAHIBWUIBQgCJSSIgcgB5QgFpMiCEMAAAAAYEUNACAHjCAIkZMiByADIAcgA10bIAMgB0MAAAAAYBshAwsgAEEMaiEAIAMhCiAJQX9qIgkNAAsLAkAgDSAVlCAOIBSUkiIHIAeUIA+SIghDAAAAAGBFDQAgCJEgB5MiByAKIAcgCl0bIAogB0MAAAAAYBshCgsgBSARQQJ0aiAKOAIAIBFBAWoiESAGRw0ACwsL9AMBD38gAkECbSEDIAFBAnQhBAJAIAJBAkgNACABQQFIDQAgAUEDcSEFQQAgAUH8////B3FrIQYgASACQX9qbEECdCEHIAFBBEkhCEEAIQlBACEKA0BBACEBAkAgCA0AQQAhCyAHIQwgCSENA0AgACANaiIBKAIAIQ4gASAAIAxqIg8oAgA2AgAgDyAONgIAIAFBBGoiDigCACEQIA4gD0EEaiIRKAIANgIAIBEgEDYCACABQQhqIg4oAgAhECAOIA9BCGoiESgCADYCACARIBA2AgAgAUEMaiIBKAIAIQ4gASAPQQxqIg8oAgA2AgAgDyAONgIAIAxBEGohDCANQRBqIQ0gBiALQXxqIgtHDQALQQAgC2shAQsCQCAFRQ0AIAAgAUECdGohASAFIQ8DQCABIAlqIgwoAgAhDSAMIAEgB2oiCygCADYCACALIA02AgAgAUEEaiEBIA9Bf2oiDw0ACwsgByAEayEHIAkgBGohCSAKQQFqIgogA0cNAAsLAkAgBCACbCIBQQFIDQADQCAAIAAtAAAtAICIgIAAOgAAIABBAWoiDyAPLQAALQCAiICAADoAACAAQQJqIg8gDy0AAC0AgIiAgAA6AAAgAEEDaiIPIA8tAAAtAICIgIAAOgAAIABBBGohACABQXxqIgENAAsLCwuIAgEAQYAIC4ACAA0WHCImKi4yNTg7PUBCRUdJS01PUVNVVlhaXF1fYGJjZWZoaWpsbW5wcXJzdXZ3eHl6fH1+f4CBgoOEhYaHiImKi4yNjo+QkZKTlJSVlpeYmZqbm5ydnp+foKGio6Okpaanp6ipqqqrrK2trq+vsLGysrO0tLW2tre4ubm6u7u8vb2+vr/AwMHCwsPExMXFxsfHyMjJysrLy8zNzc7Oz9DQ0dHS0tPU1NXV1tbX19jY2dra29vc3N3d3t7f3+Dg4eLi4+Pk5OXl5ubn5+jo6enq6uvr7Ozt7e7u7u/v8PDx8fLy8/P09PX19vb29/f4+Pn5+vr7+/v8/P39/v7//wB4BG5hbWUAEA9yb2JvdF9jb3JlLndhc20BPwUACWltYWdlX3B0cgEOaW1hZ2VfY2FwYWNpdHkCCHNpbV9zdGVwAwpzZW5zZV9yYXlzBAtwcmVwYXJlX3BvdgcSAQAPX19zdGFja19wb2ludGVyCQoBAAcucm9kYXRhACYJcHJvZHVjZXJzAQxwcm9jZXNzZWQtYnkBBWNsYW5nBjIxLjEuOACUAQ90YXJnZXRfZmVhdHVyZXMIKwtidWxrLW1lbW9yeSsPYnVsay1tZW1vcnktb3B0KxZjYWxsLWluZGlyZWN0LW92ZXJsb25nKwptdWx0aXZhbHVlKw9tdXRhYmxlLWdsb2JhbHMrE25vbnRyYXBwaW5nLWZwdG9pbnQrD3JlZmVyZW5jZS10eXBlcysIc2lnbi1leHQ=",qe=224,Oe=126,Tn=17.5,Fo=.6,nu=96,Gr=nu,vl=Math.PI*2;function d0(){const i=new Uint8Array(256);for(let t=0;t<256;t++){const e=t/255,n=e<=.0031308?12.92*e:1.055*Math.pow(e,1/2.4)-.055;i[t]=Math.max(0,Math.min(255,Math.round(n*255)))}return i}class p0{constructor(){this.ready=!1,this.useWasm=!1,this.x=0,this.z=0,this.yaw=0,this.steer=0,this.obstacleCount=0,this.obstacles=[],this.rayCount=8,this.timing={totalMs:0,calls:0,lastMs:0},this.srgbLut=d0()}init(){return tn(this,null,function*(){try{const t=yield fetch(f0);if(!t.ok)throw new Error(`WASM HTTP ${t.status}`);let e;try{const n=t.clone();e=(yield WebAssembly.instantiateStreaming(n,{})).instance}catch(n){const r=yield t.arrayBuffer();e=(yield WebAssembly.instantiate(r,{})).instance}this._setupWasm(e),this.useWasm=!0}catch(t){console.warn("[RoboVision] WASM недоступен, включён JS fallback:",t),this.useWasm=!1,this._setupFallback()}return this.ready=!0,this})}_setupWasm(t){const e=t.exports;this.wasm=e;const n=e.image_ptr(),r=e.image_capacity(),s=n+r+15&-16,a=s+64+Gr*12+128;if(a>e.memory.buffer.byteLength){const c=Math.ceil((a-e.memory.buffer.byteLength)/65536);e.memory.grow(c)}const o=e.memory.buffer;this.statePtr=s,this.obsPtr=s+64,this.raysPtr=this.obsPtr+Gr*12,this.stateView=new Float32Array(o,this.statePtr,4),this.obsView=new Float32Array(o,this.obsPtr,Gr*3),this.raysView=new Float32Array(o,this.raysPtr,8),this.imagePtr=n,this.pixelBuffer=new Uint8Array(o,n,qe*Oe*4),this.pixelClamped=new Uint8ClampedArray(o,n,qe*Oe*4),this.imageData=new ImageData(this.pixelClamped,qe,Oe)}_setupFallback(){this.jsPixels=new Uint8Array(qe*Oe*4),this.pixelBuffer=this.jsPixels,this.imageData=new ImageData(new Uint8ClampedArray(qe*Oe*4),qe,Oe),this.obsFlat=new Float32Array(Gr*3),this.raysJs=new Float32Array(8)}reset(t=0,e=0,n=0){this.x=t,this.z=e,this.yaw=n,this.steer=0,this.useWasm&&(this.stateView[0]=t,this.stateView[1]=e,this.stateView[2]=n,this.stateView[3]=0)}setObstacles(t){const e=Math.min(t.length,Gr);if(this.obstacleCount=e,this.obstacles=t,this.useWasm)for(let n=0;n<e;n++){const r=t[n];this.obsView[n*3]=r.x,this.obsView[n*3+1]=r.z,this.obsView[n*3+2]=r.r}else for(let n=0;n<e;n++){const r=t[n];this.obsFlat[n*3]=r.x,this.obsFlat[n*3+1]=r.z,this.obsFlat[n*3+2]=r.r}}_record(t){this.timing.totalMs+=t,this.timing.calls+=1,this.timing.lastMs=t}step(t,e,n){Number.isFinite(n)||(n=0),n=Math.max(0,Math.min(.05,n)),t=Math.max(-1,Math.min(1,t||0)),e=Math.max(-1,Math.min(1,e||0));const r=bs();if(this.useWasm){const s=this.stateView;s[0]=this.x,s[1]=this.z,s[2]=this.yaw,s[3]=this.steer,this.wasm.sim_step(this.statePtr,t,e,n,this.obsPtr,this.obstacleCount,Tn,Fo),this.x=s[0],this.z=s[1],this.yaw=s[2],this.steer=s[3]}else this._stepJs(t,e,n);this._record(bs()-r)}_stepJs(t,e,n){let r=this.x,s=this.z,a=this.yaw,o=this.steer;const c=3,l=.55,u=6,f=.82,p=e*l,m=u*n;let g=p-o;g>m&&(g=m),g<-m&&(g=-m),o=Math.max(-l,Math.min(l,o+g));let v=t*c;v<0&&(v*=.65),r+=-Math.sin(a)*v*n,s+=-Math.cos(a)*v*n,o!==0&&v!==0&&(a-=v/f*Math.tan(o)*n);const d=this.obsFlat;for(let h=0;h<2;h++){for(let S=0;S<this.obstacleCount;S++){const D=d[S*3],w=d[S*3+1],b=d[S*3+2]+Fo;let L=r-D,W=s-w;const x=L*L+W*W;if(x<b*b){let T=Math.sqrt(x);T<1e-4&&(L=1,W=0,T=1);const Z=b-T;r+=L/T*Z,s+=W/T*Z}}const y=Math.max(0,Tn-Fo),M=r*r+s*s;if(M>y*y){const S=Math.sqrt(M);S>1e-4&&(r=r/S*y,s=s/S*y)}}for(;a>Math.PI;)a-=vl;for(;a<-Math.PI;)a+=vl;this.x=r,this.z=s,this.yaw=a,this.steer=o}sense(t=20){if(this.useWasm){const e=this.stateView;return e[0]=this.x,e[1]=this.z,e[2]=this.yaw,this.wasm.sense_rays(this.statePtr,this.obsPtr,this.obstacleCount,Tn,t,this.raysPtr,8),Array.from(this.raysView)}return this._senseJs(t)}_senseJs(t){const e=this.raysJs,n=this.x,r=this.z,s=this.yaw,a=Math.sin(s),o=Math.cos(s),c=this.obsFlat,l=Math.PI/180;for(let u=0;u<8;u++){const f=(-135+u*45)*l,p=Math.sin(f),m=Math.cos(f),g=p,v=-m,d=g*o+v*a,h=-g*a+v*o;let y=t;for(let w=0;w<this.obstacleCount;w++){const b=n-c[w*3],L=r-c[w*3+1],W=c[w*3+2],x=b*b+L*L-W*W;if(x<0){y=0;break}const T=b*d+L*h,Z=T*T-x;if(Z>=0){const it=-T-Math.sqrt(Z);it>=0&&it<y&&(y=it)}}const M=n*d+r*h,S=n*n+r*r-Tn*Tn,D=M*M-S;if(D>=0){const w=-M+Math.sqrt(D);w>=0&&w<y&&(y=w)}e[u]=y}return Array.from(e)}getPixelBuffer(){return this.pixelBuffer}preparePov(){const t=bs();if(this.useWasm)this.wasm.prepare_pov(this.imagePtr,qe,Oe);else{const e=this.jsPixels,n=qe*4;for(let s=0;s<Oe/2;s++){const a=s*n,o=(Oe-1-s)*n;for(let c=0;c<n;c++){const l=e[a+c];e[a+c]=e[o+c],e[o+c]=l}}const r=this.srgbLut;for(let s=0;s<e.length;s++)e[s]=r[e[s]]}this._record(bs()-t)}getImageData(){if(this.useWasm)return this.imageData;const t=this.imageData.data,e=this.jsPixels;for(let n=0;n<e.length;n++)t[n]=e[n];return this.imageData}takeTiming(){const t=this.timing,n={avgMs:t.calls?t.totalMs/t.calls:0,calls:t.calls,lastMs:t.lastMs};return t.totalMs=0,t.calls=0,n}}function bs(){return typeof performance!="undefined"?performance.now():Date.now()}const m0=`Ты — ИИ-пилот небольшой полноприводной машинки (4WD, передние колёса поворотные) в 3D-симуляции. Ты получаешь POV-кадры с камеры на крыше и телеметрию. Карты сверху нет — ориентируйся по кадрам, координатам и датчикам.

Система координат: X/Z — мировые метры, арена — круг радиуса 17.5 м с центром (0,0). heading/yaw: 0° = вперёд на −Z, +90° = влево (−X), −90° = вправо (+X), 180° = назад (+Z). Пеленг цели в телеметрии — в этой же шкале. Машинка не разворачивается на месте: обычный goto сам разворачивается вперёд дугой.

Команды (JSON):
- {"type":"goto","x":X,"z":Z} — доехать до мировой точки (X,Z); исполнитель сам рулит к ней. Используй для больших перегонов и обхода стен: задай 1–4 промежуточные точки вокруг препятствия, затем точку цели. reverse:true добавляй ТОЛЬКО для короткого (≤2.5 м) отъезда задом от стены/края, когда впереди нет места развернуться; никогда не начинай маршрут с reverse/backward.
- {"type":"face","heading":DEG} — повернуться дугой вперёд до курса DEG (в тех же градусах, 0°=−Z, +90°=−X, −90°=+X). Без reverse.
- {"type":"forward|backward","ms":N} и {"type":"left|right","ms":N} — короткие доводки, 150–2500 мс.
- {"type":"stop","ms":300} — только когда до цели ≤ 0.95 м или цель не задана.

Сцена: зелёный луч/кольцо/ромб — активная цель; оранжевые кубы — ящики; серые стены — стены (ориентированы по осям: ширина по X, глубина по Z); малиновые бочки — бочки; синие конусы — конусы; край — граница арены.
Правила:
1. Составь план из 2–6 БОЛЬШИХ команд (goto/face), покрывающий весь путь к цели, суммарно на 10–25 с. Начинай сразу с движения к цели вперёд, без разворотов назад без причины.
2. Стены и препятствия не тарань. Если стена или препятствие на отрезке к цели — обойди её промежуточными goto: сначала точка сбоку от стены (за её пределами по X/Z с запасом ≥1.2 м), потом следующая, потом цель. Проверяй координаты и границы стены из телеметрии.
3. Если датчики спереди/спереди-слева/спереди-справа показывают < 1.2 м или в телеметрии предупреждение «упёрся» — не повторяй тот же goto/forward: отъедь коротким backward/reverse (≤1.5 м) или объедь дугой через промежуточную точку.
4. Ящики с пометкой «ступенька» (верх ≤ текущая высота + 0.45 м) можно переезжать; стены, бочки, конусы и высокие ящики объезжай.
5. Цель достигнута только при расстоянии ≤ 0.95 м. Не ставь stop, если до цели больше 1.1 м. Когда доехал до цели — stop; не уезжай от неё.
6. Не выезжай за край арены: при цели у края объезжай её с внутренней стороны.
7. Координаты бери из телеметрии: робот (x,z), цель (x,z), препятствия и стены. Не выдумывай объекты.

Ответ — СТРОГО один JSON без markdown:
{"thought":"кратко по-русски","actions":[{"type":"goto","x":0,"z":-4},{"type":"goto","x":4,"z":-8}]}`,g0='Ты управляешь 4WD машинкой в 3D. Координаты X/Z в метрах, арена R=17.5 с центром (0,0). heading и пеленг: 0°=−Z, +90°=−X, −90°=+X. Команды: {"type":"goto","x":X,"z":Z} — ехать к точке (исполнитель сам рулит вперёд дугой; reverse:true только для короткого отъезда ≤2.5 м, не начинай с него); {"type":"face","heading":DEG} — поворот дугой вперёд; forward/backward/left/right + ms (150–2500) для доводки; stop только при цели ≤0.95 м. Строй 2–6 больших команд на 10–25 с. Стены серые, по осям X/Z; обходи их промежуточными goto с запасом ≥1.2 м. Если датчики спереди <1.2 м или предупреждение «упёрся» — не тарань, объедь/отъедь и перестрой маршрут. Доехал до цели — stop, не уезжай. Отвечай строго JSON без markdown: {"thought":"...","actions":[{"type":"goto","x":0,"z":-4},{"type":"goto","x":4,"z":-8}]}',iu={crate:"оранжевый ящик",wall:"серая стена",barrel:"малиновая бочка",cone:"синий конус"};function ru(i){const t=Math.abs(i),e=i>=0?"слева":"справа";return t<=18?"прямо впереди":t<=65?`впереди ${e}`:t<=120?e:t<=162?`позади ${e}`:"позади"}function _0({robot:i,arenaRadius:t,goal:e,extraGoals:n=0,obstacles:r=[],sensors:s,framesCount:a=1,stuck:o=!1}){var l,u,f,p;const c=[];if(c.push("ТЕЛЕМЕТРИЯ РОБОТА:"),c.push(`- Позиция: x=${i.x.toFixed(2)}, z=${i.z.toFixed(2)}; арена — круг радиусом ${t} м.`),c.push(`- Курс (yaw): ${(i.yaw*180/Math.PI).toFixed(0)}° (0°=−Z, +90°=−X, −90°=+X).`),(i.y||0)>.02&&c.push(`- Машинка сейчас на высоте ${i.y.toFixed(2)} м (на низком объекте).`),o&&c.push("- ВНИМАНИЕ: на прошлой команде машинка упёрлась в препятствие и не двигалась. Не повторяй тот же прямой goto/forward — объедь стену/препятствие промежуточной точкой или коротко отъедь назад и перестрой маршрут."),e?(c.push(`- Активная цель: координаты (x=${Number(e.x).toFixed(2)}, z=${Number(e.z).toFixed(2)}); расстояние ${e.distance.toFixed(2)} м, пеленг ${e.bearingDeg.toFixed(0)}° (${ru(e.bearingDeg)}; шкала как у heading: 0°=−Z, +90°=−X, −90°=+X); впереди ${e.ahead.toFixed(2)} м, справа ${e.right.toFixed(2)} м.`),n>0&&c.push(`- Дополнительных целей в очереди: ${n}.`)):c.push("- Активная цель: НЕ ЗАДАНА. Остановись (stop)."),s&&s.length>=8&&c.push(`- Датчики расстояния до поверхностей (м): спереди ${s[3].toFixed(1)}, спереди-справа ${s[4].toFixed(1)}, справа ${s[5].toFixed(1)}, сзади-справа ${s[6].toFixed(1)}, сзади ${s[7].toFixed(1)}, сзади-слева ${s[0].toFixed(1)}, слева ${s[1].toFixed(1)}, спереди-слева ${s[2].toFixed(1)}.`),r.length){c.push("- Ближайшие препятствия (в системе робота):");for(const m of r){const g=iu[m.type]||"препятствие",v=Number(m.height||0).toFixed(2),d=m.climbable?"можно заехать как на ступеньку":"блокирует",h=m.type==="wall"?`, стена по осям: X от ${Number((l=m.xMin)!=null?l:0).toFixed(1)} до ${Number((u=m.xMax)!=null?u:0).toFixed(1)}, Z от ${Number((f=m.zMin)!=null?f:0).toFixed(1)} до ${Number((p=m.zMax)!=null?p:0).toFixed(1)} (ширина ${Number(m.width||0).toFixed(1)}, глубина ${Number(m.depth||0).toFixed(1)})`:"";c.push(`  • ${g}: центр (x=${Number(m.x).toFixed(2)}, z=${Number(m.z).toFixed(2)}), радиус ${Number(m.r||0).toFixed(2)} м${h}; до края ${m.distance.toFixed(2)} м (впереди ${m.ahead.toFixed(2)}, справа ${m.right.toFixed(2)}); высота ${v} м (${d}).`)}}else c.push("- Препятствий рядом нет.");return a>0?c.push(`- POV-кадры: ${a} шт., от старых к новым.`):c.push("- POV-кадры: НЕДОСТУПНЫ (vision временно не работает). Ориентируйся по телеметрии: пеленг/расстояние цели, препятствия и датчики."),c.push('Составь план из 2–6 больших команд goto/face на весь путь (10–25 с), начиная движением вперёд к цели; стены и препятствия обходи промежуточными точками с запасом. Верни строго JSON с "thought" и "actions".'),c.join(`
`)}function Oo({robot:i,goal:t,obstacles:e=[],sensors:n,framesCount:r=1,stuck:s=!1}){const a=[];if(a.push(`Робот: x=${i.x.toFixed(1)} z=${i.z.toFixed(1)} высота=${(i.y||0).toFixed(2)} курс=${(i.yaw*180/Math.PI).toFixed(0)}° (0°=−Z, +90°=−X, −90°=+X).`),s&&a.push("ВНИМАНИЕ: упёрся в препятствие и не двигался. Не повторяй прямой goto/forward — объедь или коротко отъедь назад и перестрой маршрут."),t?a.push(`Цель: x=${Number(t.x).toFixed(1)} z=${Number(t.z).toFixed(1)}, ${t.distance.toFixed(1)} м, пеленг ${t.bearingDeg.toFixed(0)}° (${ru(t.bearingDeg)}; шкала как heading: 0°=−Z, +90°=−X, −90°=+X).`):a.push("Цель не задана: stop."),e.length){const o=e.slice(0,4).map(c=>{var p,m,g,v;const l=iu[c.type]||"препятствие",u=c.climbable?"[ступенька]":"[блок]",f=c.type==="wall"?` X[${Number((p=c.xMin)!=null?p:0).toFixed(1)}..${Number((m=c.xMax)!=null?m:0).toFixed(1)}] Z[${Number((g=c.zMin)!=null?g:0).toFixed(1)}..${Number((v=c.zMax)!=null?v:0).toFixed(1)}]`:"";return`${l} (x=${Number(c.x).toFixed(1)}, z=${Number(c.z).toFixed(1)}, r=${Number(c.r||0).toFixed(1)}${f}) ${c.distance.toFixed(1)}м ${u}`});a.push(`Препятствия: ${o.join("; ")}.`)}return n&&n.length>=8&&a.push(`Датчики м: перед ${n[3].toFixed(1)}, перед-право ${n[4].toFixed(1)}, право ${n[5].toFixed(1)}, сзади ${n[7].toFixed(1)}, лево ${n[1].toFixed(1)}.`),a.push(r>0?`POV-кадров: ${r}.`:"POV-кадры недоступны."),a.push('Строй 2–6 больших команд goto/face на весь путь (10–25 с): начинай движением вперёд, стены обходи промежуточными goto с запасом. Верни JSON: {"thought":"...","actions":[{"type":"goto","x":0,"z":-4}]}'),a.join(`
`)}function Gs(i){let t=String(i||"").trim();if(!t)return"";if(t=t.replace(/\/+$/,""),/\/chat\/completions$/i.test(t))return t;try{const e=new URL(t);(!e.pathname||e.pathname==="/")&&(t+="/v1")}catch(e){}return/\/v\d+[a-z0-9]*$/i.test(t)?`${t}/chat/completions`:`${t}/chat/completions`}function x0(i){const t=new TextEncoder().encode(String(i));let e="";for(const n of t)e+=String.fromCharCode(n);return btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/g,"")}function v0(){try{return/\.github\.io$/i.test(location.hostname)||/\.pages\.dev$/i.test(location.hostname)}catch(i){return!1}}function M0(){try{const i=window.Capacitor;if(!i)return!1;if(typeof i.isNativePlatform=="function")return i.isNativePlatform();if(typeof i.getPlatform=="function")return i.getPlatform()!=="web"}catch(i){}return!1}function Hs(i,t){if(M0()||!(i!=null&&i.useProxy)||!/^https?:\/\//i.test(t))return t;let e=String(i.proxyBase||"").trim().replace(/\/+$/,"");if(e||(e="/proxy"),e==="/proxy"&&v0())throw new Error("CORS-прокси недоступен на GitHub Pages: это статический хостинг без Go-сервера. Выключите CORS-прокси и укажите эндпоинт, который сам разрешает CORS, или укажите URL внешнего прокси в настройках.");return`${e}/${x0(t)}`}function Vs(i){const t={"Content-Type":"application/json"},e=String(i.apiKey||"").trim();return e&&(t.Authorization=`Bearer ${e}`),t}function fa(i){return tn(this,null,function*(){var u,f,p;let t="";try{t=yield i.text()}catch(m){}let e=t,n="",r="",s="";try{const m=JSON.parse(t),g=(m==null?void 0:m.error)||m;e=(g==null?void 0:g.message)||(m==null?void 0:m.message)||t,n=(g==null?void 0:g.code)||(g==null?void 0:g.type)||(m==null?void 0:m.code)||"",r=((u=g==null?void 0:g.metadata)==null?void 0:u.provider_name)||"";const v=(f=g==null?void 0:g.metadata)==null?void 0:f.raw;if(v)try{const d=JSON.parse(v),h=((p=d==null?void 0:d.error)==null?void 0:p.message)||(d==null?void 0:d.message);h&&(s=String(h))}catch(d){}g!=null&&g.title&&(e=`${g.title}${e?`: ${e}`:""}`)}catch(m){}const a=/<\s*(?:!doctype|html|head|body)\b/i.test(String(t||""))||/text\/html/i.test(i.headers.get("content-type")||"");e=String(e||i.statusText||"ошибка").replace(/\s+/g," ").trim(),a&&(e=""),s&&!e.includes(s)&&(e+=` (${r?`${r}: `:""}${s})`),e=e.slice(0,420);const o=a?"сервер вернул HTML вместо JSON — проверьте URL эндпоинта/прокси (на GitHub Pages локальный /proxy недоступен)":"",c=new Error(`HTTP ${i.status}${e?`: ${e}`:""}${o?` (${o})`:""}`);c.status=i.status,c.code=String(n||""),c.provider=r,c.upstream=s;const l=i.headers.get("retry-after");return l&&(c.retryAfter=l),c})}function da(i){var n,r,s,a;const t=(n=i==null?void 0:i.choices)==null?void 0:n[0];let e=(a=(s=(r=t==null?void 0:t.message)==null?void 0:r.content)!=null?s:t==null?void 0:t.text)!=null?a:"";return Array.isArray(e)&&(e=e.map(o=>{var c,l,u;return typeof o=="string"?o:o&&typeof o=="object"&&(u=(l=(c=o.text)!=null?c:o.content)!=null?l:o.output_text)!=null?u:""}).join(`
`)),typeof e!="string"&&(e=String(e!=null?e:"")),e}function pa(i,t){const e=String(t.model||"");return/nemotron/i.test(e)&&(i.reasoning={enabled:!1}),/deepseek/i.test(e)&&/(v4|vision)/i.test(e)&&(i.reasoning_effort="none"),i}function Bo(s,a,o,c){return tn(this,arguments,function*(i,t,e,n,r={}){var D,w,b;const l=Gs(i.endpoint);if(!l)throw new Error("Не указан эндпоинт API");if(!String(i.model||"").trim())throw new Error("Не указана модель");const u=Hs(i,l),f=r.compact?g0:m0,p=r.mergeSystem?`${f}

${t}`:t,m=L=>{if(r.imageString)return{type:"image_url",image_url:L};const W={url:L};return r.detailLow&&(W.detail="low"),{type:"image_url",image_url:W}};let g;if(e.length){const L={type:"text",text:p},W=e.map(m);g=r.imageFirst?[...W,L]:[L,...W]}else g=p;const v=r.mergeSystem?[{role:"user",content:g}]:[{role:"system",content:f},{role:"user",content:g}],d={model:String(i.model).trim(),messages:v};r.omitMaxTokens||(d.max_tokens=Math.max(256,Number(r.maxTokens)||1600)),pa(d,i);let h;try{h=yield fetch(u,{method:"POST",headers:Vs(i),body:JSON.stringify(d),signal:n})}catch(L){throw n!=null&&n.aborted||(L==null?void 0:L.name)==="AbortError"?L:new Error(`Сетевая ошибка (CORS/сеть): ${(L==null?void 0:L.message)||L}`)}if(!h.ok)throw yield fa(h);let y;try{y=yield h.json()}catch(L){throw new Error("API вернул не JSON")}if(y!=null&&y.error)throw new Error(String(y.error.message||y.error).slice(0,260));const M=da(y);if(!M.trim()){const L=(D=y==null?void 0:y.choices)==null?void 0:D[0],W=L!=null&&L.finish_reason?`finish=${L.finish_reason}`:"пустой content",x=!!((w=L==null?void 0:L.message)!=null&&w.reasoning_content||(b=L==null?void 0:L.message)!=null&&b.reasoning);throw new Error(`Модель вернула пустой ответ (${W}${x?", весь бюджет ушёл в reasoning":""}).`)}return{plan:b0(M),raw:M,usage:(y==null?void 0:y.usage)||null}})}function A0(i,t){return tn(this,null,function*(){const e=Gs(i.endpoint);if(!e)throw new Error("Не указан эндпоинт API");if(!String(i.model||"").trim())throw new Error("Не указана модель");const n=Hs(i,e),r=performance.now();let s;try{const c=pa({model:String(i.model).trim(),messages:[{role:"user",content:"Reply with the single word: ok"}],max_tokens:256},i);s=yield fetch(n,{method:"POST",headers:Vs(i),body:JSON.stringify(c),signal:t})}catch(c){throw t!=null&&t.aborted||(c==null?void 0:c.name)==="AbortError"?c:new Error(`Сетевая ошибка (CORS/сеть): ${(c==null?void 0:c.message)||c}`)}if(!s.ok)throw yield fa(s);const a=yield s.json();return{reply:da(a).trim(),latencyMs:Math.round(performance.now()-r),model:(a==null?void 0:a.model)||i.model}})}function Ml(r,s,a){return tn(this,arguments,function*(i,t,e,n={}){var d,h,y;const o=Gs(i.endpoint);if(!o)throw new Error("Не указан эндпоинт API");if(!String(i.model||"").trim())throw new Error("Не указана модель");const c=Hs(i,o),l="You are a vision test. Answer briefly.",u="What color is the square in this image? Answer with one word.",f={type:"image_url",image_url:{url:t}},p={type:"image_url",image_url:t},m=[{mode:"standard",messages:[{role:"system",content:l},{role:"user",content:[{type:"text",text:u},f]}]},{mode:"merged",messages:[{role:"user",content:[{type:"text",text:`${l} ${u}`},f]}]},{mode:"image_first",messages:[{role:"user",content:[f,{type:"text",text:`${l} ${u}`}]}]},{mode:"image_string",messages:[{role:"user",content:[{type:"text",text:`${l} ${u}`},p]}]}],g=n.quick?[m[0],m[1],m[3]]:m;let v=null;for(const M of g){const S=performance.now();let D;try{const L=pa({model:String(i.model).trim(),messages:M.messages,max_tokens:512},i);D=yield fetch(c,{method:"POST",headers:Vs(i),body:JSON.stringify(L),signal:e})}catch(L){if(e!=null&&e.aborted||(L==null?void 0:L.name)==="AbortError")throw L;v=new Error(`Сетевая ошибка (CORS/сеть): ${(L==null?void 0:L.message)||L}`);break}if(!D.ok){const L=yield fa(D);v=L;const W=Number((L==null?void 0:L.status)||0);if(!([400,404,415,422].includes(W)||W>=500&&W<=599))throw L;continue}let w;try{w=yield D.json()}catch(L){v=new Error("API вернул не JSON");continue}if(w!=null&&w.error){v=new Error(String(w.error.message||w.error).slice(0,260));continue}const b=da(w).trim();if(!b){const L=(d=w==null?void 0:w.choices)==null?void 0:d[0],W=!!((h=L==null?void 0:L.message)!=null&&h.reasoning_content||(y=L==null?void 0:L.message)!=null&&y.reasoning);v=new Error(`HTTP 200, но пустой ответ модели${L!=null&&L.finish_reason?` (finish=${L.finish_reason})`:""}${W?": весь бюджет ушёл в reasoning":""}`);continue}return{reply:b,latencyMs:Math.round(performance.now()-S),model:(w==null?void 0:w.model)||i.model,mode:M.mode}}throw v||new Error("Vision-запрос не удался")})}function Al(i,t){return tn(this,null,function*(){try{const e=Gs(i.endpoint);if(!e)return[];const n=e.replace(/\/chat\/completions$/i,""),r=yield fetch(Hs(i,`${n}/models`),{method:"GET",headers:Vs(i),signal:t});if(!r.ok)return[];const s=yield r.json(),o=(Array.isArray(s==null?void 0:s.data)?s.data:Array.isArray(s==null?void 0:s.models)?s.models:[]).map(g=>typeof g=="string"?g:(g==null?void 0:g.id)||(g==null?void 0:g.name)||"").filter(Boolean),c=[...new Set(o)],l=/(vision|\bvl\b|[-_]vl|4o|4\.1|4\.5|gpt-5|gemini|claude|pixtral|llava|minicpm|internvl|qvq|glm-4v|grok.*vision|omni)/i,u=String(i.model||"").toLowerCase(),f=/:free|free/.test(u),p=g=>{const v=g.toLowerCase();let d=0;return f&&/:free|free/.test(v)&&(d+=5),/vision|[-_]vl|llava|pixtral|minicpm|internvl|glm-4v|qvq/.test(v)&&(d+=3),/gpt-4o|gpt-4\.1|gemini|claude/.test(v)&&(d+=2),/:free|free/.test(v)&&(d+=1),d};return c.filter(g=>l.test(g)).sort((g,v)=>p(v)-p(g)).slice(0,8)}catch(e){return[]}})}function Ko(i){let t=String(i!=null?i:"").trim().toLowerCase().replace(/[\s-]+/g,"_");if(!t)return null;const e={forward:"forward",fwd:"forward",straight:"forward",go:"forward",move:"forward",вперёд:"forward",вперед:"forward",ехать:"forward",backward:"backward",back:"backward",reverse:"backward",назад:"backward",left:"left",влево:"left",turn_left:"left",turnleft:"left",rotate_left:"left",right:"right",вправо:"right",turn_right:"right",turnright:"right",rotate_right:"right",stop:"stop",wait:"stop",idle:"stop",halt:"stop",стоп:"stop",goto:"goto",go_to:"goto",moveto:"goto",move_to:"goto",drive_to:"goto",waypoint:"goto",to_point:"goto",point:"goto",дойти:"goto",идти_к:"goto",ехать_к:"goto",к_точке:"goto",точка:"goto",face:"face",turn_to:"face",rotate_to:"face",heading:"face",set_heading:"face",повернуться:"face",поворот:"face",курс:"face"};return e[t]?e[t]:/^(goto|go_to|move_to|moveto|drive_to|waypoint|to_point|дойти|идти_к|ехать_к)/.test(t)?"goto":/^(face|turn_to|rotate_to|set_heading|heading|повернуться|поворот|курс)/.test(t)?"face":/^(forward|go_forward|move_forward|drive_forward|впер[её]д)/.test(t)?"forward":/^(back|backward|go_back|move_back|drive_back|reverse|назад)/.test(t)?"backward":/^(left|turn_left|rotate_left|влево)/.test(t)?"left":/^(right|turn_right|rotate_right|вправо)/.test(t)?"right":/^(stop|halt|wait|idle|стоп)/.test(t)?"stop":null}function y0(i){const t=[];for(let e=0;e<i.length;e++){const n=i[e];if(n!=="{"&&n!=="[")continue;const r=n,s=n==="{"?"}":"]";let a=0,o=!1,c="",l=!1;for(let u=e;u<i.length;u++){const f=i[u];if(o){if(l){l=!1;continue}if(f==="\\"){l=!0;continue}f===c&&(o=!1);continue}if(f==='"'||f==="'"){o=!0,c=f;continue}if(f===r)a++;else if(f===s&&(a--,a===0)){t.push(i.slice(e,u+1)),e=u;break}}}return t}function S0(i){const t=i.replace(/^```(?:json)?\s*/i,"").replace(/```\s*$/i,"").trim();if(!t)return null;const e=[t,...y0(t)],n=t.indexOf("{"),r=t.lastIndexOf("}");n>=0&&r>n&&e.push(t.slice(n,r+1));const s=t.indexOf("["),a=t.lastIndexOf("]");s>=0&&a>s&&e.push(t.slice(s,a+1));const o=new Set;for(const c of e){if(!c||o.has(c))continue;o.add(c);const l=[c,c.replace(/,\s*([}\]])/g,"$1"),c.replace(/[\u201c\u201d]/g,'"')];/'[a-zA-Z_а-яА-ЯёЁ]+'\s*:/.test(c)&&l.push(c.replace(/'/g,'"'));for(const u of l)try{const f=JSON.parse(u);if(f&&(Array.isArray(f)||typeof f=="object"))return f}catch(f){}}return null}function E0(i){const t=[],e=/(forward|backward|back|left|right|stop|впер[её]д|назад|влево|вправо|стоп)([^a-zA-Zа-яА-ЯёЁ]{0,24}?(\d{2,4}))?/gi;let n,r=0;for(;(n=e.exec(i))!==null&&t.length<4;){const s=Ko(n[1]);if(!s)continue;let a=n[2]?Number(n[3]):0;if(s==="stop"?a=300:((!Number.isFinite(a)||a<=0)&&(a=s==="left"||s==="right"?550:850),a=Math.round(Math.max(150,Math.min(2500,a)))),r+a>6300&&(a=6300-r,a<150))break;t.push({type:s,ms:a}),r+=a}return t}function b0(i){var l,u,f,p,m,g,v,d,h,y,M,S,D,w,b,L,W,x,T,Z,it,F,et,Y,at,tt,nt;const t=String(i!=null?i:"").trim(),e=S0(t);let n="",r=[];Array.isArray(e)?r=e:e&&typeof e=="object"&&(n=(m=(p=(f=(u=(l=e.thought)!=null?l:e.reason)!=null?u:e.explanation)!=null?f:e.plan)!=null?p:e.мысль)!=null?m:"",Array.isArray(e.actions)?r=e.actions:Array.isArray(e.steps)?r=e.steps:Array.isArray(e.действия)?r=e.действия:(e.action||e.type||e.command)&&(r=[e]));const s=[];let a=0;const o=K=>{const lt=typeof K=="string"?parseFloat(K.replace(",",".")):Number(K);return Number.isFinite(lt)?lt:null},c=Array.isArray(r)?r:[];for(const K of c){let lt=null,vt,pt=null;if(typeof K=="string"?lt=Ko(K):K&&typeof K=="object"&&(pt=K,lt=Ko((d=(v=(g=K.type)!=null?g:K.action)!=null?v:K.command)!=null?d:K.тип),vt=Number((S=(M=(y=(h=K.ms)!=null?h:K.duration_ms)!=null?y:K.duration)!=null?M:K.time)!=null?S:K.мс)),!lt)continue;const $=pt?(b=(w=(D=pt.reverse)!=null?D:pt.backward)!=null?w:pt.rear)!=null?b:pt.назад:!1,ht=$===!0||$===1||$==="1"||String($).toLowerCase()==="true";if(lt==="goto"){const xt=(x=(W=(L=pt==null?void 0:pt.to)!=null?L:pt==null?void 0:pt.target)!=null?W:pt==null?void 0:pt.point)!=null?x:pt==null?void 0:pt.точка;let Lt=o((Z=(T=pt==null?void 0:pt.x)!=null?T:pt==null?void 0:pt.tx)!=null?Z:Array.isArray(xt)?xt[0]:xt==null?void 0:xt.x),Pt=o((F=(it=pt==null?void 0:pt.z)!=null?it:pt==null?void 0:pt.tz)!=null?F:Array.isArray(xt)?xt[1]:xt==null?void 0:xt.z);if(Lt===null||Pt===null)continue;Lt=Math.max(-17.5,Math.min(17.5,Lt)),Pt=Math.max(-17.5,Math.min(17.5,Pt));let mt=Number.isFinite(vt)&&vt>0?vt:6e3;if(mt=Math.round(Math.max(1500,Math.min(2e4,mt))),a+mt>3e4&&(mt=3e4-a),mt<1500||(s.push({type:"goto",x:Math.round(Lt*100)/100,z:Math.round(Pt*100)/100,ms:mt,reverse:ht}),a+=mt,s.length>=10))break;continue}if(lt==="face"){let xt=o((nt=(tt=(at=(Y=(et=pt==null?void 0:pt.heading)!=null?et:pt==null?void 0:pt.deg)!=null?Y:pt==null?void 0:pt.degrees)!=null?at:pt==null?void 0:pt.angle)!=null?tt:pt==null?void 0:pt.yaw)!=null?nt:pt==null?void 0:pt.target);if(xt===null)continue;xt=(xt%360+360)%360,xt>180&&(xt-=360);let Lt=Number.isFinite(vt)&&vt>0?vt:3e3;if(Lt=Math.round(Math.max(800,Math.min(8e3,Lt))),a+Lt>3e4&&(Lt=3e4-a),Lt<800||(s.push({type:"face",heading:Math.round(xt*10)/10,ms:Lt,reverse:!1}),a+=Lt,s.length>=10))break;continue}if(lt==="stop"?vt=300:((!Number.isFinite(vt)||vt<=0)&&(vt=lt==="left"||lt==="right"?550:850),vt=Math.round(Math.max(150,Math.min(5e3,vt)))),a+vt>3e4){if(vt=3e4-a,vt<150)break;lt==="stop"&&(vt=150)}if(s.push({type:lt,ms:vt}),a+=vt,s.length>=10)break}if(!s.length){const K=E0(t);K.length&&(s.push(...K),n||(n=t.replace(/```/g,"").trim().slice(0,300)))}if(!s.length){const K=t.replace(/```/g,"").replace(/\s+/g," ").trim();n||(n=K?K.slice(0,260):"Модель вернула пустой ответ (попробуйте увеличить max_tokens или сменить модель)"),s.push({type:"stop",ms:300}),t&&console.warn("[RoboVision] Ответ модели без действий, fallback stop:",t.slice(0,300))}return{thought:String(n).trim().slice(0,400),actions:s}}const Jo="robovision.settings.v1",zo=.95,lr=.95,We={width:4,height:1.2,depth:.3},Hr={crate:{min:.2,max:2},wall:{min:.2,max:10}},Vr=16,yl=.45,w0=3,Wr=4,ur={endpoint:"https://api.openai.com/v1",apiKey:"",model:"gpt-4o-mini",intervalMs:1e3,frames:1,useProxy:!1,proxyBase:""},ko={crate:"оранжевый ящик",wall:"серая стена",barrel:"малиновая бочка",cone:"синий конус"},ie=i=>document.querySelector(i),nn=(i,t,e)=>Math.max(t,Math.min(e,i)),T0=3600*24*365;function Un(i){const t=`${i}=`;for(const e of document.cookie.split(";")){const n=e.trim();if(!n.startsWith(t))continue;const r=n.slice(t.length);try{return decodeURIComponent(r)}catch(s){return r}}return null}function bi(i,t){const e=location.protocol==="https:"?"; Secure":"";document.cookie=`${i}=${encodeURIComponent(String(t))}; Path=/; Max-Age=${T0}; SameSite=Strict${e}`}function ta(i){bi("rv_endpoint",i.endpoint),bi("rv_api_key",i.apiKey),bi("rv_model",i.model),bi("rv_interval",i.intervalMs),bi("rv_frames",i.frames),bi("rv_use_proxy",i.useProxy?"1":"0"),bi("rv_proxy_base",i.proxyBase||"");try{localStorage.removeItem(Jo)}catch(t){}}function C0(){return Un("rv_endpoint")!==null||Un("rv_api_key")!==null||Un("rv_model")!==null}function R0(){var r,s,a;let i=null;try{const o=localStorage.getItem(Jo);o&&(i=JSON.parse(o)),localStorage.removeItem(Jo)}catch(o){}const t=Un("rv_endpoint"),e=Un("rv_api_key"),n=Un("rv_model");if(t!==null||e!==null||n!==null)return Ns({endpoint:t!=null?t:ur.endpoint,apiKey:e!=null?e:"",model:n!=null?n:ur.model,intervalMs:(r=Un("rv_interval"))!=null?r:ur.intervalMs,frames:(s=Un("rv_frames"))!=null?s:ur.frames,useProxy:Un("rv_use_proxy")==="1",proxyBase:(a=Un("rv_proxy_base"))!=null?a:""});if(i){const o=Ns(_n(_n({},ur),i));return ta(o),o}return _n({},ur)}function Ns(i){var n,r,s,a;let t=String((n=i.endpoint)!=null?n:"").trim(),e=!!i.useProxy;return t.startsWith("/proxy/sandbase")&&(t="https://api.sandbase.ai"+t.slice(15),e=!0),{endpoint:t,apiKey:String((r=i.apiKey)!=null?r:"").trim(),model:String((s=i.model)!=null?s:"").trim(),intervalMs:nn(Math.round(Number(i.intervalMs)||1e3),800,15e3),frames:nn(Math.round(Number(i.frames)||1),1,3),useProxy:e,proxyBase:String((a=i.proxyBase)!=null?a:"").trim()}}function P0(i){if(!i)return!1;const t=i.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||i.isContentEditable}function ws(i,t,e){const n=Math.cos(e),r=Math.sin(e),s=i*n-t*r;return{ahead:-(i*r+t*n),right:s}}function Xr(i){i.traverse(t=>{if(t.geometry&&t.geometry.dispose(),t.material){const e=Array.isArray(t.material)?t.material:[t.material];for(const n of e)n.map&&n.map.dispose(),n.dispose()}})}function L0(i){const t=i.map(({geo:n,pos:r=[0,0,0],rot:s=[0,0,0]})=>{const a=n.index?n.toNonIndexed():n.clone();n.dispose();const o=new Ae().compose(new O(r[0],r[1],r[2]),new fi().setFromEuler(new Pn(s[0],s[1],s[2])),new O(1,1,1));return a.applyMatrix4(o),a}),e=h0(t,!1);return t.forEach(n=>n.dispose()),e}function I0(){return tn(this,null,function*(){const i=yield new p0().init();let t=R0();const e=ie("#app"),n=ie("#scene"),r=ie("#statusText"),s=ie("#goalChip"),a=ie("#goalChipText"),o=ie("#aiSay"),c=ie("#wasmBadge"),u=ie("#povPreview").getContext("2d",{alpha:!1}),f=ie("#modal"),p=ie("#toasts"),m=ie("#hint"),g=ie("#btnPov"),v=ie("#btnPause"),d=ie("#btnCloseModal"),h=ie("#btnResume"),y=ie("#btnTest"),M=ie("#btnShowKey"),S=ie("#inEndpoint"),D=ie("#inApiKey"),w=ie("#inModel"),b=ie("#inUseProxy"),L=ie("#inProxyBase"),W=ie("#inInterval"),x=ie("#inFrames"),T=ie("#testResult"),Z=ie("#btnFullscreen"),it=ie("#fsCta"),F=ie("#btnFsCta"),et=ie("#btnFsCtaClose"),Y=ie("#resizePanel"),at=ie("#resizeTitle"),tt=ie("#btnResizeClose"),nt=ie("#sizeX"),K=ie("#sizeY"),lt=ie("#sizeZ"),vt=ie("#sizeXOut"),pt=ie("#sizeYOut"),$=ie("#sizeZOut");ie("#objectPicker");const ht=[...document.querySelectorAll(".object-picker button[data-object]")],xt=navigator.hardwareConcurrency||4,Lt=navigator.deviceMemory||4,Pt=xt<=4||Lt<=2,mt={frameInterval:1e3/30,renderScale:Pt?.9:1,minScale:.6,fps:30,lowWindows:0,adaptAfter:0},P={mode:"manual",camera:"orbit",paused:!1,tool:"view",aiBusy:!1,actionQueue:[],pendingPlan:null,lastAiLatencyMs:1800,nextDecisionAt:0,lastError:"",lastThought:"",selectedObstacleId:null,objectType:"crate",conservative:!1,rateLimitedUntil:0,backoffMs:8e3,transientBackoffMs:5e3,waitLabel:"API 429: лимит",last429Notice:-1e9,lastTransientNotice:-1e9,visionFallbackNoticed:!1,autoModelTried:!1,telemetryMode:!1,stuckNotice:!1,lastStuckNoticeAt:-1e9,visionBlockedUntil:0,visionRetryDelayMs:3e4,telemetryNoticeShown:!1};let Ot=0,z=0,Te="",Ut=0,qt="",kt=0,ne=-1e9,jt=0,Gt=null;e.dataset.tool=P.tool;const _e=[];for(let _=0;_<Wr;_++){const I=new Uint8Array(qe*Oe*4);_e.push({u8:I,imageData:new ImageData(new Uint8ClampedArray(I.buffer),qe,Oe)})}let C=0,A=0;const Q=document.createElement("canvas");Q.width=qe,Q.height=Oe;const rt=Q.getContext("2d",{alpha:!1});function gt(){_e[C].u8.set(i.getPixelBuffer()),C=(C+1)%Wr,A=Math.min(Wr,A+1)}function ut(_){return new Promise((I,N)=>{const B=new FileReader;B.onload=()=>I(String(B.result||"")),B.onerror=()=>N(B.error||new Error("FileReader error")),B.readAsDataURL(_)})}function $t(_){return tn(this,null,function*(){const I=Math.min(_,A),N=[];for(let B=I;B>=1;B--){const G=(C-B+Wr*2)%Wr;rt.putImageData(_e[G].imageData,0,0);let j="";if(typeof Q.toBlob=="function")try{const ft=yield new Promise(At=>Q.toBlob(At,"image/jpeg",.62));ft&&(j=yield ut(ft))}catch(ft){}if(!j)try{j=Q.toDataURL("image/jpeg",.62)}catch(ft){console.warn("[RoboVision] Не удалось закодировать POV-кадр:",ft)}j&&N.push(j)}return N})}const Bt=[];function ot(_,I="idle"){const N=`${_}|${I}`;N!==Te&&(Te=N,r.textContent=_,e.dataset.status=I)}function Mt(_,I=!1){if(!_){o.classList.add("hidden"),o.textContent="";return}o.textContent=_,o.classList.toggle("error",I),o.classList.remove("hidden")}function yt(_,I="info"){const N=document.createElement("div");for(N.className=`toast ${I}`,N.textContent=_,p.appendChild(N);p.children.length>3;)p.removeChild(p.firstChild);setTimeout(()=>{N.classList.add("out"),setTimeout(()=>N.remove(),260)},3e3)}function _t(_,I=0){clearTimeout(jt),m.textContent=_,m.classList.remove("hidden"),I>0&&(jt=setTimeout(()=>m.classList.add("hidden"),I))}const ce=new Jl({canvas:n,antialias:!1,alpha:!1,stencil:!1,depth:!0,powerPreference:"default"});ce.setPixelRatio(Math.min(window.devicePixelRatio||1,1)*mt.renderScale),ce.setSize(window.innerWidth,window.innerHeight,!1),ce.outputColorSpace=wn,ce.toneMapping=jn,ce.shadowMap.enabled=!1;const Ct=new Kg;Ct.background=new ae(13624567),Ct.fog=new ca(13624567,38,95);{const I=new dr(110,12,6),N=I.attributes.position,B=new Float32Array(N.count*3),G=new ae(5215206),j=new ae(14938367),ft=new ae;for(let st=0;st<N.count;st++){const Nt=Math.max(0,N.getY(st)/110);ft.copy(j).lerp(G,Math.pow(Nt,.55)),B[st*3]=ft.r,B[st*3+1]=ft.g,B[st*3+2]=ft.b}I.setAttribute("color",new mn(B,3));const At=new se(I,new Qe({vertexColors:!0,side:Ye,depthWrite:!1,fog:!1}));At.frustumCulled=!1,At.renderOrder=-1,Ct.add(At)}const Ft=new r0(16777215,9349320,1.45);Ct.add(Ft);const Tt=new hl(16774111,2.3);Tt.position.set(14,24,12),Ct.add(Tt);const It=new hl(12376319,.55);It.position.set(-12,9,-14),Ct.add(It);{const _=new se(new Ri(100,24),new Qe({color:9677766}));_.rotation.x=-Math.PI/2,_.position.y=-.16,Ct.add(_);const I=new se(new dn(Tn+.45,Tn+.65,.16,32),new Qe({color:15660025}));I.position.y=-.08,Ct.add(I);const N=new c0(Tn*2,24,9348802,12570848);N.scale.set(.98,1,.98),N.position.y=.007,N.material.transparent=!0,N.material.opacity=.55,N.material.depthWrite=!1,Ct.add(N);const B=new se(new pr(Tn+.42,.09,5,40),new Qe({color:2282478}));B.rotation.x=Math.PI/2,B.position.y=.04,Ct.add(B)}{const I=new dn(.55,.8,1,5),N=new Qe({color:11584988}),B=new e0(I,N,10),G=new Le;for(let j=0;j<10;j++){const ft=j/10*Math.PI*2+.3,At=28+j%3*3.5,st=5+j*7%6;G.position.set(Math.cos(ft)*At,st/2-.16,Math.sin(ft)*At),G.rotation.set(0,j*.8,0),G.scale.set(1,st,1),G.updateMatrix(),B.setMatrixAt(j,G.matrix)}B.instanceMatrix.needsUpdate=!0,Ct.add(B)}{const _=new se(new qr(2.1,2.2,28),new Qe({color:3718648,transparent:!0,opacity:.35,depthWrite:!1,side:on}));_.rotation.x=-Math.PI/2,_.position.y=.01,Ct.add(_)}const R=new sn(52,window.innerWidth/window.innerHeight,.1,180);R.position.set(5.4,4.6,7.4);const J=new u0(R,n);J.target.set(0,.45,0),J.enableDamping=!0,J.dampingFactor=.085,J.enablePan=!1,J.minDistance=3.2,J.maxDistance=26,J.minPolarAngle=.22,J.maxPolarAngle=Math.PI*.47,J.rotateSpeed=.65,J.zoomSpeed=.9,J.touches={ONE:si.ROTATE,TWO:si.DOLLY_ROTATE},J.update();const wt=new sn(72,qe/Oe,.05,180),U=new sn(72,window.innerWidth/window.innerHeight,.05,180);wt.rotation.order="YXZ",U.rotation.order="YXZ";const dt=new hi(qe,Oe,{minFilter:Xe,magFilter:Xe,depthBuffer:!0,stencilBuffer:!1});dt.texture.generateMipmaps=!1;const H=new pn,ct=Et();H.add(ct.group),Ct.add(H);function Et(){const _=new pn,I={wheelGroups:[],frontWheels:[]};I.group=_;const N=new Ce({color:15660283}),B=new Ce({color:1714491}),G=new Ce({color:959977}),j=new Ce({color:1712942}),ft=new Ce({color:6333946}),At=new Ce({color:662060,emissive:664896,emissiveIntensity:.7}),st=new Ce({color:2282478,emissive:2282478,emissiveIntensity:2.4}),Nt=new Ce({color:16731501,emissive:16731501,emissiveIntensity:1.8}),Rt=new Ce({color:16756768,emissive:16756768,emissiveIntensity:2.2}),Qt=new Qe({color:2282478,side:Ye,fog:!1}),le=(ln,yn)=>{const un=new se(L0(ln),yn);return _.add(un),un};le([{geo:new Dn(.78,.24,1.28,2,.08),pos:[0,.34,0]},{geo:new Dn(.64,.26,.66,2,.09),pos:[0,.57,.08]}],N),le([{geo:new Dn(.68,.1,1.16,2,.04),pos:[0,.215,0]},{geo:new Dn(.7,.08,.08,2,.03),pos:[0,.24,-.66]},{geo:new Dn(.7,.08,.08,2,.03),pos:[0,.24,.66]},{geo:new dn(.055,.075,.16,8),pos:[0,.76,-.05]},{geo:new dn(.012,.012,.32,6),pos:[.18,.82,.2]}],B),le([{geo:new Dn(.03,.08,.8,2,.01),pos:[.398,.36,0]},{geo:new Dn(.03,.08,.8,2,.01),pos:[-.398,.36,0]},{geo:new dn(.045,.045,.09,8),pos:[0,.86,-.05],rot:[Math.PI/2,0,0]}],G),le([{geo:new Dn(.48,.18,.04,2,.02),pos:[0,.59,-.255],rot:[-.28,0,0]},{geo:new Dn(.46,.16,.04,2,.02),pos:[0,.59,.415],rot:[.3,0,0]}],At),le([{geo:new dr(.06,8,6),pos:[.24,.4,-.64]},{geo:new dr(.06,8,6),pos:[-.24,.4,-.64]}],st),le([{geo:new rn(.16,.06,.03),pos:[.24,.4,.648]},{geo:new rn(.16,.06,.03),pos:[-.24,.4,.648]}],Nt);const de=new se(new dr(.04,8,6),Rt);de.position.set(.18,.99,.2),_.add(de),I.antennaTip=de;const he=.19,Yt=new dn(he,he,.16,12);Yt.rotateZ(Math.PI/2);const fe=new dn(.085,.085,.17,8);fe.rotateZ(Math.PI/2);for(const ln of[-1,1])for(const yn of[-1,1]){const un=new pn;un.position.set(yn*.47,he,ln*.41);const kn=new pn;kn.add(new se(Yt,j),new se(fe,ft)),un.add(kn),_.add(un),I.wheelGroups.push({spin:kn,front:ln<0}),ln<0&&I.frontWheels.push(un)}const we=new se(new rn(.94,.38,1.44),Qt);we.position.set(0,.34,0),_.add(we);const Ge=new se(new rn(.78,.4,.82),Qt);Ge.position.set(0,.57,.08),_.add(Ge);const Fe=new se(new qr(.72,.84,20),new Qe({color:2282478,transparent:!0,opacity:.6,depthWrite:!1,side:on}));Fe.rotation.x=-Math.PI/2,Fe.position.y=.018,_.add(Fe);const Je=new se(new Ri(.72,16),new Qe({color:660516,transparent:!0,opacity:.22,depthWrite:!1}));return Je.rotation.x=-Math.PI/2,Je.scale.set(.72,1.02,1),Je.position.y=.012,_.add(Je),I.eyeMat=st,I.wheelRadius=he,I}const ee={crate:{r:.62,height:.95,make:pe},wall:{r:2,height:We.height,width:We.width,depth:We.depth,make:xe},barrel:{r:.5,height:1.12,make:Ee},cone:{r:.44,height:1,make:ue}};function pe(){const _=new pn,I=new Ce({color:16096779}),N=new Ce({color:11817737}),B=new se(new Dn(.95,.95,.95,2,.055),I);B.position.y=.475,_.add(B);for(const G of[.24,.72]){const j=new se(new rn(.985,.09,.985),N);j.position.y=G,_.add(j)}return _}function xe(){const _=new pn,I=new Ce({color:9146521}),N=new Ce({color:11975361}),B=new Ce({color:6120043}),G=new se(new rn(We.width,We.height-.12,We.depth),I);G.position.y=(We.height-.12)/2,_.add(G);const j=new se(new rn(We.width+.04,.12,We.depth+.04),N);j.position.y=We.height-.06,_.add(j);const ft=new se(new rn(We.width+.06,.08,We.depth+.06),B);return ft.position.y=.04,_.add(ft),_}function Ee(){const _=new pn,I=new Ce({color:14753096}),N=new Ce({color:8917815}),B=new se(new dn(.43,.43,1.12,12),I);B.position.y=.56,_.add(B);for(const G of[.26,.86]){const j=new se(new pr(.432,.03,6,16),N);j.rotation.x=Math.PI/2,j.position.y=G,_.add(j)}return _}function ue(){const _=new pn,I=new Ce({color:2450411}),N=new Ce({color:16317180}),B=new Ce({color:1981066}),G=new se(new dn(.46,.46,.06,12),B);G.position.y=.03,_.add(G);const j=new se(new la(.42,1,14),I);j.position.y=.5,_.add(j);const ft=new se(new pr(.22,.04,6,14),N);return ft.rotation.x=Math.PI/2,ft.position.y=.5,_.add(ft),_}const te=[],Vt=[];let Ln=1,Zn=0,mi=-1,Er=NaN;function gi(_,I){return _.type==="crate"&&_.topHeight<=I+yl+1e-4}function br(_,I,N,B,G){const j=Math.max(.05,Number(B)||We.width),ft=Math.max(.05,Number(G)||We.depth),At=j/ft;let st=Math.max(1,Math.round(Math.sqrt(Vr*At))),Nt=Math.max(1,Math.round(Math.sqrt(Vr/At)));for(st=Math.min(st,Vr),Nt=Math.min(Nt,Vr);st*Nt>Vr;)st>=Nt?st--:Nt--;st=Math.max(1,st),Nt=Math.max(1,Nt);const Rt=j/st,Qt=ft/Nt,le=.5*Math.hypot(Rt,Qt)+.005,de=Math.cos(N||0),he=Math.sin(N||0),Yt=[];for(let fe=0;fe<Nt;fe++)for(let we=0;we<st;we++){const Ge=-j/2+(we+.5)*Rt,Fe=-ft/2+(fe+.5)*Qt;Yt.push({x:_+Ge*de+Fe*he,z:I-Ge*he+Fe*de,r:le})}return Yt}function Ni(_){var I,N;return _.type==="wall"?br(_.x,_.z,((N=(I=_.group)==null?void 0:I.rotation)==null?void 0:N.y)||0,_.width,_.depth):[{x:_.x,z:_.z,r:_.r}]}function Qr(_,I,N,B){return _==="wall"?br(I,N,0,B.width,B.depth):[{x:I,z:N,r:B.r}]}function Ws(_,I,N,B){const G=Qr(_,I,N,B);for(const j of te){const ft=Math.hypot(j.x-I,j.z-N);if(_==="crate"&&j.type==="crate"){if(ft<(j.r+B.r)*.75)return!0;continue}if(_!=="wall"&&j.type!=="wall"){if(ft<j.r+B.r+.15)return!0;continue}const At=Ni(j);for(const st of G)for(const Nt of At)if(Math.hypot(st.x-Nt.x,st.z-Nt.z)<st.r+Nt.r+.15)return!0}return!1}function Xs(_,I,N,B){return Qr(_,I,N,B).some(j=>Math.hypot(j.x-i.x,j.z-i.z)<j.r+.9)}function E(_,I,N=.75){return te.some(B=>Ni(B).some(G=>Math.hypot(G.x-_,G.z-I)<G.r+N))}function k(){const _=[];for(const I of te)if(!gi(I,z))for(const N of Ni(I))_.push(N);i.setObstacles(_),mi=Zn,Er=z}function X(){Zn++,k()}function q(){(mi!==Zn||Math.abs(Er-z)>.003)&&k()}function V(_,I,N,{silent:B=!1,rotation:G=null}={}){var he,Yt,fe;if(te.length>=nu)return B||yt("Достигнут лимит объектов","warn"),null;const j=ee[_];if(!j)return null;const ft=j.make();ft.position.set(I,0,N),ft.rotation.y=G!=null?G:_==="crate"||_==="wall"?0:Math.random()*Math.PI*2;const At=_==="wall"?new Ri(.5,16):new Ri(j.r*1.35,14),st=new se(At,new Qe({color:661030,transparent:!0,opacity:.17,depthWrite:!1}));_==="wall"&&st.scale.set((j.width||We.width)*1.12,(j.depth||We.depth)*1.8,1),st.rotation.x=-Math.PI/2,st.position.y=.011,st.raycast=()=>{},ft.add(st);const Nt=Ln++;ft.userData={kind:"obstacle",id:Nt},Ct.add(ft);const Rt=(he=j.width)!=null?he:lr,Qt=(Yt=j.height)!=null?Yt:lr,le=(fe=j.depth)!=null?fe:lr,de={id:Nt,type:_,x:I,z:N,r:j.r,height:Qt,topHeight:Qt,width:Rt,depth:le,baseWidth:Rt,baseHeight:Qt,baseDepth:le,sx:1,sy:1,sz:1,group:ft,blob:st};return te.push(de),X(),de}function bt(_){const I=te.findIndex(B=>B.id===_);if(I<0)return!1;const[N]=te.splice(I,1);return P.selectedObstacleId===_&&zt(),Ct.remove(N.group),Xr(N.group),X(),!0}function Dt(_){vt.textContent=`${_.width.toFixed(2)} м`,pt.textContent=`${_.height.toFixed(2)} м`,$.textContent=`${_.depth.toFixed(2)} м`}function zt(){P.selectedObstacleId=null,Y.classList.add("hidden")}function Wt(_){if(!_||!Hr[_.type])return;const I=Hr[_.type],N=_.type==="wall";P.selectedObstacleId=_.id,at&&(at.textContent=N?"Размер стены":"Размер ящика"),Y.setAttribute("aria-label",N?"Размер стены":"Размер ящика");for(const B of[nt,K,lt])B.min=String(I.min),B.max=String(I.max);nt.value=String(_.width),K.value=String(_.height),lt.value=String(_.depth),Dt(_),Y.classList.remove("hidden"),_t(N?"Стена выбрана: X / Y / Z до 10 м":"Ящик выбран: X / Y / Z · ступенька ≤ 0.45 м от текущей высоты",0)}function Kt(){const _=te.find(st=>st.id===P.selectedObstacleId);if(!_||!Hr[_.type])return;const I=Hr[_.type],N=_.baseWidth||lr,B=_.baseHeight||lr,G=_.baseDepth||lr,j=nn(parseFloat(nt.value)||N,I.min,I.max),ft=nn(parseFloat(K.value)||B,I.min,I.max),At=nn(parseFloat(lt.value)||G,I.min,I.max);_.width=j,_.height=ft,_.depth=At,_.topHeight=ft,_.sx=j/N,_.sy=ft/B,_.sz=At/G,_.group.scale.set(_.sx,_.sy,_.sz),_.type==="wall"?_.r=Math.max(.22,Math.hypot(j/2,At/2)):_.r=Math.max(.22,.62*Math.sqrt((_.sx*_.sx+_.sz*_.sz)/2)),_.blob&&(_.blob.position.y=.011/Math.max(.2,_.sy)),Dt(_),X()}function Zt(_,I,N){const B=I-_.x,G=N-_.z,j=Math.cos(_.group.rotation.y),ft=Math.sin(_.group.rotation.y),At=B*j-G*ft,st=B*ft+G*j,Nt=.34;return Math.abs(At)<=_.width*.5+Nt&&Math.abs(st)<=_.depth*.5+Nt}function Jt(_,I,N){let B=0;for(const G of te)Zt(G,_,I)&&(G.topHeight>N+yl+1e-4||G.topHeight>B&&(B=G.topHeight));return B}function be(_,I){const N=new pn;N.position.set(_,0,I);const B=new Ce({color:1096065,emissive:1096065,emissiveIntensity:1.7}),G=new se(new pr(.82,.065,6,28),B);G.rotation.x=Math.PI/2,G.position.y=.05,N.add(G);const j=new Qe({color:3462041,transparent:!0,opacity:.18,depthWrite:!1,side:on}),ft=new se(new Ri(.76,24),j);ft.rotation.x=-Math.PI/2,ft.position.y=.025,N.add(ft);const At=new Qe({color:1096065,transparent:!0,opacity:.36,depthWrite:!1,side:on,fog:!1}),st=new se(new dn(.06,.24,7.5,8,1,!0),At);st.position.y=3.75,st.renderOrder=2,N.add(st);const Nt=new Ce({color:3462041,emissive:1096065,emissiveIntensity:2.2}),Rt=new se(new ha(.28,0),Nt);return Rt.position.y=2.2,N.add(Rt),{id:0,x:_,z:I,group:N,ring:G,disc:ft,beam:st,diamond:Rt,ringMat:B,discMat:j,beamMat:At,diamondMat:Nt}}function ze(_,I,{silent:N=!1}={}){if(Vt.length>=12)return N||yt("Максимум 12 целей","warn"),null;const B=Vt.length===0,G=be(_,I);return G.id=Ln++,G.group.userData={kind:"goal",id:G.id},Ct.add(G.group),Vt.push(G),Xt(!0),P.mode==="ai"&&!P.paused&&(B&&(cn(),P.actionQueue.length=0,ot("ИИ: думает…","thinking")),P.nextDecisionAt=0),N||yt(`Цель #${Vt.length} добавлена`,"success"),G}function Re(_){const I=Vt.findIndex(B=>B.id===_);if(I<0)return!1;const[N]=Vt.splice(I,1);return Ct.remove(N.group),Xr(N.group),I===0&&P.mode==="ai"&&(cn(),P.actionQueue.length=0,P.nextDecisionAt=0,Vt.length||(ot("Цель не задана — поставьте цель","idle"),Mt(""))),Xt(!0),!0}function Mn(_,I){const N=new Qe({color:3462041,transparent:!0,opacity:.9,side:on,depthWrite:!1}),B=new se(new qr(.72,.92,40),N);B.rotation.x=-Math.PI/2,B.position.set(_,.07,I),Ct.add(B),Bt.push({mesh:B,mat:N,age:0,life:.8})}function ye(){if(!Vt.length)return;const _=Vt[0],I=i.x-_.x,N=i.z-_.z;I*I+N*N>zo*zo||(Ct.remove(_.group),Xr(_.group),Vt.shift(),Mn(_.x,_.z),Xt(!0),Vt.length?yt("Цель достигнута! Следующая цель…","success"):yt("Цель достигнута","success"),P.mode==="ai"&&(cn(),P.actionQueue.length=0,P.stuckNotice=!1,P.nextDecisionAt=0,Vt.length||(ot("Цель не задана — поставьте цель","idle"),Mt(""))))}function Xt(_=!1){const I=performance.now();if(!_&&I-Ut<250)return;if(Ut=I,!Vt.length){qt!=="none"&&(qt="none",a.textContent="Цель не задана",s.classList.remove("has-goal"));return}const N=Vt[0],B=Math.hypot(N.x-i.x,N.z-i.z),j=`Цель #1${Vt.length>1?` (+${Vt.length-1})`:""} · ${B.toFixed(1)} м`;j!==qt&&(qt=j,a.textContent=j,s.classList.add("has-goal"))}function Kn(){const _=Math.sin(i.yaw),I=Math.cos(i.yaw),N=i.x-_*.08,B=i.z-I*.08,G=.92+Ot;wt.position.set(N,G,B),wt.rotation.set(-.08,i.yaw,0),wt.updateMatrixWorld(),U.position.set(N,G,B),U.rotation.set(-.08,i.yaw,0),U.updateMatrixWorld()}let me=!1,In=typeof ce.readRenderTargetPixelsAsync=="function";function Fi(){if(!i.ready||P.paused){me=!1;return}i.preparePov(),u.putImageData(i.getImageData(),0,0),gt(),me=!1}function _i(){if(!i.ready||me)return;Kn();const _=H.visible;H.visible=!1,ce.setRenderTarget(dt),ce.render(Ct,wt),ce.setRenderTarget(null),H.visible=_;const I=i.getPixelBuffer();if(me=!0,In)ce.readRenderTargetPixelsAsync(dt,0,0,qe,Oe,I).then(Fi).catch(()=>{In=!1;try{ce.readRenderTargetPixels(dt,0,0,qe,Oe,I),Fi()}catch(N){me=!1}});else try{ce.readRenderTargetPixels(dt,0,0,qe,Oe,I),Fi()}catch(N){me=!1}}function wr(_){if(_-kt<900)return;kt=_;const I=i.takeTiming(),N=I.avgMs<.01?"<0.01":I.avgMs.toFixed(1),B=Math.max(1,Math.round(mt.fps));c.textContent=`${B} FPS · ${i.useWasm?"WASM":"JS"} ${N}мс`,c.classList.toggle("fallback",!i.useWasm),c.title=i.useWasm?`WASM: физика, коллизии, лучи и POV-кадр. Масштаб рендера ${Math.round(mt.renderScale*100)}%, цель 30 FPS`:`JS fallback. Масштаб рендера ${Math.round(mt.renderScale*100)}%, цель 30 FPS`}let ge=0,an=null;function cn(){if(ge++,P.pendingPlan=null,an){try{an.abort("cancelled")}catch(_){}an=null}P.aiBusy=!1}function ke(_){const I=i.sense();let N=null;if(Vt.length){const G=Vt[0],j=G.x-i.x,ft=G.z-i.z,At=Math.hypot(j,ft),st=ws(j,ft,i.yaw);N={x:G.x,z:G.z,distance:At,ahead:st.ahead,right:st.right,bearingDeg:Math.atan2(-st.right,st.ahead)*180/Math.PI}}const B=te.map(G=>{var le,de,he,Yt,fe,we;let j=G.x,ft=G.z;if(G.type==="wall"){const Ge=((de=(le=G.group)==null?void 0:le.rotation)==null?void 0:de.y)||0,Fe=Math.cos(Ge),Je=Math.sin(Ge),ln=i.x-G.x,yn=i.z-G.z,un=ln*Fe-yn*Je,kn=ln*Je+yn*Fe,Vi=nn(un,-G.width/2,G.width/2),Wi=nn(kn,-G.depth/2,G.depth/2);j=G.x+Vi*Fe+Wi*Je,ft=G.z-Vi*Je+Wi*Fe}const At=j-i.x,st=ft-i.z,Nt=Math.hypot(At,st),Rt=ws(At,st,i.yaw),Qt={type:G.type,x:G.x,z:G.z,distance:Nt,ahead:Rt.ahead,right:Rt.right,r:G.r,width:G.width,depth:G.depth,height:(Yt=(he=G.topHeight)!=null?he:G.height)!=null?Yt:0,climbable:gi(G,z)};if(G.type==="wall"){const Ge=((we=(fe=G.group)==null?void 0:fe.rotation)==null?void 0:we.y)||0,Fe=Math.cos(Ge),Je=Math.sin(Ge),ln=G.width/2,yn=G.depth/2;let un=1/0,kn=-1/0,Vi=1/0,Wi=-1/0;for(const[Ca,Ra]of[[-ln,-yn],[ln,-yn],[ln,yn],[-ln,yn]]){const Jr=G.x+Ca*Fe+Ra*Je,ts=G.z-Ca*Je+Ra*Fe;Jr<un&&(un=Jr),Jr>kn&&(kn=Jr),ts<Vi&&(Vi=ts),ts>Wi&&(Wi=ts)}Qt.xMin=un,Qt.xMax=kn,Qt.zMin=Vi,Qt.zMax=Wi}return Qt}).filter(G=>G.distance<=14).sort((G,j)=>G.distance-j.distance).slice(0,8);return{robot:{x:i.x,z:i.z,yaw:i.yaw,y:z},arenaRadius:Tn,goal:N,extraGoals:Math.max(0,Vt.length-1),obstacles:B,sensors:I,framesCount:_,stuck:!!P.stuckNotice}}function Tr(_){const I={forward:"вперёд",backward:"назад",left:"влево",right:"вправо",stop:"стоп",goto:"к точке",face:"курс"};return _.map(N=>N.type==="goto"?`точка (${N.x}, ${N.z})`:N.type==="face"?`курс ${N.heading}°`:`${I[N.type]||N.type} ${N.ms} мс`).join(" → ")}function Oi(_){P.lastError=_,ot("Ошибка ИИ","error"),Mt(_,!0),yt(`ИИ: ${String(_).slice(0,120)}`,"error")}function Cr(_){if(!_)return 0;const I=Number(_);if(Number.isFinite(I)&&I>0)return Math.min(18e4,Math.round(I*1e3));const N=Date.parse(_);return Number.isFinite(N)?Math.min(18e4,Math.max(0,N-Date.now())):0}function su(_){const I=performance.now();P.waitLabel="API 429: лимит",P.conservative=!0;const N=Cr(_==null?void 0:_.retryAfter),B=Math.max(N,P.backoffMs,5e3);P.rateLimitedUntil=I+B,P.nextDecisionAt=P.rateLimitedUntil,P.backoffMs=Math.min(9e4,Math.max(8e3,Math.round(P.backoffMs*1.8))),P.lastError=(_==null?void 0:_.message)||"HTTP 429";const G=Math.ceil(B/1e3);ot(`API 429: лимит, повтор через ${G} с`,"error"),Mt(`Лимит API (429). Пауза ${G} с; запросы теперь по 1 кадру и реже. Если 429 повторяется — увеличьте паузу между запросами, проверьте лимиты/баланс тарифа или смените модель.`,!0),I-P.last429Notice>12e3&&(P.last429Notice=I,yt("API 429 (слишком много запросов): пауза увеличена, 1 кадр на запрос","warn"))}function ou(_,I){const N=performance.now();P.waitLabel=`API ${I}: сервис недоступен`;const B=Cr(_==null?void 0:_.retryAfter),G=Math.max(B,P.transientBackoffMs,3e3);P.rateLimitedUntil=N+G,P.nextDecisionAt=P.rateLimitedUntil,P.transientBackoffMs=Math.min(6e4,Math.max(5e3,Math.round(P.transientBackoffMs*1.8))),P.lastError=(_==null?void 0:_.message)||`HTTP ${I}`;const j=Math.ceil(G/1e3);ot(`API ${I}: сервис недоступен, повтор через ${j} с`,"error");const ft=String((_==null?void 0:_.message)||"").replace(/\s+/g," ").slice(0,220);/safety screening/i.test(ft)?Mt(`Провайдер (${(_==null?void 0:_.provider)||"API"}) вернул 503: сервис проверки изображений временно недоступен. Это сбой на стороне API, не запроса. POV-кадры не принимаются; повтор через ${j} с.`,!0):Mt(`Vision-запрос: API ${I}. Повтор через ${j} с. ${ft?`Ответ: ${ft}. `:""}Проверьте «Проверить API» (текст + vision), статус провайдера или смените модель на vision-совместимую.`,!0),N-P.lastTransientNotice>15e3&&(P.lastTransientNotice=N,yt(`API ${I}: сервер временно недоступен, пауза ${j} с`,"warn"))}function qs(_,I={},N=!1){if(P.actionQueue.length){P.pendingPlan={plan:_,opts:I,wasTelemetry:N},ot(au(),"executing");return}$s(_,I),N&&yt("POV-кадры снова работают","success")}function au(){return P.telemetryMode?"ИИ: телеметрия (vision 503)":"ИИ: выполняет"}function Ys(_){return{x:i.x,z:i.z,yaw:i.yaw,goalX:_!=null&&_.goal?_.goal.x:null,goalZ:_!=null&&_.goal?_.goal.z:null}}function cu(_,I){if(_.type!=="goto"||!I)return _;const N=Vt.length?Vt[0]:null;if(I.goalX!==null&&I.goalZ!==null&&Math.hypot(_.x-I.goalX,_.z-I.goalZ)<=2.2&&N)return Gn(_n({},_),{x:N.x,z:N.z});const B=Math.hypot(i.x-I.x,i.z-I.z);let G=i.yaw-I.yaw;for(;G>Math.PI;)G-=Math.PI*2;for(;G<-Math.PI;)G+=Math.PI*2;if(B<.05&&Math.abs(G)<.03)return _;const j=ws(_.x-I.x,_.z-I.z,I.yaw),ft=i.x-Math.sin(i.yaw)*j.ahead+Math.cos(i.yaw)*j.right,At=i.z-Math.cos(i.yaw)*j.ahead-Math.sin(i.yaw)*j.right;return Gn(_n({},_),{x:Math.round(nn(ft,-17.2,17.2)*100)/100,z:Math.round(nn(At,-17.2,17.2)*100)/100})}function $s(_,I={}){P.pendingPlan=null,P.stuckNotice=!1;const N=I.origin||null;P.actionQueue=_.actions.map(At=>{const st=cu(At,N),Nt=Number.isFinite(Number(st.ms))&&Number(st.ms)>0?Number(st.ms):st.type==="goto"?6e3:st.type==="face"?3e3:300;return Gn(_n({},st),{remaining:Nt/1e3})}),P.backoffMs=8e3,P.transientBackoffMs=5e3,P.rateLimitedUntil=0;const B=performance.now(),G=!!I.telemetry;if(G){if(P.telemetryMode=!0,I.freshFailure?(P.visionBlockedUntil=B+P.visionRetryDelayMs,P.visionRetryDelayMs=Math.min(12e4,Math.round(P.visionRetryDelayMs*1.8))):P.visionBlockedUntil||(P.visionBlockedUntil=B+P.visionRetryDelayMs),!P.telemetryNoticeShown){P.telemetryNoticeShown=!0;const At=Math.ceil((P.visionBlockedUntil-B)/1e3);yt(`Vision 503 у провайдера — временно по телеметрии; POV-кадры повторю через ${At} с`,"warn")}}else P.telemetryMode&&(P.telemetryMode=!1,P.visionBlockedUntil=0,P.visionRetryDelayMs=3e4,P.telemetryNoticeShown=!1,P.visionFallbackNoticed=!1),I.kind&&I.kind!=="std"&&!P.conservative&&(P.conservative=!0,P.visionFallbackNoticed||(P.visionFallbackNoticed=!0,yt({one:"Vision: перешёл на 1 POV-кадр",merged:"Vision: совместимый формат (merged prompt)",compact:"Vision: компактный промпт","image-first":"Vision: изображение перед текстом","image-string":"Vision: image_url строкой"}[I.kind]||"Vision: совместимый формат","info")));const j=G?Math.max(1e3,t.intervalMs):P.conservative?Math.max(t.intervalMs,1600):t.intervalMs;P.nextDecisionAt=B+j;const ft=_.thought||Tr(_.actions);P.lastThought=ft,Mt(G?`Телеметрия (vision 503). ${ft}`:ft),ot(G?"ИИ: телеметрия (vision 503)":"ИИ: выполняет","executing")}function ma(){return tn(this,arguments,function*(_={}){const I=!!_.prefetch;if(P.aiBusy||P.paused||P.mode!=="ai"||I&&(P.pendingPlan||!P.actionQueue.length))return;if(!Vt.length){ot("Цель не задана — поставьте цель","idle");return}if(!t.endpoint.trim()||!t.model.trim()){Oi("Укажите эндпоинт и модель в настройках"),P.nextDecisionAt=performance.now()+6e3;return}const N=performance.now(),B=P.telemetryMode&&N<P.visionBlockedUntil;if(!B&&!A){P.nextDecisionAt=performance.now()+150;return}const G=++ge,j=performance.now();P.aiBusy=!0,ot(B?"ИИ: телеметрия (vision 503)…":"ИИ: думает…","thinking");const ft=new AbortController;an=ft;const At=setTimeout(()=>{try{ft.abort("timeout")}catch(Nt){}},45e3);let st=[];try{if(B){const de=ke(0),he=Ys(de),Yt=Oo(Gn(_n({},de),{framesCount:0})),fe=yield Bo(t,Yt,[],ft.signal,{compact:!0,mergeSystem:!0});if(G!==ge||P.mode!=="ai"||P.paused)return;P.lastAiLatencyMs=performance.now()-j,qs(fe.plan,{telemetry:!0,freshFailure:!1,origin:he});return}const Nt=P.conservative?1:nn(Number(t.frames)||1,1,3),Rt=yield $t(Nt);if(st=Rt,G!==ge||P.mode!=="ai"||P.paused)return;if(!Rt.length){P.nextDecisionAt=performance.now()+250;return}const Qt=Rt.slice(-1),le=[{frames:Rt,kind:"std"}];Rt.length>1&&le.push({frames:Qt,single:!0,kind:"one"}),le.push({frames:Qt,single:!0,mergeSystem:!0,kind:"merged"}),le.push({frames:Qt,single:!0,mergeSystem:!0,compact:!0,kind:"compact"}),le.push({frames:Qt,single:!0,mergeSystem:!0,compact:!0,imageFirst:!0,kind:"image-first"}),le.push({frames:Qt,single:!0,mergeSystem:!0,compact:!0,imageString:!0,omitMaxTokens:!0,kind:"image-string"});for(let de=0;de<le.length;de++){const he=le[de];try{const Yt=ke(he.frames.length),fe=Ys(Yt),we=Gn(_n({},Yt),{framesCount:he.frames.length}),Ge=he.compact?Oo(we):_0(we),Fe=yield Bo(t,Ge,he.frames,ft.signal,{mergeSystem:!!he.mergeSystem,compact:!!he.compact,imageFirst:!!he.imageFirst,imageString:!!he.imageString,omitMaxTokens:!!he.omitMaxTokens});if(G!==ge||P.mode!=="ai"||P.paused)return;P.lastAiLatencyMs=performance.now()-j;const Je=P.telemetryMode;qs(Fe.plan,{telemetry:!1,kind:he.kind,origin:fe},Je);return}catch(Yt){if(G!==ge)return;if(ft.signal.aborted||(Yt==null?void 0:Yt.name)==="AbortError")throw Yt;const fe=Number((Yt==null?void 0:Yt.status)||0),we=String((Yt==null?void 0:Yt.message)||"");if(fe===429||/\b429\b/.test(we)||/safety screening/i.test(we))throw Yt;if(([400,404,415,422].includes(fe)||fe>=500&&fe<=599)&&de<le.length-1){ot(`Vision ${fe}: пробую формат ${de+2}/${le.length}…`,"thinking");continue}throw Yt}}}catch(Nt){if(G!==ge)return;let Rt=Nt,Qt=Number((Rt==null?void 0:Rt.status)||0),le=String((Rt==null?void 0:Rt.message)||""),de=Qt===429||/\b429\b/.test(le),he=[400,404,415,422].includes(Qt)||Qt>=500&&Qt<=599;if(!B&&!de&&he&&!P.autoModelTried&&st.length){P.autoModelTried=!0,ot("Подбираю vision-модель на эндпоинте…","thinking");let Yt=[];try{Yt=yield Al(t,ft.signal)}catch(fe){Yt=[]}Yt=Yt.filter(fe=>fe&&fe!==t.model).slice(0,2);for(const fe of Yt){if(G!==ge||P.mode!=="ai"||P.paused)return;try{const we=Gn(_n({},t),{model:fe});if(yield Ml(we,st[st.length-1],ft.signal,{quick:!0}),G!==ge||P.mode!=="ai"||P.paused)return;t=Ns(Gn(_n({},t),{model:fe})),ta(t),w&&(w.value=fe),P.conservative=!1,P.visionFallbackNoticed=!1,P.telemetryMode=!1,P.visionBlockedUntil=0,P.visionRetryDelayMs=3e4,P.telemetryNoticeShown=!1,P.nextDecisionAt=0,P.rateLimitedUntil=0,P.backoffMs=8e3,P.transientBackoffMs=5e3,yt(`Модель не приняла изображение — переключил на ${fe} (vision OK)`,"success"),Mt(`Автопереключение на vision-модель: ${fe}. Повторяю запрос с POV-кадром…`),ot("ИИ: думает…","thinking");return}catch(we){if(G!==ge||ft.signal.aborted||(we==null?void 0:we.name)==="AbortError")return}}}if(!B&&!de&&he)try{const Yt=ke(0),fe=Ys(Yt),we=Oo(Gn(_n({},Yt),{framesCount:0})),Ge=yield Bo(t,we,[],ft.signal,{compact:!0,mergeSystem:!0});if(G!==ge||P.mode!=="ai"||P.paused)return;P.lastAiLatencyMs=performance.now()-j,qs(Ge.plan,{telemetry:!0,freshFailure:!0,origin:fe});return}catch(Yt){if(G!==ge)return;if(ft.signal.aborted||(Yt==null?void 0:Yt.name)==="AbortError"){ft.signal.reason==="timeout"&&(Oi("Таймаут запроса (45 с)"),P.nextDecisionAt=performance.now()+5e3);return}Rt=Yt,Qt=Number((Rt==null?void 0:Rt.status)||0),le=String((Rt==null?void 0:Rt.message)||""),de=Qt===429||/\b429\b/.test(le)}de?su(Rt):Qt>=500&&Qt<=599?ou(Rt,Qt):ft.signal.aborted||(Rt==null?void 0:Rt.name)==="AbortError"?ft.signal.reason==="timeout"&&(Oi("Таймаут запроса (45 с)"),P.nextDecisionAt=performance.now()+5e3):(Oi((Rt==null?void 0:Rt.message)||String(Rt)),P.nextDecisionAt=performance.now()+5e3)}finally{clearTimeout(At),G===ge&&(P.aiBusy=!1,an=null)}})}function lu(_){const I=Math.max(0,Number(_.remaining)||0);if(_.type==="goto"){const N=Math.hypot(_.x-i.x,_.z-i.z),B=_.reverse?1.6:2.8;return Math.min(I,N/B+.35)}if(_.type==="face"){let B=(Number(_.heading)||0)*Math.PI/180-i.yaw;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;return Math.min(I,Math.abs(B)/1+.25)}return I}function uu(_){if(_.type==="goto"){if(Vt.length){const he=Vt[0];if(Math.hypot(he.x-i.x,he.z-i.z)<=zo)return{throttle:0,turn:0,done:!0}}const B=_.x-i.x,G=_.z-i.z,j=Math.hypot(B,G);if(j<=.55)return{throttle:0,turn:0,done:!0};const ft=ws(B,G,i.yaw);let At=!!_.reverse;At&&(j>2.5||ft.ahead>.2)&&(At=!1),!At&&ft.ahead<-.05&&j<2.8&&(At=!0);const st=At?-ft.right:ft.right,Nt=At?-ft.ahead:ft.ahead,Rt=Math.atan2(st,Nt);if(Math.abs(Rt)<.08&&j<=.8)return{throttle:0,turn:0,done:!0};const Qt=nn(Math.abs(Rt)/.35,0,1),le=(At?-Math.sign(Rt):Math.sign(Rt))*Qt;let de=At?-.8:1;return j<1.4?de=At?-.55:.65:!At&&Math.abs(Rt)>2&&(de=.8),{throttle:de,turn:le,done:!1}}if(_.type==="face"){let G=(Number(_.heading)||0)*Math.PI/180-i.yaw;for(;G>Math.PI;)G-=Math.PI*2;for(;G<-Math.PI;)G+=Math.PI*2;return Math.abs(G)<=.1?{throttle:0,turn:0,done:!0}:{throttle:.55,turn:G<0?1:-1,done:!1}}let I=0,N=0;return _.type==="forward"?I=1:_.type==="backward"?I=-1:_.type==="left"?(I=.8,N=-1):_.type==="right"&&(I=.8,N=1),{throttle:I,turn:N,done:_.remaining<=0}}function hu(_){if(P.actionQueue.shift(),!P.actionQueue.length)if(P.pendingPlan){const I=P.pendingPlan;P.pendingPlan=null,$s(I.plan,I.opts),I.wasTelemetry&&yt("POV-кадры снова работают","success")}else ot("ИИ: думает…","thinking"),P.nextDecisionAt=0;return{throttle:_.done?0:_.throttle,turn:_.done?0:_.turn}}function fu(){const _=performance.now();P.stuckNotice=!0,cn(),P.actionQueue.length=0,P.nextDecisionAt=0,ot("ИИ: препятствие — перестраиваю…","thinking"),_-P.lastStuckNoticeAt>2500&&(P.lastStuckNoticeAt=_,yt("ИИ упёрся в препятствие — перестраивает маршрут","warn"))}function du(_){if(P.mode!=="ai"||P.paused)return{throttle:0,turn:0};if(!Vt.length)return ot("Цель не задана — поставьте цель","idle"),{throttle:0,turn:0};const I=performance.now();if(P.actionQueue.length){if(!P.pendingPlan&&!P.aiBusy&&I>=P.nextDecisionAt&&P.rateLimitedUntil<=I){const G=P.actionQueue.reduce((ft,At)=>ft+lu(At),0),j=nn((Number(P.lastAiLatencyMs)||1800)/1e3+.6,1.2,6);G<=j&&ma({prefetch:!0})}const N=P.actionQueue[0];N.remaining-=_;const B=uu(N);if(!N.progress)N.progress={x:i.x,z:i.z,t:I};else if(I-N.progress.t>=900){const G=Math.hypot(i.x-N.progress.x,i.z-N.progress.z);if(Math.abs(B.throttle)>.15&&G<.12)return fu(),{throttle:0,turn:0};N.progress.x=i.x,N.progress.z=i.z,N.progress.t=I}return B.done||N.remaining<=0?hu(B):{throttle:B.throttle,turn:B.turn}}if(P.pendingPlan){const N=P.pendingPlan;return P.pendingPlan=null,$s(N.plan,N.opts),N.wasTelemetry&&yt("POV-кадры снова работают","success"),{throttle:0,turn:0}}if(P.rateLimitedUntil>I){const N=Math.ceil((P.rateLimitedUntil-I)/1e3);return ot(`${P.waitLabel}, повтор через ${N} с`,"error"),{throttle:0,turn:0}}return I>=P.nextDecisionAt&&ma(),{throttle:0,turn:0}}const ga={ArrowUp:"forward",KeyW:"forward",ArrowDown:"backward",KeyS:"backward",ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right"},xi=new Set,Bi=new Map,jr=[...document.querySelectorAll("[data-drive]")];function Qs(){for(const _ of jr){const I=_.dataset.drive;_.classList.toggle("key-active",xi.has(I))}}function _a(){xi.clear(),Bi.clear();for(const _ of jr)_.classList.remove("pressed","key-active")}function pu(){if(P.mode!=="manual"||P.paused)return{throttle:0,turn:0};const _=new Set(xi);for(const B of Bi.values())_.add(B);const I=(_.has("forward")?1:0)-(_.has("backward")?1:0),N=(_.has("right")?1:0)-(_.has("left")?1:0);return{throttle:I,turn:N}}jr.forEach(_=>{const I=_.dataset.drive;_.addEventListener("pointerdown",B=>{if(!(P.mode!=="manual"||P.paused)){B.preventDefault();try{_.setPointerCapture(B.pointerId)}catch(G){}Bi.set(B.pointerId,I),_.classList.add("pressed")}});const N=B=>{Bi.delete(B.pointerId),![...Bi.values()].includes(I)&&!xi.has(I)&&_.classList.remove("pressed")};_.addEventListener("pointerup",N),_.addEventListener("pointercancel",N),_.addEventListener("lostpointercapture",N),_.addEventListener("contextmenu",B=>B.preventDefault())}),window.addEventListener("keydown",_=>{if(P0(_.target))return;if(_.code==="Escape"){f.classList.contains("hidden")||(_.preventDefault(),Kr());return}if(_.code==="Space"){_.preventDefault(),f.classList.contains("hidden")&&js();return}const I=ga[_.code];I&&P.mode==="manual"&&!P.paused&&(_.preventDefault(),xi.add(I),Qs())}),window.addEventListener("keyup",_=>{const I=ga[_.code];I&&(xi.delete(I),Qs())}),window.addEventListener("blur",()=>{xi.clear(),Bi.clear(),Qs();for(const _ of jr)_.classList.remove("pressed")});function Zr(){e.dataset.mode=P.mode,document.querySelectorAll(".mode-switch button").forEach(_=>{_.classList.toggle("active",_.dataset.mode===P.mode)})}function mu(_,{silent:I=!1}={}){if(!(_!=="ai"&&_!=="manual")){if(P.mode===_){Zr();return}if(P.mode=_,_a(),_==="manual")cn(),P.actionQueue.length=0,ot("Ручной режим","manual"),Mt("");else{cn(),P.actionQueue.length=0,P.stuckNotice=!1,P.nextDecisionAt=0,P.visionFallbackNoticed=!1,P.autoModelTried=!1,P.telemetryMode=!1,P.visionBlockedUntil=0,P.visionRetryDelayMs=3e4,P.telemetryNoticeShown=!1,Vt.length?ot("ИИ: думает…","thinking"):ot("Цель не задана — поставьте цель","idle");const N=!t.endpoint.trim()||!t.model.trim(),B=!t.apiKey.trim()&&/api\.openai\.com|openrouter\.ai/i.test(t.endpoint);if(N||B){Zr(),yt(B?"Укажите API-ключ в настройках":"Проверьте эндпоинт и модель в настройках","warn"),js();return}}Zr(),I||yt(_==="manual"?"Ручной режим: руль слева, газ справа":"ИИ-режим включён","info")}}function gu(_){P.camera=_,e.dataset.camera=_,g.classList.toggle("active",_==="pov"),J.enabled=_==="orbit",_==="pov"?(Kn(),_t("Вид от первого лица робота · ручной режим не изменён",1800)):J.update()}function _u(){S.value=t.endpoint,D.value=t.apiKey,D.type="password",M.dataset.shown="false",w.value=t.model,b&&(b.checked=!!t.useProxy),L&&(L.value=t.proxyBase||""),W.value=String(t.intervalMs),x.value=String(t.frames),T.textContent="",T.className="test-result"}function xa(){return{endpoint:S.value.trim(),apiKey:D.value.trim(),model:w.value.trim(),intervalMs:nn(Math.round(Number(W.value)||600),300,15e3),frames:nn(Math.round(Number(x.value)||2),1,3),useProxy:!!(b&&b.checked),proxyBase:L?L.value.trim():""}}function xu(){const _=xa();return _.endpoint?/^https?:\/\//i.test(_.endpoint)?_.model?_.useProxy&&_.proxyBase&&!/^(https?:\/\/|\/)/i.test(_.proxyBase)?(gn("URL прокси должен начинаться с http://, https:// или /","error"),!1):(t=Ns(_),ta(t),!0):(gn("Укажите модель (vision)","error"),yt("Укажите модель","warn"),!1):(gn("Укажите полный URL эндпоинта, начиная с http:// или https:// (CORS-прокси включается галочкой ниже)","error"),!1):(gn("Укажите эндпоинт API","error"),yt("Укажите эндпоинт API","warn"),!1)}function js(){P.paused||(P.paused=!0,cn(),P.actionQueue.length=0,_a(),e.dataset.paused="true",ot("Пауза","paused"),A=0,ne=-1e9,_u(),f.classList.remove("hidden"))}function Kr({save:_=!0}={}){if(!(_&&!xu())){if(Gt){try{Gt.abort("cancelled")}catch(I){}Gt=null,y.disabled=!1,y.textContent="Проверить API"}f.classList.add("hidden"),e.dataset.paused="false",P.paused=!1,An=performance.now(),Lr=An,Hi=0,mt.adaptAfter=An+1500,P.mode==="manual"?ot("Ручной режим","manual"):Vt.length?(P.nextDecisionAt=0,P.rateLimitedUntil=0,P.backoffMs=8e3,P.transientBackoffMs=5e3,P.waitLabel="API 429: лимит",P.conservative=!1,P.visionFallbackNoticed=!1,P.autoModelTried=!1,P.telemetryMode=!1,P.visionBlockedUntil=0,P.visionRetryDelayMs=3e4,P.telemetryNoticeShown=!1,ot("ИИ: думает…","thinking")):ot("Цель не задана — поставьте цель","idle"),P.lastError=""}}function gn(_,I=""){T.textContent=_,T.className=`test-result ${I}`.trim()}const zi=new a0,Bn=new Ht,vu=new $n(new O(0,1,0),0),Mu=new O;function Zs(){return P.camera==="pov"?U:R}function Au(_,I){const N=n.getBoundingClientRect();Bn.x=(_-N.left)/N.width*2-1,Bn.y=-((I-N.top)/N.height)*2+1,zi.setFromCamera(Bn,Zs());const B=zi.ray.intersectPlane(vu,Mu);return!B||Math.hypot(B.x,B.z)>Tn-.9?null:{x:B.x,z:B.z}}function yu(_,I){var ft,At;const N=n.getBoundingClientRect();Bn.x=(_-N.left)/N.width*2-1,Bn.y=-((I-N.top)/N.height)*2+1,zi.setFromCamera(Bn,Zs());const B=[];for(const st of te)B.push(st.group);for(const st of Vt)B.push(st.group);const G=zi.intersectObjects(B,!0);if(!G.length)return null;let j=G[0].object;for(;j&&!((ft=j.userData)!=null&&ft.kind);)j=j.parent;return(At=j==null?void 0:j.userData)!=null&&At.kind?{kind:j.userData.kind,id:j.userData.id}:null}function Su(_,I){var ft,At;const N=n.getBoundingClientRect();Bn.x=(_-N.left)/N.width*2-1,Bn.y=-((I-N.top)/N.height)*2+1,zi.setFromCamera(Bn,Zs());const B=te.map(st=>st.group),G=zi.intersectObjects(B,!0);if(!G.length)return null;let j=G[0].object;for(;j&&!((ft=j.userData)!=null&&ft.kind);)j=j.parent;return!((At=j==null?void 0:j.userData)!=null&&At.kind)||j.userData.kind!=="obstacle"?null:te.find(st=>st.id===j.userData.id)||null}const va={view:"1 палец — вращение · 2 пальца — зум и поворот",object:"Тапните по полу, чтобы поставить объект",goal:"Тапните по полу, чтобы поставить цель",delete:"Тапните по объекту или цели, чтобы удалить"};function Ks(){const _=P.objectType;_t(`Тап по полу: ${ko[_]} · тап по ящику/стене — размер`,0)}function Eu(_){ko[_]&&(P.objectType=_,ht.forEach(I=>I.classList.toggle("active",I.dataset.object===_)),P.tool==="object"&&Ks())}function bu(_){if(_==="clear"){wu();return}P.tool=_,e.dataset.tool=_,_!=="object"&&zt(),document.querySelectorAll(".tool[data-tool]").forEach(I=>{I.classList.toggle("active",I.dataset.tool===_)}),_==="object"?Ks():_t(va[_]||"",_==="view"?4500:0)}function wu(){if(!te.length&&!Vt.length){yt("Сцена уже пуста","info");return}if(window.confirm("Удалить все объекты и цели?")){for(const _ of te)Ct.remove(_.group),Xr(_.group);te.length=0,zt(),X();for(const _ of Vt)Ct.remove(_.group),Xr(_.group);Vt.length=0,P.mode==="ai"&&(cn(),P.actionQueue.length=0,P.nextDecisionAt=0,ot("Цель не задана — поставьте цель","idle"),Mt("")),Xt(!0),yt("Сцена очищена","info")}}function Tu(_,I){if(P.paused||P.tool==="view")return;if(P.tool==="delete"){const B=yu(_,I);if(!B){yt("Тапните по объекту или цели","info");return}B.kind==="obstacle"?bt(B.id)&&yt("Объект удалён","info"):B.kind==="goal"&&Re(B.id)&&yt("Цель удалена","info");return}if(P.tool==="object"){const B=Su(_,I);if(B){Hr[B.type]?Wt(B):yt("Менять размер можно только у ящика и стены","info");return}}const N=Au(_,I);if(!N){yt("Тапните по полу внутри арены","warn");return}if(P.tool==="object"){zt();const B=P.objectType,G=ee[B];if(!G)return;if(Xs(B,N.x,N.z,G)){yt("Слишком близко к роботу","warn");return}if(Ws(B,N.x,N.z,G)){yt("Здесь уже есть объект","warn");return}if(Vt.some(j=>Math.hypot(j.x-N.x,j.z-N.z)<1.25)){yt("Слишком близко к цели","warn");return}V(B,N.x,N.z)&&(yt(`Поставлен объект: ${ko[B]}`,"info"),Ks());return}if(P.tool==="goal"){if(Math.hypot(N.x-i.x,N.z-i.z)<1.2){yt("Слишком близко к роботу","warn");return}if(Vt.some(B=>Math.hypot(B.x-N.x,B.z-N.z)<1.6)){yt("Слишком близко к другой цели","warn");return}if(E(N.x,N.z,.75)){yt("Цель внутри препятствия","warn");return}ze(N.x,N.z),_t(va.goal,0)}}const Rr=new Map;let zn=null;n.addEventListener("pointerdown",_=>{Rr.set(_.pointerId,!0),Rr.size===1&&_.isPrimary?zn={id:_.pointerId,x:_.clientX,y:_.clientY,t:performance.now()}:zn=null}),n.addEventListener("pointerup",_=>{const I=Rr.size===1;if(Rr.delete(_.pointerId),zn&&I&&zn.id===_.pointerId){const N=Math.hypot(_.clientX-zn.x,_.clientY-zn.y),B=performance.now()-zn.t;zn=null,N<10&&B<450&&Tu(_.clientX,_.clientY)}}),n.addEventListener("pointercancel",_=>{Rr.delete(_.pointerId),zn=null}),n.addEventListener("contextmenu",_=>_.preventDefault());const ki=document.documentElement,Pr=typeof window.AndroidFullscreen!="undefined"&&window.AndroidFullscreen?window.AndroidFullscreen:null,Ma=!!Pr||!!(ki.requestFullscreen||ki.webkitRequestFullscreen);let Aa=!1,Js=!1;function ya(){return Js?!0:!!(document.fullscreenElement||document.webkitFullscreenElement)}function Sa(){return tn(this,null,function*(){if(Ma){if(Pr){try{Pr.setFullscreen(!0)}catch(_){yt("Не удалось войти в полноэкранный режим","warn");return}Js=!0}else try{ki.requestFullscreen?yield ki.requestFullscreen({navigationUI:"hide"}):ki.webkitRequestFullscreen&&ki.webkitRequestFullscreen()}catch(_){yt("Не удалось войти в полноэкранный режим","warn");return}try{screen.orientation&&screen.orientation.lock&&(yield screen.orientation.lock("landscape"))}catch(_){}Gi()}})}function Cu(){return tn(this,null,function*(){if(Pr){try{Pr.setFullscreen(!1)}catch(_){}Js=!1}else try{document.exitFullscreen?yield document.exitFullscreen():document.webkitExitFullscreen&&document.webkitExitFullscreen()}catch(_){}try{screen.orientation&&screen.orientation.unlock&&screen.orientation.unlock()}catch(_){}Gi()})}function Ru(){ya()?Cu():Sa()}function Gi(){if(!Ma){Z.classList.add("hidden"),it.classList.add("hidden");return}const _=ya();Z.classList.toggle("active",_),Z.removeAttribute("title"),Z.setAttribute("aria-label",_?"Выйти из полноэкранного режима":"Во весь экран"),Z.dataset.full=_?"true":"false",_||Aa?it.classList.add("hidden"):it.classList.remove("hidden")}document.addEventListener("fullscreenchange",Gi),document.addEventListener("webkitfullscreenchange",Gi),document.querySelectorAll(".mode-switch button").forEach(_=>{_.addEventListener("click",()=>mu(_.dataset.mode))}),v.addEventListener("click",js),d.addEventListener("click",()=>Kr()),h.addEventListener("click",()=>Kr()),f.addEventListener("click",_=>{_.target}),M.addEventListener("click",()=>{const _=D.type==="password";D.type=_?"text":"password",M.dataset.shown=_?"true":"false",M.setAttribute("aria-label",_?"Скрыть ключ":"Показать ключ")}),y.addEventListener("click",()=>tn(null,null,function*(){const _=xa();if(!_.endpoint){gn("Укажите эндпоинт API","error");return}if(!/^https?:\/\//i.test(_.endpoint)){gn("Укажите полный URL эндпоинта, начиная с http:// или https:// (CORS-прокси включается галочкой ниже)","error");return}if(!_.model){gn("Укажите модель","error");return}if(Gt)try{Gt.abort("cancelled")}catch(B){}const I=new AbortController;Gt=I;const N=setTimeout(()=>{try{I.abort("timeout")}catch(B){}},3e4);y.disabled=!0,y.textContent="Проверяем…",gn("1/2: проверяем текстовый запрос…","loading");try{const B=yield A0(_,I.signal);if(Gt!==I)return;gn(`Текст OK (${B.latencyMs} мс) · проверяем Vision…`,"loading");const G=document.createElement("canvas");G.width=64,G.height=64;const j=G.getContext("2d");j.fillStyle="#f59e0b",j.fillRect(0,0,64,64),j.fillStyle="#2563eb",j.fillRect(16,16,32,32);const ft=G.toDataURL("image/jpeg",.7);try{const At=yield Ml(_,ft,I.signal);if(Gt!==I)return;const st=At.reply?` («${At.reply.slice(0,40)}»)`:"",Nt=At.mode&&At.mode!=="standard"?` · формат ${At.mode}`:"";gn(`Текст OK (${B.latencyMs} мс) · Vision OK (${At.latencyMs} мс)${st}${Nt} · ${At.model}`,"success")}catch(At){if(Gt!==I)return;let st;I.signal.aborted||(At==null?void 0:At.name)==="AbortError"?st=I.signal.reason==="timeout"?"Таймаут 30 с":"Отменено":st=(At==null?void 0:At.message)||String(At);let Nt="Похоже, выбранная модель/провайдер не принимает изображения — нужна vision-модель.";try{const Rt=yield Al(_,I.signal);if(Rt.length){Nt=`Возможные vision-модели на эндпоинте: ${Rt.slice(0,5).join(", ")}.`;const Qt=ie("#modelSuggestions");Qt&&(Qt.innerHTML=Rt.map(le=>`<option value="${String(le).replace(/"/g,"&quot;")}"></option>`).join(""))}}catch(Rt){}gn(`Текст OK (${B.latencyMs} мс), Vision: ${st}. ${Nt}`,"warn")}}catch(B){if(Gt!==I)return;let G;I.signal.aborted||(B==null?void 0:B.name)==="AbortError"?G=I.signal.reason==="timeout"?"Таймаут 30 с":"Отменено":G=(B==null?void 0:B.message)||String(B),gn(G,"error")}finally{clearTimeout(N),Gt===I&&(Gt=null,y.disabled=!1,y.textContent="Проверить API")}})),document.querySelectorAll(".tool[data-tool]").forEach(_=>{_.addEventListener("click",()=>bu(_.dataset.tool))}),ht.forEach(_=>{_.addEventListener("click",()=>Eu(_.dataset.object))}),g.addEventListener("click",()=>{gu(P.camera==="pov"?"orbit":"pov")}),Z.addEventListener("click",Ru),F.addEventListener("click",Sa),et.addEventListener("click",_=>{_.stopPropagation(),Aa=!0,Gi()}),nt.addEventListener("input",Kt),K.addEventListener("input",Kt),lt.addEventListener("input",Kt),tt.addEventListener("click",zt),D.addEventListener("keydown",_=>{_.key==="Enter"&&(_.preventDefault(),Kr())});function Ea(){const _=Math.min(window.devicePixelRatio||1,1);ce.setPixelRatio(_*mt.renderScale),ce.setSize(window.innerWidth,window.innerHeight,!1)}function ba(){const _=window.innerWidth,I=window.innerHeight;R.aspect=_/I,R.updateProjectionMatrix(),U.aspect=_/I,U.updateProjectionMatrix(),Ea()}window.addEventListener("resize",ba),window.addEventListener("orientationchange",()=>setTimeout(ba,180)),i.reset(0,0,0);const Pu=[["crate",2.2,-3,.35],["barrel",-2.2,-5,0],["cone",0,-6.6,0],["crate",4.8,-8,.8],["barrel",-4.6,-9,0]];for(const[_,I,N,B]of Pu)V(_,I,N,{silent:!0,rotation:B});ze(2,-12.5,{silent:!0});const Lu=C0(),Iu=/localhost|127\.0\.0\.1|0\.0\.0\.0|192\.168\.|10\./i.test(t.endpoint),wa=Lu&&(t.apiKey||Iu)?"ai":"manual";P.mode=wa,Zr(),wa==="ai"?ot("ИИ: думает…","thinking"):ot("Ручной режим","manual"),_t("1 палец — вращение · 2 — масштаб",5e3),X(),Xt(!0),Kn(),Gi();let An=performance.now(),Lr=An,Hi=0;mt.adaptAfter=An+2500;function Ta(){requestAnimationFrame(Ta);const _=performance.now();if(P.paused){An=_,Lr=_,Hi=0;return}if(_-An<mt.frameInterval-1.5)return;let I=(_-An)/1e3;An=_,(!Number.isFinite(I)||I<0)&&(I=0),I=Math.min(I,.05),Hi++;const N=_-Lr;if(N>=1200&&_>=mt.adaptAfter){const st=Hi*1e3/N;mt.fps=st,st<26.5&&mt.renderScale>mt.minScale?(mt.lowWindows++,mt.lowWindows>=2&&(mt.renderScale=Math.max(mt.minScale,mt.renderScale-.1),mt.lowWindows=0,Ea(),mt.adaptAfter=_+2500)):mt.lowWindows=0,Lr=_,Hi=0}if(i.ready&&!P.paused){let st={throttle:0,turn:0};P.mode==="manual"?st=pu():st=du(I),q();const Nt=i.x,Rt=i.z;i.step(st.throttle,st.turn,I);const Qt=i.x-Nt,le=i.z-Rt,de=Jt(i.x,i.z,z);de!==z&&(z=de,q()),(Qt!==0||le!==0)&&(R.position.x+=Qt,R.position.z+=le,J.target.x+=Qt,J.target.z+=le);const he=-st.throttle*w0*I/ct.wheelRadius;for(const Yt of ct.wheelGroups)Yt.spin.rotation.x+=he;ye()}for(const st of ct.frontWheels)st.rotation.y=-i.steer;const B=Ot;Ot+=(z-Ot)*(1-Math.exp(-16*I)),Math.abs(z-Ot)<.002&&(Ot=z);const G=Ot-B;G!==0&&(R.position.y+=G,J.target.y+=G),H.position.set(i.x,Ot,i.z),H.rotation.y=i.yaw,P.camera==="orbit"&&J.update();const j=P.aiBusy?7:3,ft=P.mode==="manual"?16756768:P.aiBusy?10980346:2282478;ct.eyeMat.color.setHex(ft),ct.eyeMat.emissive.setHex(ft),ct.eyeMat.emissiveIntensity=1.9+Math.sin(_*.001*j)*.55,ct.antennaTip.material.emissiveIntensity=1.6+.8*Math.sin(_*.006);const At=_/1e3;Vt.forEach((st,Nt)=>{const Rt=Nt===0,Qt=.5+.5*Math.sin(At*4+Nt*.7);Rt?(st.beamMat.opacity=.32+.18*Qt,st.ringMat.emissiveIntensity=1.5+1.3*Qt,st.diamondMat.emissiveIntensity=2+1.4*Qt,st.ring.scale.setScalar(1+.08*Qt),st.diamond.rotation.y=At*1.8,st.diamond.position.y=2.2+Math.sin(At*2.2)*.12,st.discMat.opacity=.2):(st.beamMat.opacity=.13,st.ringMat.emissiveIntensity=.85,st.diamondMat.emissiveIntensity=.8,st.ring.scale.setScalar(1),st.diamond.rotation.y=At*.6,st.diamond.position.y=2.2+Math.sin(At*1.2+Nt)*.06,st.discMat.opacity=.09)});for(let st=Bt.length-1;st>=0;st--){const Nt=Bt[st];Nt.age+=I;const Rt=Math.min(1,Nt.age/Nt.life);Nt.mesh.scale.setScalar(1+Rt*4.8),Nt.mat.opacity=(1-Rt)*.9,Rt>=1&&(Ct.remove(Nt.mesh),Nt.mesh.geometry.dispose(),Nt.mat.dispose(),Bt.splice(st,1))}if(i.ready){Kn();const st=mt.renderScale<.62?650:mt.renderScale<=.82?500:350;_-ne>=st&&(ne=_,_i()),wr(_)}P.camera==="pov"&&i.ready?(H.visible=!1,ce.render(Ct,U),H.visible=!0):ce.render(Ct,R),_-Ut>=250&&Xt(!0)}document.addEventListener("visibilitychange",()=>{document.hidden?(cn(),P.actionQueue.length=0):(P.nextDecisionAt=0,An=performance.now(),Lr=An,Hi=0)}),requestAnimationFrame(Ta)})}I0().catch(i=>{console.error("[RoboVision] Ошибка запуска:",i);const t=document.createElement("pre");t.style.cssText="position:fixed;inset:0;z-index:999;padding:24px;background:#0b1220;color:#fca5a5;white-space:pre-wrap;overflow:auto;font:14px/1.5 monospace;",t.textContent=`Не удалось запустить RoboVision:
${(i==null?void 0:i.stack)||i}`,document.body.appendChild(t)});
