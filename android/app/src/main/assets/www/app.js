(()=>{var Rl="160";var Ku=0,gc=1,ju=2;var Yh=1,Qu=2,Qn=3,bi=0,Qt=1,Tt=2;var _i=0,Is=1,ni=2,yc=3,_c=4,ef=5,Xi=100,tf=101,nf=102,vc=103,xc=104,sf=200,rf=201,af=202,of=203,F0=204,B0=205,lf=206,cf=207,hf=208,df=209,uf=210,ff=211,pf=212,mf=213,gf=214,yf=0,_f=1,vf=2,ka=3,xf=4,bf=5,Sf=6,Mf=7,$h=0,wf=1,Ef=2,vi=0,Tf=1,Af=2,Rf=3,Pl=4,Pf=5,Cf=6;var Zh=300,Ds=301,Us=302,z0=303,H0=304,fo=306,Er=1e3,In=1001,V0=1002,ln=1003,bc=1004;var s0=1005;var _n=1006,If=1007;var Tr=1008;var xi=1009,Lf=1010,kf=1011,Cl=1012,Jh=1013,gi=1014,yi=1015,Ar=1016,Kh=1017,jh=1018,Yi=1020,Df=1021,Ln=1023,Uf=1024,Nf=1025,$i=1026,Ns=1027,Of=1028,Qh=1029,Ff=1030,ed=1031,td=1033,r0=33776,a0=33777,o0=33778,l0=33779,Sc=35840,Mc=35841,wc=35842,Ec=35843,nd=36196,Tc=37492,Ac=37496,Rc=37808,Pc=37809,Cc=37810,Ic=37811,Lc=37812,kc=37813,Dc=37814,Uc=37815,Nc=37816,Oc=37817,Fc=37818,Bc=37819,zc=37820,Hc=37821,c0=36492,Vc=36494,Gc=36495,Bf=36283,Wc=36284,Xc=36285,qc=36286;var Da=2300,Ua=2301,h0=2302,Yc=2400,$c=2401,Zc=2402;var id=3e3,Zi=3001,zf=3200,Hf=3201,sd=0,Vf=1,vn="",St="srgb",ii="srgb-linear",Il="display-p3",po="display-p3-linear",Na="linear",vt="srgb",Oa="rec709",Fa="p3";var hs=7680;var Jc=519,Gf=512,Wf=513,Xf=514,rd=515,qf=516,Yf=517,$f=518,Zf=519,Kc=35044;var jc="300 es",G0=1035,ti=2e3,Ba=2001,Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qc=1234567,vr=Math.PI/180,Rr=180/Math.PI;function es(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]).toLowerCase()}function Gt(n,e,t){return Math.max(e,Math.min(t,n))}function Ll(n,e){return(n%e+e)%e}function Jf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Kf(n,e,t){return n!==e?(t-n)/(e-n):0}function xr(n,e,t){return(1-t)*n+t*e}function jf(n,e,t,i){return xr(n,e,1-Math.exp(-t*i))}function Qf(n,e=1){return e-Math.abs(Ll(n,e*2)-e)}function ep(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function tp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function np(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ip(n,e){return n+Math.random()*(e-n)}function sp(n){return n*(.5-Math.random())}function rp(n){n!==void 0&&(Qc=n);let e=Qc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ap(n){return n*vr}function op(n){return n*Rr}function W0(n){return(n&n-1)===0&&n!==0}function lp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function za(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cp(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),y=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*y,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*y,o*c);break;case"ZYZ":n.set(l*y,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ts(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function an(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var mo={DEG2RAD:vr,RAD2DEG:Rr,generateUUID:es,clamp:Gt,euclideanModulo:Ll,mapLinear:Jf,inverseLerp:Kf,lerp:xr,damp:jf,pingpong:Qf,smoothstep:ep,smootherstep:tp,randInt:np,randFloat:ip,randFloatSpread:sp,seededRandom:rp,degToRad:ap,radToDeg:op,isPowerOfTwo:W0,ceilPowerOfTwo:lp,floorPowerOfTwo:za,setQuaternionFromProperEuler:cp,normalize:an,denormalize:Ts},he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],y=i[8],_=s[0],g=s[3],m=s[6],b=s[1],v=s[4],M=s[7],R=s[2],A=s[5],P=s[8];return r[0]=a*_+o*b+l*R,r[3]=a*g+o*v+l*A,r[6]=a*m+o*M+l*P,r[1]=c*_+h*b+d*R,r[4]=c*g+h*v+d*A,r[7]=c*m+h*M+d*P,r[2]=u*_+p*b+y*R,r[5]=u*g+p*v+y*A,r[8]=u*m+p*M+y*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,p=c*r-a*l,y=t*d+i*u+s*p;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return e[0]=d*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(d0.makeScale(e,t)),this}rotate(e){return this.premultiply(d0.makeRotation(-e)),this}translate(e,t){return this.premultiply(d0.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},d0=new tt;function ad(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hp(){let n=Ha("canvas");return n.style.display="block",n}var eh={};function br(n){n in eh||(eh[n]=!0,console.warn(n))}var th=new tt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),nh=new tt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ra={[ii]:{transfer:Na,primaries:Oa,toReference:n=>n,fromReference:n=>n},[St]:{transfer:vt,primaries:Oa,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[po]:{transfer:Na,primaries:Fa,toReference:n=>n.applyMatrix3(nh),fromReference:n=>n.applyMatrix3(th)},[Il]:{transfer:vt,primaries:Fa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(nh),fromReference:n=>n.applyMatrix3(th).convertLinearToSRGB()}},dp=new Set([ii,po]),ut={enabled:!0,_workingColorSpace:ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!dp.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=ra[e].toReference,s=ra[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return ra[n].primaries},getTransfer:function(n){return n===vn?Na:ra[n].transfer}};function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function u0(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ds,Va=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ds===void 0&&(ds=Ha("canvas")),ds.width=e.width,ds.height=e.height;let i=ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=ds}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ha("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},up=0,Ga=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=es(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(f0(s[a].image)):r.push(f0(s[a]))}else r=f0(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function f0(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Va.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fp=0,bn=class n extends Si{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=In,s=In,r=_n,a=Tr,o=Ln,l=xi,c=n.DEFAULT_ANISOTROPY,h=vn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=es(),this.name="",this.source=new Ga(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Zi?St:vn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Er:e.x=e.x-Math.floor(e.x);break;case In:e.x=e.x<0?0:1;break;case V0:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Er:e.y=e.y-Math.floor(e.y);break;case In:e.y=e.y<0?0:1;break;case V0:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===St?Zi:id}set encoding(e){br("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Zi?St:vn}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Zh;bn.DEFAULT_ANISOTROPY=1;var Mt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],y=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(y-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(y+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,M=(p+1)/2,R=(m+1)/2,A=(h+u)/4,P=(d+_)/4,z=(y+g)/4;return v>M&&v>R?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=P/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=z/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=P/r,s=z/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-y)*(g-y)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-y)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+p+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},X0=class extends Si{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(br("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Zi?St:vn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ga(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends X0{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wa=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var q0=class extends bn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=In,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],y=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=p,e[t+2]=y,e[t+3]=_;return}if(d!==_||l!==u||c!==p||h!==y){let g=1-o,m=l*u+c*p+h*y+d*_,b=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let R=Math.sqrt(v),A=Math.atan2(R,m*b);g=Math.sin(g*A)/R,o=Math.sin(o*A)/R}let M=o*b;if(l=l*g+u*M,c=c*g+p*M,h=h*g+y*M,d=d*g+_*M,g===1-o){let R=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=R,c*=R,h*=R,d*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],p=r[a+2],y=r[a+3];return e[t]=o*y+h*d+l*p-c*u,e[t+1]=l*y+h*u+c*d-o*p,e[t+2]=c*y+h*p+o*u-l*d,e[t+3]=h*y-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*p*y,this._y=c*p*d-u*h*y,this._z=c*h*y+u*p*d,this._w=c*h*d-u*p*y;break;case"YXZ":this._x=u*h*d+c*p*y,this._y=c*p*d-u*h*y,this._z=c*h*y-u*p*d,this._w=c*h*d+u*p*y;break;case"ZXY":this._x=u*h*d-c*p*y,this._y=c*p*d+u*h*y,this._z=c*h*y+u*p*d,this._w=c*h*d-u*p*y;break;case"ZYX":this._x=u*h*d-c*p*y,this._y=c*p*d+u*h*y,this._z=c*h*y-u*p*d,this._w=c*h*d+u*p*y;break;case"YZX":this._x=u*h*d+c*p*y,this._y=c*p*d+u*h*y,this._z=c*h*y-u*p*d,this._w=c*h*d-u*p*y;break;case"XZY":this._x=u*h*d-c*p*y,this._y=c*p*d-u*h*y,this._z=c*h*y+u*p*d,this._w=c*h*d+u*p*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ih.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return p0.copy(this).projectOnVector(e),this.sub(p0)}reflect(e){return this.sub(p0.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Gt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},p0=new L,ih=new Yt,si=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),aa.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),aa.copy(i.boundingBox)),aa.applyMatrix4(e.matrixWorld),this.union(aa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),oa.subVectors(this.max,pr),us.subVectors(e.a,pr),fs.subVectors(e.b,pr),ps.subVectors(e.c,pr),di.subVectors(fs,us),ui.subVectors(ps,fs),zi.subVectors(us,ps);let t=[0,-di.z,di.y,0,-ui.z,ui.y,0,-zi.z,zi.y,di.z,0,-di.x,ui.z,0,-ui.x,zi.z,0,-zi.x,-di.y,di.x,0,-ui.y,ui.x,0,-zi.y,zi.x,0];return!m0(t,us,fs,ps,oa)||(t=[1,0,0,0,1,0,0,0,1],!m0(t,us,fs,ps,oa))?!1:(la.crossVectors(di,ui),t=[la.x,la.y,la.z],m0(t,us,fs,ps,oa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},$n=[new L,new L,new L,new L,new L,new L,new L,new L],Rn=new L,aa=new si,us=new L,fs=new L,ps=new L,di=new L,ui=new L,zi=new L,pr=new L,oa=new L,la=new L,Hi=new L;function m0(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hi.fromArray(n,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=e.dot(Hi),c=t.dot(Hi),h=i.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var pp=new si,mr=new L,g0=new L,Os=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):pp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(mr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(g0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(g0)),this.expandByPoint(mr.copy(e.center).sub(g0))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Zn=new L,y0=new L,ca=new L,fi=new L,_0=new L,ha=new L,v0=new L,Xa=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){y0.copy(e).add(t).multiplyScalar(.5),ca.copy(t).sub(e).normalize(),fi.copy(this.origin).sub(y0);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ca),o=fi.dot(this.direction),l=-fi.dot(ca),c=fi.lengthSq(),h=Math.abs(1-a*a),d,u,p,y;if(h>0)if(d=a*l-o,u=a*o-l,y=r*h,d>=0)if(u>=-y)if(u<=y){let _=1/h;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-y?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=y?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(y0).addScaledVector(ca,u),p}intersectSphere(e,t){Zn.subVectors(e.center,this.origin);let i=Zn.dot(this.direction),s=Zn.dot(Zn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,i,s,r){_0.subVectors(t,e),ha.subVectors(i,e),v0.crossVectors(_0,ha);let a=this.direction.dot(v0),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,e);let l=o*this.direction.dot(ha.crossVectors(fi,ha));if(l<0)return null;let c=o*this.direction.dot(_0.cross(fi));if(c<0||l+c>a)return null;let h=-o*fi.dot(v0);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class n{constructor(e,t,i,s,r,a,o,l,c,h,d,u,p,y,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,p,y,_,g)}set(e,t,i,s,r,a,o,l,c,h,d,u,p,y,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=p,m[7]=y,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ms.setFromMatrixColumn(e,0).length(),r=1/ms.setFromMatrixColumn(e,1).length(),a=1/ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,y=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=p+y*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=y+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,p=l*d,y=c*h,_=c*d;t[0]=u+_*o,t[4]=y*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-y,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,p=l*d,y=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=y+p*o,t[1]=p+y*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,p=a*d,y=o*h,_=o*d;t[0]=l*h,t[4]=y*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,y=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=y*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*d+y,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,p=a*c,y=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=p*d-y,t[2]=y*d-p,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mp,e,gp)}lookAt(e,t,i){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),pi.crossVectors(i,un),pi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),pi.crossVectors(i,un)),pi.normalize(),da.crossVectors(un,pi),s[0]=pi.x,s[4]=da.x,s[8]=un.x,s[1]=pi.y,s[5]=da.y,s[9]=un.y,s[2]=pi.z,s[6]=da.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],y=i[2],_=i[6],g=i[10],m=i[14],b=i[3],v=i[7],M=i[11],R=i[15],A=s[0],P=s[4],z=s[8],S=s[12],w=s[1],N=s[5],q=s[9],Q=s[13],k=s[2],D=s[6],O=s[10],X=s[14],$=s[3],G=s[7],K=s[11],ne=s[15];return r[0]=a*A+o*w+l*k+c*$,r[4]=a*P+o*N+l*D+c*G,r[8]=a*z+o*q+l*O+c*K,r[12]=a*S+o*Q+l*X+c*ne,r[1]=h*A+d*w+u*k+p*$,r[5]=h*P+d*N+u*D+p*G,r[9]=h*z+d*q+u*O+p*K,r[13]=h*S+d*Q+u*X+p*ne,r[2]=y*A+_*w+g*k+m*$,r[6]=y*P+_*N+g*D+m*G,r[10]=y*z+_*q+g*O+m*K,r[14]=y*S+_*Q+g*X+m*ne,r[3]=b*A+v*w+M*k+R*$,r[7]=b*P+v*N+M*D+R*G,r[11]=b*z+v*q+M*O+R*K,r[15]=b*S+v*Q+M*X+R*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],p=e[14],y=e[3],_=e[7],g=e[11],m=e[15];return y*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*p-i*l*p)+_*(+t*l*p-t*c*u+r*a*u-s*a*p+s*c*h-r*l*h)+g*(+t*c*d-t*o*p-r*a*d+i*a*p+r*o*h-i*c*h)+m*(-s*o*h-t*l*d+t*o*u+s*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],p=e[11],y=e[12],_=e[13],g=e[14],m=e[15],b=d*g*c-_*u*c+_*l*p-o*g*p-d*l*m+o*u*m,v=y*u*c-h*g*c-y*l*p+a*g*p+h*l*m-a*u*m,M=h*_*c-y*d*c+y*o*p-a*_*p-h*o*m+a*d*m,R=y*d*l-h*_*l-y*o*u+a*_*u+h*o*g-a*d*g,A=t*b+i*v+s*M+r*R;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return e[0]=b*P,e[1]=(_*u*r-d*g*r-_*s*p+i*g*p+d*s*m-i*u*m)*P,e[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*m+i*l*m)*P,e[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*p-i*l*p)*P,e[4]=v*P,e[5]=(h*g*r-y*u*r+y*s*p-t*g*p-h*s*m+t*u*m)*P,e[6]=(y*l*r-a*g*r-y*s*c+t*g*c+a*s*m-t*l*m)*P,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*p+t*l*p)*P,e[8]=M*P,e[9]=(y*d*r-h*_*r-y*i*p+t*_*p+h*i*m-t*d*m)*P,e[10]=(a*_*r-y*o*r+y*i*c-t*_*c-a*i*m+t*o*m)*P,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*p-t*o*p)*P,e[12]=R*P,e[13]=(h*_*s-y*d*s+y*i*u-t*_*u-h*i*g+t*d*g)*P,e[14]=(y*o*s-a*_*s-y*i*l+t*_*l+a*i*g-t*o*g)*P,e[15]=(a*d*s-h*o*s+h*i*l-t*d*l-a*i*u+t*o*u)*P,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,p=r*h,y=r*d,_=a*h,g=a*d,m=o*d,b=l*c,v=l*h,M=l*d,R=i.x,A=i.y,P=i.z;return s[0]=(1-(_+m))*R,s[1]=(p+M)*R,s[2]=(y-v)*R,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(u+m))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(y+v)*P,s[9]=(g-b)*P,s[10]=(1-(u+_))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),a=ms.set(s[4],s[5],s[6]).length(),o=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Pn.copy(this);let c=1/r,h=1/a,d=1/o;return Pn.elements[0]*=c,Pn.elements[1]*=c,Pn.elements[2]*=c,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,t.setFromRotationMatrix(Pn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ti){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),p,y;if(o===ti)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ba)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti){let l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(a-r),u=(t+e)*c,p=(i+s)*h,y,_;if(o===ti)y=(a+r)*d,_=-2*d;else if(o===Ba)y=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ms=new L,Pn=new wt,mp=new L(0,0,0),gp=new L(1,1,1),pi=new L,da=new L,un=new L,sh=new wt,rh=new Yt,Fs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Gt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fs.DEFAULT_ORDER="XYZ";var qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yp=0,ah=new L,gs=new Yt,Jn=new wt,ua=new L,gr=new L,_p=new L,vp=new Yt,oh=new L(1,0,0),lh=new L(0,1,0),ch=new L(0,0,1),xp={type:"added"},bp={type:"removed"},en=class n extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new Fs,i=new Yt,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new tt}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.multiply(gs),this}rotateOnWorldAxis(e,t){return gs.setFromAxisAngle(e,t),this.quaternion.premultiply(gs),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(lh,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(lh,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ua.copy(e):ua.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(gr,ua,this.up):Jn.lookAt(ua,gr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),gs.setFromRotationMatrix(Jn),this.quaternion.premultiply(gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(xp)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bp)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,_p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};en.DEFAULT_UP=new L(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Cn=new L,Kn=new L,x0=new L,jn=new L,ys=new L,_s=new L,hh=new L,b0=new L,S0=new L,M0=new L,fa=!1,As=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Cn.subVectors(s,t),Kn.subVectors(i,t),x0.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(Kn),l=Cn.dot(x0),c=Kn.dot(Kn),h=Kn.dot(x0),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*h)*u,y=(a*h-o*l)*u;return r.set(1-p-y,y,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getUV(e,t,i,s,r,a,o,l){return fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fa=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(a,jn.y),l.addScaledVector(o,jn.z),l)}static isFrontFacing(e,t,i,s){return Cn.subVectors(i,t),Kn.subVectors(e,t),Cn.cross(Kn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Cn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return fa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fa=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),_s.subVectors(r,i),b0.subVectors(e,i);let l=ys.dot(b0),c=_s.dot(b0);if(l<=0&&c<=0)return t.copy(i);S0.subVectors(e,s);let h=ys.dot(S0),d=_s.dot(S0);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(ys,a);M0.subVectors(e,r);let p=ys.dot(M0),y=_s.dot(M0);if(y>=0&&p<=y)return t.copy(r);let _=p*c-l*y;if(_<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(i).addScaledVector(_s,o);let g=h*y-p*d;if(g<=0&&d-h>=0&&p-y>=0)return hh.subVectors(r,s),o=(d-h)/(d-h+(p-y)),t.copy(s).addScaledVector(hh,o);let m=1/(g+_+u);return a=_*m,o=u*m,t.copy(i).addScaledVector(ys,a).addScaledVector(_s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},pa={h:0,s:0,l:0};function w0(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var st=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,ut.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ut.workingColorSpace){if(e=Ll(e,1),t=Gt(t,0,1),i=Gt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=w0(a,r,e+1/3),this.g=w0(a,r,e),this.b=w0(a,r,e-1/3)}return ut.toWorkingColorSpace(this,s),this}setStyle(e,t=St){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){let i=od[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=u0(e.r),this.g=u0(e.g),this.b=u0(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return ut.fromWorkingColorSpace(jt.copy(this),e),Math.round(Gt(jt.r*255,0,255))*65536+Math.round(Gt(jt.g*255,0,255))*256+Math.round(Gt(jt.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(jt.copy(this),t);let i=jt.r,s=jt.g,r=jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=St){ut.fromWorkingColorSpace(jt.copy(this),e);let t=jt.r,i=jt.g,s=jt.b;return e!==St?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(mi),this.setHSL(mi.h+e,mi.s+t,mi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mi),e.getHSL(pa);let i=xr(mi.h,pa.h,t),s=xr(mi.s,pa.s,t),r=xr(mi.l,pa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new st;st.NAMES=od;var Sp=0,Mi=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=es(),this.name="",this.type="Material",this.blending=Is,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=F0,this.blendDst=B0,this.blendEquation=Xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Is&&(i.blending=this.blending),this.side!==bi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==F0&&(i.blendSrc=this.blendSrc),this.blendDst!==B0&&(i.blendDst=this.blendDst),this.blendEquation!==Xi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ka&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ot=class extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new L,ma=new he,xt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kc,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ts(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=an(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=an(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),s=an(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=an(t,this.array),i=an(i,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kc&&(e.usage=this.usage),e}};var Ya=class extends xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var $a=class extends xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends xt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Mp=0,yn=new wt,E0=new en,vs=new L,fn=new si,yr=new si,Vt=new L,Rt=class n extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?$a:Ya)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,i){return yn.makeTranslation(e,t,i),this.applyMatrix4(yn),this}scale(e,t,i){return yn.makeScale(e,t,i),this.applyMatrix4(yn),this}lookAt(e){return E0.lookAt(e),E0.updateMatrix(),this.applyMatrix4(E0.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Vt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Vt),Vt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Vt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Os);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(Vt.addVectors(fn.min,yr.min),fn.expandByPoint(Vt),Vt.addVectors(fn.max,yr.max),fn.expandByPoint(Vt)):(fn.expandByPoint(yr.min),fn.expandByPoint(yr.max))}fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Vt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Vt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vt.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Vt.add(vs)),s=Math.max(s,i.distanceToSquared(Vt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let w=0;w<o;w++)c[w]=new L,h[w]=new L;let d=new L,u=new L,p=new L,y=new he,_=new he,g=new he,m=new L,b=new L;function v(w,N,q){d.fromArray(s,w*3),u.fromArray(s,N*3),p.fromArray(s,q*3),y.fromArray(a,w*2),_.fromArray(a,N*2),g.fromArray(a,q*2),u.sub(d),p.sub(d),_.sub(y),g.sub(y);let Q=1/(_.x*g.y-g.x*_.y);isFinite(Q)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(p,-_.y).multiplyScalar(Q),b.copy(p).multiplyScalar(_.x).addScaledVector(u,-g.x).multiplyScalar(Q),c[w].add(m),c[N].add(m),c[q].add(m),h[w].add(b),h[N].add(b),h[q].add(b))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let w=0,N=M.length;w<N;++w){let q=M[w],Q=q.start,k=q.count;for(let D=Q,O=Q+k;D<O;D+=3)v(i[D+0],i[D+1],i[D+2])}let R=new L,A=new L,P=new L,z=new L;function S(w){P.fromArray(r,w*3),z.copy(P);let N=c[w];R.copy(N),R.sub(P.multiplyScalar(P.dot(N))).normalize(),A.crossVectors(z,N);let Q=A.dot(h[w])<0?-1:1;l[w*4]=R.x,l[w*4+1]=R.y,l[w*4+2]=R.z,l[w*4+3]=Q}for(let w=0,N=M.length;w<N;++w){let q=M[w],Q=q.start,k=q.count;for(let D=Q,O=Q+k;D<O;D+=3)S(i[D+0]),S(i[D+1]),S(i[D+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){let y=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Vt.fromBufferAttribute(e,t),Vt.normalize(),e.setXYZ(t,Vt.x,Vt.y,Vt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),p=0,y=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)u[y++]=c[p++]}return new xt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new wt,Vi=new Xa,ga=new Os,uh=new L,xs=new L,bs=new L,Ss=new L,T0=new L,ya=new L,_a=new he,va=new he,xa=new he,fh=new L,ph=new L,mh=new L,ba=new L,Sa=new L,nt=class extends en{constructor(e=new Rt,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){ya.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(T0.fromBufferAttribute(d,e),a?ya.addScaledVector(T0,h):ya.addScaledVector(T0.sub(t),h))}t.add(ya)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ga.copy(i.boundingSphere),ga.applyMatrix4(r),Vi.copy(e.ray).recast(e.near),!(ga.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(ga,uh)===null||Vi.origin.distanceToSquared(uh)>(e.far-e.near)**2))&&(dh.copy(r).invert(),Vi.copy(e.ray).applyMatrix4(dh),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Vi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,_=u.length;y<_;y++){let g=u[y],m=a[g.materialIndex],b=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=b,R=v;M<R;M+=3){let A=o.getX(M),P=o.getX(M+1),z=o.getX(M+2);s=Ma(this,m,e,i,c,h,d,A,P,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=y,m=_;g<m;g+=3){let b=o.getX(g),v=o.getX(g+1),M=o.getX(g+2);s=Ma(this,a,e,i,c,h,d,b,v,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,_=u.length;y<_;y++){let g=u[y],m=a[g.materialIndex],b=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=b,R=v;M<R;M+=3){let A=M,P=M+1,z=M+2;s=Ma(this,m,e,i,c,h,d,A,P,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=y,m=_;g<m;g+=3){let b=g,v=g+1,M=g+2;s=Ma(this,a,e,i,c,h,d,b,v,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function wp(n,e,t,i,s,r,a,o){let l;if(e.side===Qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===bi,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sa);return c<t.near||c>t.far?null:{distance:c,point:Sa.clone(),object:n}}function Ma(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,xs),n.getVertexPosition(l,bs),n.getVertexPosition(c,Ss);let h=wp(n,e,t,i,xs,bs,Ss,ba);if(h){s&&(_a.fromBufferAttribute(s,o),va.fromBufferAttribute(s,l),xa.fromBufferAttribute(s,c),h.uv=As.getInterpolation(ba,xs,bs,Ss,_a,va,xa,new he)),r&&(_a.fromBufferAttribute(r,o),va.fromBufferAttribute(r,l),xa.fromBufferAttribute(r,c),h.uv1=As.getInterpolation(ba,xs,bs,Ss,_a,va,xa,new he),h.uv2=h.uv1),a&&(fh.fromBufferAttribute(a,o),ph.fromBufferAttribute(a,l),mh.fromBufferAttribute(a,c),h.normal=As.getInterpolation(ba,xs,bs,Ss,fh,ph,mh,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};As.getNormal(xs,bs,Ss,d.normal),h.face=d}return h}var Dn=class n extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,p=0;y("z","y","x",-1,-1,i,t,e,a,r,0),y("z","y","x",1,-1,i,t,-e,a,r,1),y("x","z","y",1,1,e,i,t,s,a,2),y("x","z","y",1,-1,e,i,-t,s,a,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function y(_,g,m,b,v,M,R,A,P,z,S){let w=M/P,N=R/z,q=M/2,Q=R/2,k=A/2,D=P+1,O=z+1,X=0,$=0,G=new L;for(let K=0;K<O;K++){let ne=K*N-Q;for(let _e=0;_e<D;_e++){let Y=_e*w-q;G[_]=Y*b,G[g]=ne*v,G[m]=k,c.push(G.x,G.y,G.z),G[_]=0,G[g]=0,G[m]=A>0?1:-1,h.push(G.x,G.y,G.z),d.push(_e/P),d.push(1-K/z),X+=1}}for(let K=0;K<z;K++)for(let ne=0;ne<P;ne++){let _e=u+ne+D*K,Y=u+ne+D*(K+1),ie=u+(ne+1)+D*(K+1),ve=u+(ne+1)+D*K;l.push(_e,Y,ve),l.push(Y,ie,ve),$+=6}o.addGroup(p,$,S),p+=$,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Bs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function on(n){let e={};for(let t=0;t<n.length;t++){let i=Bs(n[t]);for(let s in i)e[s]=i[s]}return e}function Ep(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ld(n){return n.getRenderTarget()===null?n.outputColorSpace:ut.workingColorSpace}var Tp={clone:Bs,merge:on},Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Bs(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Za=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=ti}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qt=class extends Za{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ms=-90,ws=1,Y0=class extends en{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qt(Ms,ws,e,t);s.layers=this.layers,this.add(s);let r=new qt(Ms,ws,e,t);r.layers=this.layers,this.add(r);let a=new qt(Ms,ws,e,t);a.layers=this.layers,this.add(a);let o=new qt(Ms,ws,e,t);o.layers=this.layers,this.add(o);let l=new qt(Ms,ws,e,t);l.layers=this.layers,this.add(l);let c=new qt(Ms,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ba)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Ja=class extends bn{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ds,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},$0=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(br("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Zi?St:vn),this.texture=new Ja(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qt,blending:_i});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===Tr&&(t.minFilter=_n),new Y0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},A0=new L,Pp=new L,Cp=new tt,ei=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=A0.subVectors(i,t).cross(Pp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(A0),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Cp.getNormalMatrix(e),s=this.coplanarPoint(A0).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new Os,wa=new L,Pr=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,r=new ei,a=new ei){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],p=s[8],y=s[9],_=s[10],g=s[11],m=s[12],b=s[13],v=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,g-p,M-m).normalize(),i[1].setComponents(l+r,u+c,g+p,M+m).normalize(),i[2].setComponents(l+a,u+h,g+y,M+b).normalize(),i[3].setComponents(l-a,u-h,g-y,M-b).normalize(),i[4].setComponents(l-o,u-d,g-_,M-v).normalize(),t===ti)i[5].setComponents(l+o,u+d,g+_,M+v).normalize();else if(t===Ba)i[5].setComponents(o,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(e){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wa.x=s.normal.x>0?e.max.x:e.min.x,wa.y=s.normal.y>0?e.max.y:e.min.y,wa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function cd(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Ip(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let d=c.array,u=c.usage,p=d.byteLength,y=n.createBuffer();n.bindBuffer(h,y),n.bufferData(h,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,d){let u=h.array,p=h._updateRange,y=h.updateRanges;if(n.bindBuffer(d,c),p.count===-1&&y.length===0&&n.bufferSubData(d,0,u),y.length!==0){for(let _=0,g=y.length;_<g;_++){let m=y[_];t?n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(d,p.offset*u.BYTES_PER_ELEMENT,u,p.offset,p.count):n.bufferSubData(d,p.offset*u.BYTES_PER_ELEMENT,u.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var wi=class n extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,p=[],y=[],_=[],g=[];for(let m=0;m<h;m++){let b=m*u-a;for(let v=0;v<c;v++){let M=v*d-r;y.push(M,-b,0),_.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let v=b+c*m,M=b+c*(m+1),R=b+1+c*(m+1),A=b+1+c*m;p.push(v,M,A),p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new ct(y,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Lp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Up=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Np=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fp=`#ifdef USE_AOMAP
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
#endif`,Bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zp=`#ifdef USE_BATCHING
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
#endif`,Hp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Vp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xp=`#ifdef USE_IRIDESCENCE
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
#endif`,qp=`#ifdef USE_BUMPMAP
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
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,tm=`#define PI 3.141592653589793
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
} // validated`,nm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`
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
}`,hm=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,dm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,xm=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#endif`,Em=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Lm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Um=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Fm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Bm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qm=`#ifdef USE_MORPHNORMALS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ig=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gg=`float getShadowMask() {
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
}`,yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Tg=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ig=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lg=`uniform sampler2D t2D;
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
}`,kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ng=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
}`,Bg=`#define DISTANCE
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
}`,zg=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Wg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xg=`#include <common>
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
}`,qg=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Yg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Zg=`#define MATCAP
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
}`,Jg=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Qg=`#define PHONG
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
}`,e1=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,t1=`#define STANDARD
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
}`,n1=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,i1=`#define TOON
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
}`,s1=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,r1=`uniform float size;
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
}`,a1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,o1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,l1=`uniform vec3 color;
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
}`,c1=`uniform float rotation;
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
}`,h1=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Je={alphahash_fragment:Lp,alphahash_pars_fragment:kp,alphamap_fragment:Dp,alphamap_pars_fragment:Up,alphatest_fragment:Np,alphatest_pars_fragment:Op,aomap_fragment:Fp,aomap_pars_fragment:Bp,batching_pars_vertex:zp,batching_vertex:Hp,begin_vertex:Vp,beginnormal_vertex:Gp,bsdfs:Wp,iridescence_fragment:Xp,bumpmap_pars_fragment:qp,clipping_planes_fragment:Yp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Zp,clipping_planes_vertex:Jp,color_fragment:Kp,color_pars_fragment:jp,color_pars_vertex:Qp,color_vertex:em,common:tm,cube_uv_reflection_fragment:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:dm,envmap_pars_fragment:um,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Em,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:ym,fog_pars_fragment:_m,gradientmap_pars_fragment:vm,lightmap_fragment:xm,lightmap_pars_fragment:bm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:Mm,lights_pars_begin:wm,lights_toon_fragment:Tm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Pm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Im,lights_fragment_begin:Lm,lights_fragment_maps:km,lights_fragment_end:Dm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Nm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Fm,map_fragment:Bm,map_pars_fragment:zm,map_particle_fragment:Hm,map_particle_pars_fragment:Vm,metalnessmap_fragment:Gm,metalnessmap_pars_fragment:Wm,morphcolor_vertex:Xm,morphnormal_vertex:qm,morphtarget_pars_vertex:Ym,morphtarget_vertex:$m,normal_fragment_begin:Zm,normal_fragment_maps:Jm,normal_pars_fragment:Km,normal_pars_vertex:jm,normal_vertex:Qm,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:tg,clearcoat_normal_fragment_maps:ng,clearcoat_pars_fragment:ig,iridescence_pars_fragment:sg,opaque_fragment:rg,packing:ag,premultiplied_alpha_fragment:og,project_vertex:lg,dithering_fragment:cg,dithering_pars_fragment:hg,roughnessmap_fragment:dg,roughnessmap_pars_fragment:ug,shadowmap_pars_fragment:fg,shadowmap_pars_vertex:pg,shadowmap_vertex:mg,shadowmask_pars_fragment:gg,skinbase_vertex:yg,skinning_pars_vertex:_g,skinning_vertex:vg,skinnormal_vertex:xg,specularmap_fragment:bg,specularmap_pars_fragment:Sg,tonemapping_fragment:Mg,tonemapping_pars_fragment:wg,transmission_fragment:Eg,transmission_pars_fragment:Tg,uv_pars_fragment:Ag,uv_pars_vertex:Rg,uv_vertex:Pg,worldpos_vertex:Cg,background_vert:Ig,background_frag:Lg,backgroundCube_vert:kg,backgroundCube_frag:Dg,cube_vert:Ug,cube_frag:Ng,depth_vert:Og,depth_frag:Fg,distanceRGBA_vert:Bg,distanceRGBA_frag:zg,equirect_vert:Hg,equirect_frag:Vg,linedashed_vert:Gg,linedashed_frag:Wg,meshbasic_vert:Xg,meshbasic_frag:qg,meshlambert_vert:Yg,meshlambert_frag:$g,meshmatcap_vert:Zg,meshmatcap_frag:Jg,meshnormal_vert:Kg,meshnormal_frag:jg,meshphong_vert:Qg,meshphong_frag:e1,meshphysical_vert:t1,meshphysical_frag:n1,meshtoon_vert:i1,meshtoon_frag:s1,points_vert:r1,points_frag:a1,shadow_vert:o1,shadow_frag:l1,sprite_vert:c1,sprite_frag:h1},fe={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Gn={basic:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new st(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:on([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:on([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:on([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new st(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:on([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:on([fe.points,fe.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:on([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:on([fe.common,fe.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:on([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:on([fe.sprite,fe.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:on([fe.common,fe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:on([fe.lights,fe.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Gn.physical={uniforms:on([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Ea={r:0,b:0,g:0};function d1(n,e,t,i,s,r,a){let o=new st(0),l=r===!0?0:1,c,h,d=null,u=0,p=null;function y(g,m){let b=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,a):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===fo)?(h===void 0&&(h=new nt(new Dn(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Bs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=ut.getTransfer(v.colorSpace)!==vt,(d!==v||u!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,p=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new nt(new wi(2,2),new ri({name:"BackgroundMaterial",uniforms:Bs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ut.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function _(g,m){g.getRGB(Ea,ld(n)),i.buffers.color.setClear(Ea.r,Ea.g,Ea.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),l=m,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,_(o,l)},render:y}}function u1(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function d(k,D,O,X,$){let G=!1;if(a){let K=_(X,O,D);c!==K&&(c=K,p(c.object)),G=m(k,X,O,$),G&&b(k,X,O,$)}else{let K=D.wireframe===!0;(c.geometry!==X.id||c.program!==O.id||c.wireframe!==K)&&(c.geometry=X.id,c.program=O.id,c.wireframe=K,G=!0)}$!==null&&t.update($,n.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,z(k,D,O,X),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(k){return i.isWebGL2?n.bindVertexArray(k):r.bindVertexArrayOES(k)}function y(k){return i.isWebGL2?n.deleteVertexArray(k):r.deleteVertexArrayOES(k)}function _(k,D,O){let X=O.wireframe===!0,$=o[k.id];$===void 0&&($={},o[k.id]=$);let G=$[D.id];G===void 0&&(G={},$[D.id]=G);let K=G[X];return K===void 0&&(K=g(u()),G[X]=K),K}function g(k){let D=[],O=[],X=[];for(let $=0;$<s;$++)D[$]=0,O[$]=0,X[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:O,attributeDivisors:X,object:k,attributes:{},index:null}}function m(k,D,O,X){let $=c.attributes,G=D.attributes,K=0,ne=O.getAttributes();for(let _e in ne)if(ne[_e].location>=0){let ie=$[_e],ve=G[_e];if(ve===void 0&&(_e==="instanceMatrix"&&k.instanceMatrix&&(ve=k.instanceMatrix),_e==="instanceColor"&&k.instanceColor&&(ve=k.instanceColor)),ie===void 0||ie.attribute!==ve||ve&&ie.data!==ve.data)return!0;K++}return c.attributesNum!==K||c.index!==X}function b(k,D,O,X){let $={},G=D.attributes,K=0,ne=O.getAttributes();for(let _e in ne)if(ne[_e].location>=0){let ie=G[_e];ie===void 0&&(_e==="instanceMatrix"&&k.instanceMatrix&&(ie=k.instanceMatrix),_e==="instanceColor"&&k.instanceColor&&(ie=k.instanceColor));let ve={};ve.attribute=ie,ie&&ie.data&&(ve.data=ie.data),$[_e]=ve,K++}c.attributes=$,c.attributesNum=K,c.index=X}function v(){let k=c.newAttributes;for(let D=0,O=k.length;D<O;D++)k[D]=0}function M(k){R(k,0)}function R(k,D){let O=c.newAttributes,X=c.enabledAttributes,$=c.attributeDivisors;O[k]=1,X[k]===0&&(n.enableVertexAttribArray(k),X[k]=1),$[k]!==D&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](k,D),$[k]=D)}function A(){let k=c.newAttributes,D=c.enabledAttributes;for(let O=0,X=D.length;O<X;O++)D[O]!==k[O]&&(n.disableVertexAttribArray(O),D[O]=0)}function P(k,D,O,X,$,G,K){K===!0?n.vertexAttribIPointer(k,D,O,$,G):n.vertexAttribPointer(k,D,O,X,$,G)}function z(k,D,O,X){if(i.isWebGL2===!1&&(k.isInstancedMesh||X.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let $=X.attributes,G=O.getAttributes(),K=D.defaultAttributeValues;for(let ne in G){let _e=G[ne];if(_e.location>=0){let Y=$[ne];if(Y===void 0&&(ne==="instanceMatrix"&&k.instanceMatrix&&(Y=k.instanceMatrix),ne==="instanceColor"&&k.instanceColor&&(Y=k.instanceColor)),Y!==void 0){let ie=Y.normalized,ve=Y.itemSize,Re=t.get(Y);if(Re===void 0)continue;let Me=Re.buffer,Fe=Re.type,Xe=Re.bytesPerElement,Pe=i.isWebGL2===!0&&(Fe===n.INT||Fe===n.UNSIGNED_INT||Y.gpuType===Jh);if(Y.isInterleavedBufferAttribute){let Ge=Y.data,I=Ge.stride,de=Y.offset;if(Ge.isInstancedInterleavedBuffer){for(let J=0;J<_e.locationSize;J++)R(_e.location+J,Ge.meshPerAttribute);k.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ge.meshPerAttribute*Ge.count)}else for(let J=0;J<_e.locationSize;J++)M(_e.location+J);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let J=0;J<_e.locationSize;J++)P(_e.location+J,ve/_e.locationSize,Fe,ie,I*Xe,(de+ve/_e.locationSize*J)*Xe,Pe)}else{if(Y.isInstancedBufferAttribute){for(let Ge=0;Ge<_e.locationSize;Ge++)R(_e.location+Ge,Y.meshPerAttribute);k.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Ge=0;Ge<_e.locationSize;Ge++)M(_e.location+Ge);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let Ge=0;Ge<_e.locationSize;Ge++)P(_e.location+Ge,ve/_e.locationSize,Fe,ie,ve*Xe,ve/_e.locationSize*Ge*Xe,Pe)}}else if(K!==void 0){let ie=K[ne];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(_e.location,ie);break;case 3:n.vertexAttrib3fv(_e.location,ie);break;case 4:n.vertexAttrib4fv(_e.location,ie);break;default:n.vertexAttrib1fv(_e.location,ie)}}}}A()}function S(){q();for(let k in o){let D=o[k];for(let O in D){let X=D[O];for(let $ in X)y(X[$].object),delete X[$];delete D[O]}delete o[k]}}function w(k){if(o[k.id]===void 0)return;let D=o[k.id];for(let O in D){let X=D[O];for(let $ in X)y(X[$].object),delete X[$];delete D[O]}delete o[k.id]}function N(k){for(let D in o){let O=o[D];if(O[k.id]===void 0)continue;let X=O[k.id];for(let $ in X)y(X[$].object),delete X[$];delete O[k.id]}}function q(){Q(),h=!0,c!==l&&(c=l,p(c.object))}function Q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:q,resetDefaultState:Q,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:M,disableUnusedAttributes:A}}function f1(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,u){if(u===0)return;let p,y;if(s)p=n,y="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[y](r,h,d,u),t.update(d,r,u)}function c(h,d,u){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let y=0;y<u;y++)this.render(h[y],d[y]);else{p.multiDrawArraysWEBGL(r,h,0,d,0,u);let y=0;for(let _=0;_<u;_++)y+=d[_];t.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function p1(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,M=a||e.has("OES_texture_float"),R=v&&M,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:p,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:b,vertexTextures:v,floatFragmentTextures:M,floatVertexTextures:R,maxSamples:A}}function m1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new ei,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let y=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||y===null||y.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,v=b*4,M=m.clippingState||null;l.value=M,M=h(y,u,v,p);for(let R=0;R!==v;++R)M[R]=t[R];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,p,y){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,y!==!0||g===null){let m=p+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,M=p;v!==_;++v,M+=4)a.copy(d[v]).applyMatrix4(b,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function g1(n){let e=new WeakMap;function t(a,o){return o===z0?a.mapping=Ds:o===H0&&(a.mapping=Us),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===z0||o===H0)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new $0(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ka=class extends Za{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rs=4,gh=[.125,.215,.35,.446,.526,.582],qi=20,R0=new Ka,yh=new st,P0=null,C0=0,I0=0,Wi=(1+Math.sqrt(5))/2,Es=1/Wi,_h=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Wi,Es),new L(0,Wi,-Es),new L(Es,0,Wi),new L(-Es,0,Wi),new L(Wi,Es,0),new L(-Wi,Es,0)],zs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){P0=this._renderer.getRenderTarget(),C0=this._renderer.getActiveCubeFace(),I0=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(P0,C0,I0),e.scissorTest=!1,Ta(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ds||e.mapping===Us?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),P0=this._renderer.getRenderTarget(),C0=this._renderer.getActiveCubeFace(),I0=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Ar,format:Ln,colorSpace:ii,depthBuffer:!1},s=vh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y1(r)),this._blurMaterial=_1(r,e,t)}return s}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,R0)}_sceneToCubeUV(e,t,i,s){let o=new qt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(yh),h.toneMapping=vi,h.autoClear=!1;let p=new Ot({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),y=new nt(new Dn,p),_=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,_=!0):(p.color.copy(yh),_=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):b===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;Ta(s,b*v,m>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(y,o),h.render(e,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ds||e.mapping===Us;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ta(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,R0)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=_h[(s-1)%_h.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new nt(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qi-1),_=r/y,g=isFinite(r)?1+Math.floor(h*_):qi;g>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qi}`);let m=[],b=0;for(let P=0;P<qi;++P){let z=P/_,S=Math.exp(-z*z/2);m.push(S),P===0?b+=S:P<g&&(b+=2*S)}for(let P=0;P<m.length;P++)m[P]=m[P]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=y,u.mipInt.value=v-i;let M=this._sizeLods[s],R=3*M*(s>v-Rs?s-v+Rs:0),A=4*(this._cubeSize-M);Ta(t,R,A,3*M,2*M),l.setRenderTarget(t),l.render(d,R0)}};function y1(n){let e=[],t=[],i=[],s=n,r=n-Rs+1+gh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Rs?l=gh[a-n+Rs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,y=6,_=3,g=2,m=1,b=new Float32Array(_*y*p),v=new Float32Array(g*y*p),M=new Float32Array(m*y*p);for(let A=0;A<p;A++){let P=A%3*2/3-1,z=A>2?0:-1,S=[P,z,0,P+2/3,z,0,P+2/3,z+1,0,P,z,0,P+2/3,z+1,0,P,z+1,0];b.set(S,_*y*A),v.set(u,g*y*A);let w=[A,A,A,A,A,A];M.set(w,m*y*A)}let R=new Rt;R.setAttribute("position",new xt(b,_)),R.setAttribute("uv",new xt(v,g)),R.setAttribute("faceIndex",new xt(M,m)),e.push(R),s>Rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vh(n,e,t){let i=new kn(n,e,t);return i.texture.mapping=fo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ta(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function _1(n,e,t){let i=new Float32Array(qi),s=new L(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function xh(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function bh(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function v1(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===z0||l===H0,h=l===Ds||l===Us;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new zs(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new zs(n));let u=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function x1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function b1(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let y in u.attributes)e.remove(u.attributes[y]);for(let y in u.morphAttributes){let _=u.morphAttributes[y];for(let g=0,m=_.length;g<m;g++)e.remove(_[g])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let y in u)e.update(u[y],n.ARRAY_BUFFER);let p=d.morphAttributes;for(let y in p){let _=p[y];for(let g=0,m=_.length;g<m;g++)e.update(_[g],n.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,y=d.attributes.position,_=0;if(p!==null){let b=p.array;_=p.version;for(let v=0,M=b.length;v<M;v+=3){let R=b[v+0],A=b[v+1],P=b[v+2];u.push(R,A,A,P,P,R)}}else if(y!==void 0){let b=y.array;_=y.version;for(let v=0,M=b.length/3-1;v<M;v+=3){let R=v+0,A=v+1,P=v+2;u.push(R,A,A,P,P,R)}}else return;let g=new(ad(u)?$a:Ya)(u,1);g.version=_;let m=r.get(d);m&&e.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function S1(n,e,t,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,y){n.drawElements(r,y,o,p*l),t.update(y,r,1)}function d(p,y,_){if(_===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,y,o,p*l,_),t.update(y,r,_)}function u(p,y,_){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<_;m++)this.render(p[m]/l,y[m]);else{g.multiDrawElementsWEBGL(r,y,0,o,p,0,_);let m=0;for(let b=0;b<_;b++)m+=y[b];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function M1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function w1(n,e){return n[0]-e[0]}function E1(n,e){return Math.abs(e[1])-Math.abs(n[1])}function T1(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new Mt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=p!==void 0?p.length:0,_=r.get(h);if(_===void 0||_.count!==y){let k=function(){q.dispose(),r.delete(h),h.removeEventListener("dispose",k)};_!==void 0&&_.texture.dispose();let b=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],z=0;b===!0&&(z=1),v===!0&&(z=2),M===!0&&(z=3);let S=h.attributes.position.count*z,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let N=new Float32Array(S*w*4*y),q=new Wa(N,S,w,y);q.type=yi,q.needsUpdate=!0;let Q=z*4;for(let D=0;D<y;D++){let O=R[D],X=A[D],$=P[D],G=S*w*4*D;for(let K=0;K<O.count;K++){let ne=K*Q;b===!0&&(a.fromBufferAttribute(O,K),N[G+ne+0]=a.x,N[G+ne+1]=a.y,N[G+ne+2]=a.z,N[G+ne+3]=0),v===!0&&(a.fromBufferAttribute(X,K),N[G+ne+4]=a.x,N[G+ne+5]=a.y,N[G+ne+6]=a.z,N[G+ne+7]=0),M===!0&&(a.fromBufferAttribute($,K),N[G+ne+8]=a.x,N[G+ne+9]=a.y,N[G+ne+10]=a.z,N[G+ne+11]=$.itemSize===4?a.w:1)}}_={count:y,texture:q,size:new he(S,w)},r.set(h,_),h.addEventListener("dispose",k)}let g=0;for(let b=0;b<u.length;b++)g+=u[b];let m=h.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let p=u===void 0?0:u.length,y=i[h.id];if(y===void 0||y.length!==p){y=[];for(let v=0;v<p;v++)y[v]=[v,0];i[h.id]=y}for(let v=0;v<p;v++){let M=y[v];M[0]=v,M[1]=u[v]}y.sort(E1);for(let v=0;v<8;v++)v<p&&y[v][1]?(o[v][0]=y[v][0],o[v][1]=y[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(w1);let _=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let M=o[v],R=M[0],A=M[1];R!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+v)!==_[R]&&h.setAttribute("morphTarget"+v,_[R]),g&&h.getAttribute("morphNormal"+v)!==g[R]&&h.setAttribute("morphNormal"+v,g[R]),s[v]=A,m+=A):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),g&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let b=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",b),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function A1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ja=class extends bn{constructor(e,t,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:$i,h!==$i&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$i&&(i=gi),i===void 0&&h===Ns&&(i=Yi),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hd=new bn,dd=new ja(1,1);dd.compareFunction=rd;var ud=new Wa,fd=new q0,pd=new Ja,Sh=[],Mh=[],wh=new Float32Array(16),Eh=new Float32Array(9),Th=new Float32Array(4);function Zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function go(n,e){let t=Mh[e];t===void 0&&(t=new Int32Array(e),Mh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function R1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function P1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function C1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function I1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function L1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;Th.set(i),n.uniformMatrix2fv(this.addr,!1,Th),Bt(t,i)}}function k1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;Eh.set(i),n.uniformMatrix3fv(this.addr,!1,Eh),Bt(t,i)}}function D1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;wh.set(i),n.uniformMatrix4fv(this.addr,!1,wh),Bt(t,i)}}function U1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function N1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function O1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function F1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function B1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function H1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function V1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function G1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?dd:hd;t.setTexture2D(e||r,s)}function W1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||fd,s)}function X1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||pd,s)}function q1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ud,s)}function Y1(n){switch(n){case 5126:return R1;case 35664:return P1;case 35665:return C1;case 35666:return I1;case 35674:return L1;case 35675:return k1;case 35676:return D1;case 5124:case 35670:return U1;case 35667:case 35671:return N1;case 35668:case 35672:return O1;case 35669:case 35673:return F1;case 5125:return B1;case 36294:return z1;case 36295:return H1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}function $1(n,e){n.uniform1fv(this.addr,e)}function Z1(n,e){let t=Zs(e,this.size,2);n.uniform2fv(this.addr,t)}function J1(n,e){let t=Zs(e,this.size,3);n.uniform3fv(this.addr,t)}function K1(n,e){let t=Zs(e,this.size,4);n.uniform4fv(this.addr,t)}function j1(n,e){let t=Zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Q1(n,e){let t=Zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ey(n,e){let t=Zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function ty(n,e){n.uniform1iv(this.addr,e)}function ny(n,e){n.uniform2iv(this.addr,e)}function iy(n,e){n.uniform3iv(this.addr,e)}function sy(n,e){n.uniform4iv(this.addr,e)}function ry(n,e){n.uniform1uiv(this.addr,e)}function ay(n,e){n.uniform2uiv(this.addr,e)}function oy(n,e){n.uniform3uiv(this.addr,e)}function ly(n,e){n.uniform4uiv(this.addr,e)}function cy(n,e,t){let i=this.cache,s=e.length,r=go(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||hd,r[a])}function hy(n,e,t){let i=this.cache,s=e.length,r=go(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||fd,r[a])}function dy(n,e,t){let i=this.cache,s=e.length,r=go(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||pd,r[a])}function uy(n,e,t){let i=this.cache,s=e.length,r=go(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ud,r[a])}function fy(n){switch(n){case 5126:return $1;case 35664:return Z1;case 35665:return J1;case 35666:return K1;case 35674:return j1;case 35675:return Q1;case 35676:return ey;case 5124:case 35670:return ty;case 35667:case 35671:return ny;case 35668:case 35672:return iy;case 35669:case 35673:return sy;case 5125:return ry;case 36294:return ay;case 36295:return oy;case 36296:return ly;case 35678:case 36198:case 36298:case 36306:case 35682:return cy;case 35679:case 36299:case 36307:return hy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return uy}}var Z0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}},J0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=fy(t.type)}},K0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},L0=/(\w+)(\])?(\[|\.)?/g;function Ah(n,e){n.seq.push(e),n.map[e.id]=e}function py(n,e,t){let i=n.name,s=i.length;for(L0.lastIndex=0;;){let r=L0.exec(i),a=L0.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ah(t,c===void 0?new Z0(o,n,e):new J0(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new K0(o),Ah(t,d)),t=d}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);py(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Rh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var my=37297,gy=0;function yy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function _y(n){let e=ut.getPrimaries(ut.workingColorSpace),t=ut.getPrimaries(n),i;switch(e===t?i="":e===Fa&&t===Oa?i="LinearDisplayP3ToLinearSRGB":e===Oa&&t===Fa&&(i="LinearSRGBToLinearDisplayP3"),n){case ii:case po:return[i,"LinearTransferOETF"];case St:case Il:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Ph(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+yy(n.getShaderSource(e),a)}else return s}function vy(n,e){let t=_y(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function xy(n,e){let t;switch(e){case Tf:t="Linear";break;case Af:t="Reinhard";break;case Rf:t="OptimizedCineon";break;case Pl:t="ACESFilmic";break;case Cf:t="AgX";break;case Pf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function by(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ps).join(`
`)}function Sy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ps).join(`
`)}function My(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ps(n){return n!==""}function Ch(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ih(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ey=/^[ \t]*#include +<([\w\d./]+)>/gm;function j0(n){return n.replace(Ey,Ay)}var Ty=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Ay(n,e){let t=Je[e];if(t===void 0){let i=Ty.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return j0(t)}var Ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(n){return n.replace(Ry,Py)}function Py(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Cy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Yh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Qu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function Iy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ds:case Us:e="ENVMAP_TYPE_CUBE";break;case fo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ly(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Us:e="ENVMAP_MODE_REFRACTION";break}return e}function ky(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $h:e="ENVMAP_BLENDING_MULTIPLY";break;case wf:e="ENVMAP_BLENDING_MIX";break;case Ef:e="ENVMAP_BLENDING_ADD";break}return e}function Dy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Uy(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Cy(t),c=Iy(t),h=Ly(t),d=ky(t),u=Dy(t),p=t.isWebGL2?"":by(t),y=Sy(t),_=My(r),g=s.createProgram(),m,b,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ps).join(`
`),m.length>0&&(m+=`
`),b=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ps).join(`
`),b.length>0&&(b+=`
`)):(m=[kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),b=[p,kh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Je.tonemapping_pars_fragment:"",t.toneMapping!==vi?xy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,vy("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ps).join(`
`)),a=j0(a),a=Ch(a,t),a=Ih(a,t),o=j0(o),o=Ch(o,t),o=Ih(o,t),a=Lh(a),o=Lh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let M=v+m+a,R=v+b+o,A=Rh(s,s.VERTEX_SHADER,M),P=Rh(s,s.FRAGMENT_SHADER,R);s.attachShader(g,A),s.attachShader(g,P),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function z(q){if(n.debug.checkShaderErrors){let Q=s.getProgramInfoLog(g).trim(),k=s.getShaderInfoLog(A).trim(),D=s.getShaderInfoLog(P).trim(),O=!0,X=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,P);else{let $=Ph(s,A,"vertex"),G=Ph(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+Q+`
`+$+`
`+G)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(k===""||D==="")&&(X=!1);X&&(q.diagnostics={runnable:O,programLog:Q,vertexShader:{log:k,prefix:m},fragmentShader:{log:D,prefix:b}})}s.deleteShader(A),s.deleteShader(P),S=new ks(s,g),w=wy(s,g)}let S;this.getUniforms=function(){return S===void 0&&z(this),S};let w;this.getAttributes=function(){return w===void 0&&z(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,my)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=P,this}var Ny=0,Q0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new el(e),t.set(e,i)),i}},el=class{constructor(e){this.id=Ny++,this.code=e,this.usedTimes=0}};function Oy(n,e,t,i,s,r,a){let o=new qa,l=new Q0,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return S===0?"uv":`uv${S}`}function g(S,w,N,q,Q){let k=q.fog,D=Q.geometry,O=S.isMeshStandardMaterial?q.environment:null,X=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),$=X&&X.mapping===fo?X.image.height:null,G=y[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let K=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ne=K!==void 0?K.length:0,_e=0;D.morphAttributes.position!==void 0&&(_e=1),D.morphAttributes.normal!==void 0&&(_e=2),D.morphAttributes.color!==void 0&&(_e=3);let Y,ie,ve,Re;if(G){let sn=Gn[G];Y=sn.vertexShader,ie=sn.fragmentShader}else Y=S.vertexShader,ie=S.fragmentShader,l.update(S),ve=l.getVertexShaderID(S),Re=l.getFragmentShaderID(S);let Me=n.getRenderTarget(),Fe=Q.isInstancedMesh===!0,Xe=Q.isBatchedMesh===!0,Pe=!!S.map,Ge=!!S.matcap,I=!!X,de=!!S.aoMap,J=!!S.lightMap,ce=!!S.bumpMap,Z=!!S.normalMap,Ie=!!S.displacementMap,xe=!!S.emissiveMap,E=!!S.metalnessMap,x=!!S.roughnessMap,B=S.anisotropy>0,ae=S.clearcoat>0,se=S.iridescence>0,ee=S.sheen>0,Ae=S.transmission>0,pe=B&&!!S.anisotropyMap,we=ae&&!!S.clearcoatMap,De=ae&&!!S.clearcoatNormalMap,Ye=ae&&!!S.clearcoatRoughnessMap,re=se&&!!S.iridescenceMap,ot=se&&!!S.iridescenceThicknessMap,it=ee&&!!S.sheenColorMap,We=ee&&!!S.sheenRoughnessMap,ke=!!S.specularMap,Te=!!S.specularColorMap,Ze=!!S.specularIntensityMap,dt=Ae&&!!S.transmissionMap,Pt=Ae&&!!S.thicknessMap,Qe=!!S.gradientMap,ue=!!S.alphaMap,U=S.alphaTest>0,ge=!!S.alphaHash,ye=!!S.extensions,Be=!!D.attributes.uv1,Ue=!!D.attributes.uv2,mt=!!D.attributes.uv3,gt=vi;return S.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(gt=n.toneMapping),{isWebGL2:h,shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:Y,fragmentShader:ie,defines:S.defines,customVertexShaderID:ve,customFragmentShaderID:Re,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Xe,instancing:Fe,instancingColor:Fe&&Q.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:Me===null?n.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:ii,map:Pe,matcap:Ge,envMap:I,envMapMode:I&&X.mapping,envMapCubeUVHeight:$,aoMap:de,lightMap:J,bumpMap:ce,normalMap:Z,displacementMap:u&&Ie,emissiveMap:xe,normalMapObjectSpace:Z&&S.normalMapType===Vf,normalMapTangentSpace:Z&&S.normalMapType===sd,metalnessMap:E,roughnessMap:x,anisotropy:B,anisotropyMap:pe,clearcoat:ae,clearcoatMap:we,clearcoatNormalMap:De,clearcoatRoughnessMap:Ye,iridescence:se,iridescenceMap:re,iridescenceThicknessMap:ot,sheen:ee,sheenColorMap:it,sheenRoughnessMap:We,specularMap:ke,specularColorMap:Te,specularIntensityMap:Ze,transmission:Ae,transmissionMap:dt,thicknessMap:Pt,gradientMap:Qe,opaque:S.transparent===!1&&S.blending===Is,alphaMap:ue,alphaTest:U,alphaHash:ge,combine:S.combine,mapUv:Pe&&_(S.map.channel),aoMapUv:de&&_(S.aoMap.channel),lightMapUv:J&&_(S.lightMap.channel),bumpMapUv:ce&&_(S.bumpMap.channel),normalMapUv:Z&&_(S.normalMap.channel),displacementMapUv:Ie&&_(S.displacementMap.channel),emissiveMapUv:xe&&_(S.emissiveMap.channel),metalnessMapUv:E&&_(S.metalnessMap.channel),roughnessMapUv:x&&_(S.roughnessMap.channel),anisotropyMapUv:pe&&_(S.anisotropyMap.channel),clearcoatMapUv:we&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:De&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ye&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:it&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:We&&_(S.sheenRoughnessMap.channel),specularMapUv:ke&&_(S.specularMap.channel),specularColorMapUv:Te&&_(S.specularColorMap.channel),specularIntensityMapUv:Ze&&_(S.specularIntensityMap.channel),transmissionMapUv:dt&&_(S.transmissionMap.channel),thicknessMapUv:Pt&&_(S.thicknessMap.channel),alphaMapUv:ue&&_(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Z||B),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,vertexUv1s:Be,vertexUv2s:Ue,vertexUv3s:mt,pointsUvs:Q.isPoints===!0&&!!D.attributes.uv&&(Pe||ue),fog:!!k,useFog:S.fog===!0,fogExp2:k&&k.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:Q.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:_e,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Pe&&S.map.isVideoTexture===!0&&ut.getTransfer(S.map.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Tt,flipSided:S.side===Qt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:ye&&S.extensions.derivatives===!0,extensionFragDepth:ye&&S.extensions.fragDepth===!0,extensionDrawBuffers:ye&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&S.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function m(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let N in S.defines)w.push(N),w.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(b(w,S),v(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function b(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){o.disableAll(),w.isWebGL2&&o.enable(0),w.supportsVertexTextures&&o.enable(1),w.instancing&&o.enable(2),w.instancingColor&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.skinning&&o.enable(4),w.morphTargets&&o.enable(5),w.morphNormals&&o.enable(6),w.morphColors&&o.enable(7),w.premultipliedAlpha&&o.enable(8),w.shadowMapEnabled&&o.enable(9),w.useLegacyLights&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),S.push(o.mask)}function M(S){let w=y[S.type],N;if(w){let q=Gn[w];N=Tp.clone(q.uniforms)}else N=S.uniforms;return N}function R(S,w){let N;for(let q=0,Q=c.length;q<Q;q++){let k=c[q];if(k.cacheKey===w){N=k,++N.usedTimes;break}}return N===void 0&&(N=new Uy(n,w,S,r),c.push(N)),N}function A(S){if(--S.usedTimes===0){let w=c.indexOf(S);c[w]=c[c.length-1],c.pop(),S.destroy()}}function P(S){l.remove(S)}function z(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:M,acquireProgram:R,releaseProgram:A,releaseShaderCache:P,programs:c,dispose:z}}function Fy(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function By(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Dh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Uh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,u,p,y,_,g){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:u,material:p,groupOrder:y,renderOrder:d.renderOrder,z:_,group:g},n[e]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=p,m.groupOrder=y,m.renderOrder=d.renderOrder,m.z=_,m.group=g),e++,m}function o(d,u,p,y,_,g){let m=a(d,u,p,y,_,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):t.push(m)}function l(d,u,p,y,_,g){let m=a(d,u,p,y,_,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,u){t.length>1&&t.sort(d||By),i.length>1&&i.sort(u||Dh),s.length>1&&s.sort(u||Dh)}function h(){for(let d=e,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function zy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Uh,n.set(i,[a])):s>=r.length?(a=new Uh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Hy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new st};break;case"SpotLight":t={position:new L,direction:new L,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Vy(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Gy=0;function Wy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xy(n,e){let t=new Hy,i=Vy(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,a=new wt,o=new wt;function l(h,d){let u=0,p=0,y=0;for(let q=0;q<9;q++)s.probe[q].set(0,0,0);let _=0,g=0,m=0,b=0,v=0,M=0,R=0,A=0,P=0,z=0,S=0;h.sort(Wy);let w=d===!0?Math.PI:1;for(let q=0,Q=h.length;q<Q;q++){let k=h[q],D=k.color,O=k.intensity,X=k.distance,$=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=D.r*O*w,p+=D.g*O*w,y+=D.b*O*w;else if(k.isLightProbe){for(let G=0;G<9;G++)s.probe[G].addScaledVector(k.sh.coefficients[G],O);S++}else if(k.isDirectionalLight){let G=t.get(k);if(G.color.copy(k.color).multiplyScalar(k.intensity*w),k.castShadow){let K=k.shadow,ne=i.get(k);ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,s.directionalShadow[_]=ne,s.directionalShadowMap[_]=$,s.directionalShadowMatrix[_]=k.shadow.matrix,M++}s.directional[_]=G,_++}else if(k.isSpotLight){let G=t.get(k);G.position.setFromMatrixPosition(k.matrixWorld),G.color.copy(D).multiplyScalar(O*w),G.distance=X,G.coneCos=Math.cos(k.angle),G.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),G.decay=k.decay,s.spot[m]=G;let K=k.shadow;if(k.map&&(s.spotLightMap[P]=k.map,P++,K.updateMatrices(k),k.castShadow&&z++),s.spotLightMatrix[m]=K.matrix,k.castShadow){let ne=i.get(k);ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,s.spotShadow[m]=ne,s.spotShadowMap[m]=$,A++}m++}else if(k.isRectAreaLight){let G=t.get(k);G.color.copy(D).multiplyScalar(O),G.halfWidth.set(k.width*.5,0,0),G.halfHeight.set(0,k.height*.5,0),s.rectArea[b]=G,b++}else if(k.isPointLight){let G=t.get(k);if(G.color.copy(k.color).multiplyScalar(k.intensity*w),G.distance=k.distance,G.decay=k.decay,k.castShadow){let K=k.shadow,ne=i.get(k);ne.shadowBias=K.bias,ne.shadowNormalBias=K.normalBias,ne.shadowRadius=K.radius,ne.shadowMapSize=K.mapSize,ne.shadowCameraNear=K.camera.near,ne.shadowCameraFar=K.camera.far,s.pointShadow[g]=ne,s.pointShadowMap[g]=$,s.pointShadowMatrix[g]=k.shadow.matrix,R++}s.point[g]=G,g++}else if(k.isHemisphereLight){let G=t.get(k);G.skyColor.copy(k.color).multiplyScalar(O*w),G.groundColor.copy(k.groundColor).multiplyScalar(O*w),s.hemi[v]=G,v++}}b>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_FLOAT_1,s.rectAreaLTC2=fe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=fe.LTC_HALF_1,s.rectAreaLTC2=fe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=p,s.ambient[2]=y;let N=s.hash;(N.directionalLength!==_||N.pointLength!==g||N.spotLength!==m||N.rectAreaLength!==b||N.hemiLength!==v||N.numDirectionalShadows!==M||N.numPointShadows!==R||N.numSpotShadows!==A||N.numSpotMaps!==P||N.numLightProbes!==S)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=b,s.point.length=g,s.hemi.length=v,s.directionalShadow.length=M,s.directionalShadowMap.length=M,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=M,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=A+P-z,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=S,N.directionalLength=_,N.pointLength=g,N.spotLength=m,N.rectAreaLength=b,N.hemiLength=v,N.numDirectionalShadows=M,N.numPointShadows=R,N.numSpotShadows=A,N.numSpotMaps=P,N.numLightProbes=S,s.version=Gy++)}function c(h,d){let u=0,p=0,y=0,_=0,g=0,m=d.matrixWorldInverse;for(let b=0,v=h.length;b<v;b++){let M=h[b];if(M.isDirectionalLight){let R=s.directional[u];R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),u++}else if(M.isSpotLight){let R=s.spot[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(m),y++}else if(M.isRectAreaLight){let R=s.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),o.identity(),a.copy(M.matrixWorld),a.premultiply(m),o.extractRotation(a),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let R=s.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let R=s.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function Nh(n,e){let t=new Xy(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function l(d){t.setup(i,d)}function c(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function qy(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Nh(n,e),t.set(r,[l])):a>=o.length?(l=new Nh(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var tl=class extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nl=class extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$y=`uniform sampler2D shadow_pass;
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
}`;function Zy(n,e,t){let i=new Pr,s=new he,r=new he,a=new Mt,o=new tl({depthPacking:Hf}),l=new nl,c={},h=t.maxTextureSize,d={[bi]:Qt,[Qt]:bi,[Tt]:Tt},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:Yy,fragmentShader:$y}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let y=new Rt;y.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new nt(y,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let m=this.type;this.render=function(A,P,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let S=n.getRenderTarget(),w=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),q=n.state;q.setBlending(_i),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);let Q=m!==Qn&&this.type===Qn,k=m===Qn&&this.type!==Qn;for(let D=0,O=A.length;D<O;D++){let X=A[D],$=X.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let G=$.getFrameExtents();if(s.multiply(G),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,$.mapSize.y=r.y)),$.map===null||Q===!0||k===!0){let ne=this.type!==Qn?{minFilter:ln,magFilter:ln}:{};$.map!==null&&$.map.dispose(),$.map=new kn(s.x,s.y,ne),$.map.texture.name=X.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let K=$.getViewportCount();for(let ne=0;ne<K;ne++){let _e=$.getViewport(ne);a.set(r.x*_e.x,r.y*_e.y,r.x*_e.z,r.y*_e.w),q.viewport(a),$.updateMatrices(X,ne),i=$.getFrustum(),M(P,z,$.camera,X,this.type)}$.isPointLightShadow!==!0&&this.type===Qn&&b($,z),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(S,w,N)};function b(A,P){let z=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new kn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(P,null,z,u,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(P,null,z,p,_,null)}function v(A,P,z,S){let w=null,N=z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)w=N;else if(w=z.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let q=w.uuid,Q=P.uuid,k=c[q];k===void 0&&(k={},c[q]=k);let D=k[Q];D===void 0&&(D=w.clone(),k[Q]=D,P.addEventListener("dispose",R)),w=D}if(w.visible=P.visible,w.wireframe=P.wireframe,S===Qn?w.side=P.shadowSide!==null?P.shadowSide:P.side:w.side=P.shadowSide!==null?P.shadowSide:d[P.side],w.alphaMap=P.alphaMap,w.alphaTest=P.alphaTest,w.map=P.map,w.clipShadows=P.clipShadows,w.clippingPlanes=P.clippingPlanes,w.clipIntersection=P.clipIntersection,w.displacementMap=P.displacementMap,w.displacementScale=P.displacementScale,w.displacementBias=P.displacementBias,w.wireframeLinewidth=P.wireframeLinewidth,w.linewidth=P.linewidth,z.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let q=n.properties.get(w);q.light=z}return w}function M(A,P,z,S,w){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&w===Qn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld);let Q=e.update(A),k=A.material;if(Array.isArray(k)){let D=Q.groups;for(let O=0,X=D.length;O<X;O++){let $=D[O],G=k[$.materialIndex];if(G&&G.visible){let K=v(A,G,S,w);A.onBeforeShadow(n,A,P,z,Q,K,$),n.renderBufferDirect(z,null,Q,K,A,$),A.onAfterShadow(n,A,P,z,Q,K,$)}}}else if(k.visible){let D=v(A,k,S,w);A.onBeforeShadow(n,A,P,z,Q,D,null),n.renderBufferDirect(z,null,Q,D,A,null),A.onAfterShadow(n,A,P,z,Q,D,null)}}let q=A.children;for(let Q=0,k=q.length;Q<k;Q++)M(q[Q],P,z,S,w)}function R(A){A.target.removeEventListener("dispose",R);for(let z in c){let S=c[z],w=A.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}function Jy(n,e,t){let i=t.isWebGL2;function s(){let U=!1,ge=new Mt,ye=null,Be=new Mt(0,0,0,0);return{setMask:function(Ue){ye!==Ue&&!U&&(n.colorMask(Ue,Ue,Ue,Ue),ye=Ue)},setLocked:function(Ue){U=Ue},setClear:function(Ue,mt,gt,zt,sn){sn===!0&&(Ue*=zt,mt*=zt,gt*=zt),ge.set(Ue,mt,gt,zt),Be.equals(ge)===!1&&(n.clearColor(Ue,mt,gt,zt),Be.copy(ge))},reset:function(){U=!1,ye=null,Be.set(-1,0,0,0)}}}function r(){let U=!1,ge=null,ye=null,Be=null;return{setTest:function(Ue){Ue?Xe(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(Ue){ge!==Ue&&!U&&(n.depthMask(Ue),ge=Ue)},setFunc:function(Ue){if(ye!==Ue){switch(Ue){case yf:n.depthFunc(n.NEVER);break;case _f:n.depthFunc(n.ALWAYS);break;case vf:n.depthFunc(n.LESS);break;case ka:n.depthFunc(n.LEQUAL);break;case xf:n.depthFunc(n.EQUAL);break;case bf:n.depthFunc(n.GEQUAL);break;case Sf:n.depthFunc(n.GREATER);break;case Mf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Ue}},setLocked:function(Ue){U=Ue},setClear:function(Ue){Be!==Ue&&(n.clearDepth(Ue),Be=Ue)},reset:function(){U=!1,ge=null,ye=null,Be=null}}}function a(){let U=!1,ge=null,ye=null,Be=null,Ue=null,mt=null,gt=null,zt=null,sn=null;return{setTest:function(yt){U||(yt?Xe(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(yt){ge!==yt&&!U&&(n.stencilMask(yt),ge=yt)},setFunc:function(yt,rn,Vn){(ye!==yt||Be!==rn||Ue!==Vn)&&(n.stencilFunc(yt,rn,Vn),ye=yt,Be=rn,Ue=Vn)},setOp:function(yt,rn,Vn){(mt!==yt||gt!==rn||zt!==Vn)&&(n.stencilOp(yt,rn,Vn),mt=yt,gt=rn,zt=Vn)},setLocked:function(yt){U=yt},setClear:function(yt){sn!==yt&&(n.clearStencil(yt),sn=yt)},reset:function(){U=!1,ge=null,ye=null,Be=null,Ue=null,mt=null,gt=null,zt=null,sn=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,u={},p={},y=new WeakMap,_=[],g=null,m=!1,b=null,v=null,M=null,R=null,A=null,P=null,z=null,S=new st(0,0,0),w=0,N=!1,q=null,Q=null,k=null,D=null,O=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,G=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(K)[1]),$=G>=1):K.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),$=G>=2);let ne=null,_e={},Y=n.getParameter(n.SCISSOR_BOX),ie=n.getParameter(n.VIEWPORT),ve=new Mt().fromArray(Y),Re=new Mt().fromArray(ie);function Me(U,ge,ye,Be){let Ue=new Uint8Array(4),mt=n.createTexture();n.bindTexture(U,mt),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<ye;gt++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(ge,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(ge+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return mt}let Fe={};Fe[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Fe[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Xe(n.DEPTH_TEST),l.setFunc(ka),xe(!1),E(gc),Xe(n.CULL_FACE),Z(_i);function Xe(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Pe(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ge(U,ge){return p[U]!==ge?(n.bindFramebuffer(U,ge),p[U]=ge,i&&(U===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=ge),U===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=ge)),!0):!1}function I(U,ge){let ye=_,Be=!1;if(U)if(ye=y.get(ge),ye===void 0&&(ye=[],y.set(ge,ye)),U.isWebGLMultipleRenderTargets){let Ue=U.texture;if(ye.length!==Ue.length||ye[0]!==n.COLOR_ATTACHMENT0){for(let mt=0,gt=Ue.length;mt<gt;mt++)ye[mt]=n.COLOR_ATTACHMENT0+mt;ye.length=Ue.length,Be=!0}}else ye[0]!==n.COLOR_ATTACHMENT0&&(ye[0]=n.COLOR_ATTACHMENT0,Be=!0);else ye[0]!==n.BACK&&(ye[0]=n.BACK,Be=!0);Be&&(t.isWebGL2?n.drawBuffers(ye):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ye))}function de(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let J={[Xi]:n.FUNC_ADD,[tf]:n.FUNC_SUBTRACT,[nf]:n.FUNC_REVERSE_SUBTRACT};if(i)J[vc]=n.MIN,J[xc]=n.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(J[vc]=U.MIN_EXT,J[xc]=U.MAX_EXT)}let ce={[sf]:n.ZERO,[rf]:n.ONE,[af]:n.SRC_COLOR,[F0]:n.SRC_ALPHA,[uf]:n.SRC_ALPHA_SATURATE,[hf]:n.DST_COLOR,[lf]:n.DST_ALPHA,[of]:n.ONE_MINUS_SRC_COLOR,[B0]:n.ONE_MINUS_SRC_ALPHA,[df]:n.ONE_MINUS_DST_COLOR,[cf]:n.ONE_MINUS_DST_ALPHA,[ff]:n.CONSTANT_COLOR,[pf]:n.ONE_MINUS_CONSTANT_COLOR,[mf]:n.CONSTANT_ALPHA,[gf]:n.ONE_MINUS_CONSTANT_ALPHA};function Z(U,ge,ye,Be,Ue,mt,gt,zt,sn,yt){if(U===_i){m===!0&&(Pe(n.BLEND),m=!1);return}if(m===!1&&(Xe(n.BLEND),m=!0),U!==ef){if(U!==b||yt!==N){if((v!==Xi||A!==Xi)&&(n.blendEquation(n.FUNC_ADD),v=Xi,A=Xi),yt)switch(U){case Is:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ni:n.blendFunc(n.ONE,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _c:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Is:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ni:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case _c:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}M=null,R=null,P=null,z=null,S.set(0,0,0),w=0,b=U,N=yt}return}Ue=Ue||ge,mt=mt||ye,gt=gt||Be,(ge!==v||Ue!==A)&&(n.blendEquationSeparate(J[ge],J[Ue]),v=ge,A=Ue),(ye!==M||Be!==R||mt!==P||gt!==z)&&(n.blendFuncSeparate(ce[ye],ce[Be],ce[mt],ce[gt]),M=ye,R=Be,P=mt,z=gt),(zt.equals(S)===!1||sn!==w)&&(n.blendColor(zt.r,zt.g,zt.b,sn),S.copy(zt),w=sn),b=U,N=!1}function Ie(U,ge){U.side===Tt?Pe(n.CULL_FACE):Xe(n.CULL_FACE);let ye=U.side===Qt;ge&&(ye=!ye),xe(ye),U.blending===Is&&U.transparent===!1?Z(_i):Z(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let Be=U.stencilWrite;c.setTest(Be),Be&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),B(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Xe(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function xe(U){q!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),q=U)}function E(U){U!==Ku?(Xe(n.CULL_FACE),U!==Q&&(U===gc?n.cullFace(n.BACK):U===ju?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),Q=U}function x(U){U!==k&&($&&n.lineWidth(U),k=U)}function B(U,ge,ye){U?(Xe(n.POLYGON_OFFSET_FILL),(D!==ge||O!==ye)&&(n.polygonOffset(ge,ye),D=ge,O=ye)):Pe(n.POLYGON_OFFSET_FILL)}function ae(U){U?Xe(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function se(U){U===void 0&&(U=n.TEXTURE0+X-1),ne!==U&&(n.activeTexture(U),ne=U)}function ee(U,ge,ye){ye===void 0&&(ne===null?ye=n.TEXTURE0+X-1:ye=ne);let Be=_e[ye];Be===void 0&&(Be={type:void 0,texture:void 0},_e[ye]=Be),(Be.type!==U||Be.texture!==ge)&&(ne!==ye&&(n.activeTexture(ye),ne=ye),n.bindTexture(U,ge||Fe[U]),Be.type=U,Be.texture=ge)}function Ae(){let U=_e[ne];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function pe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ye(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function We(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ke(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ze(U){ve.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ve.copy(U))}function dt(U){Re.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Re.copy(U))}function Pt(U,ge){let ye=d.get(ge);ye===void 0&&(ye=new WeakMap,d.set(ge,ye));let Be=ye.get(U);Be===void 0&&(Be=n.getUniformBlockIndex(ge,U.name),ye.set(U,Be))}function Qe(U,ge){let Be=d.get(ge).get(U);h.get(ge)!==Be&&(n.uniformBlockBinding(ge,Be,U.__bindingPointIndex),h.set(ge,Be))}function ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ne=null,_e={},p={},y=new WeakMap,_=[],g=null,m=!1,b=null,v=null,M=null,R=null,A=null,P=null,z=null,S=new st(0,0,0),w=0,N=!1,q=null,Q=null,k=null,D=null,O=null,ve.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Xe,disable:Pe,bindFramebuffer:Ge,drawBuffers:I,useProgram:de,setBlending:Z,setMaterial:Ie,setFlipSided:xe,setCullFace:E,setLineWidth:x,setPolygonOffset:B,setScissorTest:ae,activeTexture:se,bindTexture:ee,unbindTexture:Ae,compressedTexImage2D:pe,compressedTexImage3D:we,texImage2D:ke,texImage3D:Te,updateUBOMapping:Pt,uniformBlockBinding:Qe,texStorage2D:it,texStorage3D:We,texSubImage2D:De,texSubImage3D:Ye,compressedTexSubImage2D:re,compressedTexSubImage3D:ot,scissor:Ze,viewport:dt,reset:ue}}function Ky(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(E,x){return p?new OffscreenCanvas(E,x):Ha("canvas")}function _(E,x,B,ae){let se=1;if((E.width>ae||E.height>ae)&&(se=ae/Math.max(E.width,E.height)),se<1||x===!0)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap){let ee=x?za:Math.floor,Ae=ee(se*E.width),pe=ee(se*E.height);d===void 0&&(d=y(Ae,pe));let we=B?y(Ae,pe):d;return we.width=Ae,we.height=pe,we.getContext("2d").drawImage(E,0,0,Ae,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+E.width+"x"+E.height+") to ("+Ae+"x"+pe+")."),we}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+E.width+"x"+E.height+")."),E;return E}function g(E){return W0(E.width)&&W0(E.height)}function m(E){return o?!1:E.wrapS!==In||E.wrapT!==In||E.minFilter!==ln&&E.minFilter!==_n}function b(E,x){return E.generateMipmaps&&x&&E.minFilter!==ln&&E.minFilter!==_n}function v(E){n.generateMipmap(E)}function M(E,x,B,ae,se=!1){if(o===!1)return x;if(E!==null){if(n[E]!==void 0)return n[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ee=x;if(x===n.RED&&(B===n.FLOAT&&(ee=n.R32F),B===n.HALF_FLOAT&&(ee=n.R16F),B===n.UNSIGNED_BYTE&&(ee=n.R8)),x===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(ee=n.R8UI),B===n.UNSIGNED_SHORT&&(ee=n.R16UI),B===n.UNSIGNED_INT&&(ee=n.R32UI),B===n.BYTE&&(ee=n.R8I),B===n.SHORT&&(ee=n.R16I),B===n.INT&&(ee=n.R32I)),x===n.RG&&(B===n.FLOAT&&(ee=n.RG32F),B===n.HALF_FLOAT&&(ee=n.RG16F),B===n.UNSIGNED_BYTE&&(ee=n.RG8)),x===n.RGBA){let Ae=se?Na:ut.getTransfer(ae);B===n.FLOAT&&(ee=n.RGBA32F),B===n.HALF_FLOAT&&(ee=n.RGBA16F),B===n.UNSIGNED_BYTE&&(ee=Ae===vt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function R(E,x,B){return b(E,B)===!0||E.isFramebufferTexture&&E.minFilter!==ln&&E.minFilter!==_n?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function A(E){return E===ln||E===bc||E===s0?n.NEAREST:n.LINEAR}function P(E){let x=E.target;x.removeEventListener("dispose",P),S(x),x.isVideoTexture&&h.delete(x)}function z(E){let x=E.target;x.removeEventListener("dispose",z),N(x)}function S(E){let x=i.get(E);if(x.__webglInit===void 0)return;let B=E.source,ae=u.get(B);if(ae){let se=ae[x.__cacheKey];se.usedTimes--,se.usedTimes===0&&w(E),Object.keys(ae).length===0&&u.delete(B)}i.remove(E)}function w(E){let x=i.get(E);n.deleteTexture(x.__webglTexture);let B=E.source,ae=u.get(B);delete ae[x.__cacheKey],a.memory.textures--}function N(E){let x=E.texture,B=i.get(E),ae=i.get(x);if(ae.__webglTexture!==void 0&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),E.depthTexture&&E.depthTexture.dispose(),E.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(B.__webglFramebuffer[se]))for(let ee=0;ee<B.__webglFramebuffer[se].length;ee++)n.deleteFramebuffer(B.__webglFramebuffer[se][ee]);else n.deleteFramebuffer(B.__webglFramebuffer[se]);B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer[se])}else{if(Array.isArray(B.__webglFramebuffer))for(let se=0;se<B.__webglFramebuffer.length;se++)n.deleteFramebuffer(B.__webglFramebuffer[se]);else n.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&n.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&n.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let se=0;se<B.__webglColorRenderbuffer.length;se++)B.__webglColorRenderbuffer[se]&&n.deleteRenderbuffer(B.__webglColorRenderbuffer[se]);B.__webglDepthRenderbuffer&&n.deleteRenderbuffer(B.__webglDepthRenderbuffer)}if(E.isWebGLMultipleRenderTargets)for(let se=0,ee=x.length;se<ee;se++){let Ae=i.get(x[se]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(x[se])}i.remove(x),i.remove(E)}let q=0;function Q(){q=0}function k(){let E=q;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function D(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function O(E,x){let B=i.get(E);if(E.isVideoTexture&&Ie(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let ae=E.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(B,E,x);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+x)}function X(E,x){let B=i.get(E);if(E.version>0&&B.__version!==E.version){ve(B,E,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+x)}function $(E,x){let B=i.get(E);if(E.version>0&&B.__version!==E.version){ve(B,E,x);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+x)}function G(E,x){let B=i.get(E);if(E.version>0&&B.__version!==E.version){Re(B,E,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+x)}let K={[Er]:n.REPEAT,[In]:n.CLAMP_TO_EDGE,[V0]:n.MIRRORED_REPEAT},ne={[ln]:n.NEAREST,[bc]:n.NEAREST_MIPMAP_NEAREST,[s0]:n.NEAREST_MIPMAP_LINEAR,[_n]:n.LINEAR,[If]:n.LINEAR_MIPMAP_NEAREST,[Tr]:n.LINEAR_MIPMAP_LINEAR},_e={[Gf]:n.NEVER,[Zf]:n.ALWAYS,[Wf]:n.LESS,[rd]:n.LEQUAL,[Xf]:n.EQUAL,[$f]:n.GEQUAL,[qf]:n.GREATER,[Yf]:n.NOTEQUAL};function Y(E,x,B){if(B?(n.texParameteri(E,n.TEXTURE_WRAP_S,K[x.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,K[x.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,K[x.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,ne[x.magFilter]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,ne[x.minFilter])):(n.texParameteri(E,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(E,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(x.wrapS!==In||x.wrapT!==In)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(E,n.TEXTURE_MAG_FILTER,A(x.magFilter)),n.texParameteri(E,n.TEXTURE_MIN_FILTER,A(x.minFilter)),x.minFilter!==ln&&x.minFilter!==_n&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,_e[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let ae=e.get("EXT_texture_filter_anisotropic");if(x.magFilter===ln||x.minFilter!==s0&&x.minFilter!==Tr||x.type===yi&&e.has("OES_texture_float_linear")===!1||o===!1&&x.type===Ar&&e.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||i.get(x).__currentAnisotropy)&&(n.texParameterf(E,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy)}}function ie(E,x){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",P));let ae=x.source,se=u.get(ae);se===void 0&&(se={},u.set(ae,se));let ee=D(x);if(ee!==E.__cacheKey){se[ee]===void 0&&(se[ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),se[ee].usedTimes++;let Ae=se[E.__cacheKey];Ae!==void 0&&(se[E.__cacheKey].usedTimes--,Ae.usedTimes===0&&w(x)),E.__cacheKey=ee,E.__webglTexture=se[ee].texture}return B}function ve(E,x,B){let ae=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ae=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ae=n.TEXTURE_3D);let se=ie(E,x),ee=x.source;t.bindTexture(ae,E.__webglTexture,n.TEXTURE0+B);let Ae=i.get(ee);if(ee.version!==Ae.__version||se===!0){t.activeTexture(n.TEXTURE0+B);let pe=ut.getPrimaries(ut.workingColorSpace),we=x.colorSpace===vn?null:ut.getPrimaries(x.colorSpace),De=x.colorSpace===vn||pe===we?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let Ye=m(x)&&g(x.image)===!1,re=_(x.image,Ye,!1,s.maxTextureSize);re=xe(x,re);let ot=g(re)||o,it=r.convert(x.format,x.colorSpace),We=r.convert(x.type),ke=M(x.internalFormat,it,We,x.colorSpace,x.isVideoTexture);Y(ae,x,ot);let Te,Ze=x.mipmaps,dt=o&&x.isVideoTexture!==!0&&ke!==nd,Pt=Ae.__version===void 0||se===!0,Qe=R(x,re,ot);if(x.isDepthTexture)ke=n.DEPTH_COMPONENT,o?x.type===yi?ke=n.DEPTH_COMPONENT32F:x.type===gi?ke=n.DEPTH_COMPONENT24:x.type===Yi?ke=n.DEPTH24_STENCIL8:ke=n.DEPTH_COMPONENT16:x.type===yi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===$i&&ke===n.DEPTH_COMPONENT&&x.type!==Cl&&x.type!==gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=gi,We=r.convert(x.type)),x.format===Ns&&ke===n.DEPTH_COMPONENT&&(ke=n.DEPTH_STENCIL,x.type!==Yi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=Yi,We=r.convert(x.type))),Pt&&(dt?t.texStorage2D(n.TEXTURE_2D,1,ke,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,ke,re.width,re.height,0,it,We,null));else if(x.isDataTexture)if(Ze.length>0&&ot){dt&&Pt&&t.texStorage2D(n.TEXTURE_2D,Qe,ke,Ze[0].width,Ze[0].height);for(let ue=0,U=Ze.length;ue<U;ue++)Te=Ze[ue],dt?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Te.width,Te.height,it,We,Te.data):t.texImage2D(n.TEXTURE_2D,ue,ke,Te.width,Te.height,0,it,We,Te.data);x.generateMipmaps=!1}else dt?(Pt&&t.texStorage2D(n.TEXTURE_2D,Qe,ke,re.width,re.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,it,We,re.data)):t.texImage2D(n.TEXTURE_2D,0,ke,re.width,re.height,0,it,We,re.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){dt&&Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ke,Ze[0].width,Ze[0].height,re.depth);for(let ue=0,U=Ze.length;ue<U;ue++)Te=Ze[ue],x.format!==Ln?it!==null?dt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Te.width,Te.height,re.depth,it,Te.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,ke,Te.width,Te.height,re.depth,0,Te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Te.width,Te.height,re.depth,it,We,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,ke,Te.width,Te.height,re.depth,0,it,We,Te.data)}else{dt&&Pt&&t.texStorage2D(n.TEXTURE_2D,Qe,ke,Ze[0].width,Ze[0].height);for(let ue=0,U=Ze.length;ue<U;ue++)Te=Ze[ue],x.format!==Ln?it!==null?dt?t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Te.width,Te.height,it,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,ke,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Te.width,Te.height,it,We,Te.data):t.texImage2D(n.TEXTURE_2D,ue,ke,Te.width,Te.height,0,it,We,Te.data)}else if(x.isDataArrayTexture)dt?(Pt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,ke,re.width,re.height,re.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,it,We,re.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,re.width,re.height,re.depth,0,it,We,re.data);else if(x.isData3DTexture)dt?(Pt&&t.texStorage3D(n.TEXTURE_3D,Qe,ke,re.width,re.height,re.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,it,We,re.data)):t.texImage3D(n.TEXTURE_3D,0,ke,re.width,re.height,re.depth,0,it,We,re.data);else if(x.isFramebufferTexture){if(Pt)if(dt)t.texStorage2D(n.TEXTURE_2D,Qe,ke,re.width,re.height);else{let ue=re.width,U=re.height;for(let ge=0;ge<Qe;ge++)t.texImage2D(n.TEXTURE_2D,ge,ke,ue,U,0,it,We,null),ue>>=1,U>>=1}}else if(Ze.length>0&&ot){dt&&Pt&&t.texStorage2D(n.TEXTURE_2D,Qe,ke,Ze[0].width,Ze[0].height);for(let ue=0,U=Ze.length;ue<U;ue++)Te=Ze[ue],dt?t.texSubImage2D(n.TEXTURE_2D,ue,0,0,it,We,Te):t.texImage2D(n.TEXTURE_2D,ue,ke,it,We,Te);x.generateMipmaps=!1}else dt?(Pt&&t.texStorage2D(n.TEXTURE_2D,Qe,ke,re.width,re.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,it,We,re)):t.texImage2D(n.TEXTURE_2D,0,ke,it,We,re);b(x,ot)&&v(ae),Ae.__version=ee.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Re(E,x,B){if(x.image.length!==6)return;let ae=ie(E,x),se=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let ee=i.get(se);if(se.version!==ee.__version||ae===!0){t.activeTexture(n.TEXTURE0+B);let Ae=ut.getPrimaries(ut.workingColorSpace),pe=x.colorSpace===vn?null:ut.getPrimaries(x.colorSpace),we=x.colorSpace===vn||Ae===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let De=x.isCompressedTexture||x.image[0].isCompressedTexture,Ye=x.image[0]&&x.image[0].isDataTexture,re=[];for(let ue=0;ue<6;ue++)!De&&!Ye?re[ue]=_(x.image[ue],!1,!0,s.maxCubemapSize):re[ue]=Ye?x.image[ue].image:x.image[ue],re[ue]=xe(x,re[ue]);let ot=re[0],it=g(ot)||o,We=r.convert(x.format,x.colorSpace),ke=r.convert(x.type),Te=M(x.internalFormat,We,ke,x.colorSpace),Ze=o&&x.isVideoTexture!==!0,dt=ee.__version===void 0||ae===!0,Pt=R(x,ot,it);Y(n.TEXTURE_CUBE_MAP,x,it);let Qe;if(De){Ze&&dt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Te,ot.width,ot.height);for(let ue=0;ue<6;ue++){Qe=re[ue].mipmaps;for(let U=0;U<Qe.length;U++){let ge=Qe[U];x.format!==Ln?We!==null?Ze?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,0,0,ge.width,ge.height,We,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,Te,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,0,0,ge.width,ge.height,We,ke,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,Te,ge.width,ge.height,0,We,ke,ge.data)}}}else{Qe=x.mipmaps,Ze&&dt&&(Qe.length>0&&Pt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Te,re[0].width,re[0].height));for(let ue=0;ue<6;ue++)if(Ye){Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,re[ue].width,re[ue].height,We,ke,re[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Te,re[ue].width,re[ue].height,0,We,ke,re[ue].data);for(let U=0;U<Qe.length;U++){let ye=Qe[U].image[ue].image;Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,0,0,ye.width,ye.height,We,ke,ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,Te,ye.width,ye.height,0,We,ke,ye.data)}}else{Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,We,ke,re[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Te,We,ke,re[ue]);for(let U=0;U<Qe.length;U++){let ge=Qe[U];Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,0,0,We,ke,ge.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,Te,We,ke,ge.image[ue])}}}b(x,it)&&v(n.TEXTURE_CUBE_MAP),ee.__version=se.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Me(E,x,B,ae,se,ee){let Ae=r.convert(B.format,B.colorSpace),pe=r.convert(B.type),we=M(B.internalFormat,Ae,pe,B.colorSpace);if(!i.get(x).__hasExternalTextures){let Ye=Math.max(1,x.width>>ee),re=Math.max(1,x.height>>ee);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,ee,we,Ye,re,x.depth,0,Ae,pe,null):t.texImage2D(se,ee,we,Ye,re,0,Ae,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,E),Z(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,se,i.get(B).__webglTexture,0,ce(x)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ae,se,i.get(B).__webglTexture,ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(E,x,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),x.depthBuffer&&!x.stencilBuffer){let ae=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(B||Z(x)){let se=x.depthTexture;se&&se.isDepthTexture&&(se.type===yi?ae=n.DEPTH_COMPONENT32F:se.type===gi&&(ae=n.DEPTH_COMPONENT24));let ee=ce(x);Z(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,ae,x.width,x.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ae,x.width,x.height)}else n.renderbufferStorage(n.RENDERBUFFER,ae,x.width,x.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,E)}else if(x.depthBuffer&&x.stencilBuffer){let ae=ce(x);B&&Z(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,x.width,x.height):Z(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,n.DEPTH24_STENCIL8,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,E)}else{let ae=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let se=0;se<ae.length;se++){let ee=ae[se],Ae=r.convert(ee.format,ee.colorSpace),pe=r.convert(ee.type),we=M(ee.internalFormat,Ae,pe,ee.colorSpace),De=ce(x);B&&Z(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,we,x.width,x.height):Z(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,we,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,we,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xe(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),O(x.depthTexture,0);let ae=i.get(x.depthTexture).__webglTexture,se=ce(x);if(x.depthTexture.format===$i)Z(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ae,0);else if(x.depthTexture.format===Ns)Z(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ae,0);else throw new Error("Unknown depthTexture format")}function Pe(E){let x=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Xe(x.__webglFramebuffer,E)}else if(B){x.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[ae]),x.__webglDepthbuffer[ae]=n.createRenderbuffer(),Fe(x.__webglDepthbuffer[ae],E,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=n.createRenderbuffer(),Fe(x.__webglDepthbuffer,E,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(E,x,B){let ae=i.get(E);x!==void 0&&Me(ae.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Pe(E)}function I(E){let x=E.texture,B=i.get(E),ae=i.get(x);E.addEventListener("dispose",z),E.isWebGLMultipleRenderTargets!==!0&&(ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture()),ae.__version=x.version,a.memory.textures++);let se=E.isWebGLCubeRenderTarget===!0,ee=E.isWebGLMultipleRenderTargets===!0,Ae=g(E)||o;if(se){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(o&&x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let we=0;we<x.mipmaps.length;we++)B.__webglFramebuffer[pe][we]=n.createFramebuffer()}else B.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<x.mipmaps.length;pe++)B.__webglFramebuffer[pe]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(ee)if(s.drawBuffers){let pe=E.texture;for(let we=0,De=pe.length;we<De;we++){let Ye=i.get(pe[we]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&E.samples>0&&Z(E)===!1){let pe=ee?x:[x];B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let we=0;we<pe.length;we++){let De=pe[we];B.__webglColorRenderbuffer[we]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[we]);let Ye=r.convert(De.format,De.colorSpace),re=r.convert(De.type),ot=M(De.internalFormat,Ye,re,De.colorSpace,E.isXRRenderTarget===!0),it=ce(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,ot,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+we,n.RENDERBUFFER,B.__webglColorRenderbuffer[we])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),Fe(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture),Y(n.TEXTURE_CUBE_MAP,x,Ae);for(let pe=0;pe<6;pe++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)Me(B.__webglFramebuffer[pe][we],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,we);else Me(B.__webglFramebuffer[pe],E,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);b(x,Ae)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ee){let pe=E.texture;for(let we=0,De=pe.length;we<De;we++){let Ye=pe[we],re=i.get(Ye);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Y(n.TEXTURE_2D,Ye,Ae),Me(B.__webglFramebuffer,E,Ye,n.COLOR_ATTACHMENT0+we,n.TEXTURE_2D,0),b(Ye,Ae)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(o?pe=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(pe,ae.__webglTexture),Y(pe,x,Ae),o&&x.mipmaps&&x.mipmaps.length>0)for(let we=0;we<x.mipmaps.length;we++)Me(B.__webglFramebuffer[we],E,x,n.COLOR_ATTACHMENT0,pe,we);else Me(B.__webglFramebuffer,E,x,n.COLOR_ATTACHMENT0,pe,0);b(x,Ae)&&v(pe),t.unbindTexture()}E.depthBuffer&&Pe(E)}function de(E){let x=g(E)||o,B=E.isWebGLMultipleRenderTargets===!0?E.texture:[E.texture];for(let ae=0,se=B.length;ae<se;ae++){let ee=B[ae];if(b(ee,x)){let Ae=E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,pe=i.get(ee).__webglTexture;t.bindTexture(Ae,pe),v(Ae),t.unbindTexture()}}}function J(E){if(o&&E.samples>0&&Z(E)===!1){let x=E.isWebGLMultipleRenderTargets?E.texture:[E.texture],B=E.width,ae=E.height,se=n.COLOR_BUFFER_BIT,ee=[],Ae=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(E),we=E.isWebGLMultipleRenderTargets===!0;if(we)for(let De=0;De<x.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let De=0;De<x.length;De++){ee.push(n.COLOR_ATTACHMENT0+De),E.depthBuffer&&ee.push(Ae);let Ye=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(Ye===!1&&(E.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),we&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[De]),Ye===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ae]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ae])),we){let re=i.get(x[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,re,0)}n.blitFramebuffer(0,0,B,ae,0,0,B,ae,se,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),we)for(let De=0;De<x.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,pe.__webglColorRenderbuffer[De]);let Ye=i.get(x[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function ce(E){return Math.min(s.maxSamples,E.samples)}function Z(E){let x=i.get(E);return o&&E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ie(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function xe(E,x){let B=E.colorSpace,ae=E.format,se=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||E.format===G0||B!==ii&&B!==vn&&(ut.getTransfer(B)===vt?o===!1?e.has("EXT_sRGB")===!0&&ae===Ln?(E.format=G0,E.minFilter=_n,E.generateMipmaps=!1):x=Va.sRGBToLinear(x):(ae!==Ln||se!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}this.allocateTextureUnit=k,this.resetTextureUnits=Q,this.setTexture2D=O,this.setTexture2DArray=X,this.setTexture3D=$,this.setTextureCube=G,this.rebindTextures=Ge,this.setupRenderTarget=I,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Z}function jy(n,e,t){let i=t.isWebGL2;function s(r,a=vn){let o,l=ut.getTransfer(a);if(r===xi)return n.UNSIGNED_BYTE;if(r===Kh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===jh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Lf)return n.BYTE;if(r===kf)return n.SHORT;if(r===Cl)return n.UNSIGNED_SHORT;if(r===Jh)return n.INT;if(r===gi)return n.UNSIGNED_INT;if(r===yi)return n.FLOAT;if(r===Ar)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Df)return n.ALPHA;if(r===Ln)return n.RGBA;if(r===Uf)return n.LUMINANCE;if(r===Nf)return n.LUMINANCE_ALPHA;if(r===$i)return n.DEPTH_COMPONENT;if(r===Ns)return n.DEPTH_STENCIL;if(r===G0)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Of)return n.RED;if(r===Qh)return n.RED_INTEGER;if(r===Ff)return n.RG;if(r===ed)return n.RG_INTEGER;if(r===td)return n.RGBA_INTEGER;if(r===r0||r===a0||r===o0||r===l0)if(l===vt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===r0)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===a0)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===o0)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===l0)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===r0)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===a0)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===o0)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===l0)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sc||r===Mc||r===wc||r===Ec)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Sc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Mc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ec)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===nd)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Tc||r===Ac)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Tc)return l===vt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ac)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Rc||r===Pc||r===Cc||r===Ic||r===Lc||r===kc||r===Dc||r===Uc||r===Nc||r===Oc||r===Fc||r===Bc||r===zc||r===Hc)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Rc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Cc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ic)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Lc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Uc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Nc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Oc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hc)return l===vt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===c0||r===Vc||r===Gc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===c0)return l===vt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Bf||r===Wc||r===Xc||r===qc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===c0)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Wc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===qc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Yi?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var il=class extends qt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},xn=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qy={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,y=.005;c.inputState.pinching&&u>p+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qy)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},sl=class extends Si{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,y=null,_=t.getContextAttributes(),g=null,m=null,b=[],v=[],M=new he,R=null,A=new qt;A.layers.enable(1),A.viewport=new Mt;let P=new qt;P.layers.enable(2),P.viewport=new Mt;let z=[A,P],S=new il;S.layers.enable(1),S.layers.enable(2);let w=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=b[Y];return ie===void 0&&(ie=new Sr,b[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=b[Y];return ie===void 0&&(ie=new Sr,b[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=b[Y];return ie===void 0&&(ie=new Sr,b[Y]=ie),ie.getHandSpace()};function q(Y){let ie=v.indexOf(Y.inputSource);if(ie===-1)return;let ve=b[ie];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Q(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",k);for(let Y=0;Y<b.length;Y++){let ie=v[Y];ie!==null&&(v[Y]=null,b[Y].disconnect(ie))}w=null,N=null,e.setRenderTarget(g),p=null,u=null,d=null,s=null,m=null,_e.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ie={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new kn(p.framebufferWidth,p.framebufferHeight,{format:Ln,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let ie=null,ve=null,Re=null;_.depth&&(Re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?Ns:$i,ve=_.stencil?Yi:gi);let Me={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(Me),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new kn(u.textureWidth,u.textureHeight,{format:Ln,type:xi,depthTexture:new ja(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let Fe=e.properties.get(m);Fe.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function k(Y){for(let ie=0;ie<Y.removed.length;ie++){let ve=Y.removed[ie],Re=v.indexOf(ve);Re>=0&&(v[Re]=null,b[Re].disconnect(ve))}for(let ie=0;ie<Y.added.length;ie++){let ve=Y.added[ie],Re=v.indexOf(ve);if(Re===-1){for(let Fe=0;Fe<b.length;Fe++)if(Fe>=v.length){v.push(ve),Re=Fe;break}else if(v[Fe]===null){v[Fe]=ve,Re=Fe;break}if(Re===-1)break}let Me=b[Re];Me&&Me.connect(ve)}}let D=new L,O=new L;function X(Y,ie,ve){D.setFromMatrixPosition(ie.matrixWorld),O.setFromMatrixPosition(ve.matrixWorld);let Re=D.distanceTo(O),Me=ie.projectionMatrix.elements,Fe=ve.projectionMatrix.elements,Xe=Me[14]/(Me[10]-1),Pe=Me[14]/(Me[10]+1),Ge=(Me[9]+1)/Me[5],I=(Me[9]-1)/Me[5],de=(Me[8]-1)/Me[0],J=(Fe[8]+1)/Fe[0],ce=Xe*de,Z=Xe*J,Ie=Re/(-de+J),xe=Ie*-de;ie.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(xe),Y.translateZ(Ie),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert();let E=Xe+Ie,x=Pe+Ie,B=ce-xe,ae=Z+(Re-xe),se=Ge*Pe/x*E,ee=I*Pe/x*E;Y.projectionMatrix.makePerspective(B,ae,se,ee,E,x),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}function $(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;S.near=P.near=A.near=Y.near,S.far=P.far=A.far=Y.far,(w!==S.near||N!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),w=S.near,N=S.far);let ie=Y.parent,ve=S.cameras;$(S,ie);for(let Re=0;Re<ve.length;Re++)$(ve[Re],ie);ve.length===2?X(S,A,P):S.projectionMatrix.copy(A.projectionMatrix),G(Y,S,ie)};function G(Y,ie,ve){ve===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Rr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(Y){l=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)};let K=null;function ne(Y,ie){if(h=ie.getViewerPose(c||a),y=ie,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let Re=!1;ve.length!==S.cameras.length&&(S.cameras.length=0,Re=!0);for(let Me=0;Me<ve.length;Me++){let Fe=ve[Me],Xe=null;if(p!==null)Xe=p.getViewport(Fe);else{let Ge=d.getViewSubImage(u,Fe);Xe=Ge.viewport,Me===0&&(e.setRenderTargetTextures(m,Ge.colorTexture,u.ignoreDepthValues?void 0:Ge.depthStencilTexture),e.setRenderTarget(m))}let Pe=z[Me];Pe===void 0&&(Pe=new qt,Pe.layers.enable(Me),Pe.viewport=new Mt,z[Me]=Pe),Pe.matrix.fromArray(Fe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Fe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Me===0&&(S.matrix.copy(Pe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Re===!0&&S.cameras.push(Pe)}}for(let ve=0;ve<b.length;ve++){let Re=v[ve],Me=b[ve];Re!==null&&Me!==void 0&&Me.update(Re,ie,c||a)}K&&K(Y,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),y=null}let _e=new cd;_e.setAnimationLoop(ne),this.setAnimationLoop=function(Y){K=Y},this.dispose=function(){}}};function e_(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ld(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,v,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),y(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Qt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Qt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m).envMap;if(b&&(g.envMap.value=b,g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*v,t(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),e.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qt&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function t_(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,v){let M=v.program;i.uniformBlockBinding(b,M)}function c(b,v){let M=s[b.id];M===void 0&&(y(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",g));let R=v.program;i.updateUBOMapping(b,R);let A=e.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){let v=d();b.__bindingPointIndex=v;let M=n.createBuffer(),R=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,R,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let v=s[b.id],M=b.uniforms,R=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,P=M.length;A<P;A++){let z=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,w=z.length;S<w;S++){let N=z[S];if(p(N,A,S,R)===!0){let q=N.__offset,Q=Array.isArray(N.value)?N.value:[N.value],k=0;for(let D=0;D<Q.length;D++){let O=Q[D],X=_(O);typeof O=="number"||typeof O=="boolean"?(N.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,q+k,N.__data)):O.isMatrix3?(N.__data[0]=O.elements[0],N.__data[1]=O.elements[1],N.__data[2]=O.elements[2],N.__data[3]=0,N.__data[4]=O.elements[3],N.__data[5]=O.elements[4],N.__data[6]=O.elements[5],N.__data[7]=0,N.__data[8]=O.elements[6],N.__data[9]=O.elements[7],N.__data[10]=O.elements[8],N.__data[11]=0):(O.toArray(N.__data,k),k+=X.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,v,M,R){let A=b.value,P=v+"_"+M;if(R[P]===void 0)return typeof A=="number"||typeof A=="boolean"?R[P]=A:R[P]=A.clone(),!0;{let z=R[P];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return R[P]=A,!0}else if(z.equals(A)===!1)return z.copy(A),!0}return!1}function y(b){let v=b.uniforms,M=0,R=16;for(let P=0,z=v.length;P<z;P++){let S=Array.isArray(v[P])?v[P]:[v[P]];for(let w=0,N=S.length;w<N;w++){let q=S[w],Q=Array.isArray(q.value)?q.value:[q.value];for(let k=0,D=Q.length;k<D;k++){let O=Q[k],X=_(O),$=M%R;$!==0&&R-$<X.boundary&&(M+=R-$),q.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=M,M+=X.storage}}}let A=M%R;return A>0&&(M+=R-A),b.__size=M,b.__cache={},this}function _(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function g(b){let v=b.target;v.removeEventListener("dispose",g);let M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Cr=class{constructor(e={}){let{canvas:t=hp(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let p=new Uint32Array(4),y=new Int32Array(4),_=null,g=null,m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this._useLegacyLights=!1,this.toneMapping=vi,this.toneMappingExposure=1;let v=this,M=!1,R=0,A=0,P=null,z=-1,S=null,w=new Mt,N=new Mt,q=null,Q=new st(0),k=0,D=t.width,O=t.height,X=1,$=null,G=null,K=new Mt(0,0,D,O),ne=new Mt(0,0,D,O),_e=!1,Y=new Pr,ie=!1,ve=!1,Re=null,Me=new wt,Fe=new he,Xe=new L,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ge(){return P===null?X:1}let I=i;function de(T,F){for(let V=0;V<T.length;V++){let W=T[V],H=t.getContext(W,F);if(H!==null)return H}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Rl}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",ge,!1),I===null){let F=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&F.shift(),I=de(F,T),I===null)throw de(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&I instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),I.getShaderPrecisionFormat===void 0&&(I.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let J,ce,Z,Ie,xe,E,x,B,ae,se,ee,Ae,pe,we,De,Ye,re,ot,it,We,ke,Te,Ze,dt;function Pt(){J=new x1(I),ce=new p1(I,J,e),J.init(ce),Te=new jy(I,J,ce),Z=new Jy(I,J,ce),Ie=new M1(I),xe=new Fy,E=new Ky(I,J,Z,xe,ce,Te,Ie),x=new g1(v),B=new v1(v),ae=new Ip(I,ce),Ze=new u1(I,J,ae,ce),se=new b1(I,ae,Ie,Ze),ee=new A1(I,se,ae,Ie),it=new T1(I,ce,E),Ye=new m1(xe),Ae=new Oy(v,x,B,J,ce,Ze,Ye),pe=new e_(v,xe),we=new zy,De=new qy(J,ce),ot=new d1(v,x,B,Z,ee,u,l),re=new Zy(v,ee,ce),dt=new t_(I,Ie,ce,Z),We=new f1(I,J,Ie,ce),ke=new S1(I,J,Ie,ce),Ie.programs=Ae.programs,v.capabilities=ce,v.extensions=J,v.properties=xe,v.renderLists=we,v.shadowMap=re,v.state=Z,v.info=Ie}Pt();let Qe=new sl(v,I);this.xr=Qe,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let T=J.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=J.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(D,O,!1))},this.getSize=function(T){return T.set(D,O)},this.setSize=function(T,F,V=!0){if(Qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,O=F,t.width=Math.floor(T*X),t.height=Math.floor(F*X),V===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(D*X,O*X).floor()},this.setDrawingBufferSize=function(T,F,V){D=T,O=F,X=V,t.width=Math.floor(T*V),t.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(K)},this.setViewport=function(T,F,V,W){T.isVector4?K.set(T.x,T.y,T.z,T.w):K.set(T,F,V,W),Z.viewport(w.copy(K).multiplyScalar(X).floor())},this.getScissor=function(T){return T.copy(ne)},this.setScissor=function(T,F,V,W){T.isVector4?ne.set(T.x,T.y,T.z,T.w):ne.set(T,F,V,W),Z.scissor(N.copy(ne).multiplyScalar(X).floor())},this.getScissorTest=function(){return _e},this.setScissorTest=function(T){Z.setScissorTest(_e=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){G=T},this.getClearColor=function(T){return T.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(T=!0,F=!0,V=!0){let W=0;if(T){let H=!1;if(P!==null){let be=P.texture.format;H=be===td||be===ed||be===Qh}if(H){let be=P.texture.type,Ce=be===xi||be===gi||be===Cl||be===Yi||be===Kh||be===jh,Oe=ot.getClearColor(),ze=ot.getClearAlpha(),Ke=Oe.r,qe=Oe.g,$e=Oe.b;Ce?(p[0]=Ke,p[1]=qe,p[2]=$e,p[3]=ze,I.clearBufferuiv(I.COLOR,0,p)):(y[0]=Ke,y[1]=qe,y[2]=$e,y[3]=ze,I.clearBufferiv(I.COLOR,0,y))}else W|=I.COLOR_BUFFER_BIT}F&&(W|=I.DEPTH_BUFFER_BIT),V&&(W|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),we.dispose(),De.dispose(),xe.dispose(),x.dispose(),B.dispose(),ee.dispose(),Ze.dispose(),dt.dispose(),Ae.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",sn),Qe.removeEventListener("sessionend",yt),Re&&(Re.dispose(),Re=null),rn.stop()};function ue(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let T=Ie.autoReset,F=re.enabled,V=re.autoUpdate,W=re.needsUpdate,H=re.type;Pt(),Ie.autoReset=T,re.enabled=F,re.autoUpdate=V,re.needsUpdate=W,re.type=H}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ye(T){let F=T.target;F.removeEventListener("dispose",ye),Be(F)}function Be(T){Ue(T),xe.remove(T)}function Ue(T){let F=xe.get(T).programs;F!==void 0&&(F.forEach(function(V){Ae.releaseProgram(V)}),T.isShaderMaterial&&Ae.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,W,H,be){F===null&&(F=Pe);let Ce=H.isMesh&&H.matrixWorld.determinant()<0,Oe=Yu(T,F,V,W,H);Z.setMaterial(W,Ce);let ze=V.index,Ke=1;if(W.wireframe===!0){if(ze=se.getWireframeAttribute(V),ze===void 0)return;Ke=2}let qe=V.drawRange,$e=V.attributes.position,Dt=qe.start*Ke,dn=(qe.start+qe.count)*Ke;be!==null&&(Dt=Math.max(Dt,be.start*Ke),dn=Math.min(dn,(be.start+be.count)*Ke)),ze!==null?(Dt=Math.max(Dt,0),dn=Math.min(dn,ze.count)):$e!=null&&(Dt=Math.max(Dt,0),dn=Math.min(dn,$e.count));let Ht=dn-Dt;if(Ht<0||Ht===1/0)return;Ze.setup(H,W,Oe,V,ze);let Yn,Et=We;if(ze!==null&&(Yn=ae.get(ze),Et=ke,Et.setIndex(Yn)),H.isMesh)W.wireframe===!0?(Z.setLineWidth(W.wireframeLinewidth*Ge()),Et.setMode(I.LINES)):Et.setMode(I.TRIANGLES);else if(H.isLine){let et=W.linewidth;et===void 0&&(et=1),Z.setLineWidth(et*Ge()),H.isLineSegments?Et.setMode(I.LINES):H.isLineLoop?Et.setMode(I.LINE_LOOP):Et.setMode(I.LINE_STRIP)}else H.isPoints?Et.setMode(I.POINTS):H.isSprite&&Et.setMode(I.TRIANGLES);if(H.isBatchedMesh)Et.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else if(H.isInstancedMesh)Et.renderInstances(Dt,Ht,H.count);else if(V.isInstancedBufferGeometry){let et=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,e0=Math.min(V.instanceCount,et);Et.renderInstances(Dt,Ht,e0)}else Et.render(Dt,Ht)};function mt(T,F,V){T.transparent===!0&&T.side===Tt&&T.forceSinglePass===!1?(T.side=Qt,T.needsUpdate=!0,sa(T,F,V),T.side=bi,T.needsUpdate=!0,sa(T,F,V),T.side=Tt):sa(T,F,V)}this.compile=function(T,F,V=null){V===null&&(V=T),g=De.get(V),g.init(),b.push(g),V.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),T!==V&&T.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(g.pushLight(H),H.castShadow&&g.pushShadow(H))}),g.setupLights(v._useLegacyLights);let W=new Set;return T.traverse(function(H){let be=H.material;if(be)if(Array.isArray(be))for(let Ce=0;Ce<be.length;Ce++){let Oe=be[Ce];mt(Oe,V,H),W.add(Oe)}else mt(be,V,H),W.add(be)}),b.pop(),g=null,W},this.compileAsync=function(T,F,V=null){let W=this.compile(T,F,V);return new Promise(H=>{function be(){if(W.forEach(function(Ce){xe.get(Ce).currentProgram.isReady()&&W.delete(Ce)}),W.size===0){H(T);return}setTimeout(be,10)}J.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let gt=null;function zt(T){gt&&gt(T)}function sn(){rn.stop()}function yt(){rn.start()}let rn=new cd;rn.setAnimationLoop(zt),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(T){gt=T,Qe.setAnimationLoop(T),T===null?rn.stop():rn.start()},Qe.addEventListener("sessionstart",sn),Qe.addEventListener("sessionend",yt),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(F),F=Qe.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,F,P),g=De.get(T,b.length),g.init(),b.push(g),Me.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(Me),ve=this.localClippingEnabled,ie=Ye.init(this.clippingPlanes,ve),_=we.get(T,m.length),_.init(),m.push(_),Vn(T,F,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort($,G),this.info.render.frame++,ie===!0&&Ye.beginShadows();let V=g.state.shadowsArray;if(re.render(V,T,F),ie===!0&&Ye.endShadows(),this.info.autoReset===!0&&this.info.reset(),ot.render(_,T),g.setupLights(v._useLegacyLights),F.isArrayCamera){let W=F.cameras;for(let H=0,be=W.length;H<be;H++){let Ce=W[H];hc(_,T,Ce,Ce.viewport)}}else hc(_,T,F);P!==null&&(E.updateMultisampleRenderTarget(P),E.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(v,T,F),Ze.resetDefaultState(),z=-1,S=null,b.pop(),b.length>0?g=b[b.length-1]:g=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Vn(T,F,V,W){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){W&&Xe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Me);let Ce=ee.update(T),Oe=T.material;Oe.visible&&_.push(T,Ce,Oe,V,Xe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let Ce=ee.update(T),Oe=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Xe.copy(T.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Xe.copy(Ce.boundingSphere.center)),Xe.applyMatrix4(T.matrixWorld).applyMatrix4(Me)),Array.isArray(Oe)){let ze=Ce.groups;for(let Ke=0,qe=ze.length;Ke<qe;Ke++){let $e=ze[Ke],Dt=Oe[$e.materialIndex];Dt&&Dt.visible&&_.push(T,Ce,Dt,V,Xe.z,$e)}}else Oe.visible&&_.push(T,Ce,Oe,V,Xe.z,null)}}let be=T.children;for(let Ce=0,Oe=be.length;Ce<Oe;Ce++)Vn(be[Ce],F,V,W)}function hc(T,F,V,W){let H=T.opaque,be=T.transmissive,Ce=T.transparent;g.setupLightsView(V),ie===!0&&Ye.setGlobalState(v.clippingPlanes,V),be.length>0&&qu(H,be,F,V),W&&Z.viewport(w.copy(W)),H.length>0&&ia(H,F,V),be.length>0&&ia(be,F,V),Ce.length>0&&ia(Ce,F,V),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function qu(T,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let be=ce.isWebGL2;Re===null&&(Re=new kn(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")?Ar:xi,minFilter:Tr,samples:be?4:0})),v.getDrawingBufferSize(Fe),be?Re.setSize(Fe.x,Fe.y):Re.setSize(za(Fe.x),za(Fe.y));let Ce=v.getRenderTarget();v.setRenderTarget(Re),v.getClearColor(Q),k=v.getClearAlpha(),k<1&&v.setClearColor(16777215,.5),v.clear();let Oe=v.toneMapping;v.toneMapping=vi,ia(T,V,W),E.updateMultisampleRenderTarget(Re),E.updateRenderTargetMipmap(Re);let ze=!1;for(let Ke=0,qe=F.length;Ke<qe;Ke++){let $e=F[Ke],Dt=$e.object,dn=$e.geometry,Ht=$e.material,Yn=$e.group;if(Ht.side===Tt&&Dt.layers.test(W.layers)){let Et=Ht.side;Ht.side=Qt,Ht.needsUpdate=!0,dc(Dt,V,W,dn,Ht,Yn),Ht.side=Et,Ht.needsUpdate=!0,ze=!0}}ze===!0&&(E.updateMultisampleRenderTarget(Re),E.updateRenderTargetMipmap(Re)),v.setRenderTarget(Ce),v.setClearColor(Q,k),v.toneMapping=Oe}function ia(T,F,V){let W=F.isScene===!0?F.overrideMaterial:null;for(let H=0,be=T.length;H<be;H++){let Ce=T[H],Oe=Ce.object,ze=Ce.geometry,Ke=W===null?Ce.material:W,qe=Ce.group;Oe.layers.test(V.layers)&&dc(Oe,F,V,ze,Ke,qe)}}function dc(T,F,V,W,H,be){T.onBeforeRender(v,F,V,W,H,be),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(v,F,V,W,T,be),H.transparent===!0&&H.side===Tt&&H.forceSinglePass===!1?(H.side=Qt,H.needsUpdate=!0,v.renderBufferDirect(V,F,W,H,T,be),H.side=bi,H.needsUpdate=!0,v.renderBufferDirect(V,F,W,H,T,be),H.side=Tt):v.renderBufferDirect(V,F,W,H,T,be),T.onAfterRender(v,F,V,W,H,be)}function sa(T,F,V){F.isScene!==!0&&(F=Pe);let W=xe.get(T),H=g.state.lights,be=g.state.shadowsArray,Ce=H.state.version,Oe=Ae.getParameters(T,H.state,be,F,V),ze=Ae.getProgramCacheKey(Oe),Ke=W.programs;W.environment=T.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(T.isMeshStandardMaterial?B:x).get(T.envMap||W.environment),Ke===void 0&&(T.addEventListener("dispose",ye),Ke=new Map,W.programs=Ke);let qe=Ke.get(ze);if(qe!==void 0){if(W.currentProgram===qe&&W.lightsStateVersion===Ce)return fc(T,Oe),qe}else Oe.uniforms=Ae.getUniforms(T),T.onBuild(V,Oe,v),T.onBeforeCompile(Oe,v),qe=Ae.acquireProgram(Oe,ze),Ke.set(ze,qe),W.uniforms=Oe.uniforms;let $e=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&($e.clippingPlanes=Ye.uniform),fc(T,Oe),W.needsLights=Zu(T),W.lightsStateVersion=Ce,W.needsLights&&($e.ambientLightColor.value=H.state.ambient,$e.lightProbe.value=H.state.probe,$e.directionalLights.value=H.state.directional,$e.directionalLightShadows.value=H.state.directionalShadow,$e.spotLights.value=H.state.spot,$e.spotLightShadows.value=H.state.spotShadow,$e.rectAreaLights.value=H.state.rectArea,$e.ltc_1.value=H.state.rectAreaLTC1,$e.ltc_2.value=H.state.rectAreaLTC2,$e.pointLights.value=H.state.point,$e.pointLightShadows.value=H.state.pointShadow,$e.hemisphereLights.value=H.state.hemi,$e.directionalShadowMap.value=H.state.directionalShadowMap,$e.directionalShadowMatrix.value=H.state.directionalShadowMatrix,$e.spotShadowMap.value=H.state.spotShadowMap,$e.spotLightMatrix.value=H.state.spotLightMatrix,$e.spotLightMap.value=H.state.spotLightMap,$e.pointShadowMap.value=H.state.pointShadowMap,$e.pointShadowMatrix.value=H.state.pointShadowMatrix),W.currentProgram=qe,W.uniformsList=null,qe}function uc(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=ks.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function fc(T,F){let V=xe.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Yu(T,F,V,W,H){F.isScene!==!0&&(F=Pe),E.resetTextureUnits();let be=F.fog,Ce=W.isMeshStandardMaterial?F.environment:null,Oe=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ii,ze=(W.isMeshStandardMaterial?B:x).get(W.envMap||Ce),Ke=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qe=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),$e=!!V.morphAttributes.position,Dt=!!V.morphAttributes.normal,dn=!!V.morphAttributes.color,Ht=vi;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ht=v.toneMapping);let Yn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Et=Yn!==void 0?Yn.length:0,et=xe.get(W),e0=g.state.lights;if(ie===!0&&(ve===!0||T!==S)){let gn=T===S&&W.id===z;Ye.setState(W,T,gn)}let Ct=!1;W.version===et.__version?(et.needsLights&&et.lightsStateVersion!==e0.state.version||et.outputColorSpace!==Oe||H.isBatchedMesh&&et.batching===!1||!H.isBatchedMesh&&et.batching===!0||H.isInstancedMesh&&et.instancing===!1||!H.isInstancedMesh&&et.instancing===!0||H.isSkinnedMesh&&et.skinning===!1||!H.isSkinnedMesh&&et.skinning===!0||H.isInstancedMesh&&et.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&et.instancingColor===!1&&H.instanceColor!==null||et.envMap!==ze||W.fog===!0&&et.fog!==be||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Ye.numPlanes||et.numIntersection!==Ye.numIntersection)||et.vertexAlphas!==Ke||et.vertexTangents!==qe||et.morphTargets!==$e||et.morphNormals!==Dt||et.morphColors!==dn||et.toneMapping!==Ht||ce.isWebGL2===!0&&et.morphTargetsCount!==Et)&&(Ct=!0):(Ct=!0,et.__version=W.version);let Fi=et.currentProgram;Ct===!0&&(Fi=sa(W,F,H));let pc=!1,fr=!1,t0=!1,Jt=Fi.getUniforms(),Bi=et.uniforms;if(Z.useProgram(Fi.program)&&(pc=!0,fr=!0,t0=!0),W.id!==z&&(z=W.id,fr=!0),pc||S!==T){Jt.setValue(I,"projectionMatrix",T.projectionMatrix),Jt.setValue(I,"viewMatrix",T.matrixWorldInverse);let gn=Jt.map.cameraPosition;gn!==void 0&&gn.setValue(I,Xe.setFromMatrixPosition(T.matrixWorld)),ce.logarithmicDepthBuffer&&Jt.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Jt.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,fr=!0,t0=!0)}if(H.isSkinnedMesh){Jt.setOptional(I,H,"bindMatrix"),Jt.setOptional(I,H,"bindMatrixInverse");let gn=H.skeleton;gn&&(ce.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),Jt.setValue(I,"boneTexture",gn.boneTexture,E)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}H.isBatchedMesh&&(Jt.setOptional(I,H,"batchingTexture"),Jt.setValue(I,"batchingTexture",H._matricesTexture,E));let n0=V.morphAttributes;if((n0.position!==void 0||n0.normal!==void 0||n0.color!==void 0&&ce.isWebGL2===!0)&&it.update(H,V,Fi),(fr||et.receiveShadow!==H.receiveShadow)&&(et.receiveShadow=H.receiveShadow,Jt.setValue(I,"receiveShadow",H.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Bi.envMap.value=ze,Bi.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),fr&&(Jt.setValue(I,"toneMappingExposure",v.toneMappingExposure),et.needsLights&&$u(Bi,t0),be&&W.fog===!0&&pe.refreshFogUniforms(Bi,be),pe.refreshMaterialUniforms(Bi,W,X,O,Re),ks.upload(I,uc(et),Bi,E)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ks.upload(I,uc(et),Bi,E),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Jt.setValue(I,"center",H.center),Jt.setValue(I,"modelViewMatrix",H.modelViewMatrix),Jt.setValue(I,"normalMatrix",H.normalMatrix),Jt.setValue(I,"modelMatrix",H.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let gn=W.uniformsGroups;for(let i0=0,Ju=gn.length;i0<Ju;i0++)if(ce.isWebGL2){let mc=gn[i0];dt.update(mc,Fi),dt.bind(mc,Fi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Fi}function $u(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Zu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,F,V){xe.get(T.texture).__webglTexture=F,xe.get(T.depthTexture).__webglTexture=V;let W=xe.get(T);W.__hasExternalTextures=!0,W.__hasExternalTextures&&(W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,F){let V=xe.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,V=0){P=T,R=F,A=V;let W=!0,H=null,be=!1,Ce=!1;if(T){let ze=xe.get(T);ze.__useDefaultFramebuffer!==void 0?(Z.bindFramebuffer(I.FRAMEBUFFER,null),W=!1):ze.__webglFramebuffer===void 0?E.setupRenderTarget(T):ze.__hasExternalTextures&&E.rebindTextures(T,xe.get(T.texture).__webglTexture,xe.get(T.depthTexture).__webglTexture);let Ke=T.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ce=!0);let qe=xe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?H=qe[F][V]:H=qe[F],be=!0):ce.isWebGL2&&T.samples>0&&E.useMultisampledRTT(T)===!1?H=xe.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?H=qe[V]:H=qe,w.copy(T.viewport),N.copy(T.scissor),q=T.scissorTest}else w.copy(K).multiplyScalar(X).floor(),N.copy(ne).multiplyScalar(X).floor(),q=_e;if(Z.bindFramebuffer(I.FRAMEBUFFER,H)&&ce.drawBuffers&&W&&Z.drawBuffers(T,H),Z.viewport(w),Z.scissor(N),Z.setScissorTest(q),be){let ze=xe.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,ze.__webglTexture,V)}else if(Ce){let ze=xe.get(T.texture),Ke=F||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,ze.__webglTexture,V||0,Ke)}z=-1},this.readRenderTargetPixels=function(T,F,V,W,H,be,Ce){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=xe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ce!==void 0&&(Oe=Oe[Ce]),Oe){Z.bindFramebuffer(I.FRAMEBUFFER,Oe);try{let ze=T.texture,Ke=ze.format,qe=ze.type;if(Ke!==Ln&&Te.convert(Ke)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $e=qe===Ar&&(J.has("EXT_color_buffer_half_float")||ce.isWebGL2&&J.has("EXT_color_buffer_float"));if(qe!==xi&&Te.convert(qe)!==I.getParameter(I.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qe===yi&&(ce.isWebGL2||J.has("OES_texture_float")||J.has("WEBGL_color_buffer_float")))&&!$e){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-W&&V>=0&&V<=T.height-H&&I.readPixels(F,V,W,H,Te.convert(Ke),Te.convert(qe),be)}finally{let ze=P!==null?xe.get(P).__webglFramebuffer:null;Z.bindFramebuffer(I.FRAMEBUFFER,ze)}}},this.copyFramebufferToTexture=function(T,F,V=0){let W=Math.pow(2,-V),H=Math.floor(F.image.width*W),be=Math.floor(F.image.height*W);E.setTexture2D(F,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,T.x,T.y,H,be),Z.unbindTexture()},this.copyTextureToTexture=function(T,F,V,W=0){let H=F.image.width,be=F.image.height,Ce=Te.convert(V.format),Oe=Te.convert(V.type);E.setTexture2D(V,0),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,V.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,V.unpackAlignment),F.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,W,T.x,T.y,H,be,Ce,Oe,F.image.data):F.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,W,T.x,T.y,F.mipmaps[0].width,F.mipmaps[0].height,Ce,F.mipmaps[0].data):I.texSubImage2D(I.TEXTURE_2D,W,T.x,T.y,Ce,Oe,F.image),W===0&&V.generateMipmaps&&I.generateMipmap(I.TEXTURE_2D),Z.unbindTexture()},this.copyTextureToTexture3D=function(T,F,V,W,H=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let be=T.max.x-T.min.x+1,Ce=T.max.y-T.min.y+1,Oe=T.max.z-T.min.z+1,ze=Te.convert(W.format),Ke=Te.convert(W.type),qe;if(W.isData3DTexture)E.setTexture3D(W,0),qe=I.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)E.setTexture2DArray(W,0),qe=I.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,W.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,W.unpackAlignment);let $e=I.getParameter(I.UNPACK_ROW_LENGTH),Dt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),dn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ht=I.getParameter(I.UNPACK_SKIP_ROWS),Yn=I.getParameter(I.UNPACK_SKIP_IMAGES),Et=V.isCompressedTexture?V.mipmaps[H]:V.image;I.pixelStorei(I.UNPACK_ROW_LENGTH,Et.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Et.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,T.min.x),I.pixelStorei(I.UNPACK_SKIP_ROWS,T.min.y),I.pixelStorei(I.UNPACK_SKIP_IMAGES,T.min.z),V.isDataTexture||V.isData3DTexture?I.texSubImage3D(qe,H,F.x,F.y,F.z,be,Ce,Oe,ze,Ke,Et.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),I.compressedTexSubImage3D(qe,H,F.x,F.y,F.z,be,Ce,Oe,ze,Et.data)):I.texSubImage3D(qe,H,F.x,F.y,F.z,be,Ce,Oe,ze,Ke,Et),I.pixelStorei(I.UNPACK_ROW_LENGTH,$e),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Dt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,dn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ht),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Yn),H===0&&W.generateMipmaps&&I.generateMipmap(qe),Z.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?E.setTextureCube(T,0):T.isData3DTexture?E.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?E.setTexture2DArray(T,0):E.setTexture2D(T,0),Z.unbindTexture()},this.resetState=function(){R=0,A=0,P=null,Z.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Il?"display-p3":"srgb",t.unpackColorSpace=ut.workingColorSpace===po?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===St?Zi:id}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Zi?St:ii}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},rl=class extends Cr{};rl.prototype.isWebGL1Renderer=!0;var Hs=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Vs=class extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oh=new wt,al=new Xa,Aa=new Os,Ra=new L,Gs=class extends en{constructor(e=new Rt,t=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Aa.copy(i.boundingSphere),Aa.applyMatrix4(s),Aa.radius+=r,e.ray.intersectsSphere(Aa)===!1)return;Oh.copy(s).invert(),al.copy(e.ray).applyMatrix4(Oh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let y=u,_=p;y<_;y++){let g=c.getX(y);Ra.fromBufferAttribute(d,g),Fh(Ra,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let y=u,_=p;y<_;y++)Ra.fromBufferAttribute(d,y),Fh(Ra,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Fh(n,e,t,i,s,r,a){let o=al.distanceSqToPoint(n);if(o<t){let l=new L;al.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var Sn=class extends bn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new L,s=[],r=[],a=[],o=new L,l=new wt;for(let p=0;p<=e;p++){let y=p/e;s[p]=this.getTangentAt(y,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Gt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,y))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Gt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],p*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ir=class extends Mn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new he,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*h-p*d+this.aX,c=u*d+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends Ir{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dl(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Pa=new L,k0=new Dl,D0=new Dl,U0=new Dl,ll=class extends Mn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Pa.subVectors(s[0],s[1]).add(s[0]),c=Pa);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Pa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Pa),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);_<1e-4&&(_=1),y<1e-4&&(y=_),g<1e-4&&(g=_),k0.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,y,_,g),D0.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,y,_,g),U0.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,y,_,g)}else this.curveType==="catmullrom"&&(k0.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),D0.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),U0.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(k0.calc(l),D0.calc(l),U0.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function n_(n,e){let t=1-n;return t*t*e}function i_(n,e){return 2*(1-n)*n*e}function s_(n,e){return n*n*e}function Mr(n,e,t,i){return n_(n,e)+i_(n,t)+s_(n,i)}function r_(n,e){let t=1-n;return t*t*t*e}function a_(n,e){let t=1-n;return 3*t*t*n*e}function o_(n,e){return 3*(1-n)*n*n*e}function l_(n,e){return n*n*n*e}function wr(n,e,t,i,s){return r_(n,e)+a_(n,t)+o_(n,i)+l_(n,s)}var Qa=class extends Mn{constructor(e=new he,t=new he,i=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends Mn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(wr(e,s.x,r.x,a.x,o.x),wr(e,s.y,r.y,a.y,o.y),wr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends Mn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Mn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Mn{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Mr(e,s.x,r.x,a.x),Mr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Mn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Mr(e,s.x,r.x,a.x),Mr(e,s.y,r.y,a.y),Mr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Bh(o,l.x,c.x,h.x,d.x),Bh(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:ll,CubicBezierCurve:Qa,CubicBezierCurve3:cl,EllipseCurve:Ir,LineCurve:eo,LineCurve3:hl,QuadraticBezierCurve:to,QuadraticBezierCurve3:dl,SplineCurve:no}),fl=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ul[s.type]().fromJSON(s))}return this}},Lr=class extends fl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new eo(this.currentPoint.clone(),new he(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new to(this.currentPoint.clone(),new he(e,t),new he(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Qa(this.currentPoint.clone(),new he(e,t),new he(i,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new no(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Ir(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ws=class n extends Rt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Gt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new L,u=new he,p=new L,y=new L,_=new L,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=m*1,p.y=-g,p.z=m*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,p.x=m*1,p.y=-g,p.z=m*0,y.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(y)}for(let b=0;b<=t;b++){let v=i+b*h*s,M=Math.sin(v),R=Math.cos(v);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*M,d.y=e[A].y,d.z=e[A].x*R,a.push(d.x,d.y,d.z),u.x=b/t,u.y=A/(e.length-1),o.push(u.x,u.y);let P=l[3*A+0]*M,z=l[3*A+1],S=l[3*A+0]*R;c.push(P,z,S)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let M=v+b*e.length,R=M,A=M+e.length,P=M+e.length+1,z=M+1;r.push(R,A,z),r.push(P,z,A)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},io=class n extends Ws{constructor(e=1,t=1,i=4,s=8){let r=new Lr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},so=class n extends Rt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new L,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ai=class n extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],y=0,_=[],g=i/2,m=0;b(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(p,2));function b(){let M=new L,R=new L,A=0,P=(t-e)/i;for(let z=0;z<=r;z++){let S=[],w=z/r,N=w*(t-e)+e;for(let q=0;q<=s;q++){let Q=q/s,k=Q*l+o,D=Math.sin(k),O=Math.cos(k);R.x=N*D,R.y=-w*i+g,R.z=N*O,d.push(R.x,R.y,R.z),M.set(D,P,O).normalize(),u.push(M.x,M.y,M.z),p.push(Q,1-w),S.push(y++)}_.push(S)}for(let z=0;z<s;z++)for(let S=0;S<r;S++){let w=_[S][z],N=_[S+1][z],q=_[S+1][z+1],Q=_[S][z+1];h.push(w,N,Q),h.push(N,q,Q),A+=6}c.addGroup(m,A,0),m+=A}function v(M){let R=y,A=new he,P=new L,z=0,S=M===!0?e:t,w=M===!0?1:-1;for(let q=1;q<=s;q++)d.push(0,g*w,0),u.push(0,w,0),p.push(.5,.5),y++;let N=y;for(let q=0;q<=s;q++){let k=q/s*l+o,D=Math.cos(k),O=Math.sin(k);P.x=S*O,P.y=g*w,P.z=S*D,d.push(P.x,P.y,P.z),u.push(0,w,0),A.x=D*.5+.5,A.y=O*.5*w+.5,p.push(A.x,A.y),y++}for(let q=0;q<s;q++){let Q=R+q,k=N+q;M===!0?h.push(k,k+1,Q):h.push(k+1,k,Q),z+=3}c.addGroup(m,z,M===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ro=class n extends ai{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var kr=class extends Lr{constructor(e){super(e),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Lr().fromJSON(s))}return this}},c_={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=md(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,p;if(i&&(r=p_(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let y=t;y<s;y+=t)d=n[y],u=n[y+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return Dr(r,a,t,o,l,p,0),a}};function md(n,e,t,i,s){let r,a;if(s===E_(n,e,t,i)>0)for(r=e;r<t;r+=i)a=zh(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=zh(r,n[r],n[r+1],a);return a&&yo(a,a.next)&&(Nr(a),a=a.next),a}function Ki(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(yo(t,t.next)||At(t.prev,t,t.next)===0)){if(Nr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Dr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&v_(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?d_(n,i,s,r):h_(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Nr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=u_(Ki(n),e,t),Dr(n,e,t,i,s,r,2)):a===2&&f_(n,e,t,i,s,r):Dr(Ki(n),e,t,i,s,r,1);break}}}function h_(n){let e=n.prev,t=n,i=n.next;if(At(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c,y=i.next;for(;y!==e;){if(y.x>=h&&y.x<=u&&y.y>=d&&y.y<=p&&Cs(s,o,r,l,a,c,y.x,y.y)&&At(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function d_(n,e,t,i){let s=n.prev,r=n,a=n.next;if(At(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,p=o<l?o<c?o:c:l<c?l:c,y=h<d?h<u?h:u:d<u?d:u,_=o>l?o>c?o:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=pl(p,y,e,t,i),b=pl(_,g,e,t,i),v=n.prevZ,M=n.nextZ;for(;v&&v.z>=m&&M&&M.z<=b;){if(v.x>=p&&v.x<=_&&v.y>=y&&v.y<=g&&v!==s&&v!==a&&Cs(o,h,l,d,c,u,v.x,v.y)&&At(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=p&&M.x<=_&&M.y>=y&&M.y<=g&&M!==s&&M!==a&&Cs(o,h,l,d,c,u,M.x,M.y)&&At(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=m;){if(v.x>=p&&v.x<=_&&v.y>=y&&v.y<=g&&v!==s&&v!==a&&Cs(o,h,l,d,c,u,v.x,v.y)&&At(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=b;){if(M.x>=p&&M.x<=_&&M.y>=y&&M.y<=g&&M!==s&&M!==a&&Cs(o,h,l,d,c,u,M.x,M.y)&&At(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function u_(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!yo(s,r)&&gd(s,i,i.next,r)&&Ur(s,r)&&Ur(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Nr(i),Nr(i.next),i=n=r),i=i.next}while(i!==n);return Ki(i)}function f_(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&S_(a,o)){let l=yd(a,o);a=Ki(a,a.next),l=Ki(l,l.next),Dr(a,e,t,i,s,r,0),Dr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function p_(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=md(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(b_(c));for(s.sort(m_),r=0;r<s.length;r++)t=g_(s[r],t);return t}function m_(n,e){return n.x-e.x}function g_(n,e){let t=y_(n,e);if(!t)return e;let i=yd(t,n);return Ki(i,i.next),Ki(t,t.next)}function y_(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Cs(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),Ur(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&__(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function __(n,e){return At(n.prev,n,e.prev)<0&&At(e.next,n,n.next)<0}function v_(n,e,t,i){let s=n;do s.z===0&&(s.z=pl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,x_(s)}function x_(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function pl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function b_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Cs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function S_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!M_(n,e)&&(Ur(n,e)&&Ur(e,n)&&w_(n,e)&&(At(n.prev,n,e.prev)||At(n,e.prev,e))||yo(n,e)&&At(n.prev,n,n.next)>0&&At(e.prev,e,e.next)>0)}function At(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function yo(n,e){return n.x===e.x&&n.y===e.y}function gd(n,e,t,i){let s=Ia(At(n,e,t)),r=Ia(At(n,e,i)),a=Ia(At(t,i,n)),o=Ia(At(t,i,e));return!!(s!==r&&a!==o||s===0&&Ca(n,t,e)||r===0&&Ca(n,i,e)||a===0&&Ca(t,n,i)||o===0&&Ca(t,e,i))}function Ca(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ia(n){return n>0?1:n<0?-1:0}function M_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&gd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ur(n,e){return At(n.prev,n,n.next)<0?At(n,e,n.next)>=0&&At(n,n.prev,e)>=0:At(n,e,n.prev)<0||At(n,n.next,e)<0}function w_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function yd(n,e){let t=new ml(n.i,n.x,n.y),i=new ml(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function zh(n,e,t,i){let s=new ml(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Nr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function ml(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function E_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Ji=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Hh(e),Vh(i,e);let a=e.length;t.forEach(Hh);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Vh(i,t[l]);let o=c_.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Hh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Vh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ao=class n extends Rt{constructor(e=new kr([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:T_,v,M=!1,R,A,P,z;m&&(v=m.getSpacedPoints(h),M=!0,u=!1,R=m.computeFrenetFrames(h,!1),A=new L,P=new L,z=new L),u||(g=0,p=0,y=0,_=0);let S=o.extractPoints(c),w=S.shape,N=S.holes;if(!Ji.isClockWise(w)){w=w.reverse();for(let I=0,de=N.length;I<de;I++){let J=N[I];Ji.isClockWise(J)&&(N[I]=J.reverse())}}let Q=Ji.triangulateShape(w,N),k=w;for(let I=0,de=N.length;I<de;I++){let J=N[I];w=w.concat(J)}function D(I,de,J){return de||console.error("THREE.ExtrudeGeometry: vec does not exist"),I.clone().addScaledVector(de,J)}let O=w.length,X=Q.length;function $(I,de,J){let ce,Z,Ie,xe=I.x-de.x,E=I.y-de.y,x=J.x-I.x,B=J.y-I.y,ae=xe*xe+E*E,se=xe*B-E*x;if(Math.abs(se)>Number.EPSILON){let ee=Math.sqrt(ae),Ae=Math.sqrt(x*x+B*B),pe=de.x-E/ee,we=de.y+xe/ee,De=J.x-B/Ae,Ye=J.y+x/Ae,re=((De-pe)*B-(Ye-we)*x)/(xe*B-E*x);ce=pe+xe*re-I.x,Z=we+E*re-I.y;let ot=ce*ce+Z*Z;if(ot<=2)return new he(ce,Z);Ie=Math.sqrt(ot/2)}else{let ee=!1;xe>Number.EPSILON?x>Number.EPSILON&&(ee=!0):xe<-Number.EPSILON?x<-Number.EPSILON&&(ee=!0):Math.sign(E)===Math.sign(B)&&(ee=!0),ee?(ce=-E,Z=xe,Ie=Math.sqrt(ae)):(ce=xe,Z=E,Ie=Math.sqrt(ae/2))}return new he(ce/Ie,Z/Ie)}let G=[];for(let I=0,de=k.length,J=de-1,ce=I+1;I<de;I++,J++,ce++)J===de&&(J=0),ce===de&&(ce=0),G[I]=$(k[I],k[J],k[ce]);let K=[],ne,_e=G.concat();for(let I=0,de=N.length;I<de;I++){let J=N[I];ne=[];for(let ce=0,Z=J.length,Ie=Z-1,xe=ce+1;ce<Z;ce++,Ie++,xe++)Ie===Z&&(Ie=0),xe===Z&&(xe=0),ne[ce]=$(J[ce],J[Ie],J[xe]);K.push(ne),_e=_e.concat(ne)}for(let I=0;I<g;I++){let de=I/g,J=p*Math.cos(de*Math.PI/2),ce=y*Math.sin(de*Math.PI/2)+_;for(let Z=0,Ie=k.length;Z<Ie;Z++){let xe=D(k[Z],G[Z],ce);Me(xe.x,xe.y,-J)}for(let Z=0,Ie=N.length;Z<Ie;Z++){let xe=N[Z];ne=K[Z];for(let E=0,x=xe.length;E<x;E++){let B=D(xe[E],ne[E],ce);Me(B.x,B.y,-J)}}}let Y=y+_;for(let I=0;I<O;I++){let de=u?D(w[I],_e[I],Y):w[I];M?(P.copy(R.normals[0]).multiplyScalar(de.x),A.copy(R.binormals[0]).multiplyScalar(de.y),z.copy(v[0]).add(P).add(A),Me(z.x,z.y,z.z)):Me(de.x,de.y,0)}for(let I=1;I<=h;I++)for(let de=0;de<O;de++){let J=u?D(w[de],_e[de],Y):w[de];M?(P.copy(R.normals[I]).multiplyScalar(J.x),A.copy(R.binormals[I]).multiplyScalar(J.y),z.copy(v[I]).add(P).add(A),Me(z.x,z.y,z.z)):Me(J.x,J.y,d/h*I)}for(let I=g-1;I>=0;I--){let de=I/g,J=p*Math.cos(de*Math.PI/2),ce=y*Math.sin(de*Math.PI/2)+_;for(let Z=0,Ie=k.length;Z<Ie;Z++){let xe=D(k[Z],G[Z],ce);Me(xe.x,xe.y,d+J)}for(let Z=0,Ie=N.length;Z<Ie;Z++){let xe=N[Z];ne=K[Z];for(let E=0,x=xe.length;E<x;E++){let B=D(xe[E],ne[E],ce);M?Me(B.x,B.y+v[h-1].y,v[h-1].x+J):Me(B.x,B.y,d+J)}}}ie(),ve();function ie(){let I=s.length/3;if(u){let de=0,J=O*de;for(let ce=0;ce<X;ce++){let Z=Q[ce];Fe(Z[2]+J,Z[1]+J,Z[0]+J)}de=h+g*2,J=O*de;for(let ce=0;ce<X;ce++){let Z=Q[ce];Fe(Z[0]+J,Z[1]+J,Z[2]+J)}}else{for(let de=0;de<X;de++){let J=Q[de];Fe(J[2],J[1],J[0])}for(let de=0;de<X;de++){let J=Q[de];Fe(J[0]+O*h,J[1]+O*h,J[2]+O*h)}}i.addGroup(I,s.length/3-I,0)}function ve(){let I=s.length/3,de=0;Re(k,de),de+=k.length;for(let J=0,ce=N.length;J<ce;J++){let Z=N[J];Re(Z,de),de+=Z.length}i.addGroup(I,s.length/3-I,1)}function Re(I,de){let J=I.length;for(;--J>=0;){let ce=J,Z=J-1;Z<0&&(Z=I.length-1);for(let Ie=0,xe=h+g*2;Ie<xe;Ie++){let E=O*Ie,x=O*(Ie+1),B=de+ce+E,ae=de+Z+E,se=de+Z+x,ee=de+ce+x;Xe(B,ae,se,ee)}}}function Me(I,de,J){l.push(I),l.push(de),l.push(J)}function Fe(I,de,J){Pe(I),Pe(de),Pe(J);let ce=s.length/3,Z=b.generateTopUV(i,s,ce-3,ce-2,ce-1);Ge(Z[0]),Ge(Z[1]),Ge(Z[2])}function Xe(I,de,J,ce){Pe(I),Pe(de),Pe(ce),Pe(de),Pe(J),Pe(ce);let Z=s.length/3,Ie=b.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);Ge(Ie[0]),Ge(Ie[1]),Ge(Ie[3]),Ge(Ie[1]),Ge(Ie[2]),Ge(Ie[3])}function Pe(I){s.push(l[I*3+0]),s.push(l[I*3+1]),s.push(l[I*3+2])}function Ge(I){r.push(I.x),r.push(I.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return A_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ul[s.type]().fromJSON(s)),new n(i,e.options)}},T_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new he(r,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],p=e[s*3+1],y=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-d),new he(u,1-y),new he(_,1-m)]:[new he(o,1-l),new he(h,1-d),new he(p,1-y),new he(g,1-m)]}};function A_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var oo=class n extends Rt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,p=new L,y=new he;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=d*Math.cos(m),p.y=d*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),y.x=(p.x/t+1)/2,y.y=(p.y/t+1)/2,h.push(y.x,y.y)}d+=u}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let b=m+g,v=b,M=b+i+1,R=b+i+2,A=b+1;o.push(v,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var lo=class n extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new L,u=new L,p=[],y=[],_=[],g=[];for(let m=0;m<=i;m++){let b=[],v=m/i,M=0;m===0&&a===0?M=.5/t:m===i&&l===Math.PI&&(M=-.5/t);for(let R=0;R<=t;R++){let A=R/t;d.x=-e*Math.cos(s+A*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+A*r)*Math.sin(a+v*o),y.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(A+M,1-v),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let v=h[m][b+1],M=h[m][b],R=h[m+1][b],A=h[m+1][b+1];(m!==0||a>0)&&p.push(v,M,A),(m!==i-1||l<Math.PI)&&p.push(M,R,A)}this.setIndex(p),this.setAttribute("position",new ct(y,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xs=class n extends Rt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new L,d=new L,u=new L;for(let p=0;p<=i;p++)for(let y=0;y<=s;y++){let _=y/s*r,g=p/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(y/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let y=1;y<=s;y++){let _=(s+1)*p+y-1,g=(s+1)*(p-1)+y-1,m=(s+1)*(p-1)+y,b=(s+1)*p+y;a.push(_,g,b),a.push(g,m,b)}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ut=class extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new st(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new st(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sd,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function La(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function R_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var qs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gl=class extends qs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $c:r=e,o=2*t-i;break;case Zc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:a=e,l=2*i-t;break;case Zc:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,y=(i-t)/(s-t),_=y*y,g=_*y,m=-u*g+2*u*_-u*y,b=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*y+1,v=(-1-p)*g+(1.5+p)*_+.5*y,M=p*g-p*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+b*a[c+R]+v*a[l+R]+M*a[d+R];return r}},yl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},_l=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case Ua:t=this.InterpolantFactoryMethodLinear;break;case h0:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return Ua;case this.InterpolantFactoryMethodSmooth:return h0}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&R_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===h0,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let y=0;y!==i;++y){let _=t[d+y];if(_!==t[u+y]||_!==t[p+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ua;var ji=class extends Un{};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Da;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Un{};vl.prototype.ValueTypeName="color";var xl=class extends Un{};xl.prototype.ValueTypeName="number";var bl=class extends qs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Yt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends Un{InterpolantFactoryMethodLinear(e){return new bl(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.DefaultInterpolation=Ua;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends Un{};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Da;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends Un{};Sl.prototype.ValueTypeName="vector";var Ml=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],y=c[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return y}return null}}},P_=new Ml,wl=class{constructor(e){this.manager=e!==void 0?e:P_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=class extends en{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new st(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},co=class extends Fr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new st(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},N0=new wt,Gh=new L,Wh=new L,ho=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pr,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Gh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),N0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(N0),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(N0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Xh=new wt,_r=new L,O0=new L,El=class extends ho{constructor(){super(new qt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),_r.setFromMatrixPosition(e.matrixWorld),i.position.copy(_r),O0.copy(i.position),O0.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(O0),i.updateMatrixWorld(),s.makeTranslation(-_r.x,-_r.y,-_r.z),Xh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh)}},Ys=class extends Fr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new El}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Tl=class extends ho{constructor(){super(new Ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Fr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Tl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var uo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=qh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function qh(){return(typeof performance>"u"?Date:performance).now()}var Ul="\\[\\]\\.:\\/",C_=new RegExp("["+Ul+"]","g"),Nl="[^"+Ul+"]",I_="[^"+Ul.replace("\\.","")+"]",L_=/((?:WC+[\/:])*)/.source.replace("WC",Nl),k_=/(WCOD+)?/.source.replace("WCOD",I_),D_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nl),U_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nl),N_=new RegExp("^"+L_+k_+D_+U_+"$"),O_=["material","materials","bones","map"],Al=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(C_,"")}static parseTrackName(e){let t=N_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);O_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=Al;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var F2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);var vo=class extends Hs{constructor(e=null){super();let t=new Dn;t.deleteAttribute("uv");let i=new Ut({side:Qt}),s=new Ut,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new Ys(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new nt(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new nt(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new nt(t,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new nt(t,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let d=new nt(t,s);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let u=new nt(t,s);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let p=new nt(t,s);p.position.set(-2.193,-.369,-5.547),p.rotation.set(0,.516,0),p.scale.set(3.875,3.487,2.986),this.add(p);let y=new nt(t,Js(50));y.position.set(-16.116,14.37,8.208),y.scale.set(.1,2.428,2.739),this.add(y);let _=new nt(t,Js(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let g=new nt(t,Js(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let m=new nt(t,Js(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let b=new nt(t,Js(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,.1),this.add(b);let v=new nt(t,Js(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Js(n){let e=new Ot;return e.color.setScalar(n),e}var Br=new L;function wn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Br.copy(e),Br[i]=0,Br.normalize();let c=.5*a/(a+o),h=1-Br.angleTo(n)/l;return Math.sign(Br[t])===1?h*c:o/(a+o)+c+c*(1-h)}var xo=class extends Dn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new L,l=new L,c=new L(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,p=h.length/6,y=new L,_=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/p)){case 0:y.set(1,0,0),u[m+0]=wn(y,l,"z","y",r,i),u[m+1]=1-wn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),u[m+0]=1-wn(y,l,"z","y",r,i),u[m+1]=1-wn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),u[m+0]=1-wn(y,l,"x","z",r,e),u[m+1]=wn(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),u[m+0]=1-wn(y,l,"x","z",r,e),u[m+1]=1-wn(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),u[m+0]=1-wn(y,l,"x","y",r,e),u[m+1]=1-wn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),u[m+0]=wn(y,l,"x","y",r,e),u[m+1]=1-wn(y,l,"y","x",r,t);break}}};function vd(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Rt,c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let y=0;y<p.count;++y)d.push(p.getX(y)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=_d(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][u]);let y=_d(p);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(y)}}return l}function _d(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<n.length;++c)a.set(n[c].array,o),o+=n[c].array.length;let l=new xt(a,t,i);return s!==void 0&&(l.gpuType=s),l}var xd=new Map;function Nn(n,e){let t=xd.get(n);return t||(t=e(),xd.set(n,t)),t}function On(n,e){let t=new nt(n,e);return t.castShadow=!1,t.receiveShadow=!1,t}function Sd(n,e=0,t=0,i=0,s=0,r=0,a=0,o){return n.position.set(e,t,i),n.rotation.set(s,r,a),o!==void 0&&(Array.isArray(o)?n.scale.set(o[0],o[1],o[2]):n.scale.setScalar(o)),n}function me(n,e=0,t=0,i=0,s=0,r=0,a=0){let o=new xn;return Sd(o,e,t,i,s,r,a),n&&n.add(o),o}function C(n,e,t,i,s){return i=Math.min(i,n/2-.001,e/2-.001,t/2-.001),On(Nn(`rb${n},${e},${t},${i}`,()=>new xo(n,e,t,2,i)),s)}function Wn(n,e,t,i){return On(Nn(`b${n},${e},${t}`,()=>new Dn(n,e,t)),i)}function Fn(n,e,t){return On(Nn(`c${n},${e}`,()=>new io(n,e,4,12)),t)}function Se(n,e,t=20,i=14,s=0,r=Math.PI*2,a=0,o=Math.PI){return On(Nn(`s${n},${t},${i},${s},${r},${a},${o}`,()=>new lo(n,t,i,s,r,a,o)),e)}function oe(n,e,t,i,s=16,r=!1,a=0,o=Math.PI*2){return On(Nn(`y${n},${e},${t},${s},${r},${a},${o}`,()=>new ai(n,e,t,s,1,r,a,o)),i)}function He(n,e,t,i=10){return On(Nn(`k${n},${e},${i}`,()=>new ro(n,e,i)),t)}function Le(n,e,t,i=Math.PI*2,s=8,r=24){return On(Nn(`t${n},${e},${i}`,()=>new Xs(n,e,s,r,i)),t)}function te(n,e,t,i=.008,s=!1){let r=`e${n.join("|")},${e},${i},${s}`;return On(Nn(r,()=>{let a=new kr;if(s){a.moveTo(n[0][0],n[0][1]);for(let l=1;l<n.length;l+=2){let c=n[l],h=n[l+1]||n[0];a.quadraticCurveTo(c[0],c[1],h[0],h[1])}}else n.forEach(([l,c],h)=>h?a.lineTo(l,c):a.moveTo(l,c));a.closePath();let o=new ao(a,{depth:Math.max(.001,e-i*2),bevelEnabled:i>0,bevelThickness:i,bevelSize:i,bevelSegments:1,curveSegments:8});return o.translate(0,0,-(e-i*2)/2),o.computeVertexNormals(),o}),t)}function Ks(n,e,t){return On(Nn(`p${n},${e}`,()=>new wi(n,e)),t)}function f(n,e,t,i,s,r,a,o,l){return Sd(e,t,i,s,r,a,o,l),n.add(e),e}function rt(n,e,t=18,i=0,s=Math.PI*2){let r=`L${n.join("|")},${t},${i},${s}`;return On(Nn(r,()=>{let a=n.slice();return a[0][0]>0&&a.unshift([0,a[0][1]]),a[a.length-1][0]>0&&a.push([0,a[a.length-1][1]]),new Ws(a.map(([o,l])=>new he(o,l)),t,i,s)}),e)}function le(n,e,t,i,s,r=20){let a=`S${n.join("|")},${e},${t},${i},${r}`;return On(Nn(a,()=>{let o=n.length,[l,c]=n[0],[h,d]=n[o-1],u=[[Math.max(0,l-e),c],[l-e*.25,c],[l,c+e*.6]];for(let y=1;y<o-1;y++)u.push(n[y]);u.push([h,d-e*.6],[Math.max(0,h-e*.25),d],[Math.max(0,h-e),d-(h<e*2?e:0)]);for(let y=o-2;y>=1;y--)u.push([Math.max(0,n[y][0]-e),n[y][1]-(n[y][0]<e*2?e*.7:0)]);u.push(u[0].slice());let p=new Ws(u.map(([y,_])=>new he(y,_)),Math.max(3,Math.round(r*i/(Math.PI*2))+2),t,i);return p.computeVertexNormals(),p}),s)}function Wt(n,e,t,i=.006){for(let[s,r,a,o=Math.PI/2,l=0,c=0]of t)f(n,oe(i,i,.006,e,6),s,r,a,o,l,c)}function js(n){for(;n.children.length;){let e=n.children[0];e.geometry&&e.geometry.userData.baked&&e.geometry.dispose(),n.remove(e)}}var bd=new wt,Ol=new wt;function Ei(n,e=!0){n.updateMatrixWorld(!0),bd.copy(n.matrixWorld).invert();let t=new Map,i=[],s=r=>{for(let a of r.children)if(a.isMesh&&!a.userData.keep){i.push(a),Ol.multiplyMatrices(bd,a.matrixWorld);let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let l of Object.keys(o.attributes))["position","normal","uv"].includes(l)||o.deleteAttribute(l);if(o.attributes.uv||o.setAttribute("uv",new xt(new Float32Array(o.attributes.position.count*2),2)),o.clearGroups(),o.applyMatrix4(Ol),Ol.determinant()<0)for(let l of["position","normal","uv"]){let c=o.attributes[l],h=c.itemSize,d=c.array;for(let u=0;u<c.count;u+=3)for(let p=0;p<h;p++){let y=d[(u+1)*h+p];d[(u+1)*h+p]=d[(u+2)*h+p],d[(u+2)*h+p]=y}}t.has(a.material)||t.set(a.material,[]),t.get(a.material).push(o)}else e&&a.isGroup&&!a.userData.keep&&(s(a),i.push(a))};s(n);for(let r of i)r.parent&&r.parent.remove(r);for(let[r,a]of t){let o=vd(a,!1);if(a.forEach(c=>c.dispose()),!o)continue;o.userData.baked=!0;let l=new nt(o,r);n.add(l)}return n}function Qs(n,e,t=1){let i=document.createElement("canvas");i.width=i.height=n,e(i.getContext("2d"),n);let s=new Sn(i);return s.wrapS=s.wrapT=Er,s.repeat.set(t,t),s.anisotropy=2,s}function F_(){return Qs(128,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<e;t+=8)n.fillStyle="#b0b0b0",n.fillRect(0,t,e,3),n.fillStyle="#505050",n.fillRect(0,t+4,e,2);for(let t=0;t<400;t++)n.fillStyle=`rgba(${Math.random()>.5?255:0},0,0,0.06)`,n.fillRect(Math.random()*e,Math.random()*e,2,2)},6)}function B_(){return Qs(128,(n,e)=>{n.fillStyle="#707070",n.fillRect(0,0,e,e);for(let t=0;t<e+8;t+=8)for(let i=0;i<e+8;i+=8){let s=t/8%2?4:0,r=n.createRadialGradient(i+s,t,0,i+s,t,6);r.addColorStop(0,"#c8c8c8"),r.addColorStop(1,"#404040"),n.fillStyle=r,n.beginPath(),n.arc(i+s,t,5,0,Math.PI*2),n.fill()}},4)}function z_(){return Qs(256,(n,e)=>{n.fillStyle="#7a7a7a",n.fillRect(0,0,e,e);for(let t=0;t<900;t++){let i=90+Math.random()*120|0;n.fillStyle=`rgba(${i},${i},${i},0.35)`;let s=Math.random()*10+1;n.fillRect(Math.random()*e,Math.random()*e,s,Math.random()*2+.5)}},2)}function H_(){return Qs(64,(n,e)=>{for(let t=0;t<e;t+=8)for(let i=0;i<e;i+=8){let r=(i+t)/8%2?n.createLinearGradient(i,t,i+8,t):n.createLinearGradient(i,t,i,t+8);r.addColorStop(0,"#9a9a9a"),r.addColorStop(.5,"#ffffff"),r.addColorStop(1,"#8a8a8a"),n.fillStyle=r,n.fillRect(i,t,8,8)}},10)}function Md(){let n=z_(),e=H_(),t={primary:new Ut({color:6187854,side:Tt,metalness:.35,roughness:.55,roughnessMap:n}),secondary:new Ut({color:6187854,side:Tt,metalness:.35,roughness:.55,roughnessMap:n}),suit:new Ut({color:2369322,side:Tt,metalness:.1,roughness:.85,bumpMap:F_(),bumpScale:.6}),metal:new Ut({color:6120040,side:Tt,metalness:.85,roughness:.32}),dark:new Ut({color:1382170,side:Tt,metalness:.3,roughness:.6}),visor:new Ut({color:14722106,side:Tt,metalness:1,roughness:.06,envMapIntensity:2.2,emissive:0}),glow:new Ot({color:5228799,toneMapped:!1}),padGlow:new Ot({color:6284287,toneMapped:!1,transparent:!0,opacity:.85}),skin:new Ut({color:4934214,side:Tt,metalness:.05,roughness:.75,bumpMap:B_(),bumpScale:.8}),eye:new Ot({color:16757575,toneMapped:!1}),mouth:new Ut({color:2757654,roughness:.5}),mouth2:new Ut({color:9054778,roughness:.35}),tooth:new Ut({color:13616814,roughness:.4}),emblem:new Ut({transparent:!0,metalness:.2,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4}),accentWhite:new Ut({color:15000796,roughness:.5}),accentBlue:new Ot({color:5622015,toneMapped:!1}),blade:new Ut({color:12568268,metalness:1,roughness:.15})};return t._carbon=e,t._wear=n,t}var Fl={};function wd(n){let e=n;return()=>(e=e*16807%2147483647,e/2147483647)}var je=n=>`rgb(${n},${n},${n})`,V_={brushed(n,e,t){n.fillStyle=je(225),n.fillRect(0,0,e,e);for(let i=0;i<500;i++)n.fillStyle=je(180+t()*75|0),n.fillRect(0,t()*e,e,1)},tiles(n,e){n.fillStyle=je(245),n.fillRect(0,0,e,e),n.fillStyle=je(120);for(let t=0;t<e;t+=32)n.fillRect(t,0,2,e),n.fillRect(0,t,e,2)},scratches(n,e,t){n.fillStyle=je(220),n.fillRect(0,0,e,e);for(let i=0;i<160;i++){n.strokeStyle=t()>.5?je(255):je(110),n.lineWidth=t()*1.5+.5,n.beginPath();let s=t()*e,r=t()*e;n.moveTo(s,r),n.lineTo(s+(t()-.5)*60,r+(t()-.5)*60),n.stroke()}for(let i=0;i<20;i++)n.fillStyle="rgba(40,30,20,0.35)",n.beginPath(),n.arc(t()*e,t()*e,t()*14+3,0,7),n.fill()},rust(n,e,t){n.fillStyle=je(210),n.fillRect(0,0,e,e);for(let i=0;i<90;i++){let s=["rgba(140,70,30,0.5)","rgba(90,45,20,0.5)","rgba(170,95,45,0.4)"][i%3];n.fillStyle=s,n.beginPath(),n.arc(t()*e,t()*e,t()*22+4,0,7),n.fill()}},camo(n,e,t){Bl(n,e,t,[je(255),je(170),je(95),je(60)],26)},camo2(n,e,t){Bl(n,e,t,["rgb(255,250,235)","rgb(225,205,170)","rgb(190,165,125)"],30)},arctic(n,e,t){Bl(n,e,t,[je(255),je(225),je(175)],22)},urban(n,e,t){n.fillStyle=je(230),n.fillRect(0,0,e,e);for(let i=0;i<70;i++)n.fillStyle=[je(150),je(90),je(255)][i%3],n.fillRect(t()*e,t()*e,t()*50+10,t()*30+8)},digital(n,e,t){let i=[je(255),je(185),je(120),je(70)];for(let s=0;s<e;s+=8)for(let r=0;r<e;r+=8)n.fillStyle=i[Math.min(3,Math.sin(r*.05)+Math.cos(s*.07)+t()*1.6+2|0)],n.fillRect(r,s,8,8)},tiger(n,e,t){n.fillStyle=je(240),n.fillRect(0,0,e,e),n.fillStyle=je(55);for(let i=0;i<18;i++){let s=t()*e;n.beginPath(),n.moveTo(0,s);for(let r=0;r<=e;r+=16)n.lineTo(r,s+Math.sin(r*.05+i)*10+(t()-.5)*6);for(let r=e;r>=0;r-=16)n.lineTo(r,s+6+Math.sin(r*.05+i)*6);n.fill()}},hex(n,e){n.fillStyle=je(235),n.fillRect(0,0,e,e),n.strokeStyle=je(110),n.lineWidth=2;let t=14;for(let i=0;i<e+t;i+=t*1.5)for(let s=0;s<e+t;s+=t*1.732){let r=s+(i/(t*1.5)%2?t*.866:0);n.beginPath();for(let a=0;a<6;a++){let o=Math.PI/6+a*Math.PI/3;n.lineTo(r+Math.cos(o)*t,i+Math.sin(o)*t)}n.closePath(),n.stroke()}},hazard(n,e){n.fillStyle=je(255),n.fillRect(0,0,e,e),n.fillStyle=je(40);for(let t=-e;t<e*2;t+=48)n.beginPath(),n.moveTo(t,0),n.lineTo(t+24,0),n.lineTo(t+24-e,e),n.lineTo(t-e,e),n.fill()},circuit(n,e,t){n.fillStyle=je(150),n.fillRect(0,0,e,e),n.strokeStyle=je(255),n.fillStyle=je(255),n.lineWidth=2;for(let i=0;i<40;i++){let s=(t()*16|0)*16,r=(t()*16|0)*16;n.beginPath(),n.moveTo(s,r);for(let a=0;a<4;a++)t()>.5?s+=(t()>.5?1:-1)*32:r+=(t()>.5?1:-1)*32,n.lineTo(s,r);n.stroke(),n.beginPath(),n.arc(s,r,3,0,7),n.fill()}},scales(n,e){n.fillStyle=je(120),n.fillRect(0,0,e,e);for(let t=-16;t<e+16;t+=14)for(let i=-16;i<e+16;i+=20){let s=i+(t/14%2?10:0),r=n.createRadialGradient(s,t-4,2,s,t,14);r.addColorStop(0,je(255)),r.addColorStop(1,je(140)),n.fillStyle=r,n.beginPath(),n.arc(s,t,12,0,Math.PI),n.fill()}},damascus(n,e){let t=n.createImageData(e,e);for(let i=0;i<e;i++)for(let s=0;s<e;s++){let a=170+Math.sin((s+Math.sin(i*.06)*30+Math.sin(s*.03)*20)*.25)*80,o=(i*e+s)*4;t.data[o]=t.data[o+1]=t.data[o+2]=a,t.data[o+3]=255}n.putImageData(t,0,0)},hammered(n,e,t){n.fillStyle=je(210),n.fillRect(0,0,e,e);for(let i=0;i<160;i++){let s=t()*e,r=t()*e,a=t()*10+6,o=n.createRadialGradient(s-a*.3,r-a*.3,1,s,r,a);o.addColorStop(0,je(255)),o.addColorStop(1,"rgba(120,120,120,0)"),n.fillStyle=o,n.beginPath(),n.arc(s,r,a,0,7),n.fill()}},cracks(n,e,t){n.fillStyle=je(90),n.fillRect(0,0,e,e),n.strokeStyle=je(30),n.lineWidth=2;for(let i=0;i<30;i++){let s=t()*e,r=t()*e;n.beginPath(),n.moveTo(s,r);for(let a=0;a<6;a++)s+=(t()-.5)*40,r+=(t()-.5)*40,n.lineTo(s,r);n.stroke()}}};function Bl(n,e,t,i,s){n.fillStyle=i[0],n.fillRect(0,0,e,e);for(let r=1;r<i.length;r++)for(let a=0;a<26;a++){n.fillStyle=i[r];let o=t()*e,l=t()*e;for(let c=0;c<4;c++)n.beginPath(),n.ellipse(o+(t()-.5)*s,l+(t()-.5)*s,t()*s+6,t()*s*.6+5,t()*3,0,7),n.fill()}}function G_(n){if(Fl[n])return Fl[n];let e=Qs(256,(t,i)=>V_[n](t,i,wd(n.length*7919+13)),2);return e.colorSpace=St,Fl[n]=e}var bo;function W_(){return bo||(bo=Qs(256,(n,e)=>{let t=wd(99);n.fillStyle="#000",n.fillRect(0,0,e,e),n.strokeStyle="#fff",n.lineWidth=2;for(let i=0;i<30;i++){let s=t()*e,r=t()*e;n.beginPath(),n.moveTo(s,r);for(let a=0;a<6;a++)s+=(t()-.5)*40,r+=(t()-.5)*40,n.lineTo(s,r);n.stroke()}},2),bo)}function Ed(n,e){for(let t of["primary","secondary"]){let i=n[t];i.metalness=e.metal,i.roughness=e.rough,i.map=e.carbon?n._carbon:e.pattern?G_(e.pattern):null,i.roughnessMap=e.rough<.3||e.pattern?null:n._wear,i.envMapIntensity=e.id==="chrome"?1.6:1,e.pattern==="cracks"?(i.emissive.set(16734746),i.emissiveMap=W_(),i.emissiveIntensity=1.4):(i.emissive.set(0),i.emissiveMap=null),i.needsUpdate=!0}}var zr=Math.PI/180,Hr=[[.112,-.165],[.136,-.115],[.149,-.045],[.153,.025],[.148,.085],[.128,.14],[.088,.178],[.035,.194],[0,.197]],X_=1.1;function Bn(n){if(n<=Hr[0][1])return Hr[0][0];for(let e=0;e<Hr.length-1;e++){let[t,i]=Hr[e],[s,r]=Hr[e+1];if(n>=i&&n<=r)return t+(s-t)*((n-i)/(r-i||1))}return 0}function Ad(n,e,t,i=6){let s=[];for(let r=0;r<=i;r++){let a=n+(e-n)*r/i;s.push([Math.max(.002,Bn(a)+t),a])}return s}function q_(n,e,t){var o,l;let i=[t.sx||1,t.sy||1,(t.sz||1)*X_],s=t.seg||44,r=t.seg?Math.PI/t.seg:0,a={g:n,M:e,o:t,S:i,seg:s,vw:t.vw||58,vt:(o=t.vt)!=null?o:.07,vb:(l=t.vb)!=null?l:-.035,plate(c,h,d,u,p,y,_,g){let m=le(g||Ad(h,d,y),_,(u-p/2)*zr,p*zr,c,Math.max(8,Math.round(s*p/360)*1+6));return f(n,m,0,0,-.005,0,0,0,i),m},at(c,h,d=0){let u=Bn(h)+d;return[Math.sin(c*zr)*u*i[0],h*i[1],Math.cos(c*zr)*u*i[2]-.005]},put(c,h,d,u,p=0,y=0){let[_,g,m]=a.at(h,d,u);return f(n,c,_,g,m,p,h*zr,y)}};return a}function Y_(n){let{M:e}=n;f(n.g,rt(Ad(-.16,.19,-.02,10),e.dark,28),0,0,-.005,0,0,0,n.S),f(n.g,Le(.1,.018,e.dark,Math.PI*2,8,24),0,-.165*n.S[1],-.01,Math.PI/2)}var So={smooth(n){n.plate(n.M.primary,n.vt+.004,.197,0,360,0,.026)},ridge(n){So.smooth(n),n.plate(n.M.primary,n.vt+.03,.192,0,34,.012,.02),n.plate(n.M.primary,n.vt+.03,.17,180,40,.01,.02)},split(n){So.smooth(n);for(let e of[1,-1])n.plate(n.M.primary,n.vt+.035,.165,e*52,64,.011,.02);n.plate(n.M.dark,n.vt+.03,.19,0,14,.004,.012)},armored(n){So.smooth(n),n.plate(n.M.secondary,n.vt+.045,.175,0,200,.013,.022),n.plate(n.M.primary,.13,.192,0,360,.02,.02)}},$_={bigpeak(n){let e=Bn(n.vt);n.plate(n.M.primary,0,0,0,2*n.vw+30,0,.03,[[e+.07,n.vt-.004],[e+.055,n.vt+.016],[Bn(n.vt+.04)+.02,n.vt+.04],[Bn(n.vt+.07)+.01,n.vt+.07]])},flat(n){n.plate(n.M.primary,n.vt-.006,n.vt+.04,0,2*n.vw+26,.014,.03)},heavy(n){n.plate(n.M.primary,n.vt-.012,n.vt+.05,0,2*n.vw+30,.022,.04),n.plate(n.M.dark,n.vt+.05,n.vt+.056,0,2*n.vw+20,.024,.008)},peak(n){let e=Bn(n.vt);n.plate(n.M.primary,0,0,0,2*n.vw+24,0,.026,[[e+.04,n.vt-.008],[e+.03,n.vt+.012],[Bn(n.vt+.03)+.016,n.vt+.03],[Bn(n.vt+.055)+.008,n.vt+.055]])}};function Z_(n){let{M:e,vw:t,vt:i,vb:s,o:r}=n,a=t+2,o=152,l=o-a;for(let c of[1,-1]){if(n.plate(e.primary,s-.095,i-.002,c*(a+l/2),l,.01,.03),r.cheek==="layered"&&n.plate(e.secondary,s-.07,i-.02,c*(a+22),40,.024,.02),r.cheek==="vented"||r.cheek==="layered")for(let h=0;h<3;h++)n.put(C(.028,.006,.012,.002,e.dark),c*(a+14),s-.04-h*.014,r.cheek==="layered"?.032:.04);n.plate(e.dark,s-.004,i-.002,c*(t+1),3,0,.012)}n.plate(e.primary,-.12,i-.002,180,360-2*o-4,.012,.03),n.plate(e.secondary,-.175,-.11,180,120,0,.022,[[.125,-.18],[.14,-.14],[Bn(-.11)+.015,-.11]])}var zl={none(){},round(n){n.plate(n.M.primary,-.17,n.vb-.006,0,2*n.vw+6,.016,.03),n.put(C(.05,.022,.012,.004,n.M.dark),0,n.vb-.04,.03)},square(n){zl.round(n),n.put(C(.09,.05,.03,.01,n.M.secondary),0,-.13,.03,.2)},pointed(n){let e=t=>Bn(t);n.plate(n.M.primary,0,0,0,2*n.vw-4,0,.03,[[e(-.175)+.01,-.175],[e(-.13)+.05,-.13],[e(-.08)+.03,-.08],[e(n.vb-.006)+.016,n.vb-.006]]);for(let t of[1,-1])n.plate(n.M.secondary,-.16,n.vb-.01,t*(n.vw-4),22,.02,.02)},heavy(n){zl.round(n),n.plate(n.M.secondary,-.185,-.11,0,2*n.vw+20,.03,.026);for(let e of[1,-1])n.put(oe(.022,.026,.05,n.M.metal,12),e*24,-.12,.05,Math.PI/2)},grille(n){n.plate(n.M.primary,-.17,n.vb-.006,0,2*n.vw+6,.016,.03),n.put(C(.07,.06,.02,.008,n.M.dark),0,-.095,.016,.3);for(let e=0;e<5;e++)n.put(C(.006,.045,.012,.002,n.M.metal),(e-2)*5,-.095,.024,.3)}},En=7;function J_(n){n.plate(n.M.visor,n.vb-.012,n.vt+.012,0,2*n.vw+8,-.012,.008)}var Rd={browV(n,e=.03,t=30){for(let i=0;i<En;i++)n.plate(n.M.primary,n.vt-e*(1-i/En),n.vt+.01,0,2*t*(i+1)/En,.012,.026)},browBridge(n,e=.026,t=9){n.plate(n.M.primary,n.vt-e,n.vt+.01,0,2*t,.012,.026),Rd.browV(n,e*.5,t+18)},chinPeak(n,e=.03,t=28){for(let i=0;i<En;i++)n.plate(n.M.primary,n.vb-.01,n.vb+e*(1-i/En),0,2*t*(i+1)/En,.014,.028)},chinStep(n,e=.014,t=40){n.plate(n.M.primary,n.vb-.01,n.vb+e,0,2*t,.014,.028)},cornerLow(n,e=.045,t=26){for(let i of[1,-1])for(let s=0;s<En;s++){let r=n.vw-t*(1-s/En);n.plate(n.M.primary,n.vb-.008,n.vb+e*(s+1)/En,i*(r+(n.vw+3-r)/2),n.vw+3-r,.01,.03)}},cornerHigh(n,e=.035,t=22){for(let i of[1,-1])for(let s=0;s<En;s++){let r=n.vw-t*(1-s/En);n.plate(n.M.primary,n.vt-e*(s+1)/En,n.vt+.008,i*(r+(n.vw+3-r)/2),n.vw+3-r,.012,.026)}},taper(n,e=14){for(let t of[1,-1])n.plate(n.M.secondary,(n.vt+n.vb)/2,n.vt+.006,t*(n.vw-e/2+1),e+2,.016,.022)},hood(n){n.plate(n.M.secondary,n.vt-.012,n.vt+.02,0,2*n.vw+10,.03,.03)}},Pd={none(){},pods(n){for(let e of[1,-1]){let t=me(null);f(t,oe(.04,.045,.024,n.M.secondary,20),0,0,0,Math.PI/2),f(t,oe(.028,.028,.03,n.M.dark,16),0,0,.003,Math.PI/2),f(t,oe(.008,.008,.034,n.M.accentBlue,8),0,.012,.004,Math.PI/2),n.put(t,e*92,-.02,.026)}},box(n){for(let e of[1,-1]){let t=me(null);f(t,C(.06,.07,.024,.008,n.M.secondary),0,0,0);for(let i=0;i<3;i++)f(t,C(.04,.006,.006,.002,n.M.dark),0,.02-i*.016,.013);n.put(t,e*95,-.03,.028)}},lights(n){Pd.box(n);for(let e of[1,-1])for(let t of[.018,-.002])n.put(C(.012,.008,.006,.002,n.M.accentBlue),e*80,-.03+t,.04)}},Td={stripe(n){for(let e of[0,180])n.plate(n.M.secondary,n.vt+.035,.196,e,e?34:30,.018,.014)},ribs(n){for(let e of[1,-1])for(let t=0;t<3;t++)n.plate(n.M.primary,n.vt+.05,.17-t*.01,e*(24+t*9),4,.024,.01)},lampbar(n){n.put(C(.05,.009,.01,.003,n.M.accentWhite),0,n.vt+.04,.032,-.3)},topblock(n){f(n.g,C(.07,.045,.17,.012,n.M.dark),0,.2*n.S[1],0),f(n.g,C(.08,.02,.05,.006,n.M.dark),0,.2*n.S[1],.1,.4)},darkcrown(n){n.plate(n.M.dark,.1,.197,0,360,.02,.012);for(let e of[1,-1])n.plate(n.M.primary,n.vt+.03,.16,e*60,40,.024,.016)},sideboxes(n){for(let e of[1,-1])n.put(C(.07,.05,.03,.01,n.M.secondary),e*98,-.05,.035),n.put(C(.05,.04,.03,.01,n.M.secondary),e*118,.03,.03)},bubble(n){let e=n.vb-.1,t=n.vt+.03,i=[];for(let s=0;s<=8;s++){let r=s/8,a=e+(t-e)*r;i.push([Bn(a)+.008+Math.sin(r*Math.PI)*.03,a])}n.plate(n.M.visor,0,0,0,2*n.vw+10,0,.012,i);for(let s of[1,-1])n.plate(n.M.primary,n.vb-.11,n.vt+.03,s*(n.vw+6),8,.024,.02);n.plate(n.M.primary,n.vt+.022,n.vt+.045,0,2*n.vw+20,.024,.02),n.plate(n.M.primary,-.18,n.vb-.1,0,2*n.vw+20,.02,.022)},antenna(n){let[e,t,i]=n.at(120,.05,.03);f(n.g,oe(.004,.003,.22,n.M.metal,5),e,t+.1,i,-.25),f(n.g,oe(.014,.016,.02,n.M.dark,10),e,t,i)},lamp(n){let e=me(null);f(e,C(.03,.03,.05,.008,n.M.metal),0,0,0),f(e,oe(.011,.011,.006,n.M.accentBlue,10),0,0,.026,Math.PI/2),n.put(e,-70,n.vt+.03,.04)},range(n){let e=me(null);f(e,C(.028,.04,.08,.01,n.M.metal),0,0,0),f(e,oe(.01,.01,.012,n.M.visor,10),0,0,.042,Math.PI/2),n.put(e,70,.02,.05)},sensor(n){let e=me(null);f(e,C(.03,.016,.014,.005,n.M.dark),0,0,0),f(e,C(.018,.006,.004,.002,n.M.accentBlue),0,0,.008),n.put(e,0,n.vt+.06,.024,-.5)},rebreather(n){for(let e of[1,-1]){let t=me(null);f(t,oe(.024,.028,.06,n.M.metal,14),0,0,0,Math.PI/2),f(t,oe(.017,.017,.064,n.M.dark,10),0,0,.003,Math.PI/2),n.put(t,e*38,-.12,.04,.3)}},bolts(n){for(let e of[1,-1])for(let t of[n.vb-.03,n.vt-.02])n.put(oe(.006,.006,.008,n.M.metal,6),e*(n.vw+18),t,.04,Math.PI/2)}};function K_(n){return(e,t)=>{let i=q_(e,t,n);Y_(i),n.bubble?Td.bubble(i):J_(i),So[n.crown||"smooth"](i),$_[n.brow||"flat"](i),Z_(i),zl[n.jaw||"round"](i);for(let s of n.frame||[]){let[r,...a]=Array.isArray(s)?s:[s];Rd[r](i,...a)}Pd[n.ears||"none"](i);for(let s of n.extra||[])Td[s](i)}}var at=(n,e,t,i,s,r,a=[],o={},l)=>({o:{frame:n,brow:e,jaw:t,cheek:i,crown:s,ears:r,extra:a,...o},desc:l}),Cd={sentrymk:at(["cornerLow","chinStep"],"bigpeak","round","vented","ridge","pods",[],{vw:60},"Peaked assault helmet with vented cheeks and ear discs."),paragon:at(["cornerLow"],"peak","round","layered","smooth","pods",[],{vw:62,vt:.072},"Smooth-crowned helmet with a wide sunk visor and layered cheeks."),lighthouse:at(["browBridge",["chinPeak",.03,24],["cornerLow",.05,26]],"flat","pointed","layered","smooth","pods",["stripe","ribs","lampbar"],{},"Ribbed accent-striped helmet with a brow lamp and nose bridge."),seal:at([],"flat","none","plain","smooth","box",[],{bubble:!0,vw:70,vt:.08,vb:-.02},"Vacuum-sealed helmet with a full-face visor dome."),breaker:at([["browV",.02,30],["chinPeak",.025,22]],"heavy","square","layered","smooth","none",["darkcrown"],{vw:46,vt:.045,vb:-.012,seg:10},"Faceted close-combat helmet with a dark crown and narrow visor."),overwatch:at(["cornerLow"],"bigpeak","round","vented","smooth","pods",["darkcrown","topblock"],{vw:62},"Dark-crowned helmet with a mounted top module."),strider:at(["chinStep",["cornerLow",.04,22]],"bigpeak","pointed","plain","split","none",["stripe","lampbar"],{vw:58,sz:1.06},"Swept, striped helmet with a forward peak and brow light."),bulb:at([],"flat","none","plain","armored","none",["sideboxes"],{bubble:!0,vw:76,vt:.09,vb:-.03,sx:1.04},"Pressurized pilot helmet with a bulbous visor and side modules."),trooper:at(["cornerLow","chinStep"],"flat","round","vented","smooth","pods",["lampbar"],{vw:60,sy:1.02},"Rounded drop-trooper helmet with ear discs."),riptide:at([["cornerLow",.04,24]],"bigpeak","pointed","plain","smooth","none",["stripe"],{vw:56,sz:1.05},"Peaked helmet with a broad accent stripe."),vanguard:at(["cornerLow","chinStep"],"flat","round","plain","ridge","pods",[],{},"Standard assault helmet. Wide visor set deep inside the cheek and chin plates."),rook:at([["browBridge"],["cornerLow",.05,30],"taper"],"heavy","square","layered","split","box",["antenna"],{seg:12},"Faceted command helmet; a bridged brow splits the visor."),nomad:at(["hood",["cornerHigh",.03,18]],"peak","grille","plain","smooth","lights",["range"],{},"Recon helmet with a hooded brow over a shaded visor."),kestrel:at([["browV",.03,26],["chinPeak",.02,22]],"peak","pointed","plain","ridge","none",["sensor"],{vw:46,vt:.064,vb:-.024,sz:1.06},"Jump-trooper helmet; brow and chin pinch the visor into a diamond."),bulwark:at(["hood",["chinStep",.03,46],["cornerLow",.05,30]],"heavy","heavy","layered","armored","box",["rebreather","bolts"],{sx:1.07,seg:14},"Heavy breacher helmet; thick plates leave a narrow armored view-port."),harrier:at([["cornerHigh",.04,28],["chinPeak",.03,30]],"heavy","pointed","vented","split","pods",[],{vw:62,vt:.066},"Aggressive helm; angled brow plates sweep down over the visor."),paladin:at(["browBridge","cornerLow"],"flat","heavy","layered","armored","pods",["bolts"],{vw:55},"Ceremonial guard helmet with a central nose bridge."),lancer:at([["browV",.022,30],["cornerLow",.03,18]],"peak","pointed","plain","smooth","none",["sensor"],{vw:42,vt:.058,vb:-.016,sz:1.08},"Interceptor helm with a narrow, swept visor."),corsair:at([["chinStep",.03,60],"hood"],"flat","grille","vented","ridge","box",[],{},"Boarding helmet; chin and hood squeeze the visor to a band."),ranger:at([["cornerHigh",.025,20],"chinStep"],"peak","round","plain","smooth","lights",["range","lamp"],{vw:64},"Long-patrol helmet with rangefinder and lamp."),reaper:at([["browV",.04,34],["chinPeak",.035,34]],"heavy","square","layered","split","none",[],{seg:10},"Faceted helmet; deep V-brow and chin spike."),hoplite:at(["browBridge",["cornerLow",.05,28],"taper"],"peak","pointed","layered","ridge","pods",[],{},"Line-infantry helmet with nose bridge and cheek guards."),centurion:at(["hood",["cornerLow",.04,22]],"heavy","grille","layered","armored","box",["bolts"],{vw:50},"Officer helmet with reinforced hood."),gladius:at([["browV",.03,22],["cornerLow",.045,26]],"peak","pointed","vented","split","pods",[],{seg:10},"Faceted duelist helmet with angular visor cuts."),basilisk:at(["taper",["chinPeak",.028,26],"hood"],"heavy","grille","plain","ridge","none",["rebreather"],{sz:1.06},"Filtered helmet with a tapered, hooded visor."),cyclops:at([["chinStep",.025,52],["cornerHigh",.03,26]],"flat","heavy","layered","armored","box",["lamp"],{sx:1.05,seg:14},"Blocky siege helmet; plates frame a low wide view-port."),trident:at(["browBridge",["chinPeak",.02,20]],"flat","round","vented","ridge","lights",["antenna"],{},"Sensor helmet; bridge and chin divide the visor into two lobes."),valkyrie:at([["cornerHigh",.035,24],["cornerLow",.035,24]],"peak","pointed","plain","split","pods",["sensor"],{vw:50},"Honor-guard helmet; all four corners cut into a hexagon."),ironclad:at(["hood",["chinStep",.03,50],"taper"],"heavy","heavy","layered","armored","box",["bolts","rebreather"],{sx:1.08,seg:8},"Armored-box helmet with a deeply sheltered view-port."),outrider:at([["browV",.02,40],"cornerLow"],"flat","grille","vented","smooth","lights",["antenna"],{},"Scout helmet with a shallow V-brow."),vigil:at(["chinStep"],"heavy","square","layered","armored","none",["lamp"],{vw:84,vt:.05,vb:0,seg:12},"Watch helmet with a thin panoramic band."),frostbite:at(["hood",["chinPeak",.025,30]],"peak","grille","layered","smooth","pods",["rebreather"],{sy:1.03},"Cold-world helmet; hooded and sealed."),sabre:at([["cornerHigh",.045,30],["cornerLow",.02,14]],"flat","pointed","vented","ridge","none",[],{vw:54,sz:1.06},"Strike helmet; swept brow plates angle the visor."),kodiak:at(["hood",["chinStep",.02,50]],"heavy","heavy","plain","armored","pods",[],{sx:1.1,sy:.97},"Broad heavy helmet for big frames."),marauder:at([["browV",.035,30],["cornerLow",.05,30]],"heavy","grille","vented","split","box",["bolts"],{seg:10},"Faceted raider helmet with an aggressive V-brow."),templar:at(["browBridge",["chinPeak",.035,14],"taper"],"flat","square","layered","ridge","none",["bolts"],{},"Crusader helmet; bridge, chin and blinders divide the visor.")},Id=Object.fromEntries(Object.entries(Cd).map(([n,e])=>[n,K_(e.o)])),Ld=Object.fromEntries(Object.entries(Cd).map(([n,e])=>[n,e.desc]));var Hl=new Map;function oi(n){return e=>{if(e<=n[0][1])return n[0][0];for(let t=0;t<n.length-1;t++){let[i,s]=n[t],[r,a]=n[t+1];if(e>=s&&e<=a)return i+(r-i)*((e-s)/(a-s||1))}return n[n.length-1][0]}}function j_(n,e){let t=[];for(let i=0;i<n.length;i++){let[s,r]=n[i],[a,o]=n[(i+1)%n.length],l=Math.max(1,Math.ceil(Math.hypot(a-s,o-r)/e));for(let c=0;c<l;c++)t.push([s+(a-s)*c/l,r+(o-r)*c/l])}return t}function Q_(n){let e=0;for(let t=0;t<n.length;t++){let[i,s]=n[t],[r,a]=n[(t+1)%n.length];e+=i*a-r*s}return e/2}function ev(n,e){let t=n.length,i=[];for(let s=0;s<t;s++){let r=n[(s-1+t)%t],a=n[s],o=n[(s+1)%t],l=a[0]-r[0],c=a[1]-r[1],h=o[0]-a[0],d=o[1]-a[1],u=Math.hypot(l,c)||1,p=Math.hypot(h,d)||1,y=[-c/u,l/u],_=[-d/p,h/p],g=y[0]+_[0],m=y[1]+_[1],b=Math.hypot(g,m)||1;g/=b,m/=b;let v=Math.max(.35,g*y[0]+m*y[1]);i.push([a[0]+g*e/v,a[1]+m*e/v])}return i}function kd(n,e,t,i,s){let r=(a,o)=>{let l=1-(a+o)/i,c=a/i,h=o/i;return[n[0]*l+e[0]*c+t[0]*h,n[1]*l+e[1]*c+t[1]*h]};for(let a=0;a<i;a++)for(let o=0;o<i-a;o++)s(r(a,o),r(a+1,o),r(a,o+1)),a+o<i-1&&s(r(a+1,o),r(a+1,o+1),r(a,o+1))}function Dd(n,e,t){let i=n.map(([r,a])=>new he(r,a)),s=Ji.triangulateShape(i,[]);for(let[r,a,o]of s){let l=n[r],c=n[a],h=n[o],d=Math.max(Math.hypot(l[0]-c[0],l[1]-c[1]),Math.hypot(c[0]-h[0],c[1]-h[1]),Math.hypot(h[0]-l[0],h[1]-l[1])),u=Math.max(1,Math.min(24,Math.ceil(d/e)));(c[0]-l[0])*(h[1]-l[1])-(c[1]-l[1])*(h[0]-l[0])>0?kd(l,c,h,u,t):kd(l,h,c,u,t)}}function tv(n,e,t,i){let s=n.slice();Q_(s)<0&&s.reverse(),s=j_(s,i);let r=t>0?ev(s,t):s,a=Math.max(0,e-t),o=[],l=[],c=(d,u,p,y)=>{o.push(...d,...u,...p),l.push(y,y,y)};Dd(r,i,(d,u,p)=>c([d[0],d[1],e],[u[0],u[1],e],[p[0],p[1],e],0)),Dd(s,i,(d,u,p)=>c([d[0],d[1],0],[p[0],p[1],0],[u[0],u[1],0],1));let h=s.length;for(let d=0;d<h;d++){let u=(d+1)%h,p=[s[d][0],s[d][1],0],y=[s[u][0],s[u][1],0],_=[s[d][0],s[d][1],a],g=[s[u][0],s[u][1],a];if(c(p,y,g,2),c(p,g,_,2),t>0){let m=[r[d][0],r[d][1],e],b=[r[u][0],r[u][1],e];c(_,g,b,2),c(_,b,m,2)}}return{pos:new Float32Array(o),kind:new Uint8Array(l)}}function nv(n,e){var b,v,M;let t=e.key&&`${e.key}|${n.join(";")}|${e.d}|${e.depth}|${e.bevel}|${e.phi0}`;if(t&&Hl.has(t))return Hl.get(t);let i=(b=e.depth)!=null?b:.012,s=(v=e.bevel)!=null?v:.004,{pos:r,kind:a}=tv(n,i,s,(M=e.maxEdge)!=null?M:.012),o=e.r,l=e.d||0,c=e.phi0||0,h=e.lift,d=new Float32Array(r.length),u=(R,A,P,z,S)=>{let w=Math.max(.02,o(A)),N=w+l+P+(h?h(R,A):0),q=c+R/w;e.axis==="z"?(z[S]=N*Math.sin(q),z[S+1]=N*Math.cos(q),z[S+2]=A):(z[S]=N*Math.sin(q),z[S+1]=A,z[S+2]=N*Math.cos(q))},p=r.slice(),y=[0,0,0],_=[0,0,0],g=.0015;for(let R=0;R<r.length;R+=3){let A=p[R],P=p[R+1],z=p[R+2];u(A,P,z,r,R);let S=a[R/3];if(S!==2){u(A+g,P,z,y,0),u(A,P+g,z,_,0);let w=y[0]-r[R],N=y[1]-r[R+1],q=y[2]-r[R+2],Q=_[0]-r[R],k=_[1]-r[R+1],D=_[2]-r[R+2],O=N*D-q*k,X=q*Q-w*D,$=w*k-N*Q,G=Math.hypot(O,X,$)||1,K=S===0?1:-1;d[R]=K*O/G,d[R+1]=K*X/G,d[R+2]=K*$/G}}for(let R=0;R<r.length;R+=9){if(a[R/3]!==2)continue;let A=r[R+3]-r[R],P=r[R+4]-r[R+1],z=r[R+5]-r[R+2],S=r[R+6]-r[R],w=r[R+7]-r[R+1],N=r[R+8]-r[R+2],q=P*N-z*w,Q=z*S-A*N,k=A*w-P*S,D=Math.hypot(q,Q,k)||1;q/=D,Q/=D,k/=D;for(let O=0;O<9;O+=3)d[R+O]=q,d[R+O+1]=Q,d[R+O+2]=k}let m=new Rt;return m.setAttribute("position",new xt(r,3)),m.setAttribute("normal",new xt(d,3)),m.setAttribute("uv",new xt(new Float32Array(r.length/3*2),2)),t&&Hl.set(t,m),m}function li(n,e,t){return new nt(nv(n,t),e)}function ht(n,e,t,i,s=.006){let[r,a,o,l]=Array.isArray(s)?s:[s,s,s,s];return[[n+l,e],[t-o,e],[t,e+o],[t,i-a],[t-a,i],[n+r,i],[n,i-r],[n,e+l]]}var Ti=Math.PI/180,iv=[[.112,-.165],[.136,-.115],[.149,-.045],[.153,.025],[.148,.085],[.128,.14],[.088,.178],[.035,.194],[0,.197]],ts=oi(iv),Mo=(n,e,t,i=8)=>Array.from({length:i+1},(s,r)=>{let a=n+(e-n)*r/i;return[Math.max(.004,ts(a)+t),a]}),Vr=n=>n.map(([e,t])=>[-e,t]).reverse();function sv(n,e,t,i){var z,S,w,N,q,Q,k;let s=f(n,me(null),0,0,-.005,0,0,0,[t.sx||1,t.sy||1,(t.sz||1)*1.1]),r=(D,O,X={})=>f(s,li(D,O,{r:ts,key:`${i}:${X.k||""}`,depth:.014,bevel:.0045,maxEdge:.024,...X})),a=(z=t.vt)!=null?z:.068,o=(S=t.vb)!=null?S:-.032,l=((w=t.vw)!=null?w:56)*Ti*.152,c=(N=t.cornerW)!=null?N:.03,h=(q=t.cornerH)!=null?q:.03;if(f(s,rt(Mo(-.16,.19,-.022,12),e.dark,28)),f(s,Le(.1,.018,e.dark,Math.PI*2,8,24),0,-.168,-.005,Math.PI/2),t.bubble){let D=Array.from({length:9},(O,X)=>{let $=X/8,G=o-.09+(a+.03-o+.09)*$;return[ts(G)+.006+Math.sin($*Math.PI)*.028,G]});f(s,le(D,.012,-(l/.152+6*Ti),2*(l/.152+6*Ti),e.visor,40))}else f(s,le(Mo(o-.03,a+.03,-.016),.008,-(l/.15+8*Ti),2*(l/.15+8*Ti),e.visor,40));let d=l/.15+4*Ti;f(s,le(Mo(a+.004,.197,-.007),.02,0,Math.PI*2,e.primary,48)),f(s,le(Mo(-.165,a+.006,-.007),.02,d,Math.PI*2-2*d,e.primary,48));let p=(t.browEdge||[[1,0],[0,0]]).map(([D,O])=>[-l*D,a+O]),y=[...p,...Vr(p).slice(1)],_=l+.03,g=a+((Q=t.browH)!=null?Q:.05),m=[[-_,a-.018],...y.map(([D,O])=>[D,O]),[_,a-.018],[_+.012,a+.028],[l*.55,g],[-l*.55,g],[-_-.012,a+.028]],b=t.peak||0;r(m,e.primary,{k:"brow",depth:.02,lift:b?(D,O)=>b*Math.max(0,Math.min(1,(g-O)/(g-a+.02)))**1.4:null}),r([[-l*.5,g+.004],[l*.5,g+.004],[l*.46,g+.009],[-l*.46,g+.009]],e.dark,{k:"browseam",depth:.004,bevel:.0015,d:.008});let v=t.stripe?e.secondary:e.primary,M=(k=t.ridgeW)!=null?k:.03;r([[-M,g+.016],[M,g+.016],[M*.8,.186],[-M*.8,.186]],v,{k:"ridgeF"+M,depth:.016}),r([[-M,.02],[M,.02],[M*.8,.186],[-M*.8,.186]],v,{k:"ridgeB"+M,depth:.016,phi0:Math.PI});for(let D of[1,-1]){let O=[[0,g+.012],[.11,g+.012],[.14,.11],[.12,.165],[0,.17]];if(r(D>0?O:Vr(O),e.primary,{k:"crownS"+D,depth:.014,phi0:D*(M/.14+7*Ti)}),t.ribs)for(let X=0;X<3;X++)r([[.012+X*.03,g+.02],[.03+X*.03,g+.02],[.045+X*.03,.16],[.027+X*.03,.16]].map(([$,G])=>[$*D,G]),e.secondary,{k:`rib${D}${X}`,depth:.006,d:.013,phi0:D*(M/.14+7*Ti),bevel:.002})}t.darkTop&&r([[-.1,.13],[.1,.13],[.07,.19],[-.07,.19]],e.dark,{k:"darkTop",depth:.022,d:.004});for(let D of[1,-1]){let O=[[l+.004,a-.02],[l+.004,o+h],[l-c,o-.004],[l-c,o-.03],[l+.06,-.145],[l+.15,-.12],[l+.19,-.06],[l+.19,a-.02]];if(r(D>0?O:Vr(O),e.primary,{k:"cheek"+D+l+c+h,depth:.022}),t.layered){let X=[[l+.03,a-.03],[l+.03,o-.01],[l+.07,-.11],[l+.13,-.1],[l+.13,a-.03]];r(D>0?X:Vr(X),e.secondary,{k:"cheekL"+D+l,depth:.012,d:.02})}if(t.vents!==!1){let X=l+.045,$=o-.045;r([[X,$],[X+.06,$],[X+.06,$+.032],[X,$+.032]].map(([G,K])=>[G*D,K]),e.dark,{k:"vent"+D+l,depth:.006,d:.016,bevel:.002});for(let G=0;G<3;G++)r([[X+.006,$+.005+G*.009],[X+.054,$+.005+G*.009],[X+.054,$+.009+G*.009],[X+.006,$+.009+G*.009]].map(([K,ne])=>[K*D,ne]),e.metal,{k:`slat${D}${G}${l}`,depth:.006,d:.02,bevel:.0015})}}let R=t.chinEdge||[[1,0],[0,0]],A=R.map(([D,O])=>[-(l-c)*D,o+O]),P=[...A,...Vr(A).slice(1),[l-c,o-.03],[.05,-.168],[-.05,-.168],[-(l-c),o-.03]];r(P,e.primary,{k:"chin"+l+c+JSON.stringify(R),depth:.024,lift:t.chinOut?(D,O)=>t.chinOut*Math.max(0,(-.06-O)/.1):null}),r([[-.03,-.11],[.03,-.11],[.026,-.075],[-.026,-.075]],e.dark,{k:"mouth",depth:.006,d:.024,bevel:.002});for(let D=0;D<3;D++)r([[-.022,-.104+D*.01],[.022,-.104+D*.01],[.022,-.1+D*.01],[-.022,-.1+D*.01]],e.metal,{k:"mslat"+D,depth:.006,d:.028,bevel:.0015});if(r([[-.11,-.13],[.11,-.13],[.13,-.02],[.1,.06],[-.1,.06],[-.13,-.02]],e.primary,{k:"rear",depth:.02,phi0:Math.PI}),r([[-.035,-.04],[.035,-.04],[.035,-.02],[-.035,-.02]],e.dark,{k:"rearslot",depth:.006,d:.02,phi0:Math.PI,bevel:.002}),t.ears!==!1)for(let D of[1,-1]){let O=f(s,me(null),D*(ts(-.02)+.02),-.02,-.01,0,0,D*Math.PI/2);f(O,oe(.042,.047,.02,e.primary,32),0,0,0),f(O,Le(.037,.006,e.primary,Math.PI*2,8,32),0,.011,0,Math.PI/2),f(O,oe(.03,.03,.004,e.dark,28),0,.0115,0),f(O,oe(.02,.022,.008,t.earMetal?e.metal:e.secondary,24),0,.016,0),f(O,oe(.008,.008,.004,e.dark,12),0,.0215,0)}if(t.lamp&&f(s,C(.04,.008,.01,.003,e.accentWhite),0,g-.012,ts(g-.012)+.02,-.4),t.topBlock&&(f(s,C(.075,.045,.15,.012,e.dark),0,.205,-.01),f(s,C(.08,.03,.04,.008,e.dark),0,.19,.09,.5)),t.sideBoxes)for(let D of[1,-1])f(s,C(.03,.06,.08,.01,e.secondary),D*(ts(-.05)+.022),-.05,.02,0,D*.1,0),f(s,C(.028,.045,.06,.01,e.secondary),D*(ts(.04)+.02),.04,-.04,0,D*.2,0)}var Ud={sentrymk:{vw:56,peak:.05,browEdge:[[1,0],[.3,0],[0,-.006]],cornerW:.035,cornerH:.035,desc:"Peaked assault helmet with vented cheeks and ear discs."},paragon:{vw:60,vt:.072,peak:.03,layered:!0,chinEdge:[[1,0],[.4,.008],[0,.008]],desc:"Wide sunk visor framed by layered cheek plates."},lighthouse:{vw:54,stripe:!0,ribs:!0,lamp:!0,earMetal:!0,browEdge:[[1,0],[.16,0],[.12,-.035],[0,-.035]],chinEdge:[[1,0],[.4,0],[0,.03]],cornerW:.04,cornerH:.045,desc:"Ribbed, striped helmet with a brow lamp and nose bridge."},seal:{vw:68,vt:.08,vb:-.02,bubble:!0,vents:!1,cornerW:0,cornerH:0,ears:!0,desc:"Vacuum-sealed helmet with a full-face visor dome."},breaker:{vw:46,vt:.046,vb:-.012,darkTop:!0,browEdge:[[1,0],[0,-.02]],chinEdge:[[1,0],[0,.02]],cornerW:.02,cornerH:.015,ears:!1,desc:"Close-combat helmet with a dark crown and pinched visor."},overwatch:{vw:58,peak:.06,darkTop:!0,topBlock:!0,cornerW:.035,cornerH:.035,desc:"Peaked, dark-crowned helmet carrying a top module."},strider:{vw:56,sz:1.05,peak:.055,stripe:!0,lamp:!0,ridgeW:.042,chinEdge:[[1,0],[.5,.012],[0,.012]],ears:!1,desc:"Swept helmet with a broad stripe, forward peak and brow light."},bulb:{vw:74,vt:.09,vb:-.03,sx:1.04,bubble:!0,vents:!1,sideBoxes:!0,cornerW:0,cornerH:0,ears:!1,darkTop:!0,desc:"Pressurized pilot helmet with a bulbous visor and side modules."},trooper:{vw:58,sy:1.02,lamp:!0,earMetal:!0,browEdge:[[1,0],[.5,-.006],[0,-.006]],cornerW:.04,cornerH:.04,desc:"Rounded drop-trooper helmet with steel ear discs."},riptide:{vw:54,sz:1.05,peak:.065,stripe:!0,ridgeW:.05,ears:!1,cornerW:.04,cornerH:.04,desc:"Peaked helmet with a wide accent stripe."}},Nd=Object.fromEntries(Object.entries(Ud).map(([n,e])=>[n,(t,i)=>sv(t,i,e,n)])),Od=Object.fromEntries(Object.entries(Ud).map(([n,e])=>[n,e.desc]));var wo=Math.PI/180,rv=[[.125,-.09],[.13,-.02],[.118,.08],[.122,.16],[.138,.26],[.15,.34],[.148,.4],[.13,.45],[.09,.49],[.055,.51]],av=oi(rv),er=n=>n.map(([e,t])=>[-e,t]).reverse();function ov(n,e,t,i,s,r=.008){return f(n,te(e,t,i,r),s,0,0,0,-Math.PI/2,0)}function lv(n,e,t,i){var c,h;let s=t.k||1,r=f(n,me(null),0,0,0,0,0,0,[1.32*s,1,.86*s]),a=(d,u,p={})=>f(r,li(d,u,{r:av,key:`${i}:${p.k||""}`,depth:.02,bevel:.005,maxEdge:.034,d:.008,...p}));f(r,le([[.128,0],[.122,.12],[.14,.26],[.152,.34],[.15,.4],[.132,.45],[.095,.49]].map(([d,u])=>[d+.004,u]),.02,0,Math.PI*2,e.dark,40));let o=t.front||"flat";if(o==="flat"&&a([[-.15,.2],[.15,.2],[.17,.26],[.165,.43],[.09,.455],[.05,.425],[-.05,.425],[-.09,.455],[-.165,.43],[-.17,.26]],e.primary,{k:"front",depth:.03}),o==="v"&&a([[-.17,.455],[-.085,.455],[0,.31],[.085,.455],[.17,.455],[.16,.25],[.06,.13],[-.06,.13],[-.16,.25]],e.primary,{k:"frontV",depth:.034}),o==="split")for(let d of[1,-1]){let u=[[.008,.25],[.15,.24],[.17,.3],[.165,.43],[.09,.455],[.05,.425],[.008,.425]];a(d>0?u:er(u),e.primary,{k:"pec"+d,depth:.032})}if(o==="chunky")for(let d of[1,-1]){let u=[[.006,.33],[.12,.32],[.17,.37],[.15,.45],[.06,.455],[.006,.42]],p=[[.006,.2],[.11,.2],[.16,.24],[.16,.31],[.12,.315],[.006,.32]];a(d>0?u:er(u),e.primary,{k:"chA"+d,depth:.04}),a(d>0?p:er(p),e.primary,{k:"chB"+d,depth:.036})}if(t.pecs)for(let d of[1,-1]){let u=[[.03,.33],[.13,.33],[.145,.4],[.03,.41]];a(d>0?u:er(u),e.secondary,{k:"pecL"+d,depth:.012,d:.038})}t.centerPlate&&a([[-.05,.3],[.05,.3],[.06,.36],[.03,.39],[-.03,.39],[-.06,.36]],e.secondary,{k:"cplate",depth:.014,d:.04}),t.lowerPlate&&a([[-.06,.13],[.06,.13],[.07,.2],[.04,.23],[-.04,.23],[-.07,.2]],e.secondary,{k:"lplate",depth:.02,d:.034});let l=(c=t.abs)!=null?c:3;for(let d=0;d<l;d++){let u=.03+d*.05,p=.1-d*.004;a(ht(-p,u,p,u+.042,.01),d%2?e.secondary:e.primary,{k:"abs"+d+p,depth:.018,d:.006})}t.absTab&&a([[-.035,0],[.035,0],[.035,.12],[-.035,.12]],e.primary,{k:"abtab",depth:.022,d:.02});for(let d of[1,-1])a(ht(-.05,.12,.05,.3,.012),e.primary,{k:"side",depth:.02,phi0:d*Math.PI/2});if(a([[-.14,.17],[.14,.17],[.16,.3],[.15,.44],[.06,.47],[-.06,.47],[-.15,.44],[-.16,.3]],e.primary,{k:"back",depth:.028,phi0:Math.PI}),a(ht(-.07,.3,.07,.4,.012),e.primary,{k:"backplate",depth:.016,d:.034,phi0:Math.PI}),a(ht(-.035,.37,.035,.385,.003),e.dark,{k:"backslot",depth:.004,d:.05,phi0:Math.PI,bevel:.0015}),t.yokes){let d=(h=t.yokeH)!=null?h:.07;for(let u of[1,-1]){let p=[[.15,.4],[.12,.47+d*.4],[.06,.47+d],[-.1,.47+d],[-.16,.44],[-.16,.38],[.15,.34]];if(ov(r,p,.075,e.primary,u*.125),t.yokeSlots!==!1)for(let y of[0,-.07])f(r,C(.04,.008,.035,.003,e.dark),u*.125,.47+d+.003,y);f(r,C(.05,.02,.008,.003,e.dark),u*.125,.43,.165)}}if(t.vents)for(let d of[1,-1]){let u=[[.105,.26],[.16,.27],[.16,.33],[.105,.32]];a(d>0?u:er(u),e.dark,{k:"vent"+d,depth:.006,d:.036,bevel:.002});for(let p=0;p<3;p++){let y=[[.11,.268+p*.016],[.155,.278+p*.016],[.155,.284+p*.016],[.11,.274+p*.016]];a(d>0?y:er(y),e.metal,{k:`vsl${d}${p}`,depth:.006,d:.04,bevel:.0015})}}if(t.lights)for(let d of[1,-1])a(ht(-.012,.18,.012,.24,.004),e.dark,{k:"lighth",depth:.012,d:.024,phi0:d*1.15}),a(ht(-.005,.19,.005,.23,.002),e.accentWhite,{k:"light",depth:.006,d:.034,phi0:d*1.15,bevel:.0015});if(t.chestLight&&a(ht(-.02,.165,.02,.174,.003),e.accentWhite,{k:"clight",depth:.006,d:.05,bevel:.0015}),t.strap){a([[-.018,.12],[.018,.12],[.018,.46],[-.018,.46]],e.dark,{k:"strap",depth:.008,d:.04,bevel:.002});for(let d of[.18,.27,.36,.43])a(ht(-.028,d,.028,d+.022,.004),e.metal,{k:"buckle",depth:.008,d:.046,bevel:.002});for(let d of[1,-1])a([[.075,.25],[.088,.25],[.088,.46],[.075,.46]].map(([u,p])=>[u*d,p]),e.dark,{k:"pstrap"+d,depth:.006,d:.04,bevel:.002})}if(t.sling){a([[-.16,.2],[-.1,.2],[.17,.43],[.12,.47]],e.primary,{k:"sling",depth:.018,d:.04});for(let d=0;d<3;d++){let u=.22+d*.25,p=-.13+u*.28,y=.21+u*.24;a(ht(p-.014,y-.012,p+.014,y+.012,.004),e.dark,{k:"slingb"+d,depth:.006,d:.058,bevel:.002})}}if(t.module){a(ht(-.08,.1,.08,.16,.01),e.dark,{k:"module",depth:.03,d:.02});for(let d=0;d<4;d++)a(ht(-.066+d*.036,.115,-.04+d*.036,.145,.004),e.metal,{k:"modk"+d,depth:.008,d:.05,bevel:.002})}if(t.dots)for(let[d,u]of[[-.015,.36],[.015,.36],[0,.335]])a(ht(d-.005,u-.005,d+.005,u+.005,.002),e.dark,{k:"dot",depth:.004,d:.054,bevel:.0015});if(t.clips)for(let d of[1,-1])a(ht(-.016,.22,.016,.36,.005),e.dark,{k:"clipS",depth:.012,d:.03,phi0:d*1.25}),a(ht(-.02,.29,.02,.32,.005),e.metal,{k:"clipB",depth:.012,d:.04,phi0:d*1.25});n.userData.emblem=t.emblem||[-.09*1.32*s,.37,.15*s,-.38]}var cv={bastionplate:{front:"flat",yokes:!0,vents:!0,lowerPlate:!0,abs:2,k:1.03},rockslide:{front:"chunky",abs:3,absTab:!0,k:1.06,emblem:[-.1,.39,.165,-.38]},carrier:{front:"flat",yokes:!0,yokeH:.05,strap:!0,abs:2},sensorrig:{front:"split",yokes:!0,module:!0,abs:1,pecs:!0},wedge:{front:"v",yokes:!0,yokeH:.09,lights:!0,chestLight:!0,abs:1,emblem:[-.12,.41,.14,-.45]},desertcarrier:{front:"flat",pecs:!0,centerPlate:!0,dots:!0,clips:!0,abs:2,k:1.03},bracerplate:{front:"split",yokes:!0,yokeH:.04,yokeSlots:!1,vents:!0,abs:3,k:1.03},shadowplate:{front:"flat",sling:!0,centerPlate:!0,abs:2,k:1.02}},Fd=Object.fromEntries(Object.entries(cv).map(([n,e])=>[n,(t,i)=>lv(t,i,e,n)])),Bd=[[.118,-.1],[.124,-.04],[.116,.02],[.094,.07],[.058,.1],[0,.112]],hv=oi(Bd);function Ai(n,e,t,i,s,r,a,o,l,c=0,h=0,d=0){return f(n,te([[-i/2+s,-t/2],[i/2-s,-t/2],[i/2,-t/2+s],[i/2,t/2-s],[i/2-s,t/2],[-i/2+s,t/2],[-i/2,t/2-s],[-i/2,-t/2+s]],e,r,Math.min(.008,s*.6)),a,o,l,c,-Math.PI/2+h,d)}function dv(n,e,t,i){let s=f(n,me(null),.07,.035,0,0,0,-.3,t.scale||1.15),r=(a,o,l={})=>f(s,li(a,o,{r:hv,key:`pad:${i}:${l.k||""}`,depth:.018,bevel:.005,maxEdge:.026,phi0:Math.PI/2,d:.004,...l}));t.dome!==!1&&f(s,rt(Bd,e.primary,32,0,Math.PI),0,0,0,0,0,0,[1,1,1.08]),t.build(s,e,r)}var uv={ribbed:{build(n,e,t){t([[-.12,-.09],[.12,-.09],[.13,.02],[.08,.075],[-.08,.075],[-.13,.02]],e.primary,{k:"face",depth:.026}),t([[-.07,.07],[.07,.07],[.05,.11],[-.05,.11]],e.primary,{k:"cap",depth:.02,d:.01});for(let i of[-.01,-.04])t(ht(-.045,i,.045,i+.014,.004),e.dark,{k:"slot"+i,depth:.006,d:.028,bevel:.002});t(ht(-.03,-.085,.03,-.07,.003),e.dark,{k:"lslot",depth:.006,d:.028,bevel:.002})}},tiered:{build(n,e,t){t([[-.13,-.095],[.13,-.095],[.13,0],[.1,.05],[-.1,.05],[-.13,0]],e.primary,{k:"face",depth:.022}),t([[-.08,.05],[.08,.05],[.06,.085],[-.06,.085]],e.primary,{k:"t1",depth:.022,d:.012}),t([[-.05,.08],[.05,.08],[.035,.105],[-.035,.105]],e.primary,{k:"t2",depth:.022,d:.022}),t(ht(-.04,-.075,.04,-.062,.003),e.dark,{k:"slot",depth:.006,d:.024,bevel:.002})}},inset:{build(n,e,t){t([[-.14,-.1],[.14,-.1],[.15,.03],[.1,.08],[-.1,.08],[-.15,.03]],e.primary,{k:"face",depth:.03}),t(ht(-.07,-.06,.07,.04,.012),e.primary,{k:"frame",depth:.012,d:.032}),t(ht(-.05,-.045,.05,.025,.008),e.secondary,{k:"panel",depth:.008,d:.03})}},device:{build(n,e,t){t([[-.12,-.09],[.12,-.09],[.13,.02],[.08,.075],[-.08,.075],[-.13,.02]],e.primary,{k:"face",depth:.026}),Ai(n,.04,.12,.08,.01,e.dark,.16,-.01,0),f(n,C(.006,.012,.03,.002,e.accentWhite),.182,.035,0),f(n,C(.006,.006,.05,.002,e.metal),.182,-.05,0);for(let i of[0,-.03])t(ht(.06,i,.11,i+.012,.004),e.dark,{k:"dslot"+i,depth:.006,d:.028,bevel:.002})}},beacon:{build(n,e,t){t([[-.13,-.1],[.13,-.1],[.14,.03],[.09,.08],[-.09,.08],[-.14,.03]],e.primary,{k:"face",depth:.03}),t([[-.05,.075],[.05,.075],[.04,.11],[-.04,.11]],e.primary,{k:"cap",depth:.02,d:.012}),t(ht(-.06,-.01,-.01,.05,.008),e.dark,{k:"window",depth:.006,d:.03,bevel:.002}),t(ht(.07,-.09,.1,-.08,.002),e.accentWhite,{k:"lamp",depth:.006,d:.03,bevel:.0015}),t(ht(-.06,-.09,.05,-.08,.002),e.dark,{k:"lslot",depth:.006,d:.03,bevel:.0015})}},peaked:{build(n,e,t){t([[-.13,-.1],[.13,-.1],[.13,-.02],[.03,.06],[-.03,.06],[-.13,-.02]],e.primary,{k:"skirt",depth:.024}),t([[-.045,-.06],[.045,-.06],[.03,.105],[-.03,.105]],e.primary,{k:"spine",depth:.05,d:.006,lift:(i,s)=>Math.max(0,s)*.35});for(let[i,s]of[[-.018,0],[.018,0],[-.018,.025],[.018,.025]])t(ht(i-.006,s-.006,i+.006,s+.006,.002),e.dark,{k:"dot",depth:.004,d:.058,bevel:.0015,lift:(r,a)=>Math.max(0,a)*.35});t(ht(-.04,-.09,.04,-.07,.004),e.dark,{k:"vent",depth:.006,d:.026,bevel:.002});for(let i=0;i<3;i++)t(ht(-.034,-.087+i*.006,.034,-.084+i*.006,.001),e.metal,{k:"vs"+i,depth:.004,d:.03,bevel:.001})}},antenna:{dome:!1,build(n,e,t){f(n,le([[.13,-.1],[.136,-.03],[.12,.04],[.07,.09],[0,.1]],.024,-10*wo,200*wo,e.primary,7),0,0,0,0,0,0,[1,1,1.1]),Ai(n,.03,.08,.05,.008,e.metal,.135,-.02,0),f(n,C(.008,.06,.028,.003,e.dark),.152,-.02,0);for(let i of[-.055,.055])Ai(n,.03,.03,.03,.006,e.dark,.02,.105,i),f(n,oe(.005,.004,.16,e.metal,8),.02,.2,i,i*2.2,0,0);Ai(n,.05,.02,.1,.006,e.primary,.08,-.095,0)}},handle:{build(n,e,t){t([[-.13,-.1],[.13,-.1],[.13,-.03],[-.13,-.03]],e.primary,{k:"band",depth:.026});for(let i of[-.06,.06])t([[i-.032,-.02],[i+.032,-.02],[i+.04,.02],[i+.02,.05],[i-.02,.05],[i-.04,.02]],e.dark,{k:"hex"+i,depth:.012,d:.012});f(n,Le(.03,.008,e.dark,Math.PI,6,16),0,.12,0,0,Math.PI/2,0);for(let i of[-.03,.03])f(n,C(.02,.02,.016,.004,e.dark),0,.112,i)}},crimsonfacet:{dome:!1,build(n,e,t){f(n,le([[.13,-.1],[.136,-.03],[.112,.04],[.06,.09],[0,.1]],.024,-10*wo,200*wo,e.primary,6),0,0,0,0,0,0,[1,1,1.1]),Ai(n,.1,.03,.09,.008,e.metal,0,.1,0),Ai(n,.03,.08,.05,.008,e.primary,.13,0,0),Ai(n,.012,.03,.03,.004,e.metal,.148,-.02,0),Ai(n,.04,.03,.12,.008,e.metal,.09,-.09,0)}}},zd=Object.fromEntries(Object.entries(uv).map(([n,e])=>[n,(t,i)=>dv(t,i,e,n)]));var j=Math.PI/180,Ao=1.32,Ro=.86,nr=[[.125,-.09],[.13,-.02],[.118,.08],[.122,.16],[.138,.26],[.15,.34],[.148,.4],[.13,.45],[.09,.49],[.055,.51]],ir=[[.055,-.44],[.062,-.39],[.074,-.28],[.084,-.15],[.088,-.06],[.08,0],[.06,.03]],Hd=[[.038,-.43],[.042,-.37],[.058,-.24],[.066,-.14],[.06,-.05],[.052,0]],fv=[[.044,-.29],[.05,-.23],[.058,-.13],[.062,-.06],[.062,0]],pv=[[.034,-.26],[.038,-.22],[.05,-.12],[.052,-.05],[.046,0]];function mv(n,e){if(e<=n[0][1])return n[0][0];for(let t=0;t<n.length-1;t++){let[i,s]=n[t],[r,a]=n[t+1];if(e>=s&&e<=a)return i+(r-i)*((e-s)/(a-s||1))}return n[n.length-1][0]}function It(n,e,t,i,s=5){let r=[];for(let a=0;a<=s;a++){let o=e+(t-e)*a/s;r.push([mv(n,o)+i,o])}return r}function Vd(n){let e=me(null),t={root:e,fingers:{},thumbs:{}},i=t.pelvis=me(e,0,1,0),s=[1.25,1,.92];f(i,rt([[.1,-.12],[.135,-.06],[.14,0],[.13,.07]],n.suit,22),0,0,0,0,0,0,s),f(i,le([[.143,0],[.146,.055]],.018,0,Math.PI*2,n.secondary,30),0,0,0,0,0,0,s),f(i,C(.07,.045,.02,.008,n.metal),0,.028,.133),f(i,C(.04,.02,.01,.004,n.dark),0,.028,.145),f(i,le([[.06,-.13],[.11,-.085],[.14,-.025],[.146,0]],.016,-28*j,56*j,n.primary,24),0,0,.004,0,0,0,[1.25,1,.95]),f(i,le([[.12,-.12],[.142,-.05],[.146,0]],.016,125*j,110*j,n.primary,24),0,0,0,0,0,0,[1.25,1,.95]);for(let c of[1,-1])f(i,le([[.158,-.15],[.162,-.07],[.156,-.005]],.014,(c>0?62:-118)*j,56*j,n.secondary,24),0,0,0,0,0,0,s),Wt(i,n.metal,[[c*.2,-.03,0,0,0,Math.PI/2]]);for(let c of[1,-1]){let h=c>0?"L":"R",d=me(i,c*.095,-.05,0,-.02,0,c*.025);f(d,rt(ir,n.suit),0,0,0,0,0,0,[1,1,1.05]),f(d,le([[.07,-.38],[.089,-.27],[.1,-.15],[.103,-.06]],.017,-80*j,150*j,n.primary),0,0,0,0,0,0,[1,1,1.08]),f(d,le([[.08,-.3],[.095,-.18],[.098,-.08]],.013,(c>0?55:-125)*j,70*j,n.secondary),0,0,0),f(d,le(It(ir,-.3,-.29,.016,1),.006,-70*j,140*j,n.dark),0,0,0,0,0,0,[1,1,1.08]);let u=me(d,0,-.43,0,.05);f(u,Se(.055,n.suit,14,10),0,0,0),f(u,rt(Hd,n.suit),0,0,0),f(u,le([[.054,-.38],[.065,-.3],[.079,-.2],[.083,-.12],[.075,-.05]],.017,-112*j,220*j,n.primary),0,0,0),f(u,le([[.064,-.26],[.072,-.16],[.066,-.08]],.012,140*j,80*j,n.secondary),0,0,0),f(u,C(.012,.16,.012,.004,n.secondary),0,-.2,.08,.05),t["knee"+h]=me(u);let p=me(u,0,-.43,0,-.03);t["hipJ"+h]=d,t["kneeJ"+h]=u,t["ankleJ"+h]=p,f(p,Le(.044,.012,n.dark,Math.PI*2,6,18),0,.01,0,Math.PI/2),f(p,te([[-.065,.05],[-.07,-.02],[-.06,-.068],[.16,-.068],[.19,-.05],[.185,-.025],[.11,0],[.06,.03],[.05,.075],[-.055,.085]],.1,n.primary,.012),0,0,0,0,-Math.PI/2,0),f(p,C(.108,.024,.275,.008,n.dark),0,-.074,.06),f(p,C(.098,.03,.075,.012,n.secondary),0,-.045,.145,.22),f(p,C(.104,.014,.1,.005,n.dark),0,-.02,.07,.35);for(let y of[1,-1])f(p,oe(.02,.02,.012,n.metal,10),y*.055,0,-.005,0,0,Math.PI/2);t["hip"+h]=d,c<0&&(t.utility=me(d))}let r=t.torso=me(i,0,.06,0);f(r,rt(nr,n.suit,26),0,0,0,0,0,0,[Ao,1,Ro]),t.chest=me(r);let a=t.neck=me(r,0,.47,.005);f(a,rt([[.058,0],[.054,.08],[.05,.14]],n.suit,14)),f(a,Le(.056,.01,n.dark,Math.PI*2,6,18),0,.03,0,Math.PI/2);let o=t.head=me(a,0,.18,.012);f(o,Se(.1,n.suit,14,10),0,-.01,0),t.helmet=me(o);for(let c of[1,-1]){let h=c>0?"L":"R",d=me(r,c*.215,.44,-.01,0,0,c*.1);f(d,Se(.074,n.suit,16,12),0,0,0,0,0,0,[1,.95,1.05]),t["shoulder"+h]=me(d,0,0,0,0,0,c*-.02),c<0&&(t["shoulder"+h].scale.x=-1),f(d,rt(fv,n.suit),0,0,0),f(d,le([[.056,-.24],[.066,-.15],[.072,-.08],[.071,-.04]],.015,c*90*j-95*j,190*j,n.primary),0,0,0);let u=me(d,0,-.29,0,-.22,0,c*-.04);f(u,Se(.046,n.suit,12,10),0,0,0),f(u,Se(.042,n.secondary,12,8,0,Math.PI*2,0,Math.PI/2),0,.005,-.03,-Math.PI/2,0,0,[1,.7,1.15]),f(u,rt(pv,n.suit),0,0,0),t["wrist"+h]=me(u),c<0&&(t["wrist"+h].scale.x=-1);let p=me(u,0,-.262,.005,.06);Object.assign(t,{["_h"+h]:gv(p,n,c,!0)}),t.fingers[h]=t["_h"+h].fingers,t.thumbs[h]=t["_h"+h].thumb,t["hand"+h]=p,t["elbow"+h]=u,t["arm"+h]=d}let l=[];return e.traverse(c=>{c.isGroup&&l.push(c)}),l.forEach(c=>Ei(c,!1)),{root:e,rig:t}}function gv(n,e,t,i=!1){f(n,C(.032,.085,.082,.013,e.dark),0,-.04,0),f(n,C(.012,.058,.068,.005,e.primary),t*.018,-.035,0);let s=[];for(let a=0;a<4;a++){let o=.03-a*.02,l=me(n,t*.002,-.082,o,0,0,-t*(i?1.45:.25+a*.05));f(l,Fn(.0095,.024,e.dark),0,-.02,0),f(l,C(.008,.018,.014,.003,e.primary),t*.009,-.02,0);let c=me(l,0,-.042,0,0,0,-t*(i?1.5:.6));f(c,Fn(.0085,.02,e.dark),0,-.017,0),s.push({f:l,f2:c})}let r=me(n,-t*.006,-.03,.042,i?.9:.55,0,-t*(i?.9:.35));return f(r,Fn(.011,.026,e.dark),0,-.024,0),{fingers:s,thumb:r}}var zn=[[.085,-.13],[.115,-.09],[.128,-.03],[.133,.03],[.127,.09],[.105,.145],[.065,.175],[0,.186]],Ri=1.12,pn=(n,e,t=Ri,i=1)=>f(n,e,0,0,-.005,0,0,0,[i,1,t]);function ns(n,e,t=2.1,i=1.27,s=.55,r=.012,a=[1.04,1,1.2],o=-.004){f(n,Se(.128,e.visor,28,10,Math.PI/2-t/2,t,i,s),0,r,o,0,0,0,a)}function Gd(n,e,t){for(let i of[1,-1])f(n,te([[0,.045],[.07,.03],[.065,-.06],[0,-.075]],.02,t,.006),i*.105,-.05,.07,0,i*.95,0)}var Wd=[[.098,-.142],[.125,-.105],[.138,-.065],[.141,-.035]];function Eo(n,e,t=-.01){for(let i of[1,-1])f(n,oe(.04,.046,.03,e.secondary,18),i*.13,t,-.01,0,0,Math.PI/2),f(n,oe(.025,.025,.036,e.dark,14),i*.132,t,-.01,0,0,Math.PI/2)}var ql={vanguard(n,e){pn(n,rt(zn,e.primary,28)),ns(n,e),pn(n,le(It(zn,.07,.11,.008),.014,-72*j,144*j,e.primary,30)),pn(n,le(Wd,.02,-60*j,120*j,e.primary,24),1.14),Gd(n,e,e.primary);for(let t=0;t<3;t++)f(n,C(.05-t*.008,.006,.012,.002,e.dark),0,-.078-t*.015,.149-t*.004,-.4);f(n,C(.012,.075,.012,.004,e.secondary),0,-.088,.152,-.45),Eo(n,e),f(n,le([[.112,-.155],[.124,-.1],[.13,-.05]],.014,120*j,120*j,e.primary),0,0,-.005,0,0,0,[1,1,Ri]),pn(n,le(It(zn,.1,.178,.004),.008,-7*j,14*j,e.secondary,8))},rook(n,e){f(n,rt([[.092,-.135],[.125,-.08],[.137,0],[.132,.09],[.102,.152],[0,.182]],e.primary,8,Math.PI/8),0,0,-.005,0,0,0,[1,1,1.12]),f(n,C(.175,.055,.02,.008,e.dark),0,.022,.135),f(n,C(.155,.026,.02,.008,e.visor),0,.024,.142),f(n,te([[-.1,0],[.1,0],[.07,-.1],[0,-.12],[-.07,-.1]],.04,e.primary,.008),0,-.02,.122,.12);for(let i=0;i<3;i++)f(n,C(.004,.045,.01,.002,e.dark),(i-1)*.022,-.075,.145,.12);f(n,C(.03,.022,.3,.008,e.secondary),0,.172,-.025,.12);for(let i of[1,-1]){for(let s=0;s<3;s++)f(n,C(.01,.006,.05,.002,e.dark),i*.137,-.04-s*.016,.03);f(n,oe(.03,.03,.02,e.secondary,8),i*.138,.01,-.03,0,0,Math.PI/2)}f(n,oe(.005,.004,.24,e.metal,6),.15,.14,-.09,-.3)},nomad(n,e){pn(n,rt(zn,e.primary,28),1.1),pn(n,le(It(zn,-.07,.07,.006),.012,-56*j,112*j,e.dark,24),1.1);for(let t of[1,-1])f(n,oe(.033,.038,.035,e.secondary,20),t*.047,.018,.148,Math.PI/2),f(n,oe(.026,.026,.012,e.visor,20),t*.047,.018,.167,Math.PI/2),f(n,Le(.034,.004,e.metal,Math.PI*2,4,20),t*.047,.018,.166);pn(n,le([[.095,-.145],[.12,-.11],[.132,-.075],[.134,-.06]],.018,-45*j,90*j,e.primary),1.12);for(let t=0;t<4;t++)f(n,C(.006,.03,.01,.002,e.dark),(t-1.5)*.014,-.098,.142,-.35);f(n,te([[0,0],[.24,0],[.22,.035],[.02,.05]],.022,e.secondary,.006),0,.165,.09,.12,Math.PI/2),f(n,C(.035,.045,.11,.012,e.metal),-.145,.03,.04),f(n,oe(.011,.011,.04,e.visor,10),-.145,.03,.1,Math.PI/2),Eo(n,e,-.03)},kestrel(n,e){let t=[[.08,-.13],[.112,-.09],[.126,-.03],[.13,.03],[.122,.09],[.1,.14],[.06,.17],[0,.178]];f(n,rt(t,e.primary,28),0,0,-.02,0,0,0,[.98,1,1.22]),ns(n,e,1.7,1.33,.42,.012,[1,1,1.3],-.02),f(n,le(It(t,.048,.07,.016),.012,-66*j,132*j,e.secondary,28),0,0,-.02,0,0,0,[.98,1,1.22]),f(n,te([[-.085,.04],[.085,.04],[.045,-.06],[0,-.1],[-.045,-.06]],.07,e.primary,.01),0,-.06,.115,-.15),f(n,C(.05,.008,.01,.003,e.dark),0,-.07,.152,-.2);for(let i of[1,-1])f(n,te([[0,0],[.15,.05],[.19,.035],[.06,-.025]],.014,e.secondary,.004),i*.11,.075,-.13,0,Math.PI/2-i*.22,0),f(n,oe(.03,.034,.024,e.dark,14),i*.125,-.02,-.02,0,0,Math.PI/2)},bulwark(n,e){let t=[[.1,-.142],[.135,-.1],[.146,-.02],[.146,.06],[.132,.13],[.09,.17],[0,.182]];f(n,rt(t,e.primary,10,Math.PI/10),0,0,-.005,0,0,0,[1.05,1,1.1]),f(n,C(.2,.12,.05,.02,e.secondary),0,.01,.135),f(n,C(.13,.036,.02,.008,e.dark),0,.03,.158),f(n,C(.11,.022,.016,.006,e.visor),0,.03,.165),f(n,C(.17,.08,.06,.02,e.primary),0,-.09,.12,.25);for(let i of[1,-1])f(n,oe(.026,.03,.06,e.metal,14),i*.05,-.1,.158,Math.PI/2+.25),f(n,oe(.018,.018,.064,e.dark,10),i*.05,-.1,.16,Math.PI/2+.25),f(n,C(.03,.17,.2,.01,e.secondary),i*.152,-.01,-.01);f(n,le(It(t,.11,.18,.012),.016,0,Math.PI*2,e.secondary,10),0,0,-.005,0,Math.PI/10,0,[1.05,1,1.1]),Wt(n,e.metal,[[-.08,.06,.162],[.08,.06,.162],[-.08,-.04,.162],[.08,-.04,.162]],.007)},harrier(n,e){pn(n,rt(zn,e.primary,28)),ns(n,e,2.3,1.3,.5),pn(n,le(It(zn,.065,.11,.014),.02,-70*j,140*j,e.secondary,30)),f(n,te([[0,0],[.24,0],[.31,.085],[.08,.05]],.016,e.secondary,.005),0,.165,.12,0,Math.PI/2);for(let t of[1,-1])f(n,te([[0,.05],[.085,.035],[.075,-.07],[0,-.055]],.022,e.primary,.006),t*.095,-.06,.09,0,t*.62,0);f(n,te([[-.07,.02],[.07,.02],[.025,-.075],[-.025,-.075]],.06,e.primary,.01),0,-.07,.122,.15),f(n,C(.03,.006,.012,.002,e.dark),0,-.1,.152,.15),Eo(n,e)}};function mn(n,e,t,i,s,r,a=1){return f(n,le(t,i,s,r,e,30),0,0,0,0,0,0,[Ao*a,1,Ro*a])}function cn(n,e,t=1,i={}){let s=[[.146,.19],[.165,.27],[.177,.33],[.175,.39],[.158,.44],[.128,.478]];mn(n,e.primary,s,.024,-95*j,190*j,t),mn(n,e.dark,[[.167,.272],[.168,.278]],.004,-70*j,140*j,t),f(n,C(.012,.2,.014,.005,e.secondary),0,.34,.155*t,.05),mn(n,e.primary,[[.14,.18],[.155,.27],[.165,.35],[.16,.42],[.14,.46]],.022,95*j,170*j,t);for(let r=0;r<3;r++){let a=.04+r*.052;mn(n,e.secondary,It(nr,a,a+.044,.012,2),.012,-58*j,116*j)}for(let r of[1,-1])mn(n,e.secondary,It(nr,.11,.24,.01,3),.012,(r>0?62:-118)*j,56*j);f(n,Le(.068,.018,e.secondary,Math.PI*2,8,24),0,.472,0,Math.PI/2,0,0,[1.3,1.05,1]),yv(n,e,t,i.pack||"std"),n.userData.emblem=[-.085,.365,.144*t,-.36]}function yv(n,e,t,i){let s=-.172*t;if(i==="none"){f(n,C(.2,.2,.04,.015,e.secondary),0,.32,s+.01);return}if(i==="tank"){for(let r of[-.065,.065])f(n,oe(.048,.048,.3,e.metal,16),r,.3,s-.04),f(n,Se(.048,e.metal,14,8,0,Math.PI*2,0,Math.PI/2),r,.45,s-.04),f(n,oe(.05,.05,.02,e.dark,16),r,.22,s-.04);f(n,oe(.008,.008,.16,e.dark,6),0,.47,s-.03,0,0,Math.PI/2);return}if(i==="jet"){f(n,C(.26,.24,.09,.03,e.secondary),0,.33,s-.01);for(let r of[-.09,.09])f(n,oe(.035,.045,.16,e.metal,14),r,.2,s-.06),f(n,oe(.03,.03,.012,e.accentBlue,14),r,.118,s-.06),f(n,C(.012,.12,.07,.004,e.primary),r*1.55,.3,s-.04);return}if(i==="cells"){f(n,C(.26,.26,.05,.015,e.dark),0,.32,s);for(let r of[-.08,0,.08])f(n,C(.06,.22,.05,.012,e.secondary),r,.32,s-.04),f(n,C(.012,.16,.006,.003,e.accentBlue),r,.32,s-.067);return}f(n,C(.24,.25,.075,.025,e.primary),0,.32,s),f(n,C(.2,.06,.02,.008,e.secondary),0,.42,s-.038);for(let r=0;r<3;r++)f(n,C(.15,.01,.014,.004,e.dark),0,.33-r*.025,s-.039);for(let r of[1,-1])f(n,oe(.024,.028,.05,e.metal,12),r*.075,.18,s-.003),f(n,oe(.018,.018,.012,e.dark,12),r*.075,.154,s-.003);if(Wt(n,e.metal,[[-.1,.4,s-.038],[.1,.4,s-.038],[-.1,.22,s-.038],[.1,.22,s-.038]],.006),i==="radio")f(n,C(.14,.16,.06,.015,e.secondary),.04,.3,s-.07),f(n,oe(.004,.003,.6,e.metal,5),.09,.66,s-.08,-.12),f(n,Se(.01,e.accentBlue,8,6),.09,.96,s-.115);else if(i==="roll"){f(n,oe(.05,.05,.3,e.dark,16),0,.47,s-.03,0,0,Math.PI/2);for(let r of[-.08,.08])f(n,Le(.052,.006,e.metal,Math.PI*2,4,16),r,.47,s-.03,0,Math.PI/2,0)}else i==="drone"&&(f(n,oe(.08,.08,.025,e.secondary,20),0,.42,s-.06,Math.PI/2-.4),f(n,oe(.03,.03,.03,e.accentBlue,14),0,.42,s-.07,Math.PI/2-.4))}var Yl={standard(n,e){cn(n,e)},assault(n,e){cn(n,e),mn(n,e.dark,It(nr,.175,.2,.024,2),.01,-80*j,160*j);for(let[t,i]of[[-.1,-.5],[0,0],[.1,.5]])f(n,C(.075,.075,.045,.014,e.secondary),t,.15,.135-Math.abs(t)*.25,0,i),f(n,C(.078,.02,.05,.006,e.dark),t,.185,.137-Math.abs(t)*.25,0,i)},vest(n,e){cn(n,e);for(let t=0;t<4;t++){let i=.4-t*.05;mn(n,e.secondary,[[.168-t*.003,i-.036],[.172,i]],.012,-70*j,140*j)}n.userData.emblem=[-.08,.455,.115,-.36]},breacher(n,e){cn(n,e);let t=f(n,me(null),0,.3,0,0,0,0,[Ao,1,Ro]),i=f(t,me(null),0,0,0,0,0,.7);f(i,Le(.19,.016,e.dark,Math.PI*2,6,40),0,0,0,Math.PI/2);for(let s=-3;s<=3;s++){let r=s*.22;f(i,oe(.015,.015,.05,e.metal,8),Math.sin(r)*.2,0,Math.cos(r)*.2),f(i,oe(.016,.016,.012,e.secondary,8),Math.sin(r)*.2,.028,Math.cos(r)*.2)}for(let s of[.06,.13])f(n,oe(.032,.032,.13,e.secondary,14),s,.3,-.225)},comms(n,e){cn(n,e),f(n,C(.28,.3,.12,.03,e.secondary),0,.3,-.23),f(n,C(.22,.04,.02,.008,e.dark),0,.36,-.295);for(let t=0;t<4;t++)f(n,C(.004,.08,.014,.002,e.dark),-.06+t*.04,.25,-.293);f(n,oe(.022,.028,.06,e.metal,10),.1,.48,-.23),f(n,oe(.004,.003,.7,e.metal,5),.1,.83,-.25,-.1),f(n,Se(.011,e.accentBlue,8,6),.1,1.18,-.285),f(n,Se(.008,e.accentBlue,8,6),-.1,.42,-.292)},heavy(n,e){cn(n,e,1.08),f(n,le([[.085,.44],[.098,.5],[.104,.54]],.018,0,Math.PI*2,e.secondary,26),0,0,0,0,0,0,[1.3,1,1.05]);for(let t of[1,-1])mn(n,e.secondary,[[.172,.3],[.18,.35],[.178,.41]],.02,(t>0?8:-88)*j,80*j,1.08);mn(n,e.primary,It(nr,.05,.2,.03,3),.02,-55*j,110*j),n.userData.emblem=[-.09,.37,.158,-.36]}},_v=[[.1,-.075],[.108,-.03],[.1,.02],[.078,.058],[.045,.08],[0,.088]];function Hn(n,e,t=e.primary,i=.035,s=.04,r=-.32,a=1.12,o=220,l=26){f(n,le(_v,.016,(90-o/2)*j,o*j,t,l),i,s,0,0,0,r,[a,a,a*1.15]),f(n,le([[.104*a,-.082*a],[.11*a,-.06*a]],.01,(90-o/2)*j,o*j,e.secondary,26),i,s,0,0,0,r,[1,1,1.15])}var To={standard(n,e){Hn(n,e),Wt(n,e.metal,[[.09,.07,.06,0,0,-.32+Math.PI/2],[.09,.07,-.06,0,0,-.32+Math.PI/2]],.006)},layered(n,e){Hn(n,e,e.primary,.035,.04,-.32,1.12),Hn(n,e,e.secondary,.07,-.025,-.55,1.04,200),Hn(n,e,e.primary,.095,-.085,-.75,.94,180)},blade(n,e){Hn(n,e),f(n,te([[-.11,0],[.11,0],[.05,.085],[-.09,.05]],.018,e.secondary,.005),.055,.115,0,0,Math.PI/2,-.32)},bruiser(n,e){Hn(n,e,e.primary,.045,.045,-.3,1.32),f(n,C(.03,.12,.2,.012,e.secondary),.15,-.01,0,0,0,-.3),f(n,C(.05,.03,.22,.01,e.primary),.12,.1,0,0,0,-.65)},guardian(n,e){Hn(n,e,e.primary,.035,.04,-.32,1.18),f(n,le([[.075,0],[.08,.06],[.078,.12]],.016,215*j,110*j,e.secondary),.02,.03,0,0,0,-.1),f(n,C(.03,.2,.05,.008,e.dark),.115,-.08,0,0,0,-.32),f(n,C(.035,.03,.06,.008,e.metal),.12,-.05,0,0,0,-.32)}},Vl=[[.047,-.25],[.052,-.22],[.065,-.12],[.067,-.06],[.062,-.035]];function Wr(n,e){f(n,le(Vl,.014,-60*j,300*j,e.primary,24)),f(n,le(It(Vl,-.155,-.145,.004,1),.006,-40*j,260*j,e.dark,24)),f(n,Le(.042,.009,e.dark,Math.PI*2,6,18),0,-.24,0,Math.PI/2)}var Xd={standard(n,e){Wr(n,e)},tactical(n,e){Wr(n,e),f(n,C(.014,.08,.06,.006,e.dark),.062,-.12,0),f(n,Ks(.066,.048,e.padGlow),.07,-.12,0,0,Math.PI/2,Math.PI/2)},cuffed(n,e){Wr(n,e),f(n,le([[.05,-.255],[.068,-.21],[.071,-.18]],.012,0,Math.PI*2,e.secondary,24))},blade(n,e){Wr(n,e),f(n,C(.03,.14,.04,.01,e.metal),.064,-.13,0),f(n,te([[0,0],[.016,0],[.006,-.3]],.006,e.blade,.002),.072,-.18,.008,0,Math.PI/2)}},qd={pouch(n,e){f(n,le(It(ir,-.2,-.185,.008,1),.006,0,Math.PI*2,e.dark)),f(n,C(.05,.09,.1,.016,e.secondary),-.112,-.14,0),f(n,C(.054,.03,.104,.008,e.dark),-.114,-.1,0)},holster(n,e){f(n,le(It(ir,-.26,-.245,.008,1),.006,0,Math.PI*2,e.dark)),f(n,C(.045,.19,.1,.014,e.dark),-.118,-.17,0),f(n,C(.04,.1,.045,.01,e.metal),-.118,-.04,-.025,-.25),f(n,C(.04,.035,.11,.01,e.metal),-.118,-.075,.025)},knife(n,e){f(n,C(.032,.21,.045,.012,e.dark),-.105,-.2,.075,.12,0,.2),f(n,oe(.015,.015,.08,e.metal,8),-.093,-.06,.06,.12,0,.2)},canister(n,e){for(let t of[-.035,.04])f(n,oe(.028,.028,.12,e.secondary,12),-.12,-.13,t),f(n,oe(.02,.02,.02,e.accentBlue,10),-.12,-.06,t)},medkit(n,e){f(n,C(.06,.11,.12,.02,e.accentWhite),-.115,-.14,.01),f(n,Wn(.004,.05,.016,e.accentBlue),-.146,-.14,.01),f(n,Wn(.004,.016,.05,e.accentBlue),-.146,-.14,.01)}};function Xr(n,e,t=.048){f(n,Se(t,e.secondary,16,8,0,Math.PI*2,0,Math.PI/2),0,-.005,.038,Math.PI/2,0,0,[1.05,.6,1.2])}var Yd={standard(n,e){Xr(n,e)},guard(n,e){Xr(n,e,.056),f(n,le([[.064,-.13],[.07,-.06],[.064,0]],.014,-55*j,110*j,e.secondary))},greaves(n,e){Xr(n,e,.052),f(n,le([[.058,-.36],[.08,-.2],[.084,-.12],[.076,-.04]],.014,-95*j,190*j,e.secondary)),f(n,C(.01,.2,.012,.004,e.dark),0,-.21,.085)},armored(n,e){Xr(n,e,.062),f(n,le([[.06,-.36],[.083,-.2],[.088,-.12],[.08,-.04]],.016,-100*j,200*j,e.primary)),f(n,le([[.07,.03],[.085,.1],[.09,.15]],.016,-70*j,140*j,e.secondary)),Wt(n,e.metal,[[.03,-.1,.083],[-.03,-.1,.083]],.006)}},vv=[400,500,600,700,800,900,1e3,1100,1200,1400,1600,1800,2e3,2200,2500,2800,3200,3600,4e3,5e3];function xv(n){let e=n.sx||1,t=n.sy||1,i=n.sz||Ri;return{sx:e,sy:t,sz:i,fz:n.dome==="box"?.152:.133*i-.005}}var Gl={wrap:(n,e,t,i)=>ns(n,e,2.1,1.27,.55,.012,[1.04*i.sx,i.sy,1.2*i.sz/Ri]),wide:(n,e,t,i)=>ns(n,e,2.6,1.22,.62,.012,[1.04*i.sx,i.sy,1.2*i.sz/Ri]),narrow:(n,e,t,i)=>ns(n,e,1.5,1.34,.3,.012,[1.04*i.sx,i.sy,1.2*i.sz/Ri]),band:(n,e,t,i)=>ns(n,e,4.4,1.34,.3,.012,[1.04*i.sx,i.sy,1.2*i.sz/Ri]),slit:(n,e,t,i)=>{f(n,C(.18,.05,.02,.008,e.dark),0,.022,i.fz-.004),f(n,C(.155,.024,.02,.008,e.visor),0,.024,i.fz+.002)},twin:(n,e,t,i)=>{for(let s of[1,-1])f(n,oe(.033,.038,.035,e.secondary,20),s*.047,.018,i.fz+.005,Math.PI/2),f(n,oe(.026,.026,.012,e.visor,20),s*.047,.018,i.fz+.024,Math.PI/2)},tee:(n,e,t,i)=>{Gl.slit(n,e,t,i),f(n,C(.05,.1,.016,.006,e.dark),0,-.025,i.fz-.004),f(n,C(.03,.085,.02,.008,e.visor),0,-.025,i.fz+.002)},cross:(n,e,t,i)=>{Gl.slit(n,e,t,i),f(n,C(.026,.15,.02,.008,e.visor),0,.02,i.fz+.003)},mono:(n,e,t,i)=>{f(n,oe(.046,.052,.03,e.secondary,22),0,.02,i.fz+.004,Math.PI/2),f(n,oe(.037,.037,.012,e.visor,22),0,.02,i.fz+.02,Math.PI/2),f(n,Le(.047,.005,e.metal,Math.PI*2,4,22),0,.02,i.fz+.02)},tri:(n,e,t,i)=>{for(let[s,r]of[[0,.05],[.042,0],[-.042,0]])f(n,oe(.024,.028,.03,e.secondary,16),s,r,i.fz+.004,Math.PI/2),f(n,oe(.018,.018,.012,e.visor,16),s,r,i.fz+.02,Math.PI/2)}},Wl={none(){},guard:(n,e)=>pn(n,le(Wd,.02,-60*j,120*j,e.primary,24),1.14),beak:(n,e,t,i)=>f(n,te([[-.085,.04],[.085,.04],[.045,-.06],[0,-.1],[-.045,-.06]],.07,e.primary,.01),0,-.06,i.fz-.03,-.15),breather:(n,e,t,i)=>{f(n,C(.17,.08,.06,.02,e.primary),0,-.09,i.fz-.025,.25);for(let s of[1,-1])f(n,oe(.026,.03,.06,e.metal,14),s*.05,-.1,i.fz+.013,Math.PI/2+.25),f(n,oe(.018,.018,.064,e.dark,10),s*.05,-.1,i.fz+.015,Math.PI/2+.25)},flat:(n,e,t,i)=>f(n,te([[-.1,0],[.1,0],[.07,-.1],[0,-.12],[-.07,-.1]],.04,e.primary,.008),0,-.02,i.fz-.02,.12),mask:(n,e,t,i)=>{Wl.guard(n,e);for(let s=0;s<5;s++)f(n,C(.006,.032,.01,.002,e.dark),(s-2)*.013,-.095,i.fz+.003,-.35)},snout:(n,e,t,i)=>{Wl.guard(n,e),f(n,oe(.03,.036,.06,e.metal,14),0,-.088,i.fz+.02,Math.PI/2+.3),f(n,oe(.022,.022,.012,e.dark,12),0,-.098,i.fz+.05,Math.PI/2+.3)}},bv={crest:(n,e,t,i)=>f(n,te([[0,0],[.24,0],[.31,.085],[.08,.05]],.016,e.secondary,.005),0,.165*i.sy,.12,0,Math.PI/2),plume:(n,e,t,i)=>f(n,te([[0,0],[.3,0],[.36,.2],[.12,.1]],.012,e.secondary,.004),0,.16*i.sy,.08,0,Math.PI/2),mohawk:(n,e,t,i)=>f(n,C(.03,.024,.28,.008,e.secondary),0,.178*i.sy,-.02,.12),fins:(n,e)=>{for(let t of[1,-1])f(n,te([[0,0],[.15,.05],[.19,.035],[.06,-.025]],.014,e.secondary,.004),t*.11,.075,-.13,0,Math.PI/2-t*.22,0)},wings:(n,e)=>{for(let t of[1,-1])f(n,te([[0,0],[.13,.05],[.17,.13],[.04,.03]],.012,e.secondary,.004),t*.125,.04,0,0,Math.PI/2,t*.2)},antenna:(n,e)=>{f(n,oe(.005,.004,.24,e.metal,6),.15,.14,-.09,-.3),f(n,oe(.02,.02,.03,e.dark,10),.145,.03,-.07,0,0,Math.PI/2)},ears:(n,e)=>Eo(n,e),horns:(n,e)=>{for(let t of[1,-1])f(n,He(.022,.12,e.secondary,10),t*.1,.13,.02,-.5,0,-t*.55)},brow:(n,e)=>pn(n,le(It(zn,.065,.11,.014),.02,-70*j,140*j,e.secondary,30)),cheeks:(n,e)=>Gd(n,e,e.secondary),lamp:(n,e)=>{f(n,C(.03,.03,.06,.008,e.metal),.135,.05,.04),f(n,Se(.013,e.accentBlue,10,8),.135,.05,.072)},range:(n,e)=>{f(n,C(.035,.045,.11,.012,e.metal),-.145,.03,.04),f(n,oe(.011,.011,.04,e.visor,10),-.145,.03,.1,Math.PI/2)},neck:(n,e)=>f(n,le([[.112,-.155],[.124,-.1],[.13,-.05]],.014,120*j,120*j,e.secondary),0,0,-.005,0,0,0,[1,1,Ri]),vents:(n,e)=>{for(let t of[1,-1])for(let i=0;i<3;i++)f(n,C(.01,.006,.05,.002,e.dark),t*.135,-.04-i*.016,.02)},spikes:(n,e,t,i)=>{for(let s of[-.07,-.01,.05])f(n,He(.014,.07,e.secondary,6),0,.17*i.sy+.02,s,.25)},sidepods:(n,e)=>{for(let t of[1,-1])f(n,C(.03,.17,.2,.01,e.secondary),t*.152,-.01,-.01)},topplate:(n,e)=>pn(n,le(It(zn,.11,.18,.012),.016,0,Math.PI*2,e.secondary,24)),stripe:(n,e)=>pn(n,le(It(zn,.1,.178,.004),.008,-7*j,14*j,e.secondary,8))};function Sv(n){return(e,t)=>{let i=xv(n);n.dome==="box"?f(e,C(.28*i.sx,.3*i.sy,.3,.075,t.primary),0,.02,-.005):f(e,rt(zn,t.primary,n.facets||28,n.facets?Math.PI/n.facets:0),0,0,-.005,0,0,0,[i.sx,i.sy,i.sz]),Gl[n.visor||"wrap"](e,t,n,i),Wl[n.jaw||"guard"](e,t,n,i);for(let s of n.add||[])bv[s](e,t,n,i)}}var Mv=[["paladin","Paladin","Ceremonial guard helm with a raised crest.",{visor:"wrap",jaw:"guard",add:["brow","ears","crest"]}],["lancer","Lancer","Elongated interceptor helm with a pointed faceplate.",{sz:1.24,visor:"narrow",jaw:"beak",add:["fins","stripe"]}],["corsair","Corsair","Boarding helm with a slit visor and filtered mask.",{visor:"slit",jaw:"mask",add:["mohawk","vents"]}],["ranger","Ranger","Long-patrol helm with rangefinder and lamp.",{sx:1.03,visor:"wide",jaw:"guard",add:["range","ears","lamp"]}],["reaper","Reaper","Hexagonal assault helm with a T-visor and spikes.",{facets:6,visor:"tee",jaw:"flat",add:["spikes","neck"]}],["hoplite","Hoplite","Line-infantry helm with a tall plume and cheek guards.",{visor:"tee",jaw:"guard",add:["plume","cheeks"]}],["centurion","Centurion","Officer helm with brow ridge and side plating.",{visor:"wide",jaw:"mask",add:["plume","brow","sidepods"]}],["gladius","Gladius","Octagonal duelist helm with a mohawk ridge.",{facets:8,visor:"slit",jaw:"beak",add:["mohawk","cheeks"]}],["basilisk","Basilisk","Long helm with a single optic and spined crown.",{sz:1.22,visor:"mono",jaw:"snout",add:["spikes","fins"]}],["cyclops","Cyclops","Boxy siege helm with one huge optic.",{dome:"box",visor:"mono",jaw:"breather",add:["topplate","lamp"]}],["trident","Trident","Tri-optic sensor helm with horn-mounted relays.",{visor:"tri",jaw:"guard",add:["antenna","horns"]}],["valkyrie","Valkyrie","Winged honor-guard helm.",{visor:"narrow",jaw:"beak",add:["wings","stripe","ears"]}],["ironclad","Ironclad","Armored-box helm for heavy breaching teams.",{dome:"box",visor:"slit",jaw:"breather",add:["sidepods","topplate","vents"]}],["outrider","Outrider","Twin-lens recon helm with comms mast.",{visor:"twin",jaw:"mask",add:["antenna","neck"]}],["vigil","Vigil","Panoramic-band watch helm.",{facets:8,visor:"band",jaw:"flat",add:["lamp","brow"]}],["frostbite","Frostbite","Cold-world helm with a sealed rebreather.",{sy:1.05,visor:"wide",jaw:"snout",add:["ears","vents","neck"]}],["sabre","Sabre","Sleek strike helm with a swept crest.",{sz:1.2,visor:"wrap",jaw:"beak",add:["crest","cheeks"]}],["kodiak","Kodiak","Broad, heavy helm for big frames.",{sx:1.1,sy:.96,visor:"slit",jaw:"breather",add:["ears","topplate"]}],["marauder","Marauder","Horned raider helm with a vented mask.",{facets:6,visor:"wrap",jaw:"mask",add:["horns","spikes"]}],["templar","Templar","Cross-visor crusader helm.",{dome:"box",visor:"cross",jaw:"flat",add:["stripe","cheeks","brow"]}]],Xl={pouches2:(n,e)=>Xl._pouches(n,e,2),pouches3:(n,e)=>Xl._pouches(n,e,3),_pouches(n,e,t){for(let i=0;i<t;i++){let s=(i-(t-1)/2)*.1;f(n,C(.075,.075,.045,.014,e.secondary),s,.15,.135-Math.abs(s)*.25,0,s*5),f(n,C(.078,.02,.05,.006,e.dark),s,.185,.137-Math.abs(s)*.25,0,s*5)}},slats3:(n,e)=>{for(let t=0;t<3;t++){let i=.4-t*.05;mn(n,e.secondary,[[.172-t*.003,i-.036],[.176,i]],.012,-70*j,140*j)}},slats4:(n,e)=>{for(let t=0;t<4;t++){let i=.42-t*.05;mn(n,e.secondary,[[.172-t*.003,i-.036],[.176,i]],.012,-70*j,140*j)}},band:(n,e)=>{let t=f(n,me(null),0,.3,0,0,0,0,[Ao,1,Ro]),i=f(t,me(null),0,0,0,0,0,.7);f(i,Le(.195,.016,e.dark,Math.PI*2,6,40),0,0,0,Math.PI/2);for(let s=-3;s<=3;s++){let r=s*.22;f(i,oe(.015,.015,.05,e.metal,8),Math.sin(r)*.205,0,Math.cos(r)*.205)}},gorget:(n,e)=>f(n,le([[.085,.44],[.098,.5],[.104,.54]],.018,0,Math.PI*2,e.secondary,26),0,0,0,0,0,0,[1.3,1,1.05]),pecs:(n,e)=>{for(let t of[1,-1])mn(n,e.secondary,[[.18,.3],[.188,.35],[.186,.41]],.02,(t>0?8:-88)*j,80*j)},straps:(n,e)=>{for(let t of[1,-1])mn(n,e.dark,It(nr,.12,.47,.034,6),.008,(t*28-6)*j,12*j)},lights:(n,e)=>{for(let t of[1,-1])f(n,C(.012,.05,.01,.004,e.accentBlue),t*.2,.33,.06,0,t*.9,0)},grenades:(n,e)=>{for(let t=0;t<3;t++)f(n,Se(.022,e.metal,10,8),.075+t*.008,.38-t*.06,.15-t*.004)},holo:(n,e)=>{f(n,C(.06,.045,.012,.005,e.dark),.09,.4,.15,0,.35,0),f(n,Ks(.05,.035,e.padGlow),.093,.4,.158,0,.35,0)},plate:(n,e)=>f(n,te([[-.05,.05],[.05,.05],[.06,-.03],[0,-.08],[-.06,-.03]],.02,e.secondary,.006),0,.3,.158,.05),sidebags:(n,e)=>{for(let t of[1,-1])f(n,C(.05,.08,.09,.015,e.secondary),t*.18,.12,.02,0,0,0)},knife:(n,e)=>{f(n,C(.03,.17,.02,.008,e.dark),.11,.32,.15,0,.35,.35),f(n,oe(.012,.012,.07,e.metal,8),.14,.43,.14,0,.35,.35)},med:(n,e)=>{f(n,C(.06,.05,.03,.01,e.accentWhite),.1,.43,.13,0,.35,0),f(n,Wn(.034,.01,.004,e.accentBlue),.103,.43,.147,0,.35,0),f(n,Wn(.01,.034,.004,e.accentBlue),.103,.43,.147,0,.35,0)}};function wv(n){return(e,t)=>{cn(e,t,n.k||1,{pack:n.pack});for(let i of n.add||[])Xl[i](e,t)}}var Ev=[["ranger","Ranger","Long-range kit with bedroll and webbing.",{pack:"roll",add:["straps","pouches2"]}],["grenadier","Grenadier","Chest-slung grenades and ammo pouches.",{add:["straps","grenades","pouches3"]}],["sapper","Sapper","Twin pressurized tanks and a charge bandolier.",{pack:"tank",add:["band","sidebags"]}],["pilot","Pilot","Low-profile flight vest with status lights.",{pack:"none",add:["gorget","lights","holo"]}],["medic","Field Medic","Medical webbing and side kits.",{add:["straps","med","sidebags"]}],["recon","Recon","Long-range radio pack and chest knife.",{pack:"radio",add:["straps","knife"]}],["siege","Siege","Reinforced plate with raised gorget.",{k:1.1,add:["pecs","gorget","plate"]}],["para","Paratrooper","Jump-jet harness for orbital drops.",{pack:"jet",add:["straps"]}],["demo","Demolitions","Power-cell rack and breaching charges.",{pack:"cells",add:["band","pouches3"]}],["marksman","Marksman","Light vest with chest knife and mag pouches.",{add:["knife","pouches2","lights"]}],["tanker","Tanker","Crew armor with side bags and sternum plate.",{k:1.06,add:["plate","sidebags","gorget"]}],["engineer","Engineer","Pressure tanks and a holo-display.",{pack:"tank",add:["holo","pouches2","sidebags"]}],["commando","Commando","Bedroll, bandolier, blade, grenades.",{pack:"roll",add:["band","knife","grenades"]}],["rampart","Rampart","Slatted heavy plate built to soak fire.",{k:1.12,add:["pecs","slats3","gorget"]}],["tactician","Tactician","Command radio, holo-display, plate insignia.",{pack:"radio",add:["holo","lights","plate"]}],["specops","Spec Ops","Stripped-down webbing for quiet work.",{pack:"none",add:["straps","knife","pouches3"]}],["gunner","Heavy Gunner","Power cells and a full ammo bandolier.",{k:1.08,pack:"cells",add:["band","pecs","sidebags"]}],["infiltrator","Infiltrator","Minimal plate with signal lights.",{pack:"none",add:["lights","plate"]}],["jumpmaster","Jumpmaster","Jump-jets, gorget and drop display.",{pack:"jet",add:["gorget","holo","lights"]}],["fortress","Fortress","Maximum plating and a support drone.",{k:1.1,pack:"drone",add:["pecs","slats4","gorget","sidebags"]}]],Tv={layers:(n,e)=>{Hn(n,e,e.secondary,.07,-.025,-.55,1.04,200),Hn(n,e,e.primary,.095,-.085,-.75,.94,180)},layer1:(n,e)=>Hn(n,e,e.secondary,.07,-.03,-.6,1,200),fin:(n,e)=>f(n,te([[-.11,0],[.11,0],[.05,.085],[-.09,.05]],.018,e.secondary,.005),.055,.115,0,0,Math.PI/2,-.32),spikes:(n,e)=>{for(let t of[-.06,0,.06])f(n,He(.016,.08,e.secondary,6),.08,.13,t,0,0,-.5)},block:(n,e)=>{f(n,C(.03,.12,.2,.012,e.secondary),.15,-.01,0,0,0,-.3),f(n,C(.05,.03,.22,.01,e.primary),.12,.1,0,0,0,-.65)},ring:(n,e)=>f(n,le([[.075,0],[.08,.06],[.078,.12]],.016,215*j,110*j,e.secondary),.02,.03,0,0,0,-.1),strap:(n,e)=>{f(n,C(.03,.2,.05,.008,e.dark),.115,-.08,0,0,0,-.32),f(n,C(.035,.03,.06,.008,e.metal),.12,-.05,0,0,0,-.32)},lamp:(n,e)=>{f(n,C(.04,.035,.05,.01,e.metal),.1,.06,.1,0,0,-.3),f(n,Se(.014,e.accentBlue,10,8),.1,.06,.128)},shield:(n,e)=>f(n,te([[-.1,.07],[.1,.07],[.09,-.12],[0,-.17],[-.09,-.12]],.016,e.secondary,.005),.16,-.05,0,0,Math.PI/2,.3),studs:(n,e)=>Wt(n,e.metal,[[.1,.07,.08,0,0,-.35+Math.PI/2],[.1,.07,-.08,0,0,-.35+Math.PI/2],[.12,.03,0,0,0,-.35+Math.PI/2]],.007),canister:(n,e)=>{f(n,oe(.022,.022,.1,e.metal,12),.04,.12,-.06,Math.PI/2),f(n,oe(.016,.016,.012,e.accentBlue,10),.04,.12,-0)},antenna:(n,e)=>f(n,oe(.004,.003,.3,e.metal,5),.06,.25,-.05,-.15,0,-.2),trim:(n,e)=>f(n,Le(.118,.008,e.secondary,Math.PI*1.2,5,22),.035,.035,0,Math.PI/2,-.32,0,[1,1.15,1])};function Av(n){return(e,t)=>{Hn(e,t,n.alt?t.secondary:t.primary,.035,.04,n.rz||-.32,n.sc||1.12,n.arc||220,n.seg||26);for(let i of n.add||[])Tv[i](e,t)}}var Rv=[["aegis","Aegis","Pauldron with an outer deflector plate.",{add:["shield","studs"]}],["rampart","Rampart","Heavy stacked plates and a riot shield.",{sc:1.2,add:["layers","shield"]}],["spur","Spur","Studded pad with three short spikes.",{add:["spikes","studs"]}],["hawk","Hawk","Faceted pad with a tall fin.",{seg:6,add:["fin"]}],["mantle","Mantle","Wide-coverage pad with collar ring.",{sc:1.2,arc:260,add:["ring","trim"]}],["carapace","Carapace","Layered shell plating.",{add:["layer1","trim","studs"]}],["spike","Impaler","Spiked fin for close-quarters fighting.",{seg:8,add:["spikes","fin"]}],["commsmount","Comms Mount","Pad with mast antenna and signal lamp.",{add:["antenna","lamp"]}],["halberd","Halberd","Angular pad with strap and blade fin.",{seg:6,sc:1.18,add:["fin","strap"]}],["ironside","Ironside","Blocky impact armor.",{sc:1.25,add:["block","studs"]}],["warder","Warder","Collar guard with outer shield.",{add:["ring","shield"]}],["ridge","Ridge","Ridged trim and a coolant canister.",{alt:!0,add:["trim","canister"]}],["cleaver","Cleaver","Wide flat pad with heavy fin.",{sc:1.22,rz:-.45,add:["fin","block"]}],["mortar","Mortar","Pad-mounted canister and layering.",{add:["canister","layer1"]}],["pathlight","Pathlight","Scout pad with search lamp.",{sc:1,add:["lamp","strap"]}],["titan","Titan","Massive tiered pauldron.",{sc:1.3,add:["layers","block","studs"]}],["crusader","Crusader","Shield-faced pad with collar ring.",{seg:8,add:["shield","ring","trim"]}],["brigand","Brigand","Spiked raider pad with strap.",{alt:!0,add:["spikes","strap"]}],["sentry","Watchman","Antenna, lamp and studs for perimeter duty.",{add:["antenna","lamp","studs"]}],["monolith","Monolith","Slab-sided faceted pauldron.",{seg:4,sc:1.25,add:["block","trim"]}]],$d={screen:(n,e)=>{f(n,C(.014,.08,.06,.006,e.dark),.066,-.12,0),f(n,Ks(.066,.048,e.padGlow),.074,-.12,0,0,Math.PI/2,Math.PI/2)},blade:(n,e)=>{f(n,C(.03,.14,.04,.01,e.metal),.068,-.13,0),f(n,te([[0,0],[.016,0],[.006,-.3]],.006,e.blade,.002),.076,-.18,.008,0,Math.PI/2)},twinblade:(n,e)=>{$d.blade(n,e),f(n,te([[0,0],[.014,0],[.005,-.26]],.006,e.blade,.002),.076,-.17,-.016,0,Math.PI/2)},cuff:(n,e)=>f(n,le([[.054,-.255],[.072,-.21],[.075,-.18]],.012,0,Math.PI*2,e.secondary,24)),spikes:(n,e)=>{for(let t of[-.06,-.12,-.18])f(n,He(.012,.05,e.secondary,6),.075,t,0,0,0,-Math.PI/2)},ridges:(n,e)=>{for(let t of[-.08,-.12,-.16])f(n,le(It(Vl,t-.006,t+.006,.004,1),.006,-40*j,260*j,e.dark,24))},launcher:(n,e)=>{f(n,oe(.016,.016,.16,e.metal,10),.06,-.12,.045),f(n,oe(.011,.011,.01,e.accentBlue,10),.06,-.205,.045)},disc:(n,e)=>{f(n,oe(.045,.045,.006,e.accentBlue,24),.074,-.13,0,0,0,Math.PI/2),f(n,Le(.046,.006,e.metal,Math.PI*2,4,24),.075,-.13,0,0,Math.PI/2,0)},cable:(n,e)=>f(n,Le(.05,.006,e.dark,Math.PI*1.1,4,18),.03,-.12,-.04,0,Math.PI/2,0),studs:(n,e)=>Wt(n,e.metal,[[.067,-.06,.02,0,0,Math.PI/2],[.067,-.06,-.02,0,0,Math.PI/2],[.067,-.18,.02,0,0,Math.PI/2],[.067,-.18,-.02,0,0,Math.PI/2]],.006),lamp:(n,e)=>{f(n,C(.02,.03,.04,.006,e.metal),0,-.2,.062),f(n,Se(.01,e.accentBlue,8,6),0,-.215,.075)},plate:(n,e)=>f(n,te([[-.03,.06],[.03,.06],[.035,-.08],[0,-.1],[-.035,-.08]],.014,e.secondary,.004),.072,-.12,0,0,Math.PI/2,0),claws:(n,e)=>{for(let t of[-.025,0,.025])f(n,te([[0,0],[.01,0],[.004,-.09]],.005,e.blade,.002),.045,-.24,t,0,Math.PI/2)},rings:(n,e)=>{for(let t of[-.05,-.2])f(n,le([[.07,t-.012],[.071,t+.012]],.01,0,Math.PI*2,e.secondary,24))}};function Pv(n){return(e,t)=>{Wr(e,t);for(let i of n.add||[])$d[i](e,t)}}var Cv=[["brawler","Brawler","Studded knuckle-duster gauntlet.",{add:["studs","rings"]}],["datalink","Datalink","Wrist computer with data cable.",{add:["screen","cable"]}],["grapple","Grapple","Forearm grapple launcher.",{add:["launcher","ridges"]}],["spiked","Spiked","Spiked outer plating.",{add:["spikes","cuff"]}],["siegebreaker","Siegebreaker","Armored plate and reinforced cuff.",{add:["plate","cuff","studs"]}],["arc","Arc Emitter","Projected energy buckler.",{add:["disc","ridges"]}],["fieldkit","Field Kit","Display, lamp and cable for field repairs.",{add:["screen","lamp","cable"]}],["ironfist","Ironfist","Heavy rings and studs.",{add:["rings","studs","plate"]}],["claw","Talon Claw","Three short punch blades.",{add:["claws","ridges"]}],["bracer","Bracer","Classic ridged bracer.",{add:["ridges","cuff"]}],["launcher","Launcher","Wrist launcher with targeting display.",{add:["launcher","screen"]}],["shield","Shield Emitter","Buckler emitter with studded housing.",{add:["disc","studs","cuff"]}],["engineer","Engineer","Tool lamp, cable and outer plate.",{add:["lamp","cable","plate"]}],["riot","Riot","Outer plate, rings and spikes.",{add:["plate","rings","spikes"]}],["fencer","Fencer","Single deployed blade with a ridged guard.",{add:["blade","ridges"]}],["scoutband","Scout Band","Compact display and lamp.",{add:["screen","lamp"]}],["heavycuff","Heavy Cuff","Oversized armored cuff with rings.",{add:["cuff","rings","studs"]}],["twinblade","Twin Blade","Paired forearm blades.",{add:["twinblade","cuff"]}],["commander","Commander","Command display and buckler emitter.",{add:["screen","disc"]}],["phalanx","Phalanx","Spiked plate with launcher.",{add:["plate","spikes","launcher"]}]],Iv={strap:(n,e)=>f(n,le(It(ir,-.2,-.185,.008,1),.006,0,Math.PI*2,e.dark)),strap2:(n,e)=>f(n,le(It(ir,-.32,-.305,.008,1),.006,0,Math.PI*2,e.dark)),pouch:(n,e)=>{f(n,C(.05,.09,.1,.016,e.secondary),-.112,-.14,0),f(n,C(.054,.03,.104,.008,e.dark),-.114,-.1,0)},pouchFront:(n,e)=>{f(n,C(.08,.08,.04,.014,e.secondary),-.02,-.18,.1),f(n,C(.084,.024,.044,.006,e.dark),-.02,-.145,.1)},holster:(n,e)=>{f(n,C(.045,.19,.1,.014,e.dark),-.118,-.17,0),f(n,C(.04,.1,.045,.01,e.metal),-.118,-.04,-.025,-.25)},knife:(n,e)=>{f(n,C(.032,.21,.045,.012,e.dark),-.1,-.2,.075,.12,0,.2),f(n,oe(.015,.015,.08,e.metal,8),-.088,-.06,.06,.12,0,.2)},canisters:(n,e)=>{for(let t of[-.035,.04])f(n,oe(.028,.028,.12,e.secondary,12),-.12,-.13,t),f(n,oe(.02,.02,.02,e.accentBlue,10),-.12,-.06,t)},medkit:(n,e)=>{f(n,C(.06,.11,.12,.02,e.accentWhite),-.115,-.14,.01),f(n,Wn(.004,.05,.016,e.accentBlue),-.146,-.14,.01),f(n,Wn(.004,.016,.05,e.accentBlue),-.146,-.14,.01)},grenades:(n,e)=>{for(let t=0;t<3;t++)f(n,Se(.022,e.metal,10,8),-.06+t*.045,-.19,.095-Math.abs(t-1)*.01)},radio:(n,e)=>{f(n,C(.045,.12,.07,.012,e.dark),-.115,-.13,-.04),f(n,oe(.004,.004,.18,e.metal,5),-.115,0,-.06)},mags:(n,e)=>{for(let t=0;t<3;t++)f(n,C(.03,.09,.05,.008,e.metal),-.05+t*.035,-.15,.1)},tool:(n,e)=>{f(n,C(.02,.18,.025,.006,e.metal),-.11,-.16,-.06,.1),f(n,Le(.022,.008,e.metal,Math.PI*1.4,4,12),-.11,-.06,-.07,0,Math.PI/2,0)},hatchet:(n,e)=>{f(n,oe(.011,.011,.24,e.dark,8),-.11,-.17,-.07,.15),f(n,te([[0,0],[.07,.02],[.07,-.05],[0,-.03]],.008,e.blade,.002),-.11,-.04,-.09,.15,-Math.PI/2,0)},flares:(n,e)=>{for(let t=0;t<3;t++)f(n,oe(.011,.011,.11,e.secondary,8),-.11,-.15,-.03+t*.03),f(n,oe(.011,.011,.015,e.accentBlue,8),-.11,-.09,-.03+t*.03)},drone:(n,e)=>{f(n,oe(.05,.05,.02,e.secondary,18),-.12,-.15,0,0,0,Math.PI/2),f(n,oe(.018,.018,.024,e.accentBlue,12),-.122,-.15,0,0,0,Math.PI/2)},case:(n,e)=>f(n,C(.11,.14,.035,.01,e.secondary),0,-.17,-.1),beacon:(n,e)=>{f(n,oe(.022,.022,.08,e.metal,12),-.115,-.12,.04),f(n,Se(.02,e.accentBlue,10,8),-.115,-.07,.04)}};function Lv(n){return(e,t)=>{for(let i of n.add)Iv[i](e,t)}}var kv=[["grenadier","Grenade Rig","Three fragmentation grenades on a thigh strap.",["strap","grenades"]],["radioman","Radio","Thigh-mounted field radio.",["strap","radio"]],["magazines","Mag Carrier","Three spare magazines up front.",["strap","mags"]],["mechanic","Mechanic","Wrench and tool pouch.",["strap","tool","pouch"]],["woodsman","Hatchet","Survival hatchet and pouch.",["strap","hatchet","pouchFront"]],["signal","Signal Flares","Three emergency flares.",["strap","flares"]],["dronebay","Drone Dock","Folded recon drone.",["strap","drone"]],["courier","Courier","Rear document case and front pouch.",["strap","case","pouchFront"]],["beacon","Beacon","Rescue beacon and pouch.",["strap","beacon","pouch"]],["gunslinger","Gunslinger","Holster with spare magazines.",["strap","holster","mags"]],["survivor","Survivalist","Knife, hatchet and flares.",["strap","strap2","knife","hatchet"]],["breacher","Breacher","Grenades, canisters and a tool.",["strap","strap2","grenades","canisters"]],["corpsman","Corpsman","Medkit and flares.",["strap","medkit","flares"]],["operator","Operator","Knife, mags and radio.",["strap","strap2","knife","mags","radio"]],["scavenger","Scavenger","Tool, case and pouch.",["strap","tool","case","pouchFront"]],["pathfinder","Pathfinder","Beacon, flares and front pouch.",["strap","beacon","pouchFront"]],["sapper","Sapper","Canisters and a demolition case.",["strap","canisters","case"]],["duelist","Quickdraw","Low-slung holster with a blade.",["strap2","holster","knife"]],["technician","Technician","Drone, radio and tool.",["strap","strap2","drone","tool"]],["loaded","Fully Loaded","Everything that fits.",["strap","strap2","pouch","mags","grenades","case"]]],Dv={plate:(n,e)=>f(n,le([[.064,-.13],[.07,-.06],[.064,0]],.014,-55*j,110*j,e.secondary)),greave:(n,e)=>f(n,le([[.058,-.36],[.08,-.2],[.084,-.12],[.076,-.04]],.014,-95*j,190*j,e.secondary)),thigh:(n,e)=>f(n,le([[.07,.03],[.085,.1],[.09,.15]],.016,-70*j,140*j,e.secondary)),spike:(n,e)=>f(n,He(.016,.07,e.secondary,6),0,0,.09,Math.PI/2),sides:(n,e)=>{for(let t of[1,-1])f(n,Se(.035,e.secondary,12,6,0,Math.PI*2,0,Math.PI/2),t*.058,0,0,0,0,-t*Math.PI/2,[1,.5,1])},ridges:(n,e)=>{for(let t of[-.16,-.22,-.28])f(n,le(It(Hd,t-.005,t+.005,.02,1),.006,-80*j,160*j,e.dark))},lamp:(n,e)=>{f(n,C(.03,.02,.02,.006,e.metal),0,-.1,.085),f(n,C(.022,.008,.006,.002,e.accentBlue),0,-.1,.096)},studs:(n,e)=>Wt(n,e.metal,[[.03,-.1,.083],[-.03,-.1,.083],[.03,-.25,.088],[-.03,-.25,.088]],.006),cap2:(n,e)=>f(n,Se(.04,e.primary,14,6,0,Math.PI*2,0,Math.PI/2),0,-.045,.05,Math.PI/2+.3,0,0,[1,.5,1.1]),fin:(n,e)=>f(n,te([[0,0],[.08,0],[.03,.05]],.012,e.secondary,.004),0,.02,.07,0,-Math.PI/2,0)};function Uv(n){return(e,t)=>{Xr(e,t,n.r||.05);for(let i of n.add||[])Dv[i](e,t)}}var Nv=[["spiked","Spiked","Knee cap with a forward spike.",{r:.052,add:["spike"]}],["skirmisher","Skirmisher","Cap with side guards.",{add:["sides"]}],["ridged","Ridged","Ridged shin plating.",{add:["plate","ridges"]}],["patrol","Patrol","Shin lamp for night marches.",{add:["plate","lamp"]}],["bolted","Bolted","Riveted greaves.",{add:["greave","studs"]}],["layered","Layered","Double-plated knee.",{r:.056,add:["cap2","plate"]}],["raider","Raider","Spiked greaves.",{add:["greave","spike"]}],["thighguard","Thigh Guard","Covers the lower thigh too.",{add:["thigh","sides"]}],["finned","Finned","Knee fin and shin plate.",{add:["fin","plate"]}],["sentinel","Bastion","Full side and front guards.",{r:.06,add:["sides","greave","thigh"]}],["scoutk","Scout","Light cap with lamp.",{r:.044,add:["lamp"]}],["crusher","Crusher","Huge cap and studded greaves.",{r:.066,add:["greave","studs","cap2"]}],["striker","Striker","Spiked, finned and ridged.",{add:["spike","fin","ridges"]}],["grenadierk","Trench","Ridged greave with side guards.",{add:["greave","ridges","sides"]}],["nightops","Night Ops","Thigh plate and lamp.",{add:["thigh","lamp","plate"]}],["juggernaut","Juggernaut","Every plate available.",{r:.066,add:["greave","thigh","sides","studs"]}],["ranger","Ranger","Layered cap and ridges.",{add:["cap2","ridges"]}],["knight","Knight","Fin, sides and full greave.",{r:.058,add:["fin","sides","greave"]}],["bruiser","Bruiser","Spike, studs and thigh guard.",{r:.06,add:["spike","studs","thigh"]}],["vanguardk","Forward","Layered cap, lamp and greave.",{add:["cap2","lamp","greave"]}]];function tr(n,e,t,i=0){return e.map(([s,r,a,o],l)=>(n[s]=t(o),{id:s,name:r,desc:a,price:vv[l]+i}))}var is={helmet:tr(ql,Mv,Sv,200),chest:tr(Yl,Ev,wv),shoulder:tr(To,Rv,Av),wrist:tr(Xd,Cv,Pv),utility:tr(qd,kv.map(([n,e,t,i])=>[n,e,t,{add:i}]),Lv),knees:tr(Yd,Nv,Uv)};function Gr(n,e,{h:t=.13,w:i=.075,slots:s=!0,x:r=.125}={}){for(let a of[1,-1])if(f(n,C(i,t,.27,.018,e.primary),a*r,.47,-.01,0,0,a*-.12),f(n,C(i*.9,t*.6,.05,.012,e.primary),a*(r+.005),.46,.13,.35,0,a*-.12),s)for(let o of[.07,-.06])f(n,C(i*.55,.012,.04,.003,e.dark),a*r,.47+t/2,o,0,0,a*-.12)}function Ov(n,e,t=3,i=.3){for(let s of[1,-1])for(let r=0;r<t;r++)f(n,C(.012,.012,.07,.004,e.dark),s*.218,i-r*.03,.05,0,s*.5,0)}function Fv(n,e,t=.2){for(let i of[1,-1])f(n,C(.02,.05,.03,.006,e.dark),i*.215,t,.03),f(n,C(.006,.03,.008,.002,e.accentWhite),i*.227,t,.03)}var Bv={bastionplate(n,e){cn(n,e,1.04),Gr(n,e),Ov(n,e),f(n,te([[-.07,.04],[.07,.04],[.05,-.05],[-.05,-.05]],.03,e.secondary,.008),0,.15,.15,-.15),f(n,C(.05,.02,.012,.004,e.dark),0,.42,.155)},rockslide(n,e){cn(n,e,1.08);for(let t of[1,-1])f(n,te([[0,.06],[.12,.05],[.13,-.04],[.02,-.07]],.04,e.primary,.01),t*.02,.37,.16,0,t>0?0:Math.PI,0),f(n,te([[0,.04],[.09,.03],[.1,-.04],[.01,-.05]],.035,e.primary,.01),t*.03,.22,.155,0,t>0?0:Math.PI,0),f(n,C(.07,.1,.24,.02,e.primary),t*.17,.44,-.01,0,0,t*-.3);f(n,C(.05,.07,.03,.01,e.primary),0,.06,.13),f(n,te([[-.05,.03],[.05,.03],[.03,-.03],[-.03,-.03]],.03,e.primary,.008),0,.29,.17)},carrier(n,e){cn(n,e),Gr(n,e,{h:.1}),f(n,C(.035,.3,.02,.006,e.dark),0,.3,.165);for(let t of[.4,.3,.2])f(n,C(.05,.016,.026,.004,e.metal),0,t,.172);for(let t of[1,-1])f(n,C(.012,.22,.014,.004,e.dark),t*.11,.33,.16),f(n,C(.04,.02,.012,.004,e.dark),t*.12,.25,.165);f(n,C(.08,.04,.012,.004,e.dark),0,.27,-.2)},sensorrig(n,e){cn(n,e),Gr(n,e),f(n,C(.17,.055,.05,.012,e.dark),0,.12,.14);for(let t=0;t<4;t++)f(n,C(.024,.03,.01,.004,e.metal),-.054+t*.036,.12,.166);f(n,C(.12,.006,.006,.002,e.accentBlue),0,.148,.163);for(let t of[1,-1])for(let i of[.4,.36])f(n,C(.03,.014,.01,.003,e.dark),t*.07,i,.152)},wedge(n,e){cn(n,e),Gr(n,e,{h:.16,w:.07,x:.12}),f(n,te([[-.16,.12],[-.08,.12],[0,-.03],[.08,.12],[.16,.12],[.05,-.17],[-.05,-.17]],.035,e.primary,.01),0,.3,.155),f(n,C(.06,.07,.03,.01,e.primary),0,.1,.14),f(n,C(.03,.008,.008,.003,e.accentWhite),0,.125,.157),Fv(n,e)},desertcarrier(n,e){cn(n,e,1.03),f(n,te([[-.16,.06],[.16,.06],[.13,-.05],[-.13,-.05]],.03,e.primary,.01),0,.33,.16),f(n,te([[-.045,.03],[.045,.03],[.035,-.04],[0,-.06],[-.035,-.04]],.03,e.primary,.008),0,.22,.165);for(let[t,i]of[[-.015,.23],[.015,.23],[0,.2]])f(n,oe(.004,.004,.006,e.dark,6),t,i,.182,Math.PI/2);for(let t of[1,-1])f(n,C(.03,.1,.03,.006,e.dark),t*.2,.3,.06),f(n,C(.032,.03,.034,.006,e.metal),t*.2,.32,.06),f(n,C(.07,.11,.22,.02,e.primary),t*.15,.46,-.01,0,0,t*-.35)},bracerplate(n,e){cn(n,e,1.04),Gr(n,e,{h:.09,slots:!1});for(let t=0;t<3;t++)f(n,C(.06,.012,.012,.003,e.dark),0,.33-t*.025,.165);for(let t of[1,-1])f(n,te([[0,.05],[.1,.05],[.11,-.04],[0,-.05]],.03,e.primary,.008),t*.05,.32,.158,0,t>0?0:Math.PI,0),f(n,C(.02,.05,.014,.004,e.dark),t*.16,.2,.12,0,t*.6,0),f(n,C(.012,.03,.006,.002,e.metal),t*.166,.2,.128,0,t*.6,0);for(let t=0;t<3;t++)f(n,C(.2-t*.03,.035,.03,.01,e.primary),0,.17-t*.04,.13)},shadowplate(n,e){cn(n,e,1.03),f(n,C(.12,.1,.03,.012,e.primary),0,.3,.165),f(n,C(.09,.07,.012,.008,e.dark),0,.3,.181);let t=f(n,me(null),.06,.38,.15,0,0,-.75);f(t,C(.045,.34,.03,.01,e.primary),0,0,0);for(let i=-1;i<=1;i++)f(t,C(.03,.03,.012,.004,e.dark),0,i*.09,.018);for(let i of[1,-1])f(n,He(.008,.016,e.metal,3),i*.13,.22,.15,Math.PI/2)}};Object.assign(Yl,Bv,Fd);function ci(n,e){let t=f(n,me(null),.075,.035,0,0,0,-.3,1.25);e(t)}var zv={ribbed:(n,e)=>ci(n,t=>{f(t,C(.16,.15,.24,.035,e.primary),0,0,0),f(t,C(.12,.04,.18,.015,e.primary),-.01,.085,0);for(let i of[.01,-.03])f(t,C(.012,.014,.08,.004,e.dark),.082,i,.02);f(t,C(.05,.02,.012,.004,e.dark),.03,-.06,.12)}),tiered:(n,e)=>ci(n,t=>{f(t,Se(.13,e.primary,20,10,0,Math.PI*2,0,Math.PI/2),0,-.04,0,0,0,0,[1,1.1,1.05]),f(t,C(.1,.05,.2,.02,e.primary),-.01,.1,0),f(t,C(.07,.04,.16,.015,e.primary),-.01,.14,0),f(t,C(.06,.016,.012,.004,e.dark),.04,-.06,.12)}),inset:(n,e)=>ci(n,t=>{f(t,C(.17,.14,.27,.03,e.primary),0,0,0),f(t,C(.012,.09,.12,.006,e.primary),.09,0,0),f(t,C(.01,.07,.1,.004,e.secondary),.093,0,0),f(t,C(.1,.04,.12,.012,e.primary),-.02,.085,0)}),device:(n,e)=>ci(n,t=>{f(t,C(.15,.15,.23,.035,e.primary),0,0,0),f(t,C(.04,.12,.08,.01,e.dark),.09,0,0),f(t,C(.006,.01,.03,.002,e.accentWhite),.112,.045,0);for(let i of[0,-.03])f(t,C(.012,.012,.05,.004,e.dark),.07,i,-.08);f(t,C(.11,.04,.16,.015,e.primary),-.01,.085,0)}),beacon:(n,e)=>ci(n,t=>{f(t,C(.17,.15,.25,.04,e.primary),0,0,0),f(t,C(.07,.05,.1,.012,e.primary),-.02,.09,0),f(t,C(.012,.05,.035,.004,e.dark),.088,.02,.04),f(t,C(.012,.006,.03,.002,e.accentWhite),.088,-.06,.11),f(t,C(.08,.012,.012,.003,e.dark),.02,-.06,.128)}),peaked:(n,e)=>ci(n,t=>{f(t,te([[-.12,-.08],[.12,-.08],[.1,.04],[.02,.15],[-.04,.15],[-.1,.04]],.15,e.primary,.02),0,0,0,0,Math.PI/2,0);for(let[i,s]of[[.04,.02],[.04,-.02],[.01,.02],[.01,-.02]])f(t,oe(.005,.005,.006,e.dark,6),.078,i,s,0,0,Math.PI/2);for(let i=0;i<3;i++)f(t,C(.012,.008,.05,.002,e.dark),.078,-.04-i*.012,0)}),antenna:(n,e)=>ci(n,t=>{f(t,te([[-.12,-.07],[.12,-.07],[.12,.04],[.05,.1],[-.05,.1],[-.12,.04]],.16,e.primary,.016),0,0,0,0,Math.PI/2,0),f(t,C(.012,.07,.04,.004,e.metal),.085,-0,0);for(let i of[-.05,.05])f(t,oe(.006,.006,.12,e.metal,6),0,.15,i,i*3,0,0),f(t,C(.02,.02,.02,.004,e.dark),0,.1,i)}),handle:(n,e)=>ci(n,t=>{f(t,Se(.13,e.primary,20,10,0,Math.PI*2,0,Math.PI/2),0,-.03,0,0,0,0,[1,.9,1.1]),f(t,C(.15,.06,.22,.02,e.primary),0,-.07,0);for(let i of[.07,-.07])f(t,te([[-.03,.03],[.03,.03],[.04,0],[.02,-.03],[-.02,-.03],[-.04,0]],.01,e.dark,.003),.09,0,i,0,Math.PI/2,0);f(t,Le(.025,.007,e.dark,Math.PI,4,12),0,.09,0)}),crimsonfacet:(n,e)=>ci(n,t=>{f(t,le([[.13,-.08],[.135,-.02],[.11,.04],[.06,.08],[0,.09]],.02,-20*j,220*j,e.primary,6),0,0,0,0,0,0,[1,1,1.1]),f(t,C(.09,.03,.08,.01,e.metal),-.01,.09,0),f(t,C(.012,.06,.04,.006,e.metal),.13,-.03,0),f(t,C(.03,.05,.03,.006,e.primary),.12,.02,0)})};Object.assign(To,zv,zd);Object.assign(ql,Id,Nd);function Zd(n,e,t,i){let s=!i,r=(a,o,l)=>{if(!(!s&&i!==a))for(let c of[].concat(o))js(c),(l[e[a]]||Object.values(l)[0])(c,t),Ei(c,!0)};return r("helmet",n.helmet,ql),r("chest",n.chest,Yl),r("shoulderL",n.shoulderL,To),r("shoulderR",n.shoulderR,To),r("wrist",[n.wristL,n.wristR],Xd),r("utility",n.utility,qd),r("knees",[n.kneeL,n.kneeR],Yd),n.chest.userData.emblem}var Ci=Math.PI/180,qr=[[0,-.095],[.08,-.08],[.105,-.04],[.11,0],[.1,.05],[.08,.092],[.052,.12],[.026,.136],[0,.142]],rs=[1.2,1,.55],Po=[[0,-.01],[.085,0],[.09,.045],[.075,.09],[.048,.125],[.02,.142],[0,.146]],Co=[1.12,1,.42],Pi=Math.PI/2;function $l(n,e){for(let t=0;t<n.length-1;t++){let[i,s]=n[t],[r,a]=n[t+1];if(e>=s&&e<=a)return i+(r-i)*((e-s)/(a-s||1))}return 0}function Jd(n,e,t,i=4){let s=[];for(let r=0;r<=i;r++){let a=n+(e-n)*r/i;s.push([Math.max(.006,$l(qr,a)+t),a])}return s}var Io=(n,e)=>n.map(([t,i])=>[Math.max(.006,t+e),i]);function Qd(n,e,t){f(n,rt(qr,e.skin,28,Math.PI/2,Math.PI),0,0,0,Pi,0,0,rs),f(n,rt(Io(qr,-.006),e.mouth2,24),0,-.002,0,Pi,0,0,[rs[0],1,.06]);for(let r of[1,-1]){for(let a=0;a<9;a++){let o=-.05+a*.022,l=r*$l(qr,o)*rs[0]*.98;f(n,Se(.012,e.tooth,8,6),l,-.002,o,0,0,0,[.7,.55,1.2]),a>0&&f(n,He(.0055,.03,e.tooth,5),l*.9,-.016,o,Math.PI+.35,0,0)}f(n,He(.009,.075,e.tooth,6),r*.034,-.035,.1,Math.PI+.45,0,r*.1),f(n,Se(.013,e.eye,14,10),r*.121,.014,.04,0,0,0,[.7,1,1.2]),f(n,Wn(.0015,.018,.004,e.dark),r*.1302,.014,.041),f(n,Se(.012,e.skin,10,8),r*.12,0,.04,0,0,0,[.9,.5,1.8]),f(n,Se(.007,e.dark,6,5),r*.018,.016,.13),f(n,Se(.006,e.dark,6,5),r*.094,-.004,.09)}let i=t.jaw=me(n,0,-.012,-.07,.3);f(i,rt(Po,e.skin,24,-Math.PI/2,Math.PI),0,0,0,Pi,0,0,Co),f(i,rt(Io(Po,-.008),e.mouth2,20),0,.002,.004,Pi,0,0,[Co[0],1,.05]),f(i,rt(Io(Po,-.03),e.tooth,18,-Math.PI/2,Math.PI),0,-.004,.02,Pi,0,0,[Co[0]*.9,.85,.5]);for(let r of[1,-1])for(let a=1;a<9;a++){let o=a*.016;f(i,He(.005,.026,e.tooth,5),r*$l(Po,o)*Co[0]*.92,.012,o,-.35,0,0)}let s=me(i,0,.008,.03,-.1);f(s,Fn(.006,.1,e.mouth2),0,0,.06,Math.PI/2,0,0);for(let r of[1,-1])f(s,Fn(.0035,.03,e.mouth2),r*.006,0,.13,Math.PI/2,r*.3,0)}function Hv(n,e,t){let i=t.k||1,s=(t.cov||116)*Ci;f(n,le(Io(qr,.014),.02,Math.PI-s/2,s,e.primary,34),0,0,0,Pi,0,0,[rs[0]*i,i,rs[2]*i*1.08]);for(let r of[1,-1])f(n,te([[0,0],[.1,.004],[.12,-.012],[.01,-.014]],.026,e.secondary,.006),r*.11,.036,-.035,0,-Math.PI/2,-r*.35);for(let r=0;r<3;r++){let a=-.065+r*.055;f(n,le(Jd(a,a+.045,.026),.012,Math.PI-.35,.7,r%2?e.primary:e.secondary,14),0,0,0,Pi,0,0,rs)}f(n,le(Jd(.085,.138,.022),.014,Math.PI-.9,1.8,e.secondary,16),0,0,0,Pi,0,0,rs);for(let r of[1,-1])f(n,te([[0,.03],[.08,.02],[.07,-.04],[0,-.04]],.016,e.primary,.005),r*.122,-.012,-.08,0,r*Math.PI/2-r*.1,0)}function Kd(n,e,{r:t=.22,w:i=75,tilt:s=-.85,y:r=.02,z:a=-.06,mat:o,sy:l=1,split:c=!1}={}){let h=[[.06,0],[.1,.02],[t*.7,.05],[t,.065]],d=f(n,me(null),0,r,a,s,0,0,[1,l,1]),u=o||e.primary;if(c)for(let p of[1,-1])f(d,le(h,.014,(p>0?12:-i)*Ci,(i-12)*Ci,u,20),0,0,0,-Math.PI/2,0,0);else f(d,le(h,.014,-i*Ci,2*i*Ci,u,28),0,0,0,-Math.PI/2,0,0);return{holder:d,prof:h,r:t,w:i}}function jd(n,e){let t=[];for(let i=0;i<=e;i++){let s=(-n.w+2*n.w*i/e)*Ci;t.push([Math.sin(s)*n.r,Math.cos(s)*n.r,-.065,s])}return t}var ss={frill:(n,e)=>ss._f(n,e,{}),frillLarge:(n,e)=>ss._f(n,e,{r:.3,w:82}),frillTall:(n,e)=>ss._f(n,e,{r:.26,w:55,sy:1.35,tilt:-.6}),frillSplit:(n,e)=>ss._f(n,e,{r:.26,w:85,split:!0}),_f(n,e,t){let i=Kd(n,e,t);return n.userData.frill=i,i},frillDouble:(n,e)=>{ss._f(n,e,{r:.28,w:80}),Kd(n,e,{r:.2,w:70,tilt:-1.1,mat:e.secondary,z:-.04})},spikes:(n,e)=>{let t=n.userData.frill;if(t)for(let[i,s,r,a]of jd(t,t.w>70?8:6))f(t.holder,He(.016,.08,e.secondary,6),i*1.12,s*1.12,r,0,0,-a)},scallops:(n,e)=>{let t=n.userData.frill;if(t)for(let[i,s,r]of jd(t,10))f(t.holder,Se(.022,e.secondary,8,6),i*1.02,s*1.02,r,0,0,0,[1,1,.5])},rimGlow:(n,e)=>{let t=n.userData.frill;t&&f(t.holder,Le(t.r*.93,.005,e.glow,2*t.w*Ci,4,32),0,0,-.064,0,0,Math.PI/2-t.w*Ci)},fenestra:(n,e)=>{let t=n.userData.frill;if(t)for(let i of[1,-1])f(t.holder,Se(.035,e.glow,12,8),i*t.r*.42,t.r*.6,-.052,0,0,0,[1,1.3,.3])},browHorns:(n,e)=>{for(let t of[1,-1])f(n,He(.02,.2,e.tooth,10),t*.07,.09,.03,1.05,0,-t*.18)},longHorns:(n,e)=>{for(let t of[1,-1])f(n,He(.026,.32,e.tooth,10),t*.075,.11,0,1,0,-t*.22)},noseHorn:(n,e)=>f(n,He(.018,.09,e.tooth,8),0,.055,.1,.55,0,0),sideHorns:(n,e)=>{for(let t of[1,-1])f(n,He(.022,.16,e.secondary,8),t*.16,.03,-.1,0,0,-t*1.25)},glow:(n,e)=>{for(let t of[1,-1])f(n,C(.01,.01,.17,.004,e.glow),t*.045,.074,.01,.12,t*.12,0)},gem:(n,e)=>{f(n,Se(.02,e.glow,12,10),0,.078,.045),f(n,Le(.022,.006,e.secondary,Math.PI*2,4,16),0,.078,.045,1.2)},crown:(n,e)=>{for(let t=-2;t<=2;t++)f(n,He(.016,.1-Math.abs(t)*.015,e.secondary,6),t*.035,.085,-.03-Math.abs(t)*.01,-.5,0,-t*.25)},cheekPlates:(n,e)=>{for(let t of[1,-1])f(n,te([[0,.02],[.12,.02],[.1,-.03],[0,-.04]],.014,e.secondary,.004),t*.135,-.002,-.03,0,t*Math.PI/2,0)}};Object.assign(ss,{sweptSpikes:(n,e)=>{for(let[t,i,s,r,a]of[[0,.07,-.02,1.25,0],[.05,.06,-.04,.9,-.35],[-.05,.06,-.04,.9,.35]])f(n,te([[0,0],[.2*r,.03],[.3*r,.11*r],[.12*r,.03]],.022,e.primary,.006),t,i,s+.08,0,Math.PI/2,a)},sweptFin:(n,e)=>{f(n,te([[0,0],[.18,.02],[.34,.12],[.36,.16],[.14,.06]],.03,e.primary,.008),0,.06,.12,0,Math.PI/2),f(n,te([[0,0],[.16,.01],[.3,.09],[.12,.04]],.034,e.secondary,.006),0,.055,.1,0,Math.PI/2)},eyeSlits:(n,e)=>{for(let t of[1,-1])f(n,C(.006,.008,.05,.003,e.glow),t*.13,.03,.02,0,t*.2,0)},jawGuards:(n,e)=>{for(let t of[1,-1])f(n,te([[0,.03],[.1,.02],[.08,-.05],[0,-.06]],.016,e.primary,.005),t*.128,-.03,-.02,0,t*Math.PI/2,0),f(n,He(.008,.045,e.tooth,6),t*.11,-.07,.06,Math.PI,0,0)},sideBars:(n,e)=>{for(let t of[1,-1])for(let i of[0,.05])f(n,C(.016,.09,.022,.005,e.secondary),t*.13,-.04,i);for(let t of[1,-1])f(n,C(.02,.04,.06,.006,e.primary),t*.135,.01,-.06)}});var eu=[["bloodfang","Swept blade crest, glowing eye slits and fanged jaw guards.",{add:["sweptSpikes","eyeSlits","jawGuards"]}],["stormcrest","Two-tone swept fin with barred jaw guards.",{add:["sweptFin","eyeSlits","sideBars"]}],["stalker","Low armored cap with a short frill.",{add:["frill"]}],["prowler","Night-raid cap with glowing channels and brow horns.",{add:["frill","glow","browHorns"]}],["crested","Tall ceremonial frill. Marks a veteran.",{add:["frillTall","scallops"]}],["tempest","Long brow horns and a glowing frill rim.",{add:["frill","longHorns","rimGlow"]}],["warlord","Huge spiked double frill of a fleet commander.",{k:1.04,add:["frillDouble","spikes","gem","noseHorn"]}],["asp","Compact cap with a nose horn.",{add:["noseHorn"]}],["cobra","Hood-wide frill like a striking serpent.",{add:["frillLarge","glow"]}],["mamba","Sleek cap with glowing channels.",{add:["glow","cheekPlates"]}],["krait","Split frill with banded plates.",{add:["frillSplit","cheekPlates"]}],["taipan","Spiked frill and nose horn.",{add:["frill","spikes","noseHorn"]}],["adder","Sideways horns for ramming.",{add:["sideHorns","gem"]}],["boomslang","Scalloped frill with a jeweled brow.",{add:["frill","scallops","gem"]}],["viper","Three-horned brawler cap.",{add:["browHorns","noseHorn","cheekPlates"]}],["sidewinder","Split frill with side horns.",{add:["frillSplit","sideHorns"]}],["rattler","Spiked frill rim and glowing channels.",{add:["frill","spikes","glow"]}],["hydra","Crown of short horns over a large frill.",{k:1.03,add:["frillLarge","crown"]}],["wyrm","Elder frill with glowing eye-spots.",{add:["frillTall","fenestra","rimGlow"]}],["drake","Long horns and a scalloped frill.",{add:["frill","longHorns","scallops"]}],["gorgon","Glowing eye-spots and a spiked frill.",{add:["frillLarge","fenestra","spikes"]}],["leviathan","Massive double frill and side horns.",{k:1.05,add:["frillDouble","sideHorns"]}],["naga","Temple cap with crown and gem.",{add:["crown","gem","glow"]}],["coil","Split frill with glowing rim.",{add:["frillSplit","rimGlow","noseHorn"]}],["ferdelance","Lance-horned champion cap.",{add:["frill","longHorns","noseHorn","cheekPlates"]}],["copperhead","Three horns over a scalloped frill.",{add:["frillLarge","scallops","browHorns","noseHorn"]}],["python","Supreme frill: double, spiked, glowing, crowned.",{k:1.06,add:["frillDouble","spikes","rimGlow","longHorns","gem"]}]];function Vv(n){return(e,t)=>{e.userData.frill=null,Hv(e,t,n);for(let i of n.add)ss[i](e,t)}}var tu=Object.fromEntries(eu.map(([n,,e])=>[n,Vv(e)])),Zl=Object.fromEntries(eu.map(([n,e])=>[n,e]));var Tx=Math.PI/180,as=n=>n.map(([e,t])=>[-e,t]).reverse(),Gv=[[0,-.095],[.08,-.08],[.105,-.04],[.11,0],[.1,.05],[.08,.092],[.052,.12],[.026,.136],[.004,.142]],Wv=oi(Gv.map(([n,e])=>[n+.012,e]));function Xv(n,e,t,i){let s=f(n,me(null),0,0,0,0,0,0,[1.2,.5940000000000001,1]),r=(a,o,l={})=>f(s,li(a,o,{r:Wv,axis:"z",key:`eh:${i}:${l.k||""}`,depth:.018,bevel:.005,maxEdge:.022,d:0,...l}));r([[-.07,.06],[.07,.06],[.05,.135],[-.05,.135]],e.secondary,{k:"snout",depth:.02}),r([[-.12,-0],[.12,-0],[.1,.056],[-.1,.056]],e.primary,{k:"crownF",depth:.022}),r([[-.13,-.09],[.13,-.09],[.13,-.004],[-.13,-.004]],e.primary,{k:"crownB",depth:.022});for(let a of[1,-1]){let o=[[.08,-.02],[.17,-0],[.175,.07],[.12,.09],[.08,.06]];if(r(a>0?o:as(o),e.primary,{k:"brow"+a,depth:.026,d:.006}),t.eyeSlits){let l=[[.13,.02],[.17,.035],[.168,.045],[.128,.03]];r(a>0?l:as(l),e.glow,{k:"eslit"+a,depth:.006,d:.03,bevel:.0015})}if(t.jaw){let l=[[.17,-.07],[.27,-.06],[.29,.02],[.25,.06],[.18,.04]];r(a>0?l:as(l),t.jawMat==="secondary"?e.secondary:e.primary,{k:"jaw"+a,depth:.02,d:.004})}}r([[-.006,-.09],[.006,-.09],[.006,.13],[-.006,.13]],e.dark,{k:"seam",depth:.004,d:.02,bevel:.0015}),t.extra&&t.extra(n,e,s,r)}var qv={bloodfang:{eyeSlits:!0,jaw:!0,extra(n,e){for(let[t,i,s]of[[0,1.2,0],[.04,.85,-.35],[-.04,.85,.35]])f(n,te([[0,0],[.12*i,.012],[.3*i,.11*i],[.26*i,.12*i],[.1*i,.04]],.024,e.primary,.007),t,.055,.05,0,Math.PI/2,s),f(n,te([[.04*i,.016],[.22*i,.085*i],[.2*i,.09*i],[.04*i,.026]],.026,e.secondary,.004),t,.055,.05,0,Math.PI/2,s);for(let t of[1,-1])f(n,He(.008,.05,e.tooth,6),t*.135,-.075,.05,Math.PI,0,t*.1),f(n,He(.007,.04,e.tooth,6),t*.14,-.07,0,Math.PI,0,t*.1)}},stormcrest:{eyeSlits:!0,jaw:!0,jawMat:"secondary",extra(n,e){f(n,te([[0,0],[.16,.012],[.33,.12],[.36,.16],[.14,.06]],.034,e.primary,.009),0,.055,.12,0,Math.PI/2),f(n,te([[.02,.018],[.16,.024],[.3,.11],[.13,.05]],.038,e.secondary,.005),0,.055,.12,0,Math.PI/2);for(let t of[1,-1])for(let i of[0,.045])f(n,C(.016,.085,.022,.006,e.secondary),t*.145,-.05,i)}}},su=Object.fromEntries(Object.entries(qv).map(([n,e])=>[n,(t,i)=>Xv(t,i,e,n)])),ru=Array.from({length:13},(n,e)=>{let t=-.24+e*.04;return[Math.sqrt(Math.max(1e-4,.0625-t*t)),t]}),Yv=oi(ru);function nu(n,e,t,i){let s=f(n,me(null),0,-.02,0,0,0,0,[1.08,.85,.8]),r=(a,o,l={})=>f(s,li(a,o,{r:Yv,key:`eha:${i}:${l.k||""}`,depth:.022,bevel:.006,maxEdge:.034,d:.008,...l}));f(s,le(ru.slice(1,-1).map(([a,o])=>[a+.004,o]),.02,0,Math.PI*2,e.dark,36));for(let a of[1,-1]){let o=[[.012,-.12],[.2,-.06],[.26,.06],[.2,.17],[.06,.2],[.012,.14]];r(a>0?o:as(o),e.primary,{k:"pec"+a,depth:.034});let l=[[.05,.11],[.19,.08],[.22,.15],[.07,.19]];r(a>0?l:as(l),t.two?e.secondary:e.primary,{k:"pect"+a,depth:.016,d:.04});let c=[[.07,0],[.16,.03],[.155,.045],[.068,.016]];r(a>0?c:as(c),e.glow,{k:"slit"+a,depth:.006,d:.04,bevel:.0015}),r(ht(-.07,-.1,.07,.1,.02),e.primary,{k:"side",depth:.024,phi0:a*Math.PI/2})}r([[-.016,-.16],[.016,-.16],[.02,.15],[-.02,.15]],t.two?e.secondary:e.dark,{k:"keel",depth:.03,d:.012}),r([[-.22,-.1],[.22,-.1],[.24,.1],[.12,.19],[-.12,.19],[-.24,.1]],e.primary,{k:"back",depth:.03,phi0:Math.PI});for(let a=0;a<2;a++)r(ht(-.12+a*.02,-.21+a*.045,.12-a*.02,-.17+a*.045,.012),a?e.primary:t.two?e.secondary:e.primary,{k:"abd"+a,depth:.02});t.collar?f(s,le([[.1,.17],[.13,.24],[.15,.3]],.02,.35,Math.PI*2-.7,e.primary,32),0,0,-.02,-.25):f(s,Le(.1,.022,t.two?e.secondary:e.primary,Math.PI*2,8,28),0,.2,.02,Math.PI/2-.3,0,0,[1.25,1.1,1]),n.userData.emblem=[-.12,.08,.22,-.45]}var au={bloodplate:(n,e)=>nu(n,e,{collar:!0},"bloodplate"),tidewall:(n,e)=>nu(n,e,{two:!0},"tidewall")},ou=[[.15,-.02],[.148,.03],[.13,.08],[.095,.12],[.05,.145],[0,.152]],$v=oi(ou);function iu(n,e,t,i){let s=f(n,me(null),.04,-.02,0,0,0,-.35,[1,.9,1.25]),r=(a,o,l={})=>f(s,li(a,o,{r:$v,key:`ep:${i}:${l.k||""}`,depth:.02,bevel:.006,maxEdge:.028,phi0:Math.PI/2,...l}));f(s,le(ou,.02,0,Math.PI*2,e.dark,36)),t.build(s,e,r,n)}var lu={hoodspike:(n,e)=>iu(n,e,{build(t,i,s){s([[-.2,-.02],[.2,-.02],[.17,.09],[0,.15],[-.17,.09]],i.primary,{k:"hood",depth:.028,lift:(r,a)=>Math.max(0,a-.04)*1.6*Math.max(0,1-Math.abs(r)/.15)}),s([[-.05,.02],[.05,.02],[.03,.12],[-.03,.12]],i.secondary,{k:"ridge",depth:.02,d:.026,lift:(r,a)=>Math.max(0,a-.04)*1.6}),f(t,Le(.022,.005,i.secondary,Math.PI*2,6,20),.165,.03,.04,0,Math.PI/2,0),f(t,Se(.012,i.glow,10,8),.168,.03,.04)}},"hoodspike"),sweptcrown:(n,e)=>iu(n,e,{build(t,i,s,r){s([[-.2,-.02],[.2,-.02],[.2,.06],[.1,.13],[-.1,.13],[-.2,.06]],i.primary,{k:"shell",depth:.026});for(let a of[1,-1]){let o=[[.04,.02],[.2,0],[.24,.05],[.1,.1]];s(a>0?o:as(o),i.secondary,{k:"wing"+a,depth:.018,d:.028,lift:(l,c)=>Math.max(0,Math.abs(l)-.12)*.8})}s([[-.16,.005],[.16,.005],[.16,.012],[-.16,.012]],i.glow,{k:"glow",depth:.005,d:.028,bevel:.0015}),f(t,te([[0,0],[.16,.02],[.22,.1],[.06,.05]],.02,i.secondary,.006),.05,.12,0,0,Math.PI/2,-.3)}},"sweptcrown")};var ft=Math.PI/180,Zv=[[.13,-.06],[.125,.06],[.14,.18],[.17,.3],[.18,.4],[.17,.48],[.13,.54],[.07,.58]];function cu(n){let e=me(null),t={root:e,fingers:{}},i=t.pelvis=me(e,0,1.16,0),s=[1.3,1,.92];f(i,rt([[.11,-.1],[.145,-.04],[.15,.02],[.14,.08]],n.suit,22),0,0,0,0,0,0,s),f(i,le([[.152,.02],[.156,.075]],.02,0,Math.PI*2,n.secondary,30),0,0,0,0,0,0,s),f(i,le([[.159,.04],[.16,.05]],.006,0,Math.PI*2,n.glow,30),0,0,0,0,0,0,s),f(i,Se(.03,n.glow,12,8),0,.048,.148),f(i,Le(.036,.008,n.metal,Math.PI*2,6,18),0,.048,.146),f(i,le([[.1,-.32],[.13,-.18],[.15,-.06],[.155,0]],.014,-24*ft,48*ft,n.primary,20),0,0,.01,0,0,0,[1.3,1,.98]),f(i,le([[.096,-.3],[.098,-.18],[.1,-.06]],.004,-5*ft,10*ft,n.glow,6),0,0,.03,0,0,0,[1.3,1,1.3]),f(i,le([[.11,-.3],[.14,-.15],[.155,0]],.014,150*ft,60*ft,n.primary,20),0,0,-.01,0,0,0,[1.3,1,.98]);for(let c of[1,-1])f(i,le([[.16,-.16],[.168,-.07],[.162,0]],.014,(c>0?60:-120)*ft,60*ft,n.secondary,20),0,0,0,0,0,0,s),Wt(i,n.metal,[[c*.205,-.03,0,0,0,Math.PI/2]],.008);for(let c of[1,-1]){let h=c>0?"L":"R",d=me(i,c*.13,-.04,0);f(d,rt([[.06,-.47],[.075,-.4],[.1,-.26],[.115,-.12],[.11,-.02],[.085,.04]],n.suit),0,0,0,0,0,0,[1,1,1.15]);let u=me(d,0,-.46,0);f(u,Se(.075,n.suit),0,0,0),f(u,rt([[.042,-.43],[.05,-.34],[.07,-.2],[.072,-.1],[.062,0]],n.suit),0,0,0);let p=me(u,0,-.42,0);f(p,Se(.058,n.skin,14,10),0,0,0),f(p,rt([[.07,-.3],[.068,-.22],[.072,-.1],[.06,0]],n.skin),0,0,0,0,0,0,[1.15,1,1.05]),f(p,le([[.075,-.27],[.08,-.18],[.075,-.08]],.016,120*ft,120*ft,n.secondary,18),0,0,0),f(p,He(.02,.09,n.tooth,6),0,-.02,-.05,-2.3,0,0);let y=me(p,0,-.3,0);Jv(y,n,c),t["thigh"+h]=me(d),t["shin"+h]=me(u),c<0&&(t["thigh"+h].scale.x=-1,t["shin"+h].scale.x=-1),t["hipJ"+h]=d,t["kneeJ"+h]=u,t["ankleJ"+h]=p,t["foot"+h]=y}let r=t.torso=me(i,0,.08,0);f(r,rt(Zv,n.suit,26),0,0,0,0,0,0,[1.45,1,.95]),t.chest=me(r,0,.36,0),t.chest.scale.setScalar(1.15);let a=t.neck=me(r,0,.55,.03);f(a,rt([[.095,-.02],[.08,.08],[.07,.16],[.068,.24]],n.skin,16),0,0,0,0,0,0,[1,1,1.15]);for(let c=0;c<4;c++)f(a,He(.014,.05,n.skin,5),0,.03+c*.06,-.07,-1.9,0,0);let o=t.head=me(a,0,.25,.02);o.scale.setScalar(1.6),Qd(o,n,t),t.helmet=me(o);for(let c of[1,-1]){let h=c>0?"L":"R",d=me(r,c*.35,.49,0);f(d,Se(.1,n.suit),0,0,0),(t["shoulder"+h]=me(d)).scale.set(c<0?-1.2:1.2,1.2,1.2),f(d,rt([[.06,-.37],[.072,-.3],[.092,-.18],[.1,-.08],[.095,0]],n.suit),0,0,0);let p=me(d,0,-.37,0);f(p,Se(.068,n.suit),0,0,0),f(p,rt([[.05,-.33],[.056,-.28],[.076,-.15],[.078,-.06],[.066,0]],n.suit),0,0,0),(t["wrist"+h]=me(p,0,-.16,0)).scale.set(c<0?-1.12:1.12,1.05,1.12);let _=me(p,0,-.35,0);t.fingers[h]=Kv(_,n,c),t["arm"+h]=d,t["elbow"+h]=p,t["hand"+h]=_}let l=[];return e.traverse(c=>{c.isGroup&&l.push(c)}),l.forEach(c=>Ei(c,!1)),{root:e,rig:t}}function Jv(n,e,t){f(n,Se(.095,e.skin,22,16),0,.012,.03,0,0,0,[1.15,.72,1.3]),f(n,Se(.07,e.skin,16,12),0,0,-.06,0,0,0,[1.05,.75,.9]);for(let i of[1,-1]){let s=me(n,i*.05,-.005,.11,0,i*.12,0);f(s,Se(.058,e.skin,18,14),0,0,.02,0,0,0,[.95,.85,1.25]),f(s,Se(.042,e.skin,16,12),0,-.004,.08,0,0,0,[.95,.85,1]),f(s,Se(.03,e.tooth,14,10,0,Math.PI*2,0,Math.PI/2),0,.004,.11,.9,0,0,[1,.8,1.2]),f(s,Se(.044,e.secondary,14,8,0,Math.PI*2,0,Math.PI/2),0,.022,.03,.2,0,0,[1,.45,1.3])}f(n,Se(.09,e.secondary,18,10,0,Math.PI*2,0,Math.PI/2),0,.03,0,.1,0,0,[1.05,.5,1.2]),f(n,Le(.06,.008,e.glow,Math.PI,4,16),0,.05,0,-Math.PI/2+.1,0,Math.PI,[1.2,1,1])}function Kv(n,e,t){f(n,Se(.055,e.skin,14,10),0,-.03,0,0,0,0,[.75,1.2,1]),f(n,C(.03,.06,.07,.01,e.secondary),t*.035,-.025,0);let i=[];for(let r=0;r<3;r++){let a=(r-1)*.032,o=me(n,0,-.085,a,(r-1)*.25,0,-t*.3),l={f:o};f(o,Fn(.015,.05,e.skin),0,-.035,0);let c=me(o,0,-.07,0,0,0,-t*.45);l.f2=c,i.push(l),f(c,Fn(.013,.035,e.skin),0,-.025,0),f(c,He(.012,.055,e.tooth,6),0,-.07,0,Math.PI,0,t*.3)}let s=me(n,-t*.02,-.04,.05,.9,0,-t*.4);return f(s,Fn(.016,.045,e.skin),0,-.03,0),f(s,He(.012,.045,e.tooth,6),0,-.075,0,Math.PI,0,0),i}function sr(n,e,t=1,i=1,s=1){f(n,Se(.14,e.primary,22,12,0,Math.PI*2,0,Math.PI*.55),0,.03,-.05,0,0,0,[.88*t,.8*i,1.35*s]),f(n,te([[-.065,0],[.065,0],[.05,.03],[0,.045],[-.05,.03]],.13,e.secondary,.008),0,.062,.1,.12);for(let r of[1,-1])f(n,te([[0,.02],[.17,.03],[.2,-.02],[.02,-.05]],.02,e.primary),r*.1,0,-.06,0,r*Math.PI/2,0)}var Jl={stalker(n,e){sr(n,e),f(n,te([[0,0],[.28,0],[.33,.05],[.05,.05]],.02,e.secondary),0,.11,.1,0,Math.PI/2)},prowler(n,e){sr(n,e);for(let t of[1,-1])f(n,te([[0,0],[.22,.06],[.26,.12],[.03,.05]],.018,e.secondary),t*.11,.05,.04,0,t>0?Math.PI/2+.25:Math.PI/2-.25,0),f(n,C(.015,.02,.2,.005,e.glow),t*.05,.1,0,.1);f(n,C(.04,.03,.28,.01,e.secondary),0,.14,-.04,.1)},crested(n,e){sr(n,e),f(n,te([[0,0],[.3,0],[.42,.22],[.3,.2],[.08,.06]],.025,e.secondary),0,.1,.1,0,Math.PI/2),f(n,te([[0,0],[.26,0],[.36,.17],[.08,.04]],.012,e.glow,.003),0,.125,.07,0,Math.PI/2)},tempest(n,e){sr(n,e,1.05,1.05,1.05);for(let t of[1,-1]){let i=f(n,me(null),t*.08,.1,-.08,-.9,0,t*-.35);f(i,He(.035,.26,e.secondary,10),0,.12,0),f(i,Le(.036,.008,e.glow,Math.PI*2,4,14),0,.02,0,Math.PI/2),f(n,C(.012,.012,.16,.004,e.glow),t*.04,.065,.14,.25,t*.15)}},warlord(n,e){sr(n,e,1.08,1.1,1.05),f(n,te([[0,0],[.12,0],[.1,.44],[.04,.36]],.03,e.secondary),0,.08,0,-.25,Math.PI/2);for(let t of[1,-1])f(n,te([[0,0],[.1,0],[.1,.32],[.04,.26]],.022,e.secondary),t*.07,.07,-.03,-.35,Math.PI/2,t*.3),f(n,te([[0,0],[.08,0],[.06,.24]],.015,e.glow,.003),t*.05,.1,-.02,-.3,Math.PI/2,t*.15);f(n,C(.17,.04,.05,.015,e.secondary),0,.07,.17,.3)}};function os(n,e,t=1){f(n,Se(.25,e.primary,26,16,0,Math.PI*2,0,Math.PI*.62),0,-.02,0,0,0,0,[1.05*t,.85*t,.78*t]),f(n,Se(.22,e.secondary,22,10,Math.PI*.25,Math.PI*.5,Math.PI*.35,Math.PI*.3),0,-.02,.03,0,0,0,[1.08*t,.95,.84*t]);for(let i of[1,-1])f(n,Le(.2*t,.005,e.glow,.9,4,18),0,-.02,.012,0,0,i>0?.25:Math.PI-1.15,[1.05,.75,1]),f(n,te([[0,0],[.09,.03],[.1,-.02],[.01,-.04]],.03,e.secondary,.008),i*.12,.1,.12,.3,i>0?-.5:Math.PI+.5,0);for(let i=0;i<3;i++){let s=-.24+i*.043;f(n,le([[.121+i*.006,s],[.125+i*.006,s+.034]],.012,-72*ft,144*ft,i%2?e.primary:e.secondary,24),0,0,0,0,0,0,[1.45,1,.95])}f(n,C(.016,.12,.012,.005,e.glow),0,-.2,.128,.1),f(n,Le(.085,.022,e.secondary,Math.PI*2,8,24),0,.15,.02,Math.PI/2-.3,0,0,[1.25,1.1,1]),f(n,Se(.24,e.primary,22,12,Math.PI*.62,Math.PI*.76,.25,Math.PI*.5),0,-.04,-.02,0,0,0,[1.05*t,.9*t,.85*t]);for(let i=0;i<3;i++)f(n,te([[0,0],[.09,0],[.03,.06]],.02,e.secondary,.006),0,.08-i*.09,-.22*t+i*.01,-.4,Math.PI/2);f(n,C(.014,.25,.014,.005,e.glow),0,-.02,-.215*t,-.15),Wt(n,e.metal,[[-.17,.05,.13,Math.PI/2,0,0],[.17,.05,.13,Math.PI/2,0,0]],.009),n.userData.emblem=[-.11,.04,.2*t,-.4]}var ko={skirmish(n,e){os(n,e)},raider(n,e){os(n,e),f(n,C(.03,.24,.02,.008,e.glow),0,-.04,.205,-.25);for(let t of[1,-1])f(n,C(.12,.03,.03,.01,e.secondary),t*.1,-.14,.15,0,t*.4)},champion(n,e){os(n,e,1.06),f(n,Se(.045,e.glow,14,10),0,.02,.21),f(n,Le(.06,.014,e.secondary,Math.PI*2,8,20),0,.02,.205);for(let t of[1,-1])f(n,te([[0,0],[.14,.04],[.16,-.04],[.02,-.06]],.03,e.secondary),t*.06,-.1,.17,0,t>0?0:Math.PI,0);n.userData.emblem=[-.13,.1,.205]},overseer(n,e){os(n,e,1.05),f(n,oe(.15,.2,.14,e.secondary,18,!0),0,.2,-.03,-.35);for(let t=0;t<3;t++)f(n,te([[0,0],[.12,0],[.04,.18-t*.03]],.02,e.secondary),0,.12-t*.12,-.24-t*.01,-.3,Math.PI/2);f(n,C(.02,.2,.02,.006,e.glow),0,0,-.235)}},rr={swept(n,e){f(n,Se(.15,e.primary,22,10,0,Math.PI*2,0,Math.PI/2),.04,0,0,0,0,-.35,[1,.75,1.3]),f(n,Se(.12,e.secondary,18,8,0,Math.PI*2,0,Math.PI/2),.06,.035,0,0,0,-.35,[1,.6,1.25]),f(n,Le(.148,.011,e.secondary,Math.PI*2,5,28),.04,0,0,Math.PI/2,-.35,0,[1,1.3,1]),f(n,Le(.152,.004,e.glow,Math.PI,4,20),.042,.004,0,Math.PI/2,-.35,0,[1,1.3,1]),Wt(n,e.metal,[[.1,.07,.08,0,0,-.35+Math.PI/2],[.1,.07,-.08,0,0,-.35+Math.PI/2]],.008)},flared(n,e){f(n,Se(.17,e.primary,22,10,0,Math.PI*2,0,Math.PI/2),.07,0,0,0,0,-.6,[1.1,.6,1.3]),f(n,te([[0,0],[.18,.06],[.2,-0],[.04,-.04]],.2,e.secondary),.08,.02,0,0,0,.1),f(n,Le(.175,.005,e.glow,Math.PI,4,20),.07,0,0,Math.PI/2,-.6,0,[1.1,1.3,1])},spined(n,e){rr.swept(n,e);for(let t=0;t<3;t++)f(n,He(.022,.16,e.secondary,6),.06+t*.03,.08-t*.03,-.08+t*.05,-.8,0,-.6)},crescent(n,e){f(n,te([[0,.12],[.2,.1],[.24,-.06],[.14,.02],[.02,0],[-.02,.06]],.3,e.primary),0,0,0,0,0,-.1),f(n,te([[.02,.1],[.2,.085],[.22,-.02],[.16,.04],[.03,.03]],.31,e.glow,0),0,.006,0,0,0,-.1)}},jv=[[.06,-.3],[.072,-.22],[.082,-.12],[.082,-.04],[.075,0]];function Lo(n,e){f(n,le(jv,.016,-55*ft,290*ft,e.primary,24),0,.12,0);for(let t of[.1,-.06])f(n,le([[.085,t-.015],[.088,t+.01]],.012,0,Math.PI*2,e.secondary,24));f(n,te([[0,0],[.16,0],[.13,.03],[.02,.03]],.02,e.secondary,.006),.075,.08,0,0,Math.PI/2,-Math.PI/2)}var hu={banded(n,e){Lo(n,e)},spurred(n,e){Lo(n,e),f(n,He(.025,.18,e.secondary,6),0,.1,-.09,-.5),f(n,He(.018,.12,e.secondary,6),.03,0,-.085,-.6)},gilded(n,e){Lo(n,e);for(let t of[.06,-.02,-.1])f(n,Le(.083,.005,e.glow,Math.PI*2,4,24),0,t,0,Math.PI/2)}},Qv=[[.085,-.4],[.11,-.28],[.122,-.14],[.118,-.05]],e2=[[.058,-.36],[.076,-.22],[.08,-.12],[.072,-.04]],$r={strider(n,e,t){f(n,le(Qv,.018,-70*ft,140*ft,t.primary),0,0,0,0,0,0,[1,1,1.18]),f(n,le([[.1,-.33],[.118,-.2],[.12,-.1]],.014,60*ft,60*ft,t.secondary),0,0,0),f(e,le(e2,.016,110*ft,140*ft,t.primary),0,0,0),f(e,C(.012,.18,.012,.004,t.glow),0,-.2,-.085)},raptor(n,e,t){$r.strider(n,e,t),f(e,te([[0,0],[.12,.02],[.18,-.06],[.04,-.05]],.1,t.secondary),0,.02,0,0,Math.PI/2,-.2),Wt(n,t.metal,[[0,-.2,.14],[0,-.3,.12]],.008)},bladed(n,e,t){f(n,le([[.09,-.42],[.118,-.28],[.13,-.14],[.126,-.04]],.02,-80*ft,160*ft,t.primary),0,0,0,0,0,0,[1,1,1.18]),f(n,le([[.11,-.35],[.126,-.2],[.128,-.1]],.016,55*ft,70*ft,t.secondary),0,0,0),f(e,le([[.062,-.38],[.082,-.22],[.086,-.12],[.078,-.03]],.018,100*ft,160*ft,t.primary),0,0,0),f(e,te([[0,0],[.04,0],[.02,-.28]],.02,t.blade,.003),0,-.04,-.12),f(e,C(.014,.24,.014,.005,t.glow),0,-.2,-.092)}},t2=[400,500,600,700,800,900,1e3,1100,1200,1400,1600,1800,2e3,2200,2500,2800,3200,3600,4e3,5e3],n2={lowcrest:(n,e)=>f(n,te([[0,0],[.28,0],[.33,.05],[.05,.05]],.02,e.secondary),0,.11,.1,0,Math.PI/2),tallcrest:(n,e)=>f(n,te([[0,0],[.3,0],[.42,.22],[.3,.2],[.08,.06]],.025,e.secondary),0,.1,.1,0,Math.PI/2),glowcrest:(n,e)=>f(n,te([[0,0],[.26,0],[.36,.17],[.08,.04]],.012,e.glow,.003),0,.125,.07,0,Math.PI/2),fan:(n,e)=>{for(let t of[-.5,0,.5])f(n,te([[0,0],[.22,0],[.3,.12],[.06,.05]],.014,e.secondary,.004),t*.12,.11,.02,0,Math.PI/2,t)},double:(n,e)=>{for(let t of[1,-1])f(n,te([[0,0],[.3,0],[.34,.06],[.05,.05]],.016,e.secondary,.004),t*.045,.1,.1,0,Math.PI/2,t*.2)},backswept:(n,e)=>f(n,te([[0,0],[.42,.03],[.48,.08],[.05,.045]],.016,e.secondary,.004),0,.115,.1,0,Math.PI/2),horns:(n,e)=>{for(let t of[1,-1]){let i=f(n,me(null),t*.08,.1,-.08,-.9,0,t*-.35);f(i,He(.035,.26,e.secondary,10),0,.12,0),f(i,Le(.036,.008,e.glow,Math.PI*2,4,14),0,.02,0,Math.PI/2)}},ram:(n,e)=>{for(let t of[1,-1])f(n,Le(.065,.018,e.secondary,Math.PI*1.35,6,18),t*.115,.05,-.08,0,Math.PI/2,.4)},spikes:(n,e)=>{for(let t=0;t<4;t++)f(n,He(.016,.08-t*.008,e.secondary,6),0,.13-t*.015,-.03-t*.055,-1.2)},sidefins:(n,e)=>{for(let t of[1,-1])f(n,te([[0,0],[.22,.06],[.26,.12],[.03,.05]],.018,e.secondary),t*.11,.05,.04,0,t>0?Math.PI/2+.25:Math.PI/2-.25,0)},glow:(n,e)=>{for(let t of[1,-1])f(n,C(.012,.012,.18,.004,e.glow),t*.05,.1,0,.1)},crown:(n,e)=>{f(n,te([[0,0],[.12,0],[.1,.44],[.04,.36]],.03,e.secondary),0,.08,0,-.25,Math.PI/2);for(let t of[1,-1])f(n,te([[0,0],[.1,0],[.1,.32],[.04,.26]],.022,e.secondary),t*.07,.07,-.03,-.35,Math.PI/2,t*.3)},snout:(n,e)=>{f(n,C(.085,.016,.2,.006,e.secondary),0,.035,.19,.12),f(n,C(.01,.006,.17,.002,e.glow),0,.045,.19,.12)},cheek:(n,e)=>{for(let t of[1,-1])f(n,te([[0,.03],[.1,.02],[.08,-.04],[0,-.03]],.014,e.secondary,.004),t*.085,-.01,0,0,Math.PI/2,0)},gem:(n,e)=>{f(n,Se(.022,e.glow,12,10),0,.105,.11),f(n,Le(.024,.006,e.secondary,Math.PI*2,4,16),0,.105,.11)},hood:(n,e)=>{for(let t of[1,-1])f(n,te([[0,0],[.12,.07],[.18,0],[.15,-.09],[.04,-.07]],.012,e.primary,.004),t*.09,-0,-.06,0,t*-1.2,0)},tusks:(n,e)=>{for(let t of[1,-1])f(n,He(.014,.09,e.tooth,8),t*.09,-.05,.08,Math.PI/2+.6,0,t*.2)},antlers:(n,e)=>{for(let t of[1,-1]){let i=f(n,me(null),t*.06,.12,-.06,-.5,0,-t*.5);f(i,He(.016,.22,e.secondary,6),0,.11,0),f(i,He(.01,.1,e.secondary,6),0,.12,0,.8,0,0),f(i,He(.01,.08,e.secondary,6),0,.06,0,-.8,0,0)}}};function i2(n){return(e,t)=>{sr(e,t,n.s||1,n.s||1,n.s||1);for(let i of n.add)n2[i](e,t)}}var s2=[["asp","Asp","Low hunting helm with a snout guard.",{add:["lowcrest","snout"]}],["cobra","Cobra","Hooded helm that flares like a striking serpent.",{add:["hood","glow","lowcrest"]}],["mamba","Mamba","Sleek backswept speed helm.",{add:["backswept","glow"]}],["krait","Krait","Banded twin-crest helm.",{add:["double","cheek"]}],["taipan","Taipan","Fanned crest of three blades.",{add:["fan","snout"]}],["adder","Adder","Ram-horned brawler helm.",{add:["ram","spikes"]}],["boomslang","Boomslang","Arboreal hunter with side fins and gem.",{add:["sidefins","gem"]}],["viper","Viper","Tusked ambush helm.",{add:["tusks","lowcrest","cheek"]}],["sidewinder","Sidewinder","Desert helm with spined crown.",{add:["spikes","sidefins"]}],["rattler","Rattler","Hood plates and rattling spines.",{add:["hood","spikes","snout"]}],["hydra","Hydra","Many-horned clan helm.",{s:1.05,add:["horns","fan"]}],["wyrm","Wyrm","Antlered elder helm.",{add:["antlers","gem"]}],["drake","Drake","Tall glowing crest with cheek guards.",{add:["tallcrest","glowcrest","cheek"]}],["gorgon","Gorgon","Hood, tusks and burning gem.",{add:["hood","tusks","gem"]}],["leviathan","Leviathan","Massive ram horns and crown.",{s:1.08,add:["ram","crown"]}],["naga","Naga","Temple helm with gem and twin crests.",{add:["double","gem","glow"]}],["coil","Coil","Spiral-horned stalker.",{add:["ram","backswept"]}],["ferdelance","Fer-de-Lance","Lance-crested champion helm.",{add:["backswept","tallcrest","snout"]}],["copperhead","Copperhead","Antlers, tusks and cheek armor.",{add:["antlers","tusks","cheek"]}],["python","Python","Supreme crown with glowing channels.",{s:1.1,add:["crown","glow","hood","gem"]}]],r2={line:(n,e)=>f(n,C(.03,.24,.02,.008,e.glow),0,-.04,.205,-.25),core:(n,e)=>{f(n,Se(.045,e.glow,14,10),0,.02,.21),f(n,Le(.06,.014,e.secondary,Math.PI*2,8,20),0,.02,.205)},collar:(n,e)=>f(n,oe(.15,.2,.14,e.secondary,18,!0),0,.2,-.03,-.35),spines:(n,e)=>{for(let t=0;t<3;t++)f(n,te([[0,0],[.12,0],[.04,.18-t*.03]],.02,e.secondary),0,.12-t*.12,-.24-t*.01,-.3,Math.PI/2)},wings:(n,e)=>{for(let t of[1,-1])f(n,te([[0,0],[.14,.04],[.16,-.04],[.02,-.06]],.03,e.secondary),t*.06,-.1,.17,0,t>0?0:Math.PI,0)},spikes:(n,e)=>{for(let t of[1,-1])for(let i=0;i<2;i++)f(n,He(.016,.07,e.secondary,6),t*(.1+i*.05),.08-i*.04,.19-i*.02,Math.PI/2-.3)},gem:(n,e)=>{f(n,Se(.03,e.glow,12,8),0,.12,.19),f(n,Le(.034,.008,e.metal,Math.PI*2,4,16),0,.12,.188)},ribs:(n,e)=>{for(let t=0;t<3;t++)f(n,Le(.15+t*.01,.004,e.glow,1.2,4,16),0,-.1-t*.04,0,Math.PI/2,0,Math.PI/2-.6,[1.4,1,1])},layer:(n,e)=>f(n,Se(.23,e.secondary,22,8,Math.PI*.3,Math.PI*.4,Math.PI*.3,Math.PI*.18),0,0,.05,0,0,0,[1.12,.9,.86]),sash:(n,e)=>f(n,Le(.22,.016,e.dark,Math.PI*2,6,32),0,-.02,0,Math.PI/2,.55,0,[1.05,.85,1]),trophies:(n,e)=>{for(let t=0;t<5;t++)f(n,He(.01,.05,e.tooth,5),-.12+t*.06,-.06-Math.abs(t-2)*.02,.205-Math.abs(t-2)*.012,Math.PI)},studs:(n,e)=>Wt(n,e.metal,[[-.08,.1,.2,Math.PI/2],[.08,.1,.2,Math.PI/2],[-.14,0,.18,Math.PI/2],[.14,0,.18,Math.PI/2]],.009)};function a2(n){return(e,t)=>{os(e,t,n.s||1);for(let i of n.add)r2[i](e,t)}}var o2=[["warband","Warband","Clan sash and trophy teeth.",{add:["sash","trophies"]}],["huntersmail","Hunter's Mail","Ribbed glow and core.",{add:["ribs","core"]}],["fangbearer","Fangbearer","Necklace of trophies over spiked plates.",{add:["trophies","spikes"]}],["ironscale","Ironscale","Layered plates and studs.",{add:["layer","studs"]}],["sunforged","Sunforged","Radiant gem with wing plates.",{add:["gem","wings"]}],["bloodsworn","Bloodsworn","Spiked chest and glowing seam.",{add:["spikes","line"]}],["ascendant","Ascendant","High collar and gem.",{s:1.05,add:["collar","gem"]}],["duskmail","Duskmail","Dark sash over ribbed glow.",{add:["sash","ribs"]}],["stormguard","Stormguard","Spinal fins and core.",{add:["spines","core","line"]}],["spinebreaker","Spinebreaker","Spikes, spines and studs.",{add:["spikes","spines","studs"]}],["templeguard","Templeguard","Collar, layered plate and gem.",{s:1.05,add:["collar","layer","gem"]}],["venomcoat","Venomcoat","Ribbed glow and wing plates.",{add:["ribs","wings","line"]}],["ridgeback","Ridgeback","Spinal ridge and layered front.",{add:["spines","layer"]}],["starborn","Starborn","Gem, core and studs.",{add:["gem","core","studs"]}],["oathkeeper","Oathkeeper","Sash, collar and trophies.",{s:1.04,add:["sash","collar","trophies"]}],["riftwalker","Riftwalker","Glowing ribs and spines.",{add:["ribs","spines","gem"]}],["ashen","Ashen","Layered plating with wing guards.",{add:["layer","wings","studs"]}],["crownguard","Crownguard","Collar, spines and core.",{s:1.06,add:["collar","spines","core"]}],["deepscale","Deepscale","Heavy layers and trophies.",{s:1.08,add:["layer","trophies","line"]}],["highborn","Highborn","Every honor of the clan.",{s:1.08,add:["collar","spines","gem","wings","ribs"]}]],l2={spikes:(n,e)=>{for(let t=0;t<3;t++)f(n,He(.022,.16,e.secondary,6),.06+t*.03,.08-t*.03,-.08+t*.05,-.8,0,-.6)},layer:(n,e)=>f(n,Se(.12,e.secondary,18,8,0,Math.PI*2,0,Math.PI/2),.1,-.06,0,0,0,-.7,[1,.6,1.2]),fin:(n,e)=>f(n,te([[-.12,0],[.12,0],[.04,.1],[-.1,.06]],.018,e.secondary,.005),.05,.1,0,0,Math.PI/2,-.35),horn:(n,e)=>f(n,He(.03,.2,e.secondary,8),.1,.12,-.02,-.3,0,-.9),gem:(n,e)=>f(n,Se(.02,e.glow,10,8),.1,.09,.1),glowtrim:(n,e)=>f(n,Le(.152,.004,e.glow,Math.PI,4,20),.042,.004,0,Math.PI/2,-.35,0,[1,1.3,1]),studs:(n,e)=>Wt(n,e.metal,[[.1,.07,.08,0,0,-.35+Math.PI/2],[.1,.07,-.08,0,0,-.35+Math.PI/2],[.13,.02,0,0,0,-.35+Math.PI/2]],.008),blade:(n,e)=>f(n,te([[0,0],[.22,.02],[.05,.05]],.012,e.blade,.003),.12,0,.05,0,Math.PI,-.2)};function c2(n){return(e,t)=>{rr[n.base](e,t);for(let i of n.add)l2[i](e,t)}}var h2=[["thorned","Thorned","Swept plates with a horn.",{base:"swept",add:["horn"]}],["tiered","Tiered","Double-layered guard.",{base:"swept",add:["layer","studs"]}],["finback","Finback","Flared plate with a fin.",{base:"flared",add:["fin"]}],["jeweled","Jeweled","Set with a glowing gem.",{base:"swept",add:["gem","studs"]}],["razor","Razor","Crescent with an edge blade.",{base:"crescent",add:["blade"]}],["bristle","Bristle","Flared with spikes.",{base:"flared",add:["spikes"]}],["sentinelguard","Warden Plate","Layered with fin and trim.",{base:"swept",add:["layer","fin"]}],["horned","Horned","Crescent with horn.",{base:"crescent",add:["horn","gem"]}],["storm","Stormcaller","Flared, glowing trim and gem.",{base:"flared",add:["gem","studs"]}],["ironhide","Ironhide","Studded layered plates.",{base:"spined",add:["layer"]}],["wingblade","Wingblade","Fin and edge blade.",{base:"swept",add:["fin","blade"]}],["crowned","Crowned","Spikes and gem.",{base:"swept",add:["spikes","gem"]}],["moonblade","Moonblade","Crescent with layering and studs.",{base:"crescent",add:["layer","studs"]}],["ravager","Ravager","Horn and spikes.",{base:"flared",add:["horn","spikes"]}],["bastion","Bulwark Plate","Heavy layering with horn.",{base:"flared",add:["layer","horn"]}],["eclipse","Eclipse","Crescent with fin and spikes.",{base:"crescent",add:["fin","spikes"]}],["seraph","Seraph","Swept, glowing, finned.",{base:"swept",add:["glowtrim","fin","gem"]}],["dreadspike","Dreadspike","Spined with horn and blade.",{base:"spined",add:["horn","blade"]}],["overlord","Overlord","Flared, layered, horned.",{base:"flared",add:["layer","horn","studs"]}],["apex","Apex","The most decorated pauldron.",{base:"crescent",add:["horn","gem","fin","layer"]}]],d2={spur:(n,e)=>f(n,He(.025,.18,e.secondary,6),0,.1,-.09,-.5),rings:(n,e)=>{for(let t of[.06,-.02,-.1])f(n,Le(.083,.005,e.glow,Math.PI*2,4,24),0,t,0,Math.PI/2)},blade:(n,e)=>f(n,te([[0,0],[.025,0],[.01,-.36]],.008,e.blade,.002),.085,.08,0,0,Math.PI/2),shield:(n,e)=>{f(n,oe(.07,.07,.006,e.glow,24),.09,-.02,0,0,0,Math.PI/2),f(n,Le(.07,.008,e.secondary,Math.PI*2,4,24),.092,-.02,0,0,Math.PI/2,0)},spikes:(n,e)=>{for(let t of[.08,0,-.08])f(n,He(.014,.06,e.secondary,6),.088,t,0,0,0,-Math.PI/2)},fin:(n,e)=>f(n,te([[0,0],[.2,0],[.16,.05],[.02,.04]],.016,e.secondary,.005),.08,.1,0,0,Math.PI/2,-Math.PI/2),gem:(n,e)=>f(n,Se(.018,e.glow,10,8),.088,.02,0),studs:(n,e)=>Wt(n,e.metal,[[.088,.05,.03,0,0,Math.PI/2],[.088,.05,-.03,0,0,Math.PI/2],[.088,-.08,.03,0,0,Math.PI/2],[.088,-.08,-.03,0,0,Math.PI/2]],.007)};function u2(n){return(e,t)=>{Lo(e,t);for(let i of n.add)d2[i](e,t)}}var f2=[["razorback","Razorback","Long forearm blade.",["blade"]],["aegisband","Aegis Band","Energy buckler.",["shield"]],["thornguard","Thornguard","Row of spikes.",["spikes"]],["finned","Finned","Swept forearm fin.",["fin"]],["jeweled","Jeweled","Gem-set and studded.",["gem","studs"]],["spurblade","Spurblade","Spur and blade.",["spur","blade"]],["radiant","Radiant","Glow rings and gem.",["rings","gem"]],["bulwark","Bulwark","Buckler and studs.",["shield","studs"]],["ripper","Ripper","Spikes and spur.",["spikes","spur"]],["storm","Storm","Rings and fin.",["rings","fin"]],["executioner","Executioner","Blade with glowing rings.",["blade","rings"]],["warden","Keeper","Fin and buckler.",["fin","shield"]],["impaler","Impaler","Blade and spikes.",["blade","spikes"]],["sunband","Sunband","Gem, rings and studs.",["gem","rings","studs"]],["hookclaw","Hookclaw","Spur, fin and studs.",["spur","fin","studs"]],["phalanx","Phalanx","Buckler and spikes.",["shield","spikes"]],["nightblade","Nightblade","Blade, spur and gem.",["blade","spur","gem"]],["tempestband","Tempest Band","Fin, rings and buckler.",["fin","rings","shield"]],["bonecrusher","Bonecrusher","Studs, spikes and spur.",["studs","spikes","spur"]],["paragon","Paragon","Every enhancement.",["blade","shield","rings","gem"]]],p2={hook:(n,e,t)=>f(e,te([[0,0],[.12,.02],[.18,-.06],[.04,-.05]],.1,t.secondary),0,.02,0,0,Math.PI/2,-.2),blade:(n,e,t)=>f(e,te([[0,0],[.04,0],[.02,-.28]],.02,t.blade,.003),0,-.04,-.12),glow:(n,e,t)=>{f(e,C(.014,.24,.014,.005,t.glow),0,-.2,-.092),f(n,C(.014,.2,.014,.005,t.glow),0,-.22,.15,.08)},spikes:(n,e,t)=>{for(let i of[-.12,-.22,-.32])f(n,He(.016,.07,t.secondary,6),.12,i,.02,0,0,-Math.PI/2)},cap:(n,e,t)=>f(e,Se(.07,t.secondary,16,8,0,Math.PI*2,0,Math.PI/2),0,0,0,Math.PI/2,0,0,[1.1,.6,1.1]),fins:(n,e,t)=>f(n,te([[0,0],[.2,0],[.16,.06],[.02,.05]],.016,t.secondary,.005),.12,-.1,0,0,0,-Math.PI/2),studs:(n,e,t)=>Wt(n,t.metal,[[0,-.2,.145],[0,-.3,.125],[.05,-.12,.14]],.008),layer:(n,e,t)=>f(n,le([[.1,-.2],[.13,-.1],[.13,-.04]],.016,-60*ft,120*ft,t.secondary),0,0,0,0,0,0,[1,1,1.22])};function m2(n){return(e,t,i)=>{$r[n.base](e,t,i);for(let s of n.add)p2[s](e,t,i)}}var g2=[["spurred","Spurred","Knee caps and spikes.",{base:"strider",add:["cap","spikes"]}],["glowstride","Glowstride","Glowing energy seams.",{base:"strider",add:["glow"]}],["hooked","Hooked","Hooked knee guards and studs.",{base:"strider",add:["hook","studs"]}],["finned","Finned","Thigh fins.",{base:"strider",add:["fins"]}],["layered","Layered","Double thigh plates.",{base:"strider",add:["layer","cap"]}],["reaver","Reaver","Blades and hooks.",{base:"strider",add:["blade","hook"]}],["thornleg","Thornleg","Spikes and glow.",{base:"strider",add:["spikes","glow"]}],["ironstride","Ironstride","Studded layers.",{base:"bladed",add:["studs","layer"]}],["skyrunner","Skyrunner","Fins and glow.",{base:"strider",add:["fins","glow"]}],["executor","Executor","Bladed with knee caps.",{base:"bladed",add:["cap"]}],["ravager","Ravager","Bladed with spikes.",{base:"bladed",add:["spikes","hook"]}],["moonstride","Moonstride","Layered with glow.",{base:"strider",add:["layer","glow"]}],["carapace","Carapace","Caps, layers and studs.",{base:"strider",add:["cap","layer","studs"]}],["wraithleg","Shadestride","Fins and blades.",{base:"strider",add:["fins","blade"]}],["warstride","Warstride","Bladed with fins.",{base:"bladed",add:["fins","studs"]}],["venomleg","Venomstride","Spikes, hooks and glow.",{base:"strider",add:["spikes","hook","glow"]}],["colossus","Colossus","Bladed with layers and caps.",{base:"bladed",add:["layer","cap"]}],["nightstride","Nightstride","Glowing blades.",{base:"bladed",add:["glow","hook"]}],["tyrant","Tyrant","Fins, spikes and caps.",{base:"bladed",add:["fins","spikes","cap"]}],["sovereign","Sovereign","Every plate and blade.",{base:"bladed",add:["layer","cap","fins","studs","hook"]}]];function Yr(n,e,t){return e.map(([i,s,r,a],o)=>(n[i]=t(a),{id:i,name:s,desc:r,price:t2[o]}))}var ar={helmet:Yr(Jl,s2,i2),harness:Yr(ko,o2,a2),shoulder:Yr(rr,h2,c2),wrist:Yr(hu,f2.map(([n,e,t,i])=>[n,e,t,{add:i}]),u2),legs:Yr($r,g2,m2)};Object.assign(ko,{bloodplate(n,e){os(n,e,1.04),f(n,oe(.13,.17,.16,e.primary,16,!0),0,.2,-.04,-.3);for(let t of[1,-1])f(n,te([[0,.08],[.14,.06],[.16,-.06],[.02,-.1]],.04,e.primary,.01),t*.02,.02,.17,0,t>0?0:Math.PI,0),f(n,C(.06,.012,.01,.004,e.glow),t*.09,0,.205,0,0,t*-.3);f(n,C(.025,.2,.02,.008,e.dark),0,.02,.2)},tidewall(n,e){os(n,e,1.03);for(let t of[1,-1])f(n,te([[0,.12],[.16,.08],[.2,-.04],[.06,-.06]],.035,e.secondary,.01),t*.01,.06,.16,0,t>0?0:Math.PI,0),f(n,C(.07,.012,.01,.004,e.glow),t*.08,-.02,.2,0,0,t*.25);f(n,te([[-.06,0],[.06,0],[0,-.1]],.04,e.secondary,.01),0,-.1,.18),f(n,Le(.1,.02,e.secondary,Math.PI*2,8,24),0,.17,.02,Math.PI/2-.3,0,0,[1.3,1.1,1])}});Object.assign(rr,{hoodspike(n,e){f(n,He(.14,.3,e.primary,18),.05,.08,0,0,0,-.35,[1,1,1.2]),f(n,Le(.03,.006,e.secondary,Math.PI*2,6,16),.12,.08,.06,0,Math.PI/2,0),f(n,Se(.14,e.primary,18,6,0,Math.PI*2,Math.PI/2,Math.PI/6),.05,0,0,0,0,-.35,[1,1,1.2])},sweptcrown(n,e){f(n,Se(.15,e.primary,22,10,0,Math.PI*2,0,Math.PI/2),.04,0,0,0,0,-.35,[1,.85,1.3]);for(let t of[.06,-.06])f(n,te([[0,0],[.2,.02],[.26,.12],[.06,.05]],.02,e.secondary,.006),.04,.08,t,0,Math.PI/2+(t>0?-.3:.3),-.3);f(n,Le(.152,.005,e.glow,Math.PI,4,20),.042,.004,0,Math.PI/2,-.35,0,[1,1.3,1])}});Object.assign(Jl,tu,su);Object.assign(ko,au);Object.assign(rr,lu);function du(n,e,t,i){let s=!i,r=(a,o,l)=>{if(!(!s&&i!==a))for(let c of o)js(c),(l[e[a]]||Object.values(l)[0])(c,t),Ei(c,!0)};if(r("helmet",[n.helmet],Jl),r("harness",[n.chest],ko),r("shoulder",[n.shoulderL,n.shoulderR],rr),r("wrist",[n.wristL,n.wristR],hu),s||i==="legs")for(let a of["L","R"])js(n["thigh"+a]),js(n["shin"+a]),($r[e.legs]||$r.strider)(n["thigh"+a],n["shin"+a],t),Ei(n["thigh"+a],!0),Ei(n["shin"+a],!0);return n.chest.userData.emblem}var Zr=new Yt,uu=new Yt,jl=new Yt,pu=new Fs,mu=new L(0,-1,0);function y2(n,e,t){let i=n.root.localToWorld(new L(...t));return e.parent.worldToLocal(i)}function _2(n,e,t){let i=n.root.getWorldQuaternion(new Yt),s=e.parent.getWorldQuaternion(new Yt).invert();return new L(...t).normalize().applyQuaternion(i).applyQuaternion(s)}function Kl(n,e,t,i,s,r,a,o){e.parent.updateMatrixWorld(!0);let l=y2(n,e,r),c=_2(n,e,a),h=e.position.clone(),d=l.clone().sub(h),u=mo.clamp(d.length(),Math.abs(i-s)+.01,(i+s)*.995),p=d.normalize(),y=mo.clamp((i*i+u*u-s*s)/(2*i*u),-1,1),_=Math.sqrt(1-y*y),g=c.clone().sub(p.clone().multiplyScalar(c.dot(p)));g.lengthSq()<1e-6&&g.set(0,0,o),g.normalize();let m=h.clone().add(p.clone().multiplyScalar(i*y)).add(g.multiplyScalar(i*_)),b=h.clone().add(p.clone().multiplyScalar(u)),v=m.clone().sub(h).normalize();Zr.setFromUnitVectors(mu,v);let M=new L(0,0,o).applyQuaternion(Zr),R=b.clone().sub(m),A=R.clone().sub(v.clone().multiplyScalar(R.dot(v))).normalize(),P=Math.atan2(M.clone().cross(A).dot(v),M.dot(A));uu.setFromAxisAngle(v,P),e.quaternion.copy(uu.multiply(Zr));let z=R.normalize(),S=Math.acos(mo.clamp(v.dot(z),-1,1));t.rotation.set(o>0?-S:S,0,0),e.updateMatrixWorld(!0)}function fu(n,e,t,i,s){e.parent.updateMatrixWorld(!0);let r=n.root.getWorldQuaternion(new Yt),a=e.parent.getWorldQuaternion(new Yt).invert();jl.setFromEuler(pu.set(t,i,s)),e.quaternion.copy(a.multiply(r).multiply(jl))}function v2(n,e,t){let i=e==="L"?1:-1,s=n.fingers[e],r={fist:[1.45,1.5],relaxed:[.3,.6],open:[.05,.08],point:[1.45,1.5]}[t]||[.3,.6];s.forEach(({f:o,f2:l},c)=>{let h=r;t==="point"&&c===0&&(h=[.02,.02]),o.rotation.z=-i*h[0],l.rotation.z=-i*h[1]});let a=n.thumbs[e];t==="fist"||t==="point"?a.rotation.set(.9,0,-i*.9):t==="open"?a.rotation.set(.3,0,-i*.15):a.rotation.set(.55,0,-i*.35)}function x2(n,e,t){let i=e==="L"?1:-1,s={spread:[.3,.45],curl:[1.3,1.4],relaxed:[.6,.7]}[t]||[.3,.45];n.fingers[e].forEach(({f:r,f2:a},o)=>{r.rotation.set((o-1)*(t==="spread"?.35:.15),0,-i*s[0]),a.rotation.z=-i*s[1]})}var b2={arm:[.29,.262],leg:[.43,.43],rest:{L:[0,0,.1],R:[0,0,-.1]}},S2={arm:[.37,.35],leg:[.46,.42],meta:.3,rest:{L:[-.15,0,.2],R:[-.15,0,-.2]}};function gu(n,e,t){let i=e==="elite",s=i?S2:b2,r={...i?w2:M2,...t};n.pelvis.position.y=r.py,n.pelvis.rotation.set(...r.pelvis),n.torso.rotation.set(...r.torso),n.neck.rotation.set(...r.neck),n.head.rotation.set(...r.head),n.jaw&&(n.jaw.rotation.x=r.jaw),n.root.updateMatrixWorld(!0);for(let a of["L","R"]){let o=a==="L"?1:-1,l=r["foot"+a],c=l[3]||0,h=l[4]||0,d=n["hipJ"+a],u=n["kneeJ"+a],p=n["ankleJ"+a],y=r["kneePole"+a]||[o*.15,0,1];if(!i)Kl(n,d,u,s.leg[0],s.leg[1],l.slice(0,3),y,-1),fu(n,p,h,c,0);else{let g=Math.sqrt(s.meta*s.meta-.016900000000000002),m=[l[0]-Math.sin(c)*.13,l[1]+g,l[2]-Math.cos(c)*.13];Kl(n,d,u,s.leg[0],s.leg[1],m,y,-1),u.updateMatrixWorld(!0);let b=p.getWorldPosition(new L),M=n.root.localToWorld(new L(l[0],l[1],l[2])).sub(b).normalize(),R=u.getWorldQuaternion(new Yt).invert();Zr.setFromUnitVectors(mu,M),p.quaternion.copy(R.multiply(Zr)),fu(n,n["foot"+a],h,c,0)}}for(let a of["L","R"]){let o=a==="L"?1:-1,l=n["arm"+a],c=n["elbow"+a],h=r["elbowPole"+a]||[o*.45,-.1,-1];Kl(n,l,c,s.arm[0],s.arm[1],r["hand"+a],h,1);let d=r["handRot"+a]||(i?[.2,0,0]:[.06,0,0]);n["hand"+a].rotation.set(d[0],d[1]*o,d[2]*o);let u=jl.setFromEuler(pu.set(...s.rest[a])),p=l.quaternion.clone().invert().multiply(u),y=n["shoulder"+a];y.quaternion.identity().slerp(p,.6),i&&y.rotateZ(-o*.1),(i?x2:v2)(n,a,r["grip"+a]||(i?"spread":"relaxed"))}n._base=null}var M2={py:.97,pelvis:[0,0,0],torso:[0,0,0],neck:[0,0,0],head:[0,0,0],footL:[.12,.09,.03,.12],footR:[-.12,.09,0,-.12],handL:[.28,.88,.04],handR:[-.28,.88,.04]},Do=[{id:"combat",name:"Combat Stance",desc:"Planted feet, lead fist up, ready for anything.",py:.9,pelvis:[.02,.32,-.03],torso:[.1,-.42,.05],head:[.08,.05,.03],footL:[.16,.09,.3,.3],footR:[-.2,.09,-.26,-.3],handL:[.1,1.34,.36],gripL:"fist",elbowPoleL:[1,-.6,-.4],handRotL:[.2,0,-.3],handR:[-.3,.98,.08],gripR:"fist"},{id:"attention",name:"Attention",desc:"Heels together, arms locked, eyes front.",py:.975,footL:[.08,.09,.02,.25],footR:[-.08,.09,.02,-.25],handL:[.255,.9,0],handR:[-.255,.9,0],gripL:"fist",gripR:"fist"},{id:"salute",name:"Salute",desc:"Formal salute to a commanding officer.",py:.975,torso:[-.03,0,0],head:[-.05,0,0],footL:[.08,.09,.02,.25],footR:[-.08,.09,.02,-.25],handL:[.255,.9,0],gripL:"fist",handR:[-.1,1.74,.16],gripR:"open",elbowPoleR:[-1,-.1,.2],handRotR:[0,-1.2,-.3]},{id:"ease",name:"At Ease",desc:"Feet apart, hands clasped behind the back.",py:.95,head:[-.04,0,0],footL:[.2,.09,0,.2],footR:[-.2,.09,0,-.2],handL:[.05,.98,-.2],handR:[-.05,.99,-.21],elbowPoleL:[1,0,-.1],elbowPoleR:[-1,0,-.1],gripL:"relaxed",gripR:"fist"},{id:"relaxed",name:"Relaxed",desc:"Weight on one leg, loose and confident.",py:.95,pelvis:[0,.15,.06],torso:[0,-.1,-.08],head:[.05,.25,.05],footL:[.15,.09,.12,.45],footR:[-.09,.09,-.04,-.15],handL:[.29,.9,.1],handR:[-.24,.92,.06]},{id:"crossed",name:"Arms Crossed",desc:"Unimpressed. Waiting on you.",py:.96,torso:[-.04,0,0],head:[.05,-.1,0],footL:[.16,.09,.03,.2],footR:[-.16,.09,0,-.2],handL:[-.17,1.27,.16],handR:[.17,1.31,.2],gripL:"open",gripR:"fist",elbowPoleL:[1,-1,.3],elbowPoleR:[-1,-1,.5],handRotL:[0,0,1.2],handRotR:[0,0,1.2]},{id:"hips",name:"Hands on Hips",desc:"The classic hero stance.",py:.95,torso:[-.05,0,0],head:[-.08,0,0],footL:[.2,.09,.02,.25],footR:[-.2,.09,.02,-.25],handL:[.21,1.06,.03],handR:[-.21,1.06,.03],gripL:"fist",gripR:"fist",elbowPoleL:[1,0,-.2],elbowPoleR:[-1,0,-.2]},{id:"victory",name:"Victory",desc:"Fist to the sky. Mission accomplished.",py:.94,torso:[-.1,.1,.06],head:[-.3,.1,0],footL:[.2,.09,.06,.3],footR:[-.18,.09,-.04,-.3],handR:[-.22,2.08,.06],gripR:"fist",elbowPoleR:[-1,0,.2],handL:[.33,.98,.12],gripL:"fist"},{id:"flex",name:"Flex",desc:"Double biceps. Peak augmentation.",py:.93,torso:[-.05,0,0],head:[-.05,0,0],footL:[.24,.09,0,.3],footR:[-.24,.09,0,-.3],handL:[.34,1.72,.08],handR:[-.34,1.72,.08],gripL:"fist",gripR:"fist",elbowPoleL:[1,-1,-.1],elbowPoleR:[-1,-1,-.1]},{id:"point",name:"Point",desc:"Target spotted. Move out.",py:.94,pelvis:[0,-.15,0],torso:[.02,-.15,0],head:[.02,-.25,0],footL:[.18,.09,.1,.1],footR:[-.16,.09,-.08,-.4],handR:[-.66,1.56,.3],gripR:"point",elbowPoleR:[-.3,-1,0],handL:[.21,1.06,.03],gripL:"fist",elbowPoleL:[1,0,-.2]},{id:"wave",name:"Wave",desc:"A friendly greeting from the front line.",py:.96,pelvis:[0,.1,.04],head:[0,.15,-.08],footL:[.14,.09,.05,.3],footR:[-.12,.09,-.02,-.2],handR:[-.42,1.78,.16],gripR:"open",elbowPoleR:[-1,-.6,0],handRotR:[0,-1.4,.1],handL:[.28,.9,.06]},{id:"think",name:"Deep Thought",desc:"Calculating the odds.",py:.95,torso:[.06,0,0],head:[.2,0,.12],footL:[.14,.09,.04,.25],footR:[-.14,.09,0,-.25],handL:[-.02,1.16,.2],gripL:"open",elbowPoleL:[1,-.5,-.2],handRotL:[0,0,1.3],handR:[-.03,1.6,.21],gripR:"fist",elbowPoleR:[-.6,-1,.2]},{id:"crouch",name:"Crouch Ready",desc:"Low and coiled, waiting to spring.",py:.66,pelvis:[.15,.1,0],torso:[.3,-.1,0],head:[-.35,0,0],footL:[.24,.09,.18,.35],footR:[-.24,.09,-.12,-.35],kneePoleL:[.6,0,1],kneePoleR:[-.6,0,1],handL:[.2,1.06,.42],handR:[-.14,1,.35],gripL:"fist",gripR:"fist"},{id:"kneel",name:"Hero Kneel",desc:"One knee down, fist planted. Just landed.",py:.55,pelvis:[.1,.1,0],torso:[.38,-.1,0],head:[-.4,0,0],footL:[.17,.09,.34,.15],footR:[-.15,.13,-.44,-.1,.7],kneePoleR:[0,-1,.6],handR:[-.24,.11,.3],gripR:"fist",elbowPoleR:[-1,0,-.3],handL:[.2,.62,.46],gripL:"relaxed"},{id:"sprint",name:"Sprint",desc:"Full speed, mid-stride.",py:.92,pelvis:[.12,0,0],torso:[.28,.12,0],head:[-.3,-.05,0],footL:[.1,.42,.32,0,-.3],footR:[-.1,.12,-.42,0,.6],kneePoleL:[0,-.3,1],handR:[-.16,1.32,.38],gripR:"fist",elbowPoleR:[-.4,-1,0],handL:[.24,1,-.34],gripL:"fist",elbowPoleL:[.4,0,-1]},{id:"lunge",name:"Lunge Strike",desc:"All weight behind one punch.",py:.72,pelvis:[.1,-.25,0],torso:[.15,.15,0],head:[-.15,.1,0],footL:[.16,.09,.5,.1],footR:[-.2,.09,-.46,-.6],handL:[.05,1.3,.85],gripL:"fist",handR:[-.22,1.08,-.06],gripR:"fist",elbowPoleR:[-.5,0,-1]},{id:"aim",name:"Marksman",desc:"Shouldering an invisible rifle.",py:.93,pelvis:[0,-.35,0],torso:[.08,.25,0],head:[.12,.1,.2],footL:[.14,.09,.2,-.1],footR:[-.16,.09,-.14,-.7],handR:[-.1,1.42,.22],gripR:"fist",elbowPoleR:[-1,-.3,-.2],handL:[.04,1.36,.55],gripL:"relaxed",elbowPoleL:[.5,-1,0]},{id:"guard",name:"Guard Up",desc:"Forearms raised, braced for impact.",py:.88,torso:[.12,0,0],head:[.15,0,0],footL:[.18,.09,.14,.2],footR:[-.18,.09,-.12,-.3],handL:[.1,1.62,.34],handR:[-.1,1.55,.3],gripL:"fist",gripR:"fist",elbowPoleL:[.6,-1,.3],elbowPoleR:[-.6,-1,.3],handRotL:[0,0,-.4],handRotR:[0,0,-.4]},{id:"look",name:"Scout",desc:"Shielding the visor, scanning the horizon.",py:.94,pelvis:[0,.2,0],torso:[.05,-.25,0],head:[-.05,-.2,0],footL:[.2,.09,.12,.4],footR:[-.12,.09,-.08,-.1],handR:[-.05,1.82,.22],gripR:"open",elbowPoleR:[-1,-.3,.3],handRotR:[.3,-1.4,0],handL:[.21,1.06,.03],gripL:"fist",elbowPoleL:[1,0,-.2]},{id:"stretch",name:"Stretch",desc:"Loosening up before deployment.",py:.95,torso:[-.06,0,.12],head:[-.1,0,.1],footL:[.22,.09,0,.3],footR:[-.22,.09,0,-.3],handL:[-.02,2.08,.02],handR:[.02,2.08,-.02],gripL:"open",gripR:"open",elbowPoleL:[1,0,0],elbowPoleR:[-1,0,0]}],w2={py:1.12,pelvis:[0,0,0],torso:[.2,0,0],neck:[.45,0,0],head:[-.65,0,0],jaw:.08,footL:[.17,.05,.05,.15],footR:[-.17,.05,.05,-.15],handL:[.45,1.05,.15],handR:[-.45,1.05,.15]},Uo=[{id:"crouch",name:"Battle Crouch",desc:"Deep predatory stance, claws spread wide.",py:1,pelvis:[.05,-.12,.03],torso:[.42,.12,-.03],neck:[.15,-.05,0],head:[-.5,.05,.08],jaw:.26,footL:[.24,.05,-.28,.4],footR:[-.2,.05,.32,-.15],handL:[.8,1.25,.35],handR:[-.72,1.32,.48]},{id:"tall",name:"Stand Tall",desc:"Upright and proud. A warrior of rank.",py:1.14,torso:[.12,0,0],neck:[.45,0,0],head:[-.58,0,0],jaw:.02,handL:[.44,1,.12],handR:[-.44,1,.12],gripL:"relaxed",gripR:"relaxed"},{id:"roar",name:"Roar",desc:"Arms flung up, jaws wide. A challenge to all.",py:1.08,torso:[-.12,0,0],neck:[.05,0,0],head:[-.15,0,0],jaw:.55,footL:[.24,.05,.02,.35],footR:[-.24,.05,.02,-.35],handL:[.78,2.15,.12],handR:[-.78,2.15,.12],elbowPoleL:[1,-1,-.5],elbowPoleR:[-1,-1,-.5]},{id:"stalk",name:"Stalk",desc:"Creeping low toward the prey.",py:.9,pelvis:[.15,.1,0],torso:[.6,-.05,0],neck:[0,0,0],head:[-.5,.15,0],jaw:.12,footL:[.16,.05,.36,.1],footR:[-.17,.05,-.3,-.2],handL:[.32,.85,.78],handR:[-.42,.95,-.05],gripL:"spread",gripR:"relaxed"},{id:"crossed",name:"Arms Crossed",desc:"Contempt for lesser warriors.",py:1.13,torso:[.1,0,0],neck:[.4,0,0],head:[-.48,-.15,0],jaw:0,handL:[-.2,1.55,.36],handR:[.2,1.6,.4],gripL:"curl",gripR:"curl",elbowPoleL:[1,-1,.2],elbowPoleR:[-1,-1,.4]},{id:"pounce",name:"Pounce",desc:"Lunging forward, claws first.",py:.88,pelvis:[.3,0,0],torso:[.45,0,0],neck:[0,0,0],head:[-.4,0,0],jaw:.42,footL:[.26,.05,-.05,.3],footR:[-.22,.05,-.32,-.3],handL:[.3,1.25,.95],handR:[-.28,1.15,.9],elbowPoleL:[1,-.5,0],elbowPoleR:[-1,-.5,0]},{id:"kneel",name:"Kneel",desc:"One knee down, fist planted in the dirt.",py:.68,pelvis:[.1,.1,0],torso:[.35,-.1,0],neck:[.2,0,0],head:[-.6,0,0],jaw:0,footL:[.2,.05,.42,.15],footR:[-.18,.05,-.5,-.1],kneePoleR:[0,-1,.8],handR:[-.38,.14,.45],gripR:"curl",handL:[.3,.8,.55],gripL:"relaxed"},{id:"claws",name:"Claws Raised",desc:"Talons up at eye level, ready to rend.",py:1,torso:[.3,0,0],neck:[.25,0,0],head:[-.5,0,0],jaw:.35,footL:[.26,.05,.12,.35],footR:[-.24,.05,-.15,-.35],handL:[.42,1.88,.55],handR:[-.42,1.88,.55],elbowPoleL:[1,-1,0],elbowPoleR:[-1,-1,0],handRotL:[-.4,0,0],handRotR:[-.4,0,0]},{id:"howl",name:"Victory Howl",desc:"One fist high. Glory to the clan.",py:1.1,torso:[-.08,.1,.05],neck:[.05,0,0],head:[-.05,.1,0],jaw:.55,footL:[.22,.05,.05,.3],footR:[-.2,.05,-.02,-.3],handR:[-.32,2.5,.12],gripR:"curl",elbowPoleR:[-1,0,0],handL:[.48,1.05,.15],gripL:"relaxed"},{id:"charge",name:"Charge",desc:"Sprinting into battle, arms swept back.",py:1.02,pelvis:[.2,0,0],torso:[.6,0,0],neck:[0,0,0],head:[-.6,0,0],jaw:.3,footL:[.14,.38,.42,0,-.4],footR:[-.14,.05,-.45,0,.3],handL:[.45,1.25,-.5],handR:[-.45,1.25,-.5],elbowPoleL:[1,-.3,.3],elbowPoleR:[-1,-.3,.3]},{id:"guard",name:"Guard",desc:"Forearm raised to block, claw ready to strike.",py:1,pelvis:[0,.25,0],torso:[.35,-.2,0],neck:[.2,0,0],head:[-.5,-.05,0],jaw:.15,footL:[.2,.05,.25,.35],footR:[-.22,.05,-.2,-.2],handL:[.05,1.92,.55],elbowPoleL:[1,-1,.3],gripL:"curl",handRotL:[0,0,-.6],handR:[-.45,1.15,.45]},{id:"lurk",name:"Lurk",desc:"Hunched and still. Something is watching.",py:1,torso:[.7,0,0],neck:[-.1,0,0],head:[-.5,.25,.1],jaw:.05,footL:[.2,.05,0,.25],footR:[-.2,.05,-.05,-.25],handL:[.28,.78,.5],handR:[-.3,.8,.48],gripL:"relaxed",gripR:"relaxed"},{id:"taunt",name:"Taunt",desc:"Beckoning the enemy closer.",py:1.1,pelvis:[0,-.2,0],torso:[.15,.2,.05],neck:[.35,0,0],head:[-.45,.3,.2],jaw:.2,footL:[.2,.05,.1,.3],footR:[-.16,.05,-.08,-.3],handR:[-.28,1.42,.7],gripR:"relaxed",handRotR:[-1.2,0,0],elbowPoleR:[-1,-1,0],handL:[.42,1.22,.02],gripL:"curl",elbowPoleL:[1,0,-.3]},{id:"duel",name:"Duelist",desc:"Side-on stance, one claw forward.",py:1.02,pelvis:[0,.75,0],torso:[.25,-.5,0],neck:[.3,0,0],head:[-.55,-.2,0],jaw:.12,footL:[.08,.05,.38,.6],footR:[-.1,.05,-.3,.9],handL:[.25,1.55,.7],handR:[-.4,1.75,-.25],elbowPoleR:[-1,-.5,-.5]},{id:"scan",name:"Scent the Air",desc:"Head raised, tasting the wind.",py:1.12,torso:[.1,0,0],neck:[.2,.2,0],head:[-.45,.3,0],jaw:.18,handL:[.4,1.12,.3],handR:[-.46,1,.1],gripL:"relaxed",gripR:"relaxed"}];var Ii=[{id:"steel",name:"Steel",hex:"#5b6066"},{id:"silver",name:"Silver",hex:"#a7adb3"},{id:"white",name:"Ivory",hex:"#d9d6cc"},{id:"olive",name:"Drab",hex:"#5e6b4e"},{id:"sage",name:"Sage",hex:"#7f8f6a"},{id:"forest",name:"Forest",hex:"#2f4a33"},{id:"red",name:"Red",hex:"#a3282a"},{id:"crimson",name:"Crimson",hex:"#6e1418"},{id:"coral",name:"Coral",hex:"#d0644f"},{id:"orange",name:"Orange",hex:"#d0741e"},{id:"gold",name:"Gold",hex:"#c79a2e"},{id:"yellow",name:"Yellow",hex:"#d8c13a"},{id:"tan",name:"Tan",hex:"#a68b62"},{id:"brown",name:"Brown",hex:"#5c4230"},{id:"teal",name:"Teal",hex:"#2d7f7a"},{id:"cyan",name:"Cyan",hex:"#3ba8c4"},{id:"blue",name:"Blue",hex:"#2c55a8"},{id:"cobalt",name:"Cobalt",hex:"#24357a"},{id:"navy",name:"Navy",hex:"#18213f"},{id:"violet",name:"Violet",hex:"#5a3a92"},{id:"orchid",name:"Orchid",hex:"#9a5aa8"},{id:"pink",name:"Rose",hex:"#c76b8e"},{id:"charcoal",name:"Charcoal",hex:"#2b2d30"},{id:"black",name:"Onyx",hex:"#141517"},{id:"gunmetal",name:"Gunmetal",hex:"#3d4249"},{id:"slate",name:"Slate",hex:"#4f5d6b"},{id:"sand",name:"Sand",hex:"#c9b48a"},{id:"khaki",name:"Khaki",hex:"#8f8660"},{id:"moss",name:"Moss",hex:"#4e5c2b"},{id:"lime",name:"Lime",hex:"#8cbf3a"},{id:"emerald",name:"Emerald",hex:"#1f8a55"},{id:"mint",name:"Mint",hex:"#7ccfae"},{id:"ice",name:"Ice",hex:"#a9d4e6"},{id:"sky",name:"Sky",hex:"#5f9ed8"},{id:"indigo",name:"Indigo",hex:"#33307a"},{id:"plum",name:"Plum",hex:"#5a2849"},{id:"magenta",name:"Magenta",hex:"#b32f86"},{id:"salmon",name:"Salmon",hex:"#e08a74"},{id:"rust",name:"Rust",hex:"#8c3d1e"},{id:"bronze",name:"Bronze",hex:"#8c6a34"},{id:"copper",name:"Copper",hex:"#b06a3b"},{id:"burgundy",name:"Burgundy",hex:"#4c1222"},{id:"bone",name:"Bone",hex:"#e8e1cf"},{id:"snow",name:"Snow",hex:"#f2f4f5"}],No=[{id:"standard",name:"Standard",price:0,desc:"Field-issue matte coating.",metal:.35,rough:.55},{id:"polished",name:"Polished",price:800,desc:"Hand-buffed plating with a mirror sheen.",metal:.75,rough:.22},{id:"weathered",name:"Weathered",price:600,desc:"Scuffed, sun-baked plates from a long campaign.",metal:.2,rough:.85},{id:"chrome",name:"Chrome",price:3500,desc:"Ceremonial full-reflective alloy.",metal:1,rough:.08},{id:"carbon",name:"Carbon",price:2200,desc:"Woven composite shell. Light and dark.",metal:.1,rough:.4,carbon:!0},{id:"satin",name:"Satin",price:400,desc:"Soft low-gloss sheen.",metal:.45,rough:.38},{id:"gunmetal",name:"Gunmetal",price:500,desc:"Dark, oiled metal plating.",metal:.9,rough:.3,pattern:"brushed"},{id:"brushed",name:"Brushed",price:600,desc:"Fine directional machining marks.",metal:.8,rough:.32,pattern:"brushed"},{id:"ceramic",name:"Ceramic",price:700,desc:"Glossy fired ceramic tiles.",metal:0,rough:.18,pattern:"tiles"},{id:"pearl",name:"Pearl",price:900,desc:"Lustrous nacre coating.",metal:.55,rough:.12},{id:"scarred",name:"Battle-Scarred",price:1e3,desc:"Gouged and burned from a hundred fights.",metal:.4,rough:.65,pattern:"scratches"},{id:"rusted",name:"Rusted",price:1100,desc:"Left out in the rain on a dead world.",metal:.3,rough:.9,pattern:"rust"},{id:"woodland",name:"Woodland Camo",price:1200,desc:"Blotched forest pattern.",metal:.15,rough:.7,pattern:"camo"},{id:"desert",name:"Desert Camo",price:1200,desc:"Sun-faded dune pattern.",metal:.15,rough:.75,pattern:"camo2"},{id:"urban",name:"Urban Camo",price:1400,desc:"Hard-edged city blocks.",metal:.2,rough:.6,pattern:"urban"},{id:"digital",name:"Digital Camo",price:1600,desc:"Pixelated disruption pattern.",metal:.2,rough:.6,pattern:"digital"},{id:"arctic",name:"Arctic Camo",price:1600,desc:"Broken white and grey.",metal:.15,rough:.6,pattern:"arctic"},{id:"tiger",name:"Tiger Stripe",price:1800,desc:"Jungle hunter stripes.",metal:.2,rough:.6,pattern:"tiger"},{id:"hex",name:"Hex Lattice",price:2e3,desc:"Honeycomb armor weave.",metal:.6,rough:.35,pattern:"hex"},{id:"hazard",name:"Hazard",price:2200,desc:"Warning stripes. Stay back.",metal:.3,rough:.5,pattern:"hazard"},{id:"circuit",name:"Circuit",price:2600,desc:"Etched conductive traces.",metal:.7,rough:.3,pattern:"circuit"},{id:"scales",name:"Scaled",price:2800,desc:"Overlapping reptilian scales.",metal:.5,rough:.35,pattern:"scales"},{id:"damascus",name:"Damascus",price:3200,desc:"Folded-steel ripple pattern.",metal:.9,rough:.25,pattern:"damascus"},{id:"forged",name:"Forged",price:3800,desc:"Hammered, hand-forged plates.",metal:.85,rough:.35,pattern:"hammered"},{id:"obsidianf",name:"Volcanic",price:4500,desc:"Black glass veined with cracks.",metal:.6,rough:.1,pattern:"cracks"}],or=[{id:"none",name:"None",price:0},{id:"chevron",name:"Chevron",price:0},{id:"star",name:"Star",price:0},{id:"bolt",name:"Bolt",price:300},{id:"crosshair",name:"Crosshair",price:300},{id:"wings",name:"Wings",price:600},{id:"flame",name:"Flame",price:600},{id:"fang",name:"Fang",price:800},{id:"eye",name:"Eye",price:900},{id:"crown",name:"Crown",price:1200},{id:"spear",name:"Spearhead",price:1e3},{id:"atom",name:"Orbit",price:1500},{id:"skull",name:"Skull",price:400},{id:"swords",name:"Crossed Blades",price:500},{id:"anchor",name:"Anchor",price:400},{id:"heart",name:"Heart",price:300},{id:"moon",name:"Crescent Moon",price:400},{id:"sun",name:"Sun",price:500},{id:"paw",name:"Paw",price:600},{id:"claws",name:"Claw Marks",price:700},{id:"trident",name:"Trident",price:800},{id:"hammer",name:"Hammer",price:700},{id:"compass",name:"Compass Star",price:900},{id:"feather",name:"Feather",price:800},{id:"hourglass",name:"Hourglass",price:900},{id:"infinity",name:"Infinity",price:1e3},{id:"shuriken",name:"Shuriken",price:1e3},{id:"snowflake",name:"Snowflake",price:1100},{id:"leaf",name:"Leaf",price:600},{id:"gem",name:"Gem",price:1200},{id:"arrows",name:"Arrows",price:1200},{id:"tower",name:"Tower",price:1400}],Kr=[{id:"none",name:"None",price:0},{id:"circle",name:"Circle",price:0},{id:"shield",name:"Shield",price:0},{id:"hex",name:"Hexagon",price:250},{id:"diamond",name:"Diamond",price:250},{id:"square",name:"Square",price:200},{id:"burst",name:"Burst",price:700},{id:"ring",name:"Ring",price:500},{id:"octagon",name:"Octagon",price:250},{id:"triangle",name:"Triangle",price:250},{id:"invtri",name:"Inverted Triangle",price:250},{id:"pentagon",name:"Pentagon",price:300},{id:"star4",name:"Four Point Star",price:400},{id:"star6",name:"Six Point Star",price:400},{id:"cross",name:"Cross",price:400},{id:"rsquare",name:"Rounded Square",price:300},{id:"oval",name:"Oval",price:300},{id:"dring",name:"Double Ring",price:600},{id:"banner",name:"Banner",price:600},{id:"chevbg",name:"Chevron",price:500},{id:"gear",name:"Gear",price:800},{id:"heater",name:"Heater Shield",price:500},{id:"kite",name:"Kite",price:500},{id:"wreath",name:"Wreath",price:1e3},{id:"flag",name:"Flag",price:700},{id:"split",name:"Split Circle",price:600},{id:"crescent",name:"Crescent",price:600},{id:"badge",name:"Badge",price:900}],Oo=[{id:"none",name:"None",price:0,desc:"No armor effect."},{id:"embers",name:"Embers",price:2500,desc:"Smoldering sparks drift up from the armor."},{id:"static",name:"Static",price:3e3,desc:"Arcing electrical discharge crawls over the suit."},{id:"rings",name:"Orbitals",price:3500,desc:"Rings of hard light orbit the wearer."},{id:"motes",name:"Fireflies",price:4e3,desc:"Drifting points of light circle in the air."},{id:"aura",name:"Aura",price:6e3,desc:"A pulsing column of energy. For legends only."},{id:"frost",name:"Frostfall",price:2e3,desc:"Snow drifts down around you.",fx:["fall","#cfefff",80,.06,.25]},{id:"inferno",name:"Inferno",price:4500,desc:"A roaring column of flame.",fx:["rise","#ff5a1a",140,.09,.45]},{id:"toxic",name:"Toxic Fumes",price:2500,desc:"Slow green vapor seeps out.",fx:["rise","#7dff5a",60,.14,.12]},{id:"bloodmoon",name:"Blood Moon",price:3e3,desc:"Crimson motes orbit slowly.",fx:["orbit","#ff2d3c",70,.07,.3]},{id:"helix",name:"Helix",price:3500,desc:"A double spiral of light.",fx:["helix","#4fe0ff",90,.06,.6]},{id:"shockwave",name:"Shockwave",price:3e3,desc:"Pulses ripple out across the floor.",fx:["pulse","#66e0ff",3,0,.5]},{id:"voidswarm",name:"Void Swarm",price:4e3,desc:"A restless cloud of dark sparks.",fx:["swarm","#a35bff",90,.06,.8]},{id:"cyclone",name:"Cyclone",price:4e3,desc:"A spinning funnel of wind-blown sparks.",fx:["vortex","#bfe9ff",120,.05,1.2]},{id:"starlight",name:"Starlight",price:2200,desc:"Gentle white stars hang in the air.",fx:["orbit","#ffffff",60,.05,.15]},{id:"lightning",name:"Lightning Cage",price:3800,desc:"Crackling blue energy.",fx:["flicker","#5fb8ff",110,.06,0]},{id:"sunring",name:"Sun Crown",price:5e3,desc:"A ring of light above the head.",fx:["crown","#ffd76a",60,.07,.7]},{id:"spectral",name:"Spectral",price:4200,desc:"A ghostly green column.",fx:["aura","#7dffb2",40,.05,.3]},{id:"glitch",name:"Glitch",price:3300,desc:"Corrupted magenta pixels.",fx:["flicker","#ff3ad0",90,.07,0]},{id:"pollen",name:"Pollen",price:1800,desc:"Golden specks drift lazily.",fx:["swarm","#ffe066",70,.04,.25]},{id:"ashstorm",name:"Ash Storm",price:2800,desc:"Grey ash whirls about.",fx:["vortex","#9a9a9a",110,.06,.8]},{id:"plasma",name:"Plasma Orbit",price:3600,desc:"Violet bolts circle fast.",fx:["orbit","#b97aff",50,.08,1.4]},{id:"bubbles",name:"Bubbles",price:1500,desc:"Rising bubbles. Inexplicable.",fx:["rise","#9fe8ff",40,.12,.2]},{id:"confetti",name:"Confetti",price:2600,desc:"A celebration that never ends.",fx:["fall","rainbow",120,.06,.35]},{id:"emberhelix",name:"Firewheel",price:4800,desc:"Spiraling embers.",fx:["helix","#ff8a2a",110,.07,.9]},{id:"goldcrown",name:"Halo of Sparks",price:5500,desc:"Gold sparks orbit above the head.",fx:["crown","#fff1a8",100,.05,1.5]}],Xt={helmet:[{id:"vanguard",name:"Vanguard",price:0,desc:"Standard-issue assault helmet with a wide panoramic visor."},{id:"rook",name:"Rook",price:750,desc:"Angular command helmet with a narrow slit visor and comms spine."},{id:"nomad",name:"Nomad",price:1500,desc:"Long-range scout helm with twin optical lenses and a raised crest."},{id:"kestrel",name:"Kestrel",price:1200,desc:"Aerodynamic jump-trooper helmet with swept-back fins."},{id:"bulwark",name:"Bulwark",price:2e3,desc:"Heavy breacher helmet. Triple-layer ceramic plating and rebreather jaw."},{id:"harrier",name:"Harrier",price:3e3,desc:"Aggressive vanguard helm with a blade crest and heavy brow."}],visor:[{id:"gold",name:"Gold",price:0,hex:"#e0a43a",desc:"Polarized gold reflective coating."},{id:"silver",name:"Silver",price:300,hex:"#c8d2da",desc:"High-albedo mirror visor."},{id:"cyan",name:"Cyan",price:400,hex:"#35c2e0",desc:"Low-light enhancement tint."},{id:"emerald",name:"Emerald",price:400,hex:"#2fb36b",desc:"Jungle-pattern spectral filter."},{id:"crimson",name:"Crimson",price:600,hex:"#d03a32",desc:"Thermal-tuned red visor."},{id:"amethyst",name:"Amethyst",price:800,hex:"#9a5ae0",desc:"Experimental violet layering."},{id:"obsidian",name:"Obsidian",price:800,hex:"#20242a",desc:"Blackout visor. Gives nothing away."},{id:"prismatic",name:"Prismatic",price:2500,hex:"#ff7ad9",desc:"Iridescent shifting coating.",prismatic:!0},...[["amber","Amber","#ff9d1a"],["sunset","Sunset","#ff6a3d"],["rose","Rose","#ff7aa8"],["magenta","Magenta","#e03ad0"],["indigo","Indigo","#5a4dff"],["azure","Azure","#3a8dff"],["teal","Teal","#20c2b0"],["lime","Lime","#a6ff3a"],["mint","Mint","#7affc8"],["ice","Ice","#cdf4ff"],["pearl","Pearl","#f0e8f8"],["bronze","Bronze","#b07a3a"],["copper","Copper","#d0703a"],["ruby","Ruby","#b0102a"],["sapphire","Sapphire","#1a3ab0"],["jade","Jade","#1a8a5a"],["smoke","Smoke","#5a5f66"],["midnight","Midnight","#141a3a"],["citrine","Citrine","#ffd23a"]].map(([n,e,t],i)=>({id:n,name:e,hex:t,price:300+i*60,desc:`${e}-tinted reflective coating.`})),{id:"aurora",name:"Aurora",price:4e3,hex:"#3affc8",desc:"Slow-shifting polar lights.",prismatic:!0}],chest:[{id:"standard",name:"Standard",price:0,desc:"Standard torso plating with integrated collar."},{id:"assault",name:"Assault Rig",price:600,desc:"Front-mounted utility pouches for extended deployments."},{id:"vest",name:"Plated Vest",price:900,desc:"Overlapping ablative slats across the chest."},{id:"breacher",name:"Breacher",price:1200,desc:"Diagonal munitions bandolier with charge canisters."},{id:"comms",name:"Commlink",price:1500,desc:"Back-mounted long-range transmitter with whip antenna."},{id:"heavy",name:"Juggernaut",price:2e3,desc:"Reinforced layered cuirass with raised gorget."}],shoulderL:"shoulder",shoulderR:"shoulder",shoulder:[{id:"standard",name:"Standard",price:0,desc:"Curved deflector pauldron."},{id:"layered",name:"Layered",price:500,desc:"Three overlapping articulated plates."},{id:"blade",name:"Blade",price:900,desc:"Angular pauldron with a raised deflector fin."},{id:"bruiser",name:"Bruiser",price:1500,desc:"Oversized impact block for close-quarters work."},{id:"guardian",name:"Guardian",price:1800,desc:"Ringed collar guard with rivetted strap."}],wrist:[{id:"standard",name:"Standard",price:0,desc:"Reinforced forearm guard."},{id:"tactical",name:"Tactical Pad",price:400,desc:"Wrist-mounted holographic data pad."},{id:"cuffed",name:"Cuffed",price:700,desc:"Heavy flared gauntlet cuffs."},{id:"blade",name:"Wrist Blade",price:1600,desc:"Retractable forearm blade, deployed."}],utility:[{id:"pouch",name:"Pouch",price:0,desc:"Basic thigh pouch."},{id:"holster",name:"Holster",price:500,desc:"Sidearm holster on the right thigh."},{id:"knife",name:"Combat Knife",price:700,desc:"Sheathed fighting knife."},{id:"canister",name:"Canisters",price:900,desc:"Pair of coolant canisters."},{id:"medkit",name:"Field Medic",price:1100,desc:"Biofoam medical kit with marking."}],knees:[{id:"standard",name:"Standard",price:0,desc:"Basic knee caps."},{id:"guard",name:"Guard",price:500,desc:"Extended knee guards."},{id:"greaves",name:"Greaves",price:1200,desc:"Full-length shin greaves."},{id:"armored",name:"Armored",price:1800,desc:"Heavy layered leg armor."}]};Xt.helmet.push(...is.helmet);Xt.chest.push(...is.chest);Xt.shoulder.push(...is.shoulder);Xt.wrist.push(...is.wrist);Xt.utility.push(...is.utility);Xt.knees.push(...is.knees);Xt.helmet.push({id:"sentrymk",name:"Sentry",price:2600},{id:"paragon",name:"Paragon",price:2400},{id:"lighthouse",name:"Lighthouse",price:3e3},{id:"seal",name:"Vacuum Seal",price:2800},{id:"breaker",name:"Breaker",price:2700},{id:"overwatch",name:"Overwatch",price:3200},{id:"strider",name:"Strider",price:2900},{id:"bulb",name:"Pressure Pilot",price:3100},{id:"trooper",name:"Drop Trooper",price:2300},{id:"riptide",name:"Riptide",price:2500});Xt.chest.push({id:"bastionplate",name:"Bastion Plate",price:2600,desc:"Tall shoulder yokes, side vents and a sternum plate."},{id:"rockslide",name:"Rockslide",price:2800,desc:"Chunky segmented slabs over chest and abdomen."},{id:"carrier",name:"Plate Carrier",price:2200,desc:"Yoked carrier with a buckled center strap."},{id:"sensorrig",name:"Sensor Rig",price:2700,desc:"Yoked plate with an abdominal sensor module."},{id:"wedge",name:"Wedge",price:3e3,desc:"V-shaped plating with side and chest lights."},{id:"desertcarrier",name:"Desert Carrier",price:2500,desc:"Field carrier with side clips and a center plate."},{id:"bracerplate",name:"Bracer Plate",price:2600,desc:"Layered chest and stacked abdominal plates."},{id:"shadowplate",name:"Shadow Plate",price:2900,desc:"Diagonal sling plate over a squared chest."});Xt.shoulder.push({id:"ribbed",name:"Ribbed",price:1600,desc:"Boxy pauldron with vent slots."},{id:"tiered",name:"Tiered",price:1700,desc:"Domed pad with stepped top plates."},{id:"inset",name:"Inset",price:1500,desc:"Broad pad with a recessed accent panel."},{id:"device",name:"Device Mount",price:1900,desc:"Pauldron carrying a sealed equipment box."},{id:"beacon",name:"Beacon",price:1800,desc:"Pad with an inspection window and lamp."},{id:"peaked",name:"Peaked",price:1700,desc:"Tall pointed pad with sensor dots."},{id:"antenna",name:"Twin Antenna",price:2e3,desc:"Angular pad with paired antennas."},{id:"handle",name:"Carry Handle",price:1600,desc:"Rounded pad with hex plates and a grab handle."},{id:"crimsonfacet",name:"Faceted",price:2100,desc:"Hard-faceted pad with metal inserts."});Xt.helmet.forEach(n=>{let e=Od[n.id]||Ld[n.id];e&&(n.desc=e)});var yu=n=>n.map(({id:e,name:t,desc:i})=>({id:e,name:t,desc:i,price:0})),tn={helmet:[{id:"stalker",name:"Stalker",price:0,desc:"Close-fitting hunter helm with a low swept crest."},{id:"prowler",name:"Prowler",price:900,desc:"Ridged night-raid helm with side fins."},{id:"crested",name:"Crested",price:1500,desc:"Tall ceremonial crest. Marks a veteran of many hunts."},{id:"tempest",name:"Tempest",price:2200,desc:"Twin-horned storm helm with glowing brow channels."},{id:"warlord",name:"Warlord",price:3500,desc:"Towering crown-crest helm worn by fleet commanders."}],harness:[{id:"skirmish",name:"Skirmish",price:0,desc:"Light combat harness."},{id:"raider",name:"Raider",price:800,desc:"Ridged harness with a forward energy channel."},{id:"champion",name:"Champion",price:1600,desc:"Layered plates with a radiant core."},{id:"overseer",name:"Overseer",price:2400,desc:"High-collared command harness with spinal fins."}],shoulder:[{id:"swept",name:"Swept",price:0,desc:"Curved deflector plates."},{id:"flared",name:"Flared",price:700,desc:"Wide upturned pauldrons."},{id:"spined",name:"Spined",price:1200,desc:"Plates fitted with rear-facing spines."},{id:"crescent",name:"Crescent",price:1800,desc:"Sweeping crescent guards with energy seams."}],wrist:[{id:"banded",name:"Banded",price:0,desc:"Segmented forearm bands."},{id:"spurred",name:"Spurred",price:600,desc:"Gauntlets with a rear spur."},{id:"gilded",name:"Glowing",price:1400,desc:"Gauntlets laced with energy filament."}],legs:[{id:"strider",name:"Strider",price:0,desc:"Light thigh and shin plates."},{id:"raptor",name:"Raptor",price:900,desc:"Ridged plates with hooked knee guards."},{id:"bladed",name:"Bladed",price:1700,desc:"Heavy greaves with forward blades."}],energy:[{id:"sky",name:"Azure",price:0,hex:"#4fc8ff",desc:"Standard energy coupling."},{id:"violet",name:"Violet",price:600,hex:"#a35bff",desc:"Sanctified violet plasma."},{id:"venom",name:"Venom",price:600,hex:"#7dff5a",desc:"Unstable green discharge."},{id:"ember",name:"Ember",price:900,hex:"#ff8a2a",desc:"Molten orange core."},{id:"solar",name:"Solar",price:1200,hex:"#ffe066",desc:"Blinding golden radiance."},{id:"blood",name:"Bloodfire",price:1500,hex:"#ff2d3c",desc:"Reserved for those who never retreat."},...[["frost","Frost","#c8f4ff"],["abyss","Abyssal","#2a3aff"],["rose","Rose","#ff6ab0"],["teal","Teal","#2affd0"],["amber","Amber","#ffb02a"],["lilac","Lilac","#d2a6ff"],["toxic","Toxic","#c8ff2a"],["white","White Star","#ffffff"],["magenta","Magenta","#ff2ad8"],["cyan","Cyan","#2ae8ff"],["scarlet","Scarlet","#ff4a2a"],["jade","Jade","#2aff8a"],["indigo","Indigo","#6a4aff"],["gold","Gold","#ffd700"],["coral","Coral","#ff7f6a"],["ice","Glacier","#9ad8ff"],["plasma","Plasma","#8a2aff"],["sun","Sunflare","#fff06a"],["ember","Dying Ember","#c84a1a"],["spirit","Spirit","#aaffee"]].map(([n,e,t],i)=>({id:"e_"+n,name:e,hex:t,price:500+i*100,desc:`${e} energy coupling.`}))],skin:[{id:"slate",name:"Slate",price:0,hex:"#4b4a46",desc:"Common hide tone."},{id:"umber",name:"Umber",price:0,hex:"#5a4636",desc:"Warm dark hide."},{id:"ash",name:"Ash",price:300,hex:"#77756d",desc:"Pale grey hide."},{id:"moss",name:"Moss",price:400,hex:"#4b5a3c",desc:"Swamp-world clans."},{id:"ochre",name:"Ochre",price:500,hex:"#8a6a3a",desc:"Desert-world clans."},{id:"abyss",name:"Abyss",price:800,hex:"#26303a",desc:"Deep-world clans. Rare."},...[["crimson","Crimson","#6a2a26"],["jungle","Jungle","#2f4a2a"],["sand","Sandscale","#a6946a"],["ivory","Ivory","#c8c2b0"],["charcoal","Charcoal","#25262a"],["rust","Rust","#7a4026"],["teal","Teal","#2f5a5a"],["violet","Violet","#4a3a5a"],["albino","Albino","#e6e0d6"],["copper","Copper","#8a5a3a"],["indigo","Indigo","#2e3058"],["emerald","Emerald","#2a6a4a"],["bone","Bone","#b0a890"],["ember","Ember","#8a3a1a"],["frost","Frost","#8aa6b6"],["golden","Golden","#a68a3a"],["venom","Venom","#4a6a1a"],["blood","Bloodscale","#4a1418"],["dusk","Dusk","#5a4a6a"],["obsidian","Obsidian","#121418"]].map(([n,e,t],i)=>({id:"s_"+n,name:e,hex:t,price:300+i*80,desc:`${e} hide.`}))]};tn.helmet.push(...ar.helmet);tn.harness.push(...ar.harness);tn.shoulder.push(...ar.shoulder);tn.wrist.push(...ar.wrist);tn.legs.push(...ar.legs);tn.helmet.push({id:"bloodfang",name:"Bloodfang",price:3400},{id:"stormcrest",name:"Stormcrest",price:3400});tn.harness.push({id:"bloodplate",name:"Bloodplate",price:3e3,desc:"High-collared plate with glowing slits."},{id:"tidewall",name:"Tidewall",price:3e3,desc:"Layered two-tone plates with cyan seams."});tn.shoulder.push({id:"hoodspike",name:"Hooded Spike",price:2400,desc:"Tall pointed pauldron."},{id:"sweptcrown",name:"Swept Crown",price:2600,desc:"Domed pad with swept blades and glowing trim."});tn.helmet.forEach(n=>{Zl[n.id]&&(n.desc=Zl[n.id])});var $t={spartan:{label:"SPARTAN",slots:[{key:"pose",label:"POSE",items:yu(Do),focus:"full"},{key:"helmet",label:"HELMET",items:Xt.helmet,focus:"head"},{key:"visor",label:"VISOR",items:Xt.visor,focus:"head",type:"swatchItems"},{key:"chest",label:"CHEST",items:Xt.chest,focus:"chest"},{key:"shoulderL",label:"LEFT SHOULDER",items:Xt.shoulder,focus:"shoulderL",own:"shoulder"},{key:"shoulderR",label:"RIGHT SHOULDER",items:Xt.shoulder,focus:"shoulderR",own:"shoulder"},{key:"wrist",label:"WRIST",items:Xt.wrist,focus:"arms"},{key:"utility",label:"UTILITY",items:Xt.utility,focus:"legs"},{key:"knees",label:"KNEES",items:Xt.knees,focus:"legs"},{key:"finish",label:"ARMOR FINISH",items:No,focus:"full"},{key:"effect",label:"ARMOR EFFECT",items:Oo,focus:"full"},{key:"primary",label:"PRIMARY COLOR",type:"color",focus:"full"},{key:"secondary",label:"SECONDARY COLOR",type:"color",focus:"full"},{key:"emblem",label:"EMBLEM",type:"emblem",focus:"chest"}],defaults:{pose:"combat",helmet:"vanguard",visor:"gold",chest:"standard",shoulderL:"standard",shoulderR:"standard",wrist:"standard",utility:"pouch",knees:"standard",finish:"standard",effect:"none",primary:"olive",secondary:"olive",emblemFg:"chevron",emblemBg:"shield",emblemFgColor:"white",emblemBgColor:"charcoal"}},elite:{label:"ELITE",slots:[{key:"pose",label:"POSE",items:yu(Uo),focus:"full"},{key:"helmet",label:"HELMET",items:tn.helmet,focus:"head"},{key:"harness",label:"HARNESS",items:tn.harness,focus:"chest"},{key:"shoulder",label:"SHOULDERS",items:tn.shoulder,focus:"chest"},{key:"wrist",label:"GAUNTLETS",items:tn.wrist,focus:"arms"},{key:"legs",label:"GREAVES",items:tn.legs,focus:"legs"},{key:"energy",label:"ENERGY",items:tn.energy,focus:"full",type:"swatchItems"},{key:"skin",label:"HIDE",items:tn.skin,focus:"head",type:"swatchItems"},{key:"finish",label:"ARMOR FINISH",items:No,focus:"full"},{key:"effect",label:"ARMOR EFFECT",items:Oo,focus:"full"},{key:"primary",label:"PRIMARY COLOR",type:"color",focus:"full"},{key:"secondary",label:"SECONDARY COLOR",type:"color",focus:"full"},{key:"emblem",label:"EMBLEM",type:"emblem",focus:"chest"}],defaults:{pose:"crouch",helmet:"stalker",harness:"skirmish",shoulder:"swept",wrist:"banded",legs:"strider",energy:"sky",skin:"slate",finish:"standard",effect:"none",primary:"cobalt",secondary:"silver",emblemFg:"fang",emblemBg:"none",emblemFgColor:"cyan",emblemBgColor:"black"}}};function Fo(n,e){return e.key==="finish"||e.key==="effect"?e.key:`${n}.${e.own||e.key}`}function Zt(n,e){return n.find(t=>t.id===e)||n[0]}function Li(n){return(Ii.find(e=>e.id===n)||Ii[0]).hex}var Jr=[{name:"RECRUIT",at:0},{name:"PRIVATE",at:1e3},{name:"CORPORAL",at:2500},{name:"SERGEANT",at:5e3},{name:"STAFF SERGEANT",at:8e3},{name:"WARRANT OFFICER",at:12e3},{name:"LIEUTENANT",at:17e3},{name:"CAPTAIN",at:24e3},{name:"MAJOR",at:32e3},{name:"COMMANDER",at:42e3},{name:"COLONEL",at:55e3},{name:"BRIGADIER",at:7e4},{name:"GENERAL",at:9e4}];function Ql(n){let e=0;Jr.forEach((i,s)=>{n>=i.at&&(e=s)});let t=Jr[e+1];return{idx:e,rank:Jr[e],next:t,progress:t?(n-Jr[e].at)/(t.at-Jr[e].at):1}}function _t(n,e){n.beginPath(),e.forEach(([t,i],s)=>s?n.lineTo(t,i):n.moveTo(t,i)),n.closePath()}function _u(n,e,t,i){let s=[];for(let r=0;r<e;r++){let a=i+r*Math.PI*2/e;s.push([64+Math.cos(a)*t,64+Math.sin(a)*t])}_t(n,s)}function bu(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function lr(n,e){n.globalCompositeOperation="destination-out",e(),n.globalCompositeOperation="source-over"}function ls(n,e,t,i,s,r){let a=[];for(let o=0;o<r*2;o++){let l=o%2?s:i,c=-Math.PI/2+o*Math.PI/r;a.push([e+Math.cos(c)*l,t+Math.sin(c)*l])}_t(n,a)}var vu={none(){},circle(n){n.beginPath(),n.arc(64,64,58,0,Math.PI*2),n.fill()},shield(n){n.beginPath(),n.moveTo(14,12),n.lineTo(114,12),n.lineTo(114,60),n.quadraticCurveTo(110,100,64,122),n.quadraticCurveTo(18,100,14,60),n.closePath(),n.fill()},hex(n){let e=[];for(let t=0;t<6;t++){let i=Math.PI/6+t*Math.PI/3;e.push([64+Math.cos(i)*60,64+Math.sin(i)*60])}_t(n,e),n.fill()},diamond(n){_t(n,[[64,4],[124,64],[64,124],[4,64]]),n.fill()},square(n){n.fillRect(10,10,108,108)},burst(n){ls(n,64,64,62,40,12),n.fill()},ring(n){n.beginPath(),n.arc(64,64,58,0,Math.PI*2),n.arc(64,64,44,0,Math.PI*2,!0),n.fill()},octagon(n){_u(n,8,60,Math.PI/8),n.fill()},triangle(n){_t(n,[[64,6],[122,112],[6,112]]),n.fill()},invtri(n){_t(n,[[6,16],[122,16],[64,122]]),n.fill()},pentagon(n){_u(n,5,60,-Math.PI/2),n.fill()},star4(n){ls(n,64,64,62,22,4),n.fill()},star6(n){ls(n,64,64,62,36,6),n.fill()},cross(n){n.fillRect(44,6,40,116),n.fillRect(6,44,116,40)},rsquare(n){bu(n,10,10,108,108,24),n.fill()},oval(n){n.beginPath(),n.ellipse(64,64,44,60,0,0,Math.PI*2),n.fill()},dring(n){n.beginPath(),n.arc(64,64,60,0,7),n.arc(64,64,50,0,7,!0),n.fill(),n.beginPath(),n.arc(64,64,44,0,7),n.arc(64,64,36,0,7,!0),n.fill()},banner(n){_t(n,[[16,6],[112,6],[112,122],[64,96],[16,122]]),n.fill()},chevbg(n){_t(n,[[6,10],[64,50],[122,10],[122,78],[64,120],[6,78]]),n.fill()},gear(n){n.beginPath();for(let e=0;e<24;e++){let t=e/24*Math.PI*2,i=e%2?50:62;n.lineTo(64+Math.cos(t)*i,64+Math.sin(t)*i)}n.closePath(),n.fill()},heater(n){n.beginPath(),n.moveTo(10,8),n.lineTo(118,8),n.lineTo(118,50),n.bezierCurveTo(118,90,90,110,64,124),n.bezierCurveTo(38,110,10,90,10,50),n.closePath(),n.fill()},kite(n){_t(n,[[64,4],[116,40],[64,124],[12,40]]),n.fill()},wreath(n){for(let e=0;e<18;e++){let t=e/18*Math.PI*2;n.save(),n.translate(64+Math.cos(t)*50,64+Math.sin(t)*50),n.rotate(t+.8),n.beginPath(),n.ellipse(0,0,14,6,0,0,7),n.fill(),n.restore()}},flag(n){n.beginPath(),n.moveTo(8,14),n.quadraticCurveTo(64,-6,120,14),n.lineTo(120,104),n.quadraticCurveTo(64,84,8,104),n.closePath(),n.fill()},split(n){n.beginPath(),n.arc(64,64,58,Math.PI/2,Math.PI*1.5),n.fill(),n.globalAlpha=.55,n.beginPath(),n.arc(64,64,58,-Math.PI/2,Math.PI/2),n.fill(),n.globalAlpha=1},crescent(n){n.beginPath(),n.arc(64,64,60,0,7),n.arc(84,52,50,0,7,!0),n.fill("evenodd")},badge(n){n.beginPath();for(let e=0;e<16;e++){let t=e/16*Math.PI*2;n.arc(64+Math.cos(t)*50,64+Math.sin(t)*50,12,0,7)}n.fill(),n.beginPath(),n.arc(64,64,52,0,7),n.fill()}},xu={none(){},chevron(n){_t(n,[[24,40],[64,66],[104,40],[104,60],[64,86],[24,60]]),n.fill(),_t(n,[[34,76],[64,95],[94,76],[94,88],[64,107],[34,88]]),n.fill()},star(n){ls(n,64,66,46,19,5),n.fill()},bolt(n){_t(n,[[72,14],[34,70],[60,70],[50,114],[94,52],[68,52],[80,14]]),n.fill()},crosshair(n){n.lineWidth=9,n.beginPath(),n.arc(64,64,34,0,Math.PI*2),n.stroke(),n.fillRect(59,14,10,32),n.fillRect(59,82,10,32),n.fillRect(14,59,32,10),n.fillRect(82,59,32,10),n.beginPath(),n.arc(64,64,6,0,Math.PI*2),n.fill()},wings(n){for(let e of[-1,1])n.save(),n.translate(64,60),n.scale(e,1),_t(n,[[6,0],[56,-26],[50,-12],[60,-10],[46,4],[52,8],[34,16],[8,14]]),n.fill(),n.restore();n.beginPath(),n.arc(64,66,10,0,Math.PI*2),n.fill()},flame(n){n.beginPath(),n.moveTo(64,10),n.bezierCurveTo(86,40,100,58,94,84),n.bezierCurveTo(90,106,76,116,64,116),n.bezierCurveTo(46,116,32,102,34,82),n.bezierCurveTo(36,66,48,60,50,44),n.bezierCurveTo(58,54,60,62,60,70),n.bezierCurveTo(70,56,70,32,64,10),n.fill()},fang(n){_t(n,[[20,28],[108,28],[100,44],[84,44],[72,112],[64,58],[56,112],[44,44],[28,44]]),n.fill()},eye(n){n.beginPath(),n.moveTo(10,64),n.quadraticCurveTo(64,10,118,64),n.quadraticCurveTo(64,118,10,64),n.closePath(),n.fill(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(64,64,22,0,Math.PI*2),n.fill(),n.globalCompositeOperation="source-over",n.beginPath(),n.arc(64,64,11,0,Math.PI*2),n.fill()},crown(n){_t(n,[[16,96],[16,40],[40,64],[64,26],[88,64],[112,40],[112,96]]),n.fill(),n.fillRect(16,102,96,12)},spear(n){_t(n,[[64,8],[92,64],[72,58],[72,120],[56,120],[56,58],[36,64]]),n.fill()},atom(n){n.lineWidth=7;for(let e=0;e<3;e++)n.save(),n.translate(64,64),n.rotate(e*Math.PI/3),n.beginPath(),n.ellipse(0,0,52,18,0,0,Math.PI*2),n.stroke(),n.restore();n.beginPath(),n.arc(64,64,10,0,Math.PI*2),n.fill()},skull(n){n.beginPath(),n.arc(64,54,40,Math.PI,0),n.lineTo(104,74),n.quadraticCurveTo(100,88,86,90),n.lineTo(86,110),n.lineTo(42,110),n.lineTo(42,90),n.quadraticCurveTo(28,88,24,74),n.closePath(),n.fill(),lr(n,()=>{n.beginPath(),n.ellipse(48,64,12,14,0,0,7),n.ellipse(80,64,12,14,0,0,7),n.fill(),_t(n,[[64,76],[70,88],[58,88]]),n.fill();for(let e=0;e<4;e++)n.fillRect(48+e*10,96,3,14)})},swords(n){for(let e of[1,-1])n.save(),n.translate(64,64),n.rotate(e*Math.PI/4),_t(n,[[-5,-56],[0,-64],[5,-56],[5,26],[-5,26]]),n.fill(),n.fillRect(-18,26,36,7),n.fillRect(-4,33,8,22),n.restore()},anchor(n){n.lineWidth=10,n.beginPath(),n.arc(64,22,10,0,7),n.stroke(),n.fillRect(59,30,10,80),n.fillRect(36,44,56,9),n.beginPath(),n.arc(64,72,42,.2,Math.PI-.2),n.stroke(),_t(n,[[20,74],[14,60],[30,64]]),n.fill(),_t(n,[[108,74],[114,60],[98,64]]),n.fill()},heart(n){n.beginPath(),n.moveTo(64,112),n.bezierCurveTo(10,72,14,20,64,40),n.bezierCurveTo(114,20,118,72,64,112),n.fill()},moon(n){n.beginPath(),n.arc(60,64,50,0,7),n.fill(),lr(n,()=>{n.beginPath(),n.arc(84,52,42,0,7),n.fill()})},sun(n){n.beginPath(),n.arc(64,64,26,0,7),n.fill();for(let e=0;e<12;e++)n.save(),n.translate(64,64),n.rotate(e*Math.PI/6),_t(n,[[-6,-34],[0,-58],[6,-34]]),n.fill(),n.restore()},paw(n){n.beginPath(),n.ellipse(64,82,28,24,0,0,7),n.fill();for(let[e,t]of[[30,50],[50,32],[78,32],[98,50]])n.beginPath(),n.ellipse(e,t,11,14,0,0,7),n.fill()},claws(n){for(let e=0;e<3;e++)n.save(),n.translate(36+e*28,64),n.rotate(.3),_t(n,[[0,-56],[8,-20],[6,40],[0,58],[-6,40],[-8,-20]]),n.fill(),n.restore()},trident(n){n.fillRect(59,40,10,84),_t(n,[[64,4],[72,30],[56,30]]),n.fill(),n.lineWidth=9,n.beginPath(),n.moveTo(28,14),n.quadraticCurveTo(28,52,64,52),n.quadraticCurveTo(100,52,100,14),n.stroke()},hammer(n){bu(n,26,14,76,34,6),n.fill(),n.fillRect(57,46,14,76)},compass(n){ls(n,64,64,62,14,4),n.fill(),n.save(),n.translate(64,64),n.rotate(Math.PI/4),n.translate(-64,-64),ls(n,64,64,40,10,4),n.fill(),n.restore()},feather(n){n.beginPath(),n.moveTo(96,8),n.bezierCurveTo(40,20,20,70,34,104),n.lineTo(20,122),n.lineTo(40,108),n.bezierCurveTo(80,100,110,50,96,8),n.fill()},hourglass(n){n.fillRect(24,8,80,10),n.fillRect(24,110,80,10),_t(n,[[32,18],[96,18],[70,64],[96,110],[32,110],[58,64]]),n.fill()},infinity(n){n.lineWidth=14,n.beginPath(),n.moveTo(64,64),n.bezierCurveTo(84,30,120,40,120,64),n.bezierCurveTo(120,88,84,98,64,64),n.bezierCurveTo(44,30,8,40,8,64),n.bezierCurveTo(8,88,44,98,64,64),n.stroke()},shuriken(n){ls(n,64,64,60,16,4),n.fill(),lr(n,()=>{n.beginPath(),n.arc(64,64,9,0,7),n.fill()})},snowflake(n){n.lineWidth=8;for(let e=0;e<6;e++)n.save(),n.translate(64,64),n.rotate(e*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-56),n.moveTo(0,-34),n.lineTo(-14,-48),n.moveTo(0,-34),n.lineTo(14,-48),n.stroke(),n.restore()},leaf(n){n.beginPath(),n.moveTo(64,6),n.bezierCurveTo(120,40,110,100,64,118),n.bezierCurveTo(18,100,8,40,64,6),n.fill(),lr(n,()=>n.fillRect(62,20,4,96))},gem(n){_t(n,[[30,20],[98,20],[120,50],[64,120],[8,50]]),n.fill(),lr(n,()=>{n.lineWidth=4,n.beginPath(),n.moveTo(8,50),n.lineTo(120,50),n.moveTo(44,50),n.lineTo(64,118),n.lineTo(84,50),n.stroke()})},arrows(n){for(let e of[1,-1])n.save(),n.translate(64,64),n.rotate(e*.5),n.fillRect(-4,-40,8,96),_t(n,[[0,-62],[14,-36],[-14,-36]]),n.fill(),n.restore()},tower(n){n.fillRect(34,40,60,80);for(let e=0;e<4;e++)n.fillRect(30+e*19,18,12,24);n.fillRect(30,34,68,10),lr(n,()=>{n.beginPath(),n.arc(64,120,14,Math.PI,0),n.fill(),n.fillRect(56,60,16,22)})}};function E2(n,{fg:e,bg:t,fgColor:i,bgColor:s},r=0,a=0,o=1){n.save(),n.translate(r,a),n.scale(o,o),n.fillStyle=s,n.strokeStyle=s,(vu[t]||vu.none)(n),n.fillStyle=i,n.strokeStyle=i;let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d");c.fillStyle=i,c.strokeStyle=i;let h=t==="none"?1:.72;c.translate(64,64),c.scale(h,h),c.translate(-64,-64),(xu[e]||xu.none)(c),n.drawImage(l,0,0),n.restore()}function Bo(n,e=128){let t=document.createElement("canvas");return t.width=t.height=e,E2(t.getContext("2d"),n,0,0,e/128),t}var zo={low:{ratio:1,aa:!1,fps:30},balanced:{ratio:1.5,aa:!0,fps:60},high:{ratio:2,aa:!0,fps:60}},Ho={spartan:{full:[.98,5.1,1.15],head:[1.73,1.9,1.78],chest:[1.4,2.6,1.52],shoulderL:[1.5,2.3,1.62],shoulderR:[1.5,2.3,1.62],arms:[1.15,2.9,1.3],legs:[.55,3.2,.8]},elite:{full:[1.05,6,1.3],head:[1.72,2,1.8],chest:[1.45,3.3,1.65],arms:[1.3,3.8,1.45],legs:[.55,3.8,.85]}},Su={shoulderL:-1,shoulderR:1,arms:-.35},Vo=class{constructor(e,t="balanced"){this.canvas=e,this.q=zo[t]||zo.balanced,this.renderer=new Cr({canvas:e,antialias:this.q.aa,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.ratio)),this.renderer.outputColorSpace=St,this.renderer.toneMapping=Pl,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(0,0),this.scene=new Hs;let i=new zs(this.renderer);this.scene.environment=i.fromScene(new vo,.04).texture,i.dispose(),this.camera=new qt(30,1,.05,60),this.lookAt=new L(0,1,0),this.camTarget={look:1,dist:4,h:1.2},this.camCur={look:1,dist:4,h:1.2},this.panX=0,this.lights(),this.platform(),this.M=Md(),this.turn=new xn,this.scene.add(this.turn),this.yaw=.35,this.yawVel=0,this.yawTarget=null,this.zoom=1,this.effect=null,this.clock=new uo,this.paused=!1,this.lastFrame=0,this.resize(),window.addEventListener("resize",()=>this.resize()),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}lights(){let e=this.scene;e.add(new co(10471679,1709072,.55));let t=new $s(16773596,2.2);t.position.set(2.5,4,3.5),e.add(t);let i=new $s(5822719,2.6);i.position.set(-3,2.5,-3.5),e.add(i);let s=new $s(9417983,1.2);s.position.set(3.5,1.5,-2.5),e.add(s);let r=new Ys(3127551,3,4,2);r.position.set(0,.25,.9),e.add(r)}platform(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=t.createRadialGradient(256,256,10,256,256,256);i.addColorStop(0,"rgba(60,200,255,0.30)"),i.addColorStop(.55,"rgba(30,120,170,0.12)"),i.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=i,t.fillRect(0,0,512,512),t.strokeStyle="rgba(120,225,255,0.55)",t.lineWidth=3;for(let u of[235,200])t.beginPath(),t.arc(256,256,u,0,Math.PI*2),t.stroke();t.lineWidth=6,t.strokeStyle="rgba(120,225,255,0.8)";for(let u=0;u<24;u++){let p=u/24*Math.PI*2;t.beginPath(),t.arc(256,256,218,p,p+.12),t.stroke()}t.strokeStyle="rgba(120,225,255,0.12)",t.lineWidth=1.5;for(let u=-6;u<=6;u++)for(let p=-6;p<=6;p++){let y=256+p*34+(u%2?17:0),_=256+u*30;if(!(Math.hypot(y-256,_-256)>190)){t.beginPath();for(let g=0;g<6;g++){let m=Math.PI/6+g*Math.PI/3,b=y+Math.cos(m)*17,v=_+Math.sin(m)*17;g?t.lineTo(b,v):t.moveTo(b,v)}t.closePath(),t.stroke()}}let s=new Sn(e);s.colorSpace=St;let r=new nt(new wi(3.2,3.2),new Ot({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.y=.002,this.scene.add(r),this.disc=r;let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(0,0,0,0.75)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128);let c=new nt(new wi(1.3,1.3),new Ot({map:new Sn(a),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.004,this.scene.add(c);let h=new nt(new so(9,40),new Ut({color:329996,roughness:.35,metalness:.6,transparent:!0,opacity:.85}));h.rotation.x=-Math.PI/2,this.scene.add(h);let d=new nt(new ai(1.45,1.6,.06,48,1,!0),new Ot({color:4641023,transparent:!0,opacity:.35,side:Tt,toneMapped:!1}));d.position.y=.03,this.scene.add(d)}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setQuality(e){this.q=zo[e]||zo.balanced,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.ratio)),this.resize()}setCharacter(e,t){this.char&&this.turn.remove(this.char.root),this.species=e;let i=e==="elite"?cu(this.M):Vd(this.M);this.char=i,this.cfg={...t},this.yaw=.35,this.yawVel=0,this.turn.add(i.root),this.applyAll()}pose(e){let t=this.species==="elite"?Uo:Do,i=t.find(a=>a.id===e)||t[0],s=this.char.root;s.position.y=0,s.updateMatrixWorld(!0),gu(this.char.rig,this.species,i),s.updateMatrixWorld(!0);let r=new si().setFromObject(s);s.position.y=-r.min.y}applyAll(){this.update(this.cfg,null)}update(e,t){this.cfg={...e};let i=this.M;i.primary.color.set(Li(e.primary)),i.secondary.color.set(Li(e.secondary)),Ed(i,Zt(No,e.finish));let s=$t[this.species];if(this.species==="spartan"){let o=Zt(s.slots.find(l=>l.key==="visor").items,e.visor);i.visor.color.set(o.hex),this.prismatic=!!o.prismatic,i.visor.emissive.set(o.hex).multiplyScalar(o.id==="obsidian"?.02:.28),i.visor.roughness=o.id==="obsidian"?.2:.06}else{let o=Zt(s.slots.find(c=>c.key==="energy").items,e.energy);i.glow.color.set(o.hex);let l=Zt(s.slots.find(c=>c.key==="skin").items,e.skin);i.skin.color.set(l.hex),this.prismatic=!1}let r=!t||!["primary","secondary","finish","visor","energy","skin","effect","emblem","pose"].includes(t),a;r&&(a=this.species==="elite"?du(this.char.rig,e,i,t):Zd(this.char.rig,e,i,t)),this.updateEmblem(e),(t==="effect"||!t)&&this.setEffect(e.effect),(t==="pose"||!t)&&this.pose(e.pose)}updateEmblem(e){let t=this.char.rig.chest,i=t.userData.emblem||[0,0,.2];this.emblemMesh||(this.emblemMesh=Ks(.075,.075,this.M.emblem),this.emblemTex=new Sn(document.createElement("canvas")));let s=Bo({fg:e.emblemFg,bg:e.emblemBg,fgColor:Li(e.emblemFgColor),bgColor:Li(e.emblemBgColor)},128);this.M.emblem.map&&this.M.emblem.map.dispose();let r=new Sn(s);r.colorSpace=St,this.M.emblem.map=r,this.M.emblem.needsUpdate=!0,this.emblemMesh.visible=!(e.emblemFg==="none"&&e.emblemBg==="none"),t.add(this.emblemMesh),this.emblemMesh.position.set(i[0],i[1],i[2]+.004),this.emblemMesh.rotation.set(0,i[3]!==void 0?i[3]:-.15,0)}setEffect(e){if(this.effect&&(this.scene.remove(this.effect.obj),this.effect.dispose(),this.effect=null),!e||e==="none")return;let t=Oo.find(s=>s.id===e),i=this.species==="elite"?2.3:2;this.effect=t&&t.fx?A2(t.fx,i):T2(e,i),this.scene.add(this.effect.obj)}focus(e){let t=Ho[this.species]||Ho.spartan,i=t[e]||t.full;this.camTarget={look:i[0],dist:i[1],h:i[2]},this.focusName=e,this.yawTarget=Su[e]!==void 0?Su[e]:e==="full"?null:this.species==="elite"&&e==="head"?1:.25,this.zoom=1}focusBone(){if(!this.char||!this.focusName||this.focusName==="full")return null;let e=this.char.rig;return{head:e.head,chest:e.chest,shoulderL:e.armL,shoulderR:e.armR,arms:e.elbowL,legs:e.pelvis}[this.focusName]||null}setPan(e){this.panX=e}drag(e){this.yawVel=e*.012,this.yaw+=e*.012,this.yawTarget=null}pinch(e){this.zoom=Math.max(.55,Math.min(1.5,this.zoom/e))}loop(e){if(requestAnimationFrame(this.loop),this.paused)return;let t=1e3/this.q.fps-2;if(e-this.lastFrame<t)return;this.lastFrame=e;let i=Math.min(this.clock.getDelta(),.05),s=this.clock.elapsedTime;if(this.yawTarget!==null){let d=this.yawTarget-this.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),this.yaw+=d*Math.min(1,i*5)}else this.yaw+=this.yawVel,this.yawVel*=.9;this.turn.rotation.y=this.yaw;let r=Math.min(1,i*4.5);for(let d of["look","dist","h"])this.camCur[d]+=(this.camTarget[d]-this.camCur[d])*r;let a=this.camCur.dist*this.zoom,o=this.focusBone(),l=this._want||(this._want=new L);o?(o.getWorldPosition(l),l.y+=this.focusName==="chest"?this.species==="elite"?0:.33:0,this.focusName==="legs"&&(l.y*=.55)):l.set(0,this.camCur.look,0),this._look||(this._look=l.clone()),this._look.lerp(l,r),this.camera.position.set(this._look.x,this._look.y+(this.camCur.h-this.camCur.look)+(a-this.camCur.dist)*.1,this._look.z+a),this.camera.lookAt(this._look);let c=window.innerWidth,h=window.innerHeight;if(this.panX?this.camera.setViewOffset(c,h,-this.panX,0,c,h):this.camera.clearViewOffset(),this.char){let d=this.char.rig,u=Math.sin(s*1.6);if(!d._base){d._base={};for(let y of["torso","head","armL","armR","pelvis","jaw"])d[y]&&(d._base[y]={rot:d[y].rotation.clone(),pos:d[y].position.clone()})}let p=d._base;d.torso.rotation.x=p.torso.rot.x+u*.015,d.head.rotation.y=p.head.rot.y+Math.sin(s*.45)*.1,d.head.rotation.x=p.head.rot.x+Math.sin(s*.33)*.04,d.armL&&(d.armL.rotation.z=p.armL.rot.z+u*.012,d.armR.rotation.z=p.armR.rot.z-u*.012),d.jaw&&(d.jaw.rotation.x=p.jaw.rot.x+Math.max(0,Math.sin(s*.7))*.08),d.pelvis.position.y=p.pelvis.pos.y+u*.005}this.prismatic&&(this.M.visor.color.setHSL(s*.08%1,.75,.6),this.M.visor.emissive.copy(this.M.visor.color).multiplyScalar(.28)),this.effect&&this.effect.tick(s,i),this.renderer.render(this.scene,this.camera)}snapshot(e=160){let t=new qt(30,1,.05,40),i=(Ho[this.species]||Ho.spartan).full;t.position.set(0,i[2],i[1]*.9),t.lookAt(0,i[0],0);let s=this.turn.rotation.y;this.turn.rotation.y=.35;let r=new kn(e,e,{colorSpace:St}),a=this.renderer.getClearAlpha();this.renderer.setRenderTarget(r),this.renderer.setClearColor(662052,1),this.renderer.clear(),this.renderer.render(this.scene,t);let o=new Uint8Array(e*e*4);this.renderer.readRenderTargetPixels(r,0,0,e,e,o),this.renderer.setRenderTarget(null),this.renderer.setClearColor(0,a),r.dispose(),this.turn.rotation.y=s;let l=document.createElement("canvas");l.width=l.height=e;let c=l.getContext("2d"),h=c.createImageData(e,e);for(let d=0;d<e;d++)h.data.set(o.subarray((e-1-d)*e*4,(e-d)*e*4),d*e*4);return c.putImageData(h,0,0),l.toDataURL("image/jpeg",.8)}};function Mu(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new Sn(n)}function T2(n,e){let t=new xn,i=[],s=Mu();i.push(s);let r=(o,l)=>{let c=new Vs({color:o,size:l,map:s,transparent:!0,depthWrite:!1,blending:ni,toneMapped:!1});return i.push(c),c},a=()=>{};if(n==="embers"||n==="motes"||n==="static"){let o=n==="static"?70:90,l=new Rt;i.push(l);let c=new Float32Array(o*3),h=new Float32Array(o*4);for(let p=0;p<o;p++)h[p*4]=Math.random(),h[p*4+1]=Math.random()*Math.PI*2,h[p*4+2]=.2+Math.random()*.45,h[p*4+3]=Math.random();l.setAttribute("position",new xt(c,3));let d=n==="embers"?16742954:n==="motes"?13172602:9430783,u=new Gs(l,r(d,n==="static"?.05:.07));t.add(u),a=p=>{for(let y=0;y<o;y++){let _=h[y*4],g=h[y*4+1],m=h[y*4+2],b=h[y*4+3],v,M,R;if(n==="embers"){let A=(p*(.12+b*.15)+_)%1,P=m*(1-A*.4);v=Math.cos(g+A*2)*P,R=Math.sin(g+A*2)*P,M=A*e*1.25}else if(n==="motes"){let A=g+p*(.2+b*.4);v=Math.cos(A)*(m+.4),R=Math.sin(A)*(m+.4),M=.2+_*e+Math.sin(p*1.3+g*3)*.12}else{let A=Math.floor(p*12+_*30),P=(Math.sin(A*12.9898+y*78.233)*43758.5453%1+1)%1,z=P*Math.PI*2;v=Math.cos(z)*.28,R=Math.sin(z)*.22,M=.1+P*7.13%1*e*.95}c[y*3]=v,c[y*3+1]=M,c[y*3+2]=R}l.attributes.position.needsUpdate=!0,n==="static"&&(u.material.opacity=.5+Math.random()*.5)}}else if(n==="rings"){let o=[];for(let l=0;l<3;l++){let c=new Ot({color:6742271,transparent:!0,opacity:.6,blending:ni,depthWrite:!1,toneMapped:!1,side:Tt}),h=new Xs(.55+l*.08,.008,4,64);i.push(c,h),o.push(c);let d=new nt(h,c);d.rotation.x=Math.PI/2,t.add(d)}a=l=>{t.children.forEach((c,h)=>{let d=(l*.35+h/3)%1;c.position.y=d*e*1.05,c.material.opacity=Math.sin(d*Math.PI)*.75,c.rotation.z=l*(h%2?1:-1)})}}else if(n==="aura"){let o=document.createElement("canvas");o.width=32,o.height=128;let l=o.getContext("2d"),c=l.createLinearGradient(0,128,0,0);c.addColorStop(0,"rgba(120,220,255,0.9)"),c.addColorStop(.6,"rgba(80,160,255,0.25)"),c.addColorStop(1,"rgba(80,160,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,128);let h=new Sn(o);i.push(h);let d=new Ot({map:h,transparent:!0,blending:ni,depthWrite:!1,side:Tt,toneMapped:!1}),u=new ai(.55,.7,e*1.2,32,1,!0);i.push(d,u);let p=new nt(u,d);p.position.y=e*.6,t.add(p);let y=50,_=new Rt;i.push(_);let g=new Float32Array(y*3),m=Array.from({length:y},()=>[Math.random(),Math.random()*6.28]);_.setAttribute("position",new xt(g,3)),t.add(new Gs(_,r(12578815,.05))),a=b=>{d.opacity=.55+Math.sin(b*3)*.25,p.scale.set(1+Math.sin(b*2)*.04,1,1+Math.sin(b*2)*.04),m.forEach(([v,M],R)=>{let A=(b*.35+v)%1;g[R*3]=Math.cos(M)*.55,g[R*3+1]=A*e*1.2,g[R*3+2]=Math.sin(M)*.55}),_.attributes.position.needsUpdate=!0}}return{obj:t,tick:a,dispose:()=>i.forEach(o=>o.dispose())}}function A2([n,e,t,i,s],r){let a=new xn,o=Mu(),l=[o];if(n==="pulse"){let m=[];for(let b=0;b<t;b++){let v=new Ot({color:e,transparent:!0,blending:ni,depthWrite:!1,toneMapped:!1,side:Tt}),M=new oo(.95,1,64);l.push(v,M);let R=new nt(M,v);R.rotation.x=-Math.PI/2,R.position.y=.01,a.add(R),m.push(R)}return{obj:a,dispose:()=>l.forEach(b=>b.dispose()),tick:b=>m.forEach((v,M)=>{let R=(b*s+M/t)%1;v.scale.setScalar(.2+R*1.6),v.material.opacity=(1-R)*.8})}}let c=new Rt;l.push(c);let h=new Float32Array(t*3);c.setAttribute("position",new xt(h,3));let d=e==="rainbow";if(d){let m=new Float32Array(t*3),b=new st;for(let v=0;v<t;v++)b.setHSL(Math.random(),.9,.6),m.set([b.r,b.g,b.b],v*3);c.setAttribute("color",new xt(m,3))}let u=new Vs({color:d?16777215:e,vertexColors:d,size:i,map:o,transparent:!0,depthWrite:!1,blending:ni,toneMapped:!1});l.push(u);let p=new Gs(c,u);a.add(p);let y=Array.from({length:t},()=>[Math.random(),Math.random()*Math.PI*2,Math.random(),Math.random()]),_=null;if(n==="aura"){let m=document.createElement("canvas");m.width=32,m.height=128;let b=m.getContext("2d"),v=b.createLinearGradient(0,128,0,0);v.addColorStop(0,e),v.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=v,b.fillRect(0,0,32,128);let M=new Sn(m),R=new Ot({map:M,transparent:!0,opacity:.5,blending:ni,depthWrite:!1,side:Tt,toneMapped:!1}),A=new ai(.6,.75,r*1.1,32,1,!0);l.push(M,R,A),_=new nt(A,R),_.position.y=r*.55,a.add(_)}return{obj:a,tick:m=>{for(let b=0;b<t;b++){let[v,M,R,A]=y[b],P,z,S;switch(n){case"rise":{let w=(m*s*(.6+A)+v)%1,N=.15+R*.45;P=Math.cos(M+w)*N,S=Math.sin(M+w)*N,z=w*r*1.3;break}case"fall":{let w=1-(m*s*(.6+A)+v)%1,N=.2+R*.9;P=Math.cos(M)*N+Math.sin(m+b)*.05,S=Math.sin(M)*N,z=w*r*1.4;break}case"orbit":{let w=M+m*s*(.5+A),N=.5+R*.3;P=Math.cos(w)*N,S=Math.sin(w)*N,z=.1+v*r+Math.sin(m*1.3+M*3)*.1;break}case"helix":{let w=(m*s*.3+v)%1,N=w*Math.PI*6+b%2*Math.PI+m*s;P=Math.cos(N)*.55,S=Math.sin(N)*.55,z=w*r*1.2;break}case"swarm":{P=Math.sin(m*s*(.7+A)+M)*(.4+R*.5),S=Math.cos(m*s*(.6+R)+M*2)*(.4+A*.4),z=.2+v*r+Math.sin(m*s+b)*.15;break}case"vortex":{let w=(m*s*.25+v)%1,N=M+m*s*3,q=.2+w*.8;P=Math.cos(N)*q,S=Math.sin(N)*q,z=w*r*1.3;break}case"flicker":{let w=Math.floor(m*14+v*40),N=Math.abs(Math.sin(w*12.9898+b*78.233))%1;P=Math.cos(N*40)*.32,S=Math.sin(N*40)*.26,z=.1+N*7.13%1*r;break}case"crown":{let w=M+m*s;P=Math.cos(w)*.3,S=Math.sin(w)*.3,z=r+.05+Math.sin(w*3+m*2)*.03;break}case"aura":default:{let w=(m*.35+v)%1;P=Math.cos(M)*.6,S=Math.sin(M)*.6,z=w*r*1.1}}h[b*3]=P,h[b*3+1]=z,h[b*3+2]=S}c.attributes.position.needsUpdate=!0,n==="flicker"&&(u.opacity=.5+Math.random()*.5),_&&(_.material.opacity=.4+Math.sin(m*3)*.15)},dispose:()=>l.forEach(m=>m.dispose())}}var Eu="armory.profile.v1",R2=500,Go=300,Wo=50,Xo=30,Tu={load(n){try{if(window.ArmoryNative)return window.ArmoryNative.load(n)}catch{}try{return localStorage.getItem(n)}catch{return null}},save(n,e){try{if(window.ArmoryNative){window.ArmoryNative.save(n,e);return}}catch{}try{localStorage.setItem(n,e)}catch{}}};function P2(){return{credits:R2,lifetime:0,owned:{},saves:[],savedHashes:[],settings:{sound:!0,music:!0,quality:"balanced"},last:{species:"spartan",spartan:null,elite:null}}}var Ne=(()=>{let n;try{n=JSON.parse(Tu.load(Eu)||"null")}catch{n=null}let e=P2();return!n||typeof n!="object"?e:{...e,...n,settings:{...e.settings,...n.settings||{}},last:{...e.last,...n.last||{}}}})(),wu=null;function ki(n=!1){clearTimeout(wu);let e=()=>Tu.save(Eu,JSON.stringify(Ne));n?e():wu=setTimeout(e,250)}function Di(n,e,t){return!t||!t.price?!0:(Ne.owned[Fo(n,e)]||[]).includes(t.id)}function Tn(n,e,t){let s=(e==="fg"?or:Kr).find(r=>r.id===t);return!s||!s.price?!0:(Ne.owned[`emblem.${e}`]||[]).includes(t)}function Au(n,e,t){return Ne.credits<t?!1:(Ne.credits-=t,(Ne.owned[n]=Ne.owned[n]||[]).push(e),ki(!0),!0)}function ec(n){return{...$t[n].defaults}}function Ru(n,e){let t=[];for(let i of $t[n].slots)if(i.items){let s=Zt(i.items,e[i.key]);Di(n,i,s)||t.push(s.name)}return Tn(n,"fg",e.emblemFg)?Tn(n,"bg",e.emblemBg)||t.push("Emblem background"):t.push("Emblem"),t}function tc(n,e){let t=0;for(let i of $t[n].slots)i.items&&Zt(i.items,e[i.key]).price>0&&t++;return t}function nc(n,e){let t=Object.keys(e).filter(i=>i!=="pose").sort();return n+"|"+t.map(i=>`${i}=${e[i]}`).join(";")}function Pu({species:n,cfg:e,name:t,thumb:i,overwriteId:s}){let r=nc(n,e),a=0;Ne.savedHashes.includes(r)||(a=Go+Wo*tc(n,e),Ne.savedHashes.push(r),Ne.credits+=a,Ne.lifetime+=a);let o={id:s||"c"+Date.now().toString(36),name:t,species:n,config:{...e},created:Date.now(),thumb:i},l=s?Ne.saves.findIndex(c=>c.id===s):-1;return l>=0&&Ne.saves.splice(l,1),Ne.saves.unshift(o),ki(!0),{reward:a,entry:o}}function Cu(n){Ne.saves=Ne.saves.filter(e=>e.id!==n),ki(!0)}var pt=null,jr=null,cr=null,ic=!0,sc=!0,C2=null;function Iu(n){if(sc=n.sound,ic=n.music,!pt){try{pt=new(window.AudioContext||window.webkitAudioContext)}catch{return}jr=pt.createGain(),jr.gain.value=.5,jr.connect(pt.destination),cr=pt.createGain(),cr.gain.value=0,cr.connect(jr),I2(),ac(ic)}}function rc(){pt&&pt.state==="suspended"&&pt.resume()}function Lu(){pt&&pt.state==="running"&&pt.suspend()}function Xn(n,e,{type:t="sine",vol:i=.18,at:s=0,slide:r=0,attack:a=.004}={}){if(!pt||!sc)return;let o=pt.currentTime+s,l=pt.createOscillator(),c=pt.createGain();l.type=t,l.frequency.setValueAtTime(n,o),r&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n+r),o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+a),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(jr),l.start(o),l.stop(o+e+.02)}var Lt={move(){Xn(1850,.045,{vol:.06,type:"triangle"})},select(){Xn(1200,.06,{vol:.12,type:"triangle"}),Xn(1800,.09,{vol:.1,type:"triangle",at:.05})},back(){Xn(900,.08,{vol:.1,type:"triangle",slide:-400})},error(){Xn(160,.18,{vol:.16,type:"square"}),Xn(120,.2,{vol:.12,type:"square",at:.09})},buy(){[880,1108,1318,1760].forEach((n,e)=>Xn(n,.25,{vol:.1,at:e*.07,type:"sine"}))},save(){[523,659,784,1046,1318].forEach((n,e)=>Xn(n,.35,{vol:.09,at:e*.08,type:"triangle"}))},start(){Xn(220,.9,{vol:.12,type:"sawtooth",slide:440,attack:.2}),Xn(1760,.4,{vol:.06,at:.5})}};function I2(){let n=pt.createBiquadFilter();n.type="lowpass",n.frequency.value=700,n.Q.value=2,n.connect(cr);let e=pt.createOscillator();e.frequency.value=.05;let t=pt.createGain();t.gain.value=380,e.connect(t),t.connect(n.frequency),e.start();let i=[],s=[[55,82.41,110,164.81],[49,73.42,98,146.83],[43.65,65.41,87.31,130.81],[51.91,77.78,103.83,155.56]];for(let u=0;u<4;u++)for(let p of[-6,5]){let y=pt.createOscillator();y.type=u===0?"triangle":"sawtooth",y.detune.value=p;let _=pt.createGain();_.gain.value=u===0?.12:.035,y.connect(_),_.connect(n),y.start(),i.push({o:y,v:u})}let r=0,a=()=>{let u=s[r%s.length];r++,i.forEach(({o:p,v:y})=>p.frequency.setTargetAtTime(u[y],pt.currentTime,2.5))};a();let o=setInterval(a,9e3),l=pt.createOscillator();l.type="sine",l.frequency.value=880;let c=pt.createGain();c.gain.value=0;let h=pt.createOscillator();h.frequency.value=.11;let d=pt.createGain();d.gain.value=.012,h.connect(d),d.connect(c.gain),l.connect(c),c.connect(cr),l.start(),h.start(),C2={id:o}}function ac(n){ic=n,pt&&cr.gain.setTargetAtTime(n?.35:0,pt.currentTime,.6)}function ku(n){sc=n}var Ee=n=>document.getElementById(n),Ou='<svg viewBox="0 0 10 10"><path d="M2 4.5V3a3 3 0 0 1 6 0v1.5h.6V10H1.4V4.5zM3.3 4.5h3.4V3a1.7 1.7 0 0 0-3.4 0z"/></svg>',Ni=n=>n.toLocaleString("en-US"),hi=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),kt,lt=Ne.last.species||"spartan",Ve,An,Ui=null,hn=null,nn="fg",L2=null;function qo(n){Ee("boot").querySelector(".boot-bar i").style.width=`${Math.round(n*100)}%`}async function k2(){qo(.15),await new Promise(n=>setTimeout(n,60));try{await document.fonts.load("600 14px Rajdhani"),await document.fonts.load("700 14px Oxanium")}catch{}qo(.4),kt=new Vo(Ee("stage"),Ne.settings.quality),window.__stage=kt,window.__SPECIES=$t,window.__EXTRA={EMBLEM_FG:or,EMBLEM_BG:Kr},qo(.7),Jo(lt,Ne.last[lt]),qo(1),setTimeout(()=>{Ee("boot").style.opacity=0,setTimeout(()=>{Ee("boot").classList.add("hidden"),Ee("title").classList.remove("hidden")},450)},350),kt.focus("full"),kt.setPan(0)}Ee("title").addEventListener("click",()=>{Iu(Ne.settings),rc(),Lt.start(),Ee("title").classList.add("hidden"),Ee("ui").classList.remove("hidden"),Oi(),qn(),jo(),setTimeout(()=>{Ee("dragHint").style.opacity=0},5e3)});function D2(n,e){let t=ec(n),i={...t,...e||{}};for(let s of Object.keys(i))s in t||delete i[s];return i}function Jo(n,e,t=null){lt=n,Ve=D2(n,e);let i=ec(n);for(let s of $t[n].slots)s.items&&!Di(n,s,Zt(s.items,Ve[s.key]))&&(Ve[s.key]=i[s.key]);Tn(n,"fg",Ve.emblemFg)||(Ve.emblemFg=i.emblemFg),Tn(n,"bg",Ve.emblemBg)||(Ve.emblemBg=i.emblemBg),An={...Ve},Ui=t,kt.setCharacter(n,Ve),cc()}function cc(){Ne.last.species=lt,Ne.last[lt]={...An},ki()}function Yo(n,e,t){Ve[n]=e,kt.update(Ve,t||n)}function Ko(){let n=!1;for(let e of $t[lt].slots)e.items&&!Di(lt,e,Zt(e.items,Ve[e.key]))&&(Ve[e.key]=An[e.key],kt.update(Ve,e.key),n=!0);Tn(lt,"fg",Ve.emblemFg)||(Ve.emblemFg=An.emblemFg,n=!0),Tn(lt,"bg",Ve.emblemBg)||(Ve.emblemBg=An.emblemBg,n=!0),n&&kt.update(Ve,"emblem")}function hr(){for(let n of $t[lt].slots)n.items&&Di(lt,n,Zt(n.items,Ve[n.key]))&&(An[n.key]=Ve[n.key]);for(let n of["primary","secondary","emblemFgColor","emblemBgColor"])An[n]=Ve[n];Tn(lt,"fg",Ve.emblemFg)&&(An.emblemFg=Ve.emblemFg),Tn(lt,"bg",Ve.emblemBg)&&(An.emblemBg=Ve.emblemBg),cc()}function Oi(){Ee("tabs").innerHTML=Object.entries($t).map(([e,t])=>`<button class="tab ${e===lt?"on":""}" data-sp="${e}">${t.label}</button>`).join(""),Ee("creditVal").textContent=Ni(Ne.credits);let n=Ql(Ne.lifetime);Ee("rankName").textContent=n.rank.name,Ee("rankBar").firstElementChild.style.width=`${Math.round(n.progress*100)}%`,Ee("crumb").textContent=hn?`ARMORY  \u203A  ${hn.label}`:`ARMORY  \u203A  ${$t[lt].label}`}Ee("tabs").addEventListener("click",n=>{let e=n.target.closest(".tab");!e||e.dataset.sp===lt||(Lt.select(),Ko(),hr(),ur(!0),Jo(e.dataset.sp,Ne.last[e.dataset.sp]),kt.focus("full"),Oi(),qn())});function Fu(){let n=Ee("credits");n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")}function U2(n){return n.type==="color"?(Ii.find(e=>e.id===Ve[n.key])||Ii[0]).name:n.type==="emblem"?Zt(or,Ve.emblemFg).name:Zt(n.items,Ve[n.key]).name}function qn(){let n=$t[lt].slots,e="";n.forEach((t,i)=>{i>0&&(t.key==="finish"||t.key==="primary")&&(e+='<div class="cat-sep"></div>'),e+=`<button class="row ${hn&&hn.key===t.key?"on":""}" data-slot="${t.key}"><span class="nm">${t.label}</span><span class="val">${hi(U2(t))}</span></button>`}),Ee("cats").innerHTML=e}Ee("cats").addEventListener("click",n=>{let e=n.target.closest("[data-slot]");if(!e)return;let t=$t[lt].slots.find(i=>i.key===e.dataset.slot);if(hn&&hn.key===t.key){ur();return}Lt.select(),Ko(),N2(t)});function N2(n){hn=n,kt.focus(n.focus),Ee("items").classList.remove("hidden"),Ee("itemsTitle").textContent=n.label,L2=null,n.type==="emblem"&&(nn="fg"),ta(),qn(),Oi(),jo()}function ur(n){return hn?(n||Lt.back(),Ko(),hn=null,Ee("items").classList.add("hidden"),Ee("info").classList.add("hidden"),Ee("emblemTabs").classList.add("hidden"),kt.focus("full"),qn(),Oi(),jo(),!0):!1}function jo(){let n=Ee("cats").getBoundingClientRect().right,e=hn?window.innerWidth-Ee("items").getBoundingClientRect().left:0;kt.setPan(Ee("ui").classList.contains("hidden")?0:(n-e)/2)}window.addEventListener("resize",()=>setTimeout(jo,50));function ta(){let n=hn,e=Ee("itemList");if(Ee("emblemTabs").classList.toggle("hidden",n.type!=="emblem"),n.type==="color"){e.innerHTML=zu(Ve[n.key]),Ee("info").classList.add("hidden");return}if(n.type==="emblem"){na();return}e.innerHTML=n.items.map(i=>Bu(i,Di(lt,n,i),Ve[n.key]===i.id,An[n.key]===i.id,n.type==="swatchItems"?i.hex:null)).join("");let t=Zt(n.items,Ve[n.key]);Vu(t,Di(lt,n,t),Fo(lt,n)),Hu()}function Bu(n,e,t,i,s,r){let a=e?"":`<span class="lock">${Ou}${Ni(n.price)}</span>`,o=s?`<span class="dot" style="background:${s}"></span>`:r||"";return`<button class="row ${t?"on":""} ${i?"eq":""}" data-id="${n.id}">${o}<span class="nm">${hi(n.name)}</span>${a}</button>`}function zu(n){let e=(Ii.find(t=>t.id===n)||Ii[0]).name;return`<div class="swname">${hi(e)}</div><div class="swatches">${Ii.map(t=>`<button class="sw ${t.id===n?"on":""}" data-color="${t.id}" style="background:${t.hex}"></button>`).join("")}</div>`}function Hu(){let n=Ee("itemList").querySelector(".row.on");n&&n.scrollIntoView({block:"nearest"})}var oc=null;function Vu(n,e,t){oc={item:n,key:t},Ee("info").classList.remove("hidden"),Ee("infoName").textContent=n.name.toUpperCase(),Ee("infoDesc").textContent=n.desc||"";let i=Ee("infoStatus"),s=Ee("buyBtn");e?(i.textContent="UNLOCKED",i.className="",s.classList.add("hidden")):(i.innerHTML=`${Ou.replace("<svg",'<svg width="10" height="10" fill="currentColor"')} ${Ni(n.price)} CR`,i.className="locked",s.classList.remove("hidden"),s.textContent=Ne.credits>=n.price?"PURCHASE":"NEED CREDITS",s.className=Ne.credits>=n.price?"btn gold":"btn")}Ee("itemList").addEventListener("click",n=>{let e=hn;if(!e)return;let t=n.target.closest("[data-color]");if(t){Lt.move(),e.type==="color"?(Yo(e.key,t.dataset.color),hr(),ta()):(Yo(nn==="fgc"?"emblemFgColor":"emblemBgColor",t.dataset.color,"emblem"),hr(),na()),qn();return}let i=n.target.closest("[data-id]");if(i){if(Lt.move(),e.type==="emblem"){Yo(nn==="fg"?"emblemFg":"emblemBg",i.dataset.id,"emblem"),Tn(lt,nn,i.dataset.id)&&hr(),na(),qn();return}Yo(e.key,i.dataset.id),Di(lt,e,Zt(e.items,i.dataset.id))&&hr(),ta(),qn()}});Ee("buyBtn").addEventListener("click",()=>{if(!oc)return;let{item:n,key:e}=oc;if(Ne.credits<n.price){Lt.error(),cs(`Need <b>${Ni(n.price-Ne.credits)} CR</b> more \u2014 save characters to earn credits`,"bad");return}Au(e,n.id,n.price),Lt.buy(),Fu(),cs(`Unlocked <b>${hi(n.name)}</b>`,"good"),hr(),Oi(),qn(),hn.type==="emblem"?na():ta()});Ee("emblemTabs").innerHTML=[["fg","ICON"],["bg","SHAPE"],["fgc","ICON CLR"],["bgc","SHAPE CLR"]].map(([n,e])=>`<button data-et="${n}">${e}</button>`).join("");Ee("emblemTabs").addEventListener("click",n=>{let e=n.target.closest("[data-et]");e&&(Lt.move(),Ko(),nn=e.dataset.et,na())});function Du(n,e){return`<img class="ico" src="${Bo({fg:n,bg:e,fgColor:Li(Ve.emblemFgColor),bgColor:Li(Ve.emblemBgColor)},44).toDataURL()}">`}function na(){[...Ee("emblemTabs").children].forEach(s=>s.classList.toggle("on",s.dataset.et===nn));let n=Ee("itemList");if(nn==="fgc"||nn==="bgc"){n.innerHTML=zu(Ve[nn==="fgc"?"emblemFgColor":"emblemBgColor"]),Ee("info").classList.add("hidden");return}let e=nn==="fg"?or:Kr,t=nn==="fg"?"emblemFg":"emblemBg";n.innerHTML=e.map(s=>Bu(s,Tn(lt,nn,s.id),Ve[t]===s.id,An[t]===s.id,null,nn==="fg"?Du(s.id,Ve.emblemBg):Du(Ve.emblemFg,s.id))).join("");let i=Zt(e,Ve[t]);Vu({...i,desc:nn==="fg"?"Emblem icon. Displayed on your chest plate.":"Emblem background shape."},Tn(lt,nn,i.id),`emblem.${nn}`),Hu()}function Uu(){let n=["IRON","GREY","SILENT","RED","COLD","IVORY","NIGHT","STORM","ASH","VOID","GOLDEN","BLUE"],e=lt==="elite"?["FANG","TALON","STALKER","BLADE","HUNTER","SHADE","SERPENT"]:["FALCON","VIPER","ANVIL","LANCE","HAMMER","RAVEN","TITAN","NOMAD"];return`${n[Math.random()*n.length|0]} ${e[Math.random()*e.length|0]}`}function O2(){let n=Ru(lt,Ve),e=nc(lt,Ve),t=!Ne.savedHashes.includes(e),i=Go+Wo*tc(lt,Ve),s=Ui&&Ne.saves.find(r=>r.id===Ui);Lt.select(),Qo(`
    <div class="mhead">SAVE ${$t[lt].label}<span style="color:var(--dim);font-size:11px">${Ne.saves.length}/${Xo} SLOTS</span></div>
    <div class="mbody">
      <input id="saveName" class="field" maxlength="18" value="${hi(s?s.name:Uu())}">
      ${n.length?`<div class="warn">Purchase required before saving: ${hi(n.join(", "))}</div>`:t?`<div class="reward">NEW LOADOUT REWARD &nbsp;<b>+${Ni(i)} CR</b><br><span style="font-size:11px">${Go} base + ${Wo} per premium item equipped</span></div>`:'<div class="reward">This exact loadout has already earned its reward. Change something to earn more credits.</div>'}
    </div>
    <div class="mfoot">
      <button class="btn" data-act="close">CANCEL</button>
      ${s?'<button class="btn" data-act="overwrite" '+(n.length?"disabled":"")+">OVERWRITE</button>":""}
      <button class="btn primary" data-act="save" ${n.length?"disabled":""}>${s?"SAVE NEW":"SAVE"}</button>
    </div>`,r=>{if(r!=="save"&&r!=="overwrite")return;let a=(Ee("saveName").value||Uu()).trim().toUpperCase().slice(0,18);if(r==="save"&&Ne.saves.length>=Xo)return Lt.error(),cs("All save slots are full \u2014 delete a loadout first","bad"),!1;let o=kt.snapshot(150),{reward:l,entry:c}=Pu({species:lt,cfg:Ve,name:a,thumb:o,overwriteId:r==="overwrite"?Ui:null});Ui=c.id,An={...Ve},cc(),Lt.save(),l?(Fu(),cs(`Loadout saved &nbsp;<b>+${Ni(l)} CR</b>`,"good")):cs("Loadout saved"),Oi(),hn&&ta()}),setTimeout(()=>{let r=Ee("saveName");r&&r.select()},50)}function lc(){Lt.select();let n=Ne.saves.map(e=>`
    <button class="card ${e.id===Ui?"cur":""}" data-load="${e.id}">
      <img src="${e.thumb||""}" alt="">
      <div class="cn">${hi(e.name)}</div>
      <div class="cs">${$t[e.species].label} \xB7 ${new Date(e.created).toLocaleDateString()}</div>
      <span class="del" data-del="${e.id}">\u2715</span>
    </button>`).join("");Qo(`
    <div class="mhead">LOADOUTS<span style="color:var(--dim);font-size:11px">${Ne.saves.length}/${Xo}</span></div>
    <div class="mbody">${n?`<div class="grid">${n}</div>`:'<div class="empty">No saved characters yet.<br>Customize your armor and press SAVE to earn credits.</div>'}</div>
    <div class="mfoot"><button class="btn" data-act="close">CLOSE</button></div>`,null,e=>{let t=e.target.closest("[data-del]");if(t){e.stopPropagation();let s=Ne.saves.find(r=>r.id===t.dataset.del);return Wu(`Delete <b style="color:#fff">${hi(s.name)}</b>? Credits already earned are kept.`,"DELETE",()=>{Cu(s.id),Ui===s.id&&(Ui=null),Lt.back(),lc()},lc),!0}let i=e.target.closest("[data-load]");if(i){let s=Ne.saves.find(r=>r.id===i.dataset.load);return Lt.select(),ur(!0),Jo(s.species,s.config,s.id),kt.focus("full"),Oi(),qn(),Qr(),cs(`Loaded <b>${hi(s.name)}</b>`),!0}return!1})}function Gu(){Lt.select();let n=Ne.settings,e=(i,s,r)=>`<div class="seg" data-seg="${i}">${s.map(([a,o])=>`<button data-v="${a}" class="${String(r)===String(a)?"on":""}">${o}</button>`).join("")}</div>`,t=Object.values(Ne.owned).reduce((i,s)=>i+s.length,0);Qo(`
    <div class="mhead">OPTIONS</div>
    <div class="mbody">
      <div class="opt"><span>MUSIC</span>${e("music",[[!0,"ON"],[!1,"OFF"]],n.music)}</div>
      <div class="opt"><span>SOUND EFFECTS</span>${e("sound",[[!0,"ON"],[!1,"OFF"]],n.sound)}</div>
      <div class="opt"><span>GRAPHICS</span>${e("quality",[["low","LOW"],["balanced","MEDIUM"],["high","HIGH"]],n.quality)}</div>
      <div style="margin-top:10px">
        <div class="stat"><span>CREDITS EARNED (LIFETIME)</span><b>${Ni(Ne.lifetime)}</b></div>
        <div class="stat"><span>ITEMS UNLOCKED</span><b>${t}</b></div>
        <div class="stat"><span>SAVED LOADOUTS</span><b>${Ne.saves.length}</b></div>
        <div class="stat"><span>NEXT RANK</span><b>${(()=>{let i=Ql(Ne.lifetime);return i.next?`${i.next.name} @ ${Ni(i.next.at)}`:"MAX"})()}</b></div>
      </div>
    </div>
    <div class="mfoot"><button class="btn danger" data-act="reset">RESET PROGRESS</button><span style="flex:1"></span><button class="btn primary" data-act="close">DONE</button></div>`,i=>{if(i==="reset")return Wu("Erase all credits, unlocks and saved characters? This cannot be undone.","ERASE",()=>{Ne.credits=500,Ne.lifetime=0,Ne.owned={},Ne.saves=[],Ne.savedHashes=[],Ne.last={species:"spartan",spartan:null,elite:null},ki(!0),ur(!0),Jo("spartan",null),Oi(),qn(),cs("Progress reset")},Gu),!1},i=>{let s=i.target.closest(".seg button");if(!s)return!1;let r=s.parentElement.dataset.seg,a=s.dataset.v;return(a==="true"||a==="false")&&(a=a==="true"),n[r]=a,ki(!0),r==="music"&&ac(a),r==="sound"&&ku(a),r==="quality"&&kt.setQuality(a),[...s.parentElement.children].forEach(o=>o.classList.toggle("on",o===s)),Lt.move(),!0})}var $o=null,Zo=null;function Qo(n,e,t){Ee("mbox").innerHTML=n,Ee("modal").classList.remove("hidden"),$o=e,Zo=t}function Qr(){Ee("modal").classList.add("hidden"),Ee("mbox").innerHTML="",$o=Zo=null}function Wu(n,e,t,i){Qo(`<div class="mhead">CONFIRM</div><div class="mbody">${n}</div>
    <div class="mfoot"><button class="btn" data-act="no">CANCEL</button><button class="btn danger" data-act="yes">${e}</button></div>`,s=>{s==="yes"?t():i&&i()})}Ee("modal").addEventListener("click",n=>{if(n.target===Ee("modal")){Lt.back(),Qr();return}if(Zo&&Zo(n))return;let e=n.target.closest("[data-act]");if(!e||e.disabled)return;let t=e.dataset.act;if(t==="close"){Lt.back(),Qr();return}let i=$o;!(i?i(t)===!1:!1)&&i===$o&&Qr()});var Nu;function cs(n,e=""){let t=Ee("toast");t.innerHTML=n,t.className=e,t.offsetWidth,clearTimeout(Nu),Nu=setTimeout(()=>t.classList.add("hidden"),2600)}Ee("hSave").addEventListener("click",O2);Ee("hLoad").addEventListener("click",lc);Ee("hSet").addEventListener("click",Gu);Ee("hBack").addEventListener("click",()=>{ur()||Lt.back()});window.__armoryBack=()=>Ee("modal").classList.contains("hidden")?!!(!Ee("ui").classList.contains("hidden")&&ur()):(Lt.back(),Qr(),!0);window.__armoryPause=n=>{kt&&(kt.paused=n,n?(Lu(),ki(!0)):rc())};document.addEventListener("visibilitychange",()=>window.__armoryPause(document.hidden));var dr=new Map,ea=0;Ee("stage").addEventListener("pointerdown",n=>{Ee("stage").setPointerCapture(n.pointerId),dr.set(n.pointerId,{x:n.clientX,y:n.clientY}),ea=0});Ee("stage").addEventListener("pointermove",n=>{let e=dr.get(n.pointerId);if(!(!e||!kt)){if(dr.size===1)kt.drag(n.clientX-e.x);else if(dr.size===2){let[t,i]=[...dr.values()],s=t===e?i:t,r=Math.hypot(n.clientX-s.x,n.clientY-s.y);ea&&kt.pinch(r/ea),ea=r}e.x=n.clientX,e.y=n.clientY}});var Xu=n=>{dr.delete(n.pointerId),ea=0};Ee("stage").addEventListener("pointerup",Xu);Ee("stage").addEventListener("pointercancel",Xu);Ee("stage").addEventListener("wheel",n=>kt&&kt.pinch(n.deltaY<0?1.08:.93),{passive:!0});window.addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){if(n.key==="Enter"){let e=Ee("mbox").querySelector('[data-act="save"]');e&&e.click()}return}(n.key==="Escape"||n.key==="Backspace")&&window.__armoryBack()});k2();})();
