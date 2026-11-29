(()=>{var mc="160";var wu=0,r0=1,Eu=2;var kh=1,Tu=2,jn=3,_i=0,jt=1,wt=2;var mi=0,Ss=1,ti=2,a0=3,o0=4,Au=5,zi=100,Ru=101,Pu=102,l0=103,c0=104,Cu=200,Iu=201,Lu=202,Du=203,El=204,Tl=205,Uu=206,Nu=207,ku=208,Ou=209,Fu=210,Bu=211,zu=212,Hu=213,Vu=214,Gu=0,Wu=1,Xu=2,wa=3,qu=4,Yu=5,$u=6,Zu=7,Oh=0,Ju=1,Ku=2,gi=0,ju=1,Qu=2,ef=3,gc=4,tf=5,nf=6;var Fh=300,Ts=301,As=302,Al=303,Rl=304,io=306,gr=1e3,Cn=1001,Pl=1002,on=1003,h0=1004;var Xo=1005;var yn=1006,sf=1007;var yr=1008;var yi=1009,rf=1010,af=1011,yc=1012,Bh=1013,fi=1014,pi=1015,_r=1016,zh=1017,Hh=1018,Vi=1020,of=1021,In=1023,lf=1024,cf=1025,Gi=1026,Rs=1027,hf=1028,Vh=1029,df=1030,Gh=1031,Wh=1033,qo=33776,Yo=33777,$o=33778,Zo=33779,d0=35840,u0=35841,f0=35842,p0=35843,Xh=36196,m0=37492,g0=37496,y0=37808,_0=37809,v0=37810,x0=37811,b0=37812,M0=37813,S0=37814,w0=37815,E0=37816,T0=37817,A0=37818,R0=37819,P0=37820,C0=37821,Jo=36492,I0=36494,L0=36495,uf=36283,D0=36284,U0=36285,N0=36286;var Ea=2300,Ta=2301,Ko=2302,k0=2400,O0=2401,F0=2402;var qh=3e3,Wi=3001,ff=3200,pf=3201,Yh=0,mf=1,_n="",xt="srgb",ni="srgb-linear",_c="display-p3",so="display-p3-linear",Aa="linear",_t="srgb",Ra="rec709",Pa="p3";var ns=7680;var B0=519,gf=512,yf=513,_f=514,$h=515,vf=516,xf=517,bf=518,Mf=519,z0=35044;var H0="300 es",Cl=1035,ei=2e3,Ca=2001,vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],V0=1234567,cr=Math.PI/180,vr=180/Math.PI;function $i(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function vc(n,e){return(n%e+e)%e}function Sf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function wf(n,e,t){return n!==e?(t-n)/(e-n):0}function hr(n,e,t){return(1-t)*n+t*e}function Ef(n,e,t,i){return hr(n,e,1-Math.exp(-t*i))}function Tf(n,e=1){return e-Math.abs(vc(n,e*2)-e)}function Af(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Rf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Pf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cf(n,e){return n+Math.random()*(e-n)}function If(n){return n*(.5-Math.random())}function Lf(n){n!==void 0&&(V0=n);let e=V0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Df(n){return n*cr}function Uf(n){return n*vr}function Il(n){return(n&n-1)===0&&n!==0}function Nf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ia(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function kf(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),y=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*y,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*y,o*c);break;case"ZYZ":n.set(l*y,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _s(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ro={DEG2RAD:cr,RAD2DEG:vr,generateUUID:$i,clamp:Vt,euclideanModulo:vc,mapLinear:Sf,inverseLerp:wf,lerp:hr,damp:Ef,pingpong:Tf,smoothstep:Af,smootherstep:Rf,randInt:Pf,randFloat:Cf,randFloatSpread:If,seededRandom:Lf,degToRad:Df,radToDeg:Uf,isPowerOfTwo:Il,ceilPowerOfTwo:Nf,floorPowerOfTwo:Ia,setQuaternionFromProperEuler:kf,normalize:rn,denormalize:_s},le=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tt=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],y=i[8],_=s[0],g=s[3],m=s[6],b=s[1],v=s[4],T=s[7],P=s[2],A=s[5],R=s[8];return r[0]=a*_+o*b+l*P,r[3]=a*g+o*v+l*A,r[6]=a*m+o*T+l*R,r[1]=c*_+h*b+d*P,r[4]=c*g+h*v+d*A,r[7]=c*m+h*T+d*R,r[2]=u*_+f*b+y*P,r[5]=u*g+f*v+y*A,r[8]=u*m+f*T+y*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,y=t*d+i*u+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return e[0]=d*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(jo.makeScale(e,t)),this}rotate(e){return this.premultiply(jo.makeRotation(-e)),this}translate(e,t){return this.premultiply(jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jo=new tt;function Zh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Of(){let n=La("canvas");return n.style.display="block",n}var G0={};function dr(n){n in G0||(G0[n]=!0,console.warn(n))}var W0=new tt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),X0=new tt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Jr={[ni]:{transfer:Aa,primaries:Ra,toReference:n=>n,fromReference:n=>n},[xt]:{transfer:_t,primaries:Ra,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[so]:{transfer:Aa,primaries:Pa,toReference:n=>n.applyMatrix3(X0),fromReference:n=>n.applyMatrix3(W0)},[_c]:{transfer:_t,primaries:Pa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(X0),fromReference:n=>n.applyMatrix3(W0).convertLinearToSRGB()}},Ff=new Set([ni,so]),dt={enabled:!0,_workingColorSpace:ni,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Ff.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Jr[e].toReference,s=Jr[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Jr[n].primaries},getTransfer:function(n){return n===_n?Aa:Jr[n].transfer}};function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var is,Da=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{is===void 0&&(is=La("canvas")),is.width=e.width,is.height=e.height;let i=is.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=La("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ws(t[i]/255)*255):t[i]=ws(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bf=0,Ua=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=$i(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(el(s[a].image)):r.push(el(s[a]))}else r=el(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function el(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Da.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zf=0,xn=class n extends vi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Cn,s=Cn,r=yn,a=yr,o=In,l=yi,c=n.DEFAULT_ANISOTROPY,h=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=$i(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Wi?xt:_n),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xt?Wi:qh}set encoding(e){dr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Wi?xt:_n}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Fh;xn.DEFAULT_ANISOTROPY=1;var bt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],y=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(y-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(y+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,T=(f+1)/2,P=(m+1)/2,A=(h+u)/4,R=(d+_)/4,z=(y+g)/4;return v>T&&v>P?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=A/i,r=R/i):T>P?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=A/s,r=z/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=R/r,s=z/r),this.set(i,s,r,t),this}let b=Math.sqrt((g-y)*(g-y)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(g-y)/b,this.y=(d-_)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ll=class extends vi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(dr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Wi?xt:_n),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new xn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ua(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ln=class extends Ll{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Na=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dl=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],y=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=y,e[t+3]=_;return}if(d!==_||l!==u||c!==f||h!==y){let g=1-o,m=l*u+c*f+h*y+d*_,b=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let P=Math.sqrt(v),A=Math.atan2(P,m*b);g=Math.sin(g*A)/P,o=Math.sin(o*A)/P}let T=o*b;if(l=l*g+u*T,c=c*g+f*T,h=h*g+y*T,d=d*g+_*T,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=P,c*=P,h*=P,d*=P}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*d+l*f-c*u,e[t+1]=l*y+h*u+c*d-o*f,e[t+2]=c*y+h*f+o*u-l*d,e[t+3]=h*y-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*y,this._y=c*f*d-u*h*y,this._z=c*h*y+u*f*d,this._w=c*h*d-u*f*y;break;case"YXZ":this._x=u*h*d+c*f*y,this._y=c*f*d-u*h*y,this._z=c*h*y-u*f*d,this._w=c*h*d+u*f*y;break;case"ZXY":this._x=u*h*d-c*f*y,this._y=c*f*d+u*h*y,this._z=c*h*y+u*f*d,this._w=c*h*d-u*f*y;break;case"ZYX":this._x=u*h*d-c*f*y,this._y=c*f*d+u*h*y,this._z=c*h*y-u*f*d,this._w=c*h*d+u*f*y;break;case"YZX":this._x=u*h*d+c*f*y,this._y=c*f*d+u*h*y,this._z=c*h*y-u*f*d,this._w=c*h*d-u*f*y;break;case"XZY":this._x=u*h*d-c*f*y,this._y=c*f*d-u*h*y,this._z=c*h*y+u*f*d,this._w=c*h*d+u*f*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(q0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(q0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return tl.copy(this).projectOnVector(e),this.sub(tl)}reflect(e){return this.sub(tl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tl=new I,q0=new qt,ii=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(An.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(An.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=An.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,An):An.fromBufferAttribute(r,a),An.applyMatrix4(e.matrixWorld),this.expandByPoint(An);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kr.copy(i.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,An),An.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),jr.subVectors(this.max,sr),ss.subVectors(e.a,sr),rs.subVectors(e.b,sr),as.subVectors(e.c,sr),li.subVectors(rs,ss),ci.subVectors(as,rs),Ni.subVectors(ss,as);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Ni.z,Ni.y,li.z,0,-li.x,ci.z,0,-ci.x,Ni.z,0,-Ni.x,-li.y,li.x,0,-ci.y,ci.x,0,-Ni.y,Ni.x,0];return!nl(t,ss,rs,as,jr)||(t=[1,0,0,0,1,0,0,0,1],!nl(t,ss,rs,as,jr))?!1:(Qr.crossVectors(li,ci),t=[Qr.x,Qr.y,Qr.z],nl(t,ss,rs,as,jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,An).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(An).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Yn=[new I,new I,new I,new I,new I,new I,new I,new I],An=new I,Kr=new ii,ss=new I,rs=new I,as=new I,li=new I,ci=new I,Ni=new I,sr=new I,jr=new I,Qr=new I,ki=new I;function nl(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ki.fromArray(n,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=i.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Hf=new ii,rr=new I,il=new I,Ps=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);let t=rr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(rr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(il.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(il)),this.expandByPoint(rr.copy(e.center).sub(il))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},$n=new I,sl=new I,ea=new I,hi=new I,rl=new I,ta=new I,al=new I,ka=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$n)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$n.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($n.copy(this.origin).addScaledVector(this.direction,t),$n.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){sl.copy(e).add(t).multiplyScalar(.5),ea.copy(t).sub(e).normalize(),hi.copy(this.origin).sub(sl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ea),o=hi.dot(this.direction),l=-hi.dot(ea),c=hi.lengthSq(),h=Math.abs(1-a*a),d,u,f,y;if(h>0)if(d=a*l-o,u=a*o-l,y=r*h,d>=0)if(u>=-y)if(u<=y){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-y?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=y?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(sl).addScaledVector(ea,u),f}intersectSphere(e,t){$n.subVectors(e.center,this.origin);let i=$n.dot(this.direction),s=$n.dot($n)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,$n)!==null}intersectTriangle(e,t,i,s,r){rl.subVectors(t,e),ta.subVectors(i,e),al.crossVectors(rl,ta);let a=this.direction.dot(al),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;hi.subVectors(this.origin,e);let l=o*this.direction.dot(ta.crossVectors(hi,ta));if(l<0)return null;let c=o*this.direction.dot(rl.cross(hi));if(c<0||l+c>a)return null;let h=-o*hi.dot(al);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mt=class n{constructor(e,t,i,s,r,a,o,l,c,h,d,u,f,y,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,f,y,_,g)}set(e,t,i,s,r,a,o,l,c,h,d,u,f,y,_,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=y,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/os.setFromMatrixColumn(e,0).length(),r=1/os.setFromMatrixColumn(e,1).length(),a=1/os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,y=o*h,_=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+y*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=y+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,y=c*h,_=c*d;t[0]=u+_*o,t[4]=y*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,y=c*h,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,y=o*h,_=o*d;t[0]=l*h,t[4]=y*c-f,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=f*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,y=o*l,_=o*c;t[0]=l*h,t[4]=_-u*d,t[8]=y*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+y,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,f=a*c,y=o*l,_=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+_,t[5]=a*h,t[9]=f*d-y,t[2]=y*d-f,t[6]=o*h,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vf,e,Gf)}lookAt(e,t,i){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),di.crossVectors(i,dn),di.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),di.crossVectors(i,dn)),di.normalize(),na.crossVectors(dn,di),s[0]=di.x,s[4]=na.x,s[8]=dn.x,s[1]=di.y,s[5]=na.y,s[9]=dn.y,s[2]=di.z,s[6]=na.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],y=i[2],_=i[6],g=i[10],m=i[14],b=i[3],v=i[7],T=i[11],P=i[15],A=s[0],R=s[4],z=s[8],M=s[12],E=s[1],N=s[5],X=s[9],re=s[13],U=s[2],F=s[6],G=s[10],J=s[14],Z=s[3],q=s[7],ne=s[11],ie=s[15];return r[0]=a*A+o*E+l*U+c*Z,r[4]=a*R+o*N+l*F+c*q,r[8]=a*z+o*X+l*G+c*ne,r[12]=a*M+o*re+l*J+c*ie,r[1]=h*A+d*E+u*U+f*Z,r[5]=h*R+d*N+u*F+f*q,r[9]=h*z+d*X+u*G+f*ne,r[13]=h*M+d*re+u*J+f*ie,r[2]=y*A+_*E+g*U+m*Z,r[6]=y*R+_*N+g*F+m*q,r[10]=y*z+_*X+g*G+m*ne,r[14]=y*M+_*re+g*J+m*ie,r[3]=b*A+v*E+T*U+P*Z,r[7]=b*R+v*N+T*F+P*q,r[11]=b*z+v*X+T*G+P*ne,r[15]=b*M+v*re+T*J+P*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],y=e[3],_=e[7],g=e[11],m=e[15];return y*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*f-i*l*f)+_*(+t*l*f-t*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+g*(+t*c*d-t*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+m*(-s*o*h-t*l*d+t*o*u+s*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],y=e[12],_=e[13],g=e[14],m=e[15],b=d*g*c-_*u*c+_*l*f-o*g*f-d*l*m+o*u*m,v=y*u*c-h*g*c-y*l*f+a*g*f+h*l*m-a*u*m,T=h*_*c-y*d*c+y*o*f-a*_*f-h*o*m+a*d*m,P=y*d*l-h*_*l-y*o*u+a*_*u+h*o*g-a*d*g,A=t*b+i*v+s*T+r*P;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=b*R,e[1]=(_*u*r-d*g*r-_*s*f+i*g*f+d*s*m-i*u*m)*R,e[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*m+i*l*m)*R,e[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*R,e[4]=v*R,e[5]=(h*g*r-y*u*r+y*s*f-t*g*f-h*s*m+t*u*m)*R,e[6]=(y*l*r-a*g*r-y*s*c+t*g*c+a*s*m-t*l*m)*R,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*f+t*l*f)*R,e[8]=T*R,e[9]=(y*d*r-h*_*r-y*i*f+t*_*f+h*i*m-t*d*m)*R,e[10]=(a*_*r-y*o*r+y*i*c-t*_*c-a*i*m+t*o*m)*R,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*f-t*o*f)*R,e[12]=P*R,e[13]=(h*_*s-y*d*s+y*i*u-t*_*u-h*i*g+t*d*g)*R,e[14]=(y*o*s-a*_*s-y*i*l+t*_*l+a*i*g-t*o*g)*R,e[15]=(a*d*s-h*o*s+h*i*l-t*d*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,y=r*d,_=a*h,g=a*d,m=o*d,b=l*c,v=l*h,T=l*d,P=i.x,A=i.y,R=i.z;return s[0]=(1-(_+m))*P,s[1]=(f+T)*P,s[2]=(y-v)*P,s[3]=0,s[4]=(f-T)*A,s[5]=(1-(u+m))*A,s[6]=(g+b)*A,s[7]=0,s[8]=(y+v)*R,s[9]=(g-b)*R,s[10]=(1-(u+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=os.set(s[0],s[1],s[2]).length(),a=os.set(s[4],s[5],s[6]).length(),o=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Rn.copy(this);let c=1/r,h=1/a,d=1/o;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,t.setFromRotationMatrix(Rn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ei){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),f,y;if(o===ei)f=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ca)f=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ei){let l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(a-r),u=(t+e)*c,f=(i+s)*h,y,_;if(o===ei)y=(a+r)*d,_=-2*d;else if(o===Ca)y=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},os=new I,Rn=new Mt,Vf=new I(0,0,0),Gf=new I(1,1,1),di=new I,na=new I,dn=new I,Y0=new Mt,$0=new qt,Cs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Y0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Y0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $0.setFromEuler(this),this.setFromQuaternion($0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER="XYZ";var Oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wf=0,Z0=new I,ls=new qt,Zn=new Mt,ia=new I,ar=new I,Xf=new I,qf=new qt,J0=new I(1,0,0),K0=new I(0,1,0),j0=new I(0,0,1),Yf={type:"added"},$f={type:"removed"},Qt=class n extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new Cs,i=new qt,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Mt},normalMatrix:{value:new tt}}),this.matrix=new Mt,this.matrixWorld=new Mt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(J0,e)}rotateY(e){return this.rotateOnAxis(K0,e)}rotateZ(e){return this.rotateOnAxis(j0,e)}translateOnAxis(e,t){return Z0.copy(e).applyQuaternion(this.quaternion),this.position.add(Z0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(J0,e)}translateY(e){return this.translateOnAxis(K0,e)}translateZ(e){return this.translateOnAxis(j0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ia.copy(e):ia.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(ar,ia,this.up):Zn.lookAt(ia,ar,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(Zn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(Yf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($f)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,e,Xf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,qf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Qt.DEFAULT_UP=new I(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pn=new I,Jn=new I,ol=new I,Kn=new I,cs=new I,hs=new I,Q0=new I,ll=new I,cl=new I,hl=new I,sa=!1,vs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Pn.subVectors(e,t),s.cross(Pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Pn.subVectors(s,t),Jn.subVectors(i,t),ol.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(Jn),l=Pn.dot(ol),c=Jn.dot(Jn),h=Jn.dot(ol),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,y=(a*h-o*l)*u;return r.set(1-f-y,y,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getUV(e,t,i,s,r,a,o,l){return sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sa=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Kn.x),l.addScaledVector(a,Kn.y),l.addScaledVector(o,Kn.z),l)}static isFrontFacing(e,t,i,s){return Pn.subVectors(i,t),Jn.subVectors(e,t),Pn.cross(Jn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Pn.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return sa===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),sa=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;cs.subVectors(s,i),hs.subVectors(r,i),ll.subVectors(e,i);let l=cs.dot(ll),c=hs.dot(ll);if(l<=0&&c<=0)return t.copy(i);cl.subVectors(e,s);let h=cs.dot(cl),d=hs.dot(cl);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(cs,a);hl.subVectors(e,r);let f=cs.dot(hl),y=hs.dot(hl);if(y>=0&&f<=y)return t.copy(r);let _=f*c-l*y;if(_<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(i).addScaledVector(hs,o);let g=h*y-f*d;if(g<=0&&d-h>=0&&f-y>=0)return Q0.subVectors(r,s),o=(d-h)/(d-h+(f-y)),t.copy(s).addScaledVector(Q0,o);let m=1/(g+_+u);return a=_*m,o=u*m,t.copy(i).addScaledVector(cs,a).addScaledVector(hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},ra={h:0,s:0,l:0};function dl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var it=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=dt.workingColorSpace){if(e=vc(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=dl(a,r,e+1/3),this.g=dl(a,r,e),this.b=dl(a,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let i=Jh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=Qo(e.r),this.g=Qo(e.g),this.b=Qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return dt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Vt(Kt.r*255,0,255))*65536+Math.round(Vt(Kt.g*255,0,255))*256+Math.round(Vt(Kt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(Kt.copy(this),t);let i=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=xt){dt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,i=Kt.g,s=Kt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(ra);let i=hr(ui.h,ra.h,t),s=hr(ui.s,ra.s,t),r=hr(ui.l,ra.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new it;it.NAMES=Jh;var Zf=0,xi=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=Ss,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Tl,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=wa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=B0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(i.blending=this.blending),this.side!==_i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Tl&&(i.blendDst=this.blendDst),this.blendEquation!==zi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==wa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==B0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},kt=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Nt=new I,aa=new le,Lt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=z0,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)aa.fromBufferAttribute(this,t),aa.applyMatrix3(e),this.setXY(t,aa.x,aa.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=_s(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_s(t,this.array)),t}setX(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_s(t,this.array)),t}setY(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_s(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_s(t,this.array)),t}setW(e,t){return this.normalized&&(t=rn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),s=rn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=rn(t,this.array),i=rn(i,this.array),s=rn(s,this.array),r=rn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==z0&&(e.usage=this.usage),e}};var Fa=class extends Lt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ba=class extends Lt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends Lt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Jf=0,gn=new Mt,ul=new Qt,ds=new I,un=new ii,or=new ii,Ht=new I,Dt=class n extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zh(e)?Ba:Fa)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,i){return gn.makeTranslation(e,t,i),this.applyMatrix4(gn),this}scale(e,t,i){return gn.makeScale(e,t,i),this.applyMatrix4(gn),this}lookAt(e){return ul.lookAt(e),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ct(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(un.min,or.min),un.expandByPoint(Ht),Ht.addVectors(un.max,or.max),un.expandByPoint(Ht)):(un.expandByPoint(or.min),un.expandByPoint(or.max))}un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(e,c),Ht.add(ds)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new I,h[E]=new I;let d=new I,u=new I,f=new I,y=new le,_=new le,g=new le,m=new I,b=new I;function v(E,N,X){d.fromArray(s,E*3),u.fromArray(s,N*3),f.fromArray(s,X*3),y.fromArray(a,E*2),_.fromArray(a,N*2),g.fromArray(a,X*2),u.sub(d),f.sub(d),_.sub(y),g.sub(y);let re=1/(_.x*g.y-g.x*_.y);isFinite(re)&&(m.copy(u).multiplyScalar(g.y).addScaledVector(f,-_.y).multiplyScalar(re),b.copy(f).multiplyScalar(_.x).addScaledVector(u,-g.x).multiplyScalar(re),c[E].add(m),c[N].add(m),c[X].add(m),h[E].add(b),h[N].add(b),h[X].add(b))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let E=0,N=T.length;E<N;++E){let X=T[E],re=X.start,U=X.count;for(let F=re,G=re+U;F<G;F+=3)v(i[F+0],i[F+1],i[F+2])}let P=new I,A=new I,R=new I,z=new I;function M(E){R.fromArray(r,E*3),z.copy(R);let N=c[E];P.copy(N),P.sub(R.multiplyScalar(R.dot(N))).normalize(),A.crossVectors(z,N);let re=A.dot(h[E])<0?-1:1;l[E*4]=P.x,l[E*4+1]=P.y,l[E*4+2]=P.z,l[E*4+3]=re}for(let E=0,N=T.length;E<N;++E){let X=T[E],re=X.start,U=X.count;for(let F=re,G=re+U;F<G;F+=3)M(i[F+0]),M(i[F+1]),M(i[F+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let y=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,y=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[y++]=c[f++]}return new Lt(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},eh=new Mt,Oi=new ka,oa=new Ps,th=new I,us=new I,fs=new I,ps=new I,fl=new I,la=new I,ca=new le,ha=new le,da=new le,nh=new I,ih=new I,sh=new I,ua=new I,fa=new I,st=class extends Qt{constructor(e=new Dt,t=new kt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){la.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(fl.fromBufferAttribute(d,e),a?la.addScaledVector(fl,h):la.addScaledVector(fl.sub(t),h))}t.add(la)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oa.copy(i.boundingSphere),oa.applyMatrix4(r),Oi.copy(e.ray).recast(e.near),!(oa.containsPoint(Oi.origin)===!1&&(Oi.intersectSphere(oa,th)===null||Oi.origin.distanceToSquared(th)>(e.far-e.near)**2))&&(eh.copy(r).invert(),Oi.copy(e.ray).applyMatrix4(eh),!(i.boundingBox!==null&&Oi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Oi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,_=u.length;y<_;y++){let g=u[y],m=a[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let T=b,P=v;T<P;T+=3){let A=o.getX(T),R=o.getX(T+1),z=o.getX(T+2);s=pa(this,m,e,i,c,h,d,A,R,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=y,m=_;g<m;g+=3){let b=o.getX(g),v=o.getX(g+1),T=o.getX(g+2);s=pa(this,a,e,i,c,h,d,b,v,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,_=u.length;y<_;y++){let g=u[y],m=a[g.materialIndex],b=Math.max(g.start,f.start),v=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let T=b,P=v;T<P;T+=3){let A=T,R=T+1,z=T+2;s=pa(this,m,e,i,c,h,d,A,R,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=y,m=_;g<m;g+=3){let b=g,v=g+1,T=g+2;s=pa(this,a,e,i,c,h,d,b,v,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Kf(n,e,t,i,s,r,a,o){let l;if(e.side===jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;fa.copy(o),fa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fa);return c<t.near||c>t.far?null:{distance:c,point:fa.clone(),object:n}}function pa(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,us),n.getVertexPosition(l,fs),n.getVertexPosition(c,ps);let h=Kf(n,e,t,i,us,fs,ps,ua);if(h){s&&(ca.fromBufferAttribute(s,o),ha.fromBufferAttribute(s,l),da.fromBufferAttribute(s,c),h.uv=vs.getInterpolation(ua,us,fs,ps,ca,ha,da,new le)),r&&(ca.fromBufferAttribute(r,o),ha.fromBufferAttribute(r,l),da.fromBufferAttribute(r,c),h.uv1=vs.getInterpolation(ua,us,fs,ps,ca,ha,da,new le),h.uv2=h.uv1),a&&(nh.fromBufferAttribute(a,o),ih.fromBufferAttribute(a,l),sh.fromBufferAttribute(a,c),h.normal=vs.getInterpolation(ua,us,fs,ps,nh,ih,sh,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};vs.getNormal(us,fs,ps,d.normal),h.face=d}return h}var Dn=class n extends Dt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;y("z","y","x",-1,-1,i,t,e,a,r,0),y("z","y","x",1,-1,i,t,-e,a,r,1),y("x","z","y",1,1,e,i,t,s,a,2),y("x","z","y",1,-1,e,i,-t,s,a,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function y(_,g,m,b,v,T,P,A,R,z,M){let E=T/R,N=P/z,X=T/2,re=P/2,U=A/2,F=R+1,G=z+1,J=0,Z=0,q=new I;for(let ne=0;ne<G;ne++){let ie=ne*N-re;for(let ye=0;ye<F;ye++){let W=ye*E-X;q[_]=W*b,q[g]=ie*v,q[m]=U,c.push(q.x,q.y,q.z),q[_]=0,q[g]=0,q[m]=A>0?1:-1,h.push(q.x,q.y,q.z),d.push(ye/R),d.push(1-ne/z),J+=1}}for(let ne=0;ne<z;ne++)for(let ie=0;ie<R;ie++){let ye=u+ie+F*ne,W=u+ie+F*(ne+1),Q=u+(ie+1)+F*(ne+1),_e=u+(ie+1)+F*ne;l.push(ye,W,_e),l.push(W,Q,_e),Z+=6}o.addGroup(f,Z,M),f+=Z,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Is(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){let e={};for(let t=0;t<n.length;t++){let i=Is(n[t]);for(let s in i)e[s]=i[s]}return e}function jf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Kh(n){return n.getRenderTarget()===null?n.outputColorSpace:dt.workingColorSpace}var Qf={clone:Is,merge:an},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=jf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},za=class extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Mt,this.projectionMatrix=new Mt,this.projectionMatrixInverse=new Mt,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xt=class extends za{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cr*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ms=-90,gs=1,Ul=class extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xt(ms,gs,e,t);s.layers=this.layers,this.add(s);let r=new Xt(ms,gs,e,t);r.layers=this.layers,this.add(r);let a=new Xt(ms,gs,e,t);a.layers=this.layers,this.add(a);let o=new Xt(ms,gs,e,t);o.layers=this.layers,this.add(o);let l=new Xt(ms,gs,e,t);l.layers=this.layers,this.add(l);let c=new Xt(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ca)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Ha=class extends xn{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ts,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Nl=class extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(dr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Wi?xt:_n),this.texture=new Ha(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:yn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:mi});r.uniforms.tEquirect.value=t;let a=new st(s,r),o=t.minFilter;return t.minFilter===yr&&(t.minFilter=yn),new Ul(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},pl=new I,np=new I,ip=new tt,Qn=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=pl.subVectors(i,t).cross(np.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(pl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||ip.getNormalMatrix(e),s=this.coplanarPoint(pl).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Ps,ma=new I,xr=class{constructor(e=new Qn,t=new Qn,i=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],y=s[9],_=s[10],g=s[11],m=s[12],b=s[13],v=s[14],T=s[15];if(i[0].setComponents(l-r,u-c,g-f,T-m).normalize(),i[1].setComponents(l+r,u+c,g+f,T+m).normalize(),i[2].setComponents(l+a,u+h,g+y,T+b).normalize(),i[3].setComponents(l-a,u-h,g-y,T-b).normalize(),i[4].setComponents(l-o,u-d,g-_,T-v).normalize(),t===ei)i[5].setComponents(l+o,u+d,g+_,T+v).normalize();else if(t===Ca)i[5].setComponents(o,d,_,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(e){return Fi.center.set(0,0,0),Fi.radius=.7071067811865476,Fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jh(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function sp(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let d=c.array,u=c.usage,f=d.byteLength,y=n.createBuffer();n.bindBuffer(h,y),n.bufferData(h,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,y=h.updateRanges;if(n.bindBuffer(d,c),f.count===-1&&y.length===0&&n.bufferSubData(d,0,u),y.length!==0){for(let _=0,g=y.length;_<g;_++){let m=y[_];t?n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count):n.bufferSubData(d,m.start*u.BYTES_PER_ELEMENT,u.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var bi=class n extends Dt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],y=[],_=[],g=[];for(let m=0;m<h;m++){let b=m*u-a;for(let v=0;v<c;v++){let T=v*d-r;y.push(T,-b,0),_.push(0,0,1),g.push(v/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let v=b+c*m,T=b+c*(m+1),P=b+1+c*(m+1),A=b+1+c*m;f.push(v,T,A),f.push(T,P,A)}this.setIndex(f),this.setAttribute("position",new ct(y,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",kp=`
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
}`,Op=`#ifdef USE_ENVMAP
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
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Yp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,sm=`struct PhysicalMaterial {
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
}`,rm=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mm=`#if defined( USE_POINTS_UV )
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
#endif`,gm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ym=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vm=`#ifdef USE_MORPHNORMALS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,$m=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,ug=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,vg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Cg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Ng=`uniform vec3 color;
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
}`,kg=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:dp,aomap_pars_fragment:up,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:yp,iridescence_fragment:_p,bumpmap_pars_fragment:vp,clipping_planes_fragment:xp,clipping_planes_pars_fragment:bp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:Sp,color_fragment:wp,color_pars_fragment:Ep,color_pars_vertex:Tp,color_vertex:Ap,common:Rp,cube_uv_reflection_fragment:Pp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Lp,emissivemap_fragment:Dp,emissivemap_pars_fragment:Up,colorspace_fragment:Np,colorspace_pars_fragment:kp,envmap_fragment:Op,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:jp,envmap_vertex:Hp,fog_vertex:Vp,fog_pars_vertex:Gp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:qp,lightmap_fragment:Yp,lightmap_pars_fragment:$p,lights_lambert_fragment:Zp,lights_lambert_pars_fragment:Jp,lights_pars_begin:Kp,lights_toon_fragment:Qp,lights_toon_pars_fragment:em,lights_phong_fragment:tm,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:am,lights_fragment_end:om,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:cm,logdepthbuf_pars_vertex:hm,logdepthbuf_vertex:dm,map_fragment:um,map_pars_fragment:fm,map_particle_fragment:pm,map_particle_pars_fragment:mm,metalnessmap_fragment:gm,metalnessmap_pars_fragment:ym,morphcolor_vertex:_m,morphnormal_vertex:vm,morphtarget_pars_vertex:xm,morphtarget_vertex:bm,normal_fragment_begin:Mm,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:Em,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Cm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Um,project_vertex:Nm,dithering_fragment:km,dithering_pars_fragment:Om,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Vm,shadowmask_pars_fragment:Gm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:$m,specularmap_pars_fragment:Zm,tonemapping_fragment:Jm,tonemapping_pars_fragment:Km,transmission_fragment:jm,transmission_pars_fragment:Qm,uv_pars_fragment:eg,uv_pars_vertex:tg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:ag,backgroundCube_frag:og,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:dg,distanceRGBA_vert:ug,distanceRGBA_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:yg,meshbasic_vert:_g,meshbasic_frag:vg,meshlambert_vert:xg,meshlambert_frag:bg,meshmatcap_vert:Mg,meshmatcap_frag:Sg,meshnormal_vert:wg,meshnormal_frag:Eg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Pg,meshtoon_vert:Cg,meshtoon_frag:Ig,points_vert:Lg,points_frag:Dg,shadow_vert:Ug,shadow_frag:Ng,sprite_vert:kg,sprite_frag:Og},ue={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Vn={basic:{uniforms:an([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:an([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new it(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:an([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:an([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:an([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new it(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:an([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:an([ue.points,ue.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:an([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:an([ue.common,ue.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:an([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:an([ue.sprite,ue.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:an([ue.common,ue.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:an([ue.lights,ue.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Vn.physical={uniforms:an([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var ga={r:0,b:0,g:0};function Fg(n,e,t,i,s,r,a){let o=new it(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function y(g,m){let b=!1,v=m.isScene===!0?m.background:null;v&&v.isTexture&&(v=(m.backgroundBlurriness>0?t:e).get(v)),v===null?_(o,l):v&&v.isColor&&(_(v,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),v&&(v.isCubeTexture||v.mapping===io)?(h===void 0&&(h=new st(new Dn(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Is(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=dt.getTransfer(v.colorSpace)!==_t,(d!==v||u!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new st(new bi(2,2),new si({name:"BackgroundMaterial",uniforms:Is(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=dt.getTransfer(v.colorSpace)!==_t,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,u=v.version,f=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function _(g,m){g.getRGB(ga,Kh(n)),i.buffers.color.setClear(ga.r,ga.g,ga.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),l=m,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,_(o,l)},render:y}}function Bg(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function d(U,F,G,J,Z){let q=!1;if(a){let ne=_(J,G,F);c!==ne&&(c=ne,f(c.object)),q=m(U,J,G,Z),q&&b(U,J,G,Z)}else{let ne=F.wireframe===!0;(c.geometry!==J.id||c.program!==G.id||c.wireframe!==ne)&&(c.geometry=J.id,c.program=G.id,c.wireframe=ne,q=!0)}Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,z(U,F,G,J),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function y(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function _(U,F,G){let J=G.wireframe===!0,Z=o[U.id];Z===void 0&&(Z={},o[U.id]=Z);let q=Z[F.id];q===void 0&&(q={},Z[F.id]=q);let ne=q[J];return ne===void 0&&(ne=g(u()),q[J]=ne),ne}function g(U){let F=[],G=[],J=[];for(let Z=0;Z<s;Z++)F[Z]=0,G[Z]=0,J[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:J,object:U,attributes:{},index:null}}function m(U,F,G,J){let Z=c.attributes,q=F.attributes,ne=0,ie=G.getAttributes();for(let ye in ie)if(ie[ye].location>=0){let Q=Z[ye],_e=q[ye];if(_e===void 0&&(ye==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),ye==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor)),Q===void 0||Q.attribute!==_e||_e&&Q.data!==_e.data)return!0;ne++}return c.attributesNum!==ne||c.index!==J}function b(U,F,G,J){let Z={},q=F.attributes,ne=0,ie=G.getAttributes();for(let ye in ie)if(ie[ye].location>=0){let Q=q[ye];Q===void 0&&(ye==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),ye==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor));let _e={};_e.attribute=Q,Q&&Q.data&&(_e.data=Q.data),Z[ye]=_e,ne++}c.attributes=Z,c.attributesNum=ne,c.index=J}function v(){let U=c.newAttributes;for(let F=0,G=U.length;F<G;F++)U[F]=0}function T(U){P(U,0)}function P(U,F){let G=c.newAttributes,J=c.enabledAttributes,Z=c.attributeDivisors;G[U]=1,J[U]===0&&(n.enableVertexAttribArray(U),J[U]=1),Z[U]!==F&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,F),Z[U]=F)}function A(){let U=c.newAttributes,F=c.enabledAttributes;for(let G=0,J=F.length;G<J;G++)F[G]!==U[G]&&(n.disableVertexAttribArray(G),F[G]=0)}function R(U,F,G,J,Z,q,ne){ne===!0?n.vertexAttribIPointer(U,F,G,Z,q):n.vertexAttribPointer(U,F,G,J,Z,q)}function z(U,F,G,J){if(i.isWebGL2===!1&&(U.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let Z=J.attributes,q=G.getAttributes(),ne=F.defaultAttributeValues;for(let ie in q){let ye=q[ie];if(ye.location>=0){let W=Z[ie];if(W===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(W=U.instanceColor)),W!==void 0){let Q=W.normalized,_e=W.itemSize,Re=t.get(W);if(Re===void 0)continue;let be=Re.buffer,Oe=Re.type,We=Re.bytesPerElement,Pe=i.isWebGL2===!0&&(Oe===n.INT||Oe===n.UNSIGNED_INT||W.gpuType===Bh);if(W.isInterleavedBufferAttribute){let Ve=W.data,C=Ve.stride,he=W.offset;if(Ve.isInstancedInterleavedBuffer){for(let $=0;$<ye.locationSize;$++)P(ye.location+$,Ve.meshPerAttribute);U.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Ve.meshPerAttribute*Ve.count)}else for(let $=0;$<ye.locationSize;$++)T(ye.location+$);n.bindBuffer(n.ARRAY_BUFFER,be);for(let $=0;$<ye.locationSize;$++)R(ye.location+$,_e/ye.locationSize,Oe,Q,C*We,(he+_e/ye.locationSize*$)*We,Pe)}else{if(W.isInstancedBufferAttribute){for(let Ve=0;Ve<ye.locationSize;Ve++)P(ye.location+Ve,W.meshPerAttribute);U.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ve=0;Ve<ye.locationSize;Ve++)T(ye.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,be);for(let Ve=0;Ve<ye.locationSize;Ve++)R(ye.location+Ve,_e/ye.locationSize,Oe,Q,_e*We,_e/ye.locationSize*Ve*We,Pe)}}else if(ne!==void 0){let Q=ne[ie];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(ye.location,Q);break;case 3:n.vertexAttrib3fv(ye.location,Q);break;case 4:n.vertexAttrib4fv(ye.location,Q);break;default:n.vertexAttrib1fv(ye.location,Q)}}}}A()}function M(){X();for(let U in o){let F=o[U];for(let G in F){let J=F[G];for(let Z in J)y(J[Z].object),delete J[Z];delete F[G]}delete o[U]}}function E(U){if(o[U.id]===void 0)return;let F=o[U.id];for(let G in F){let J=F[G];for(let Z in J)y(J[Z].object),delete J[Z];delete F[G]}delete o[U.id]}function N(U){for(let F in o){let G=o[F];if(G[U.id]===void 0)continue;let J=G[U.id];for(let Z in J)y(J[Z].object),delete J[Z];delete G[U.id]}}function X(){re(),h=!0,c!==l&&(c=l,f(c.object))}function re(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:X,resetDefaultState:re,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:N,initAttributes:v,enableAttribute:T,disableUnusedAttributes:A}}function zg(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,y;if(s)f=n,y="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[y](r,h,d,u),t.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let y=0;y<u;y++)this.render(h[y],d[y]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let y=0;for(let _=0;_<u;_++)y+=d[_];t.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Hg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,T=a||e.has("OES_texture_float"),P=v&&T,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:y,maxAttributes:_,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:b,vertexTextures:v,floatFragmentTextures:T,floatVertexTextures:P,maxSamples:A}}function Vg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Qn,o=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let y=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||y===null||y.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,v=b*4,T=m.clippingState||null;l.value=T,T=h(y,u,v,f);for(let P=0;P!==v;++P)T[P]=t[P];m.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,y){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,y!==!0||g===null){let m=f+_*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<m)&&(g=new Float32Array(m));for(let v=0,T=f;v!==_;++v,T+=4)a.copy(d[v]).applyMatrix4(b,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Gg(n){let e=new WeakMap;function t(a,o){return o===Al?a.mapping=Ts:o===Rl&&(a.mapping=As),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Al||o===Rl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Nl(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Va=class extends za{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xs=4,rh=[.125,.215,.35,.446,.526,.582],Hi=20,ml=new Va,ah=new it,gl=null,yl=0,_l=0,Bi=(1+Math.sqrt(5))/2,ys=1/Bi,oh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Bi,ys),new I(0,Bi,-ys),new I(ys,0,Bi),new I(-ys,0,Bi),new I(Bi,ys,0),new I(-Bi,ys,0)],Ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){gl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gl,yl,_l),e.scissorTest=!1,ya(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ts||e.mapping===As?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gl=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),_l=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:_r,format:In,colorSpace:ni,depthBuffer:!1},s=lh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wg(r)),this._blurMaterial=Xg(r,e,t)}return s}_compileMaterial(e){let t=new st(this._lodPlanes[0],e);this._renderer.compile(t,ml)}_sceneToCubeUV(e,t,i,s){let o=new Xt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(ah),h.toneMapping=gi,h.autoClear=!1;let f=new kt({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),y=new st(new Dn,f),_=!1,g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(ah),_=!0);for(let m=0;m<6;m++){let b=m%3;b===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):b===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;ya(s,b*v,m>2?v:0,v,v),h.setRenderTarget(s),_&&h.render(y,o),h.render(e,o)}y.geometry.dispose(),y.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Ts||e.mapping===As;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new st(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;ya(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ml)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=oh[(s-1)%oh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new st(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Hi-1),_=r/y,g=isFinite(r)?1+Math.floor(h*_):Hi;g>Hi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Hi}`);let m=[],b=0;for(let R=0;R<Hi;++R){let z=R/_,M=Math.exp(-z*z/2);m.push(M),R===0?b+=M:R<g&&(b+=2*M)}for(let R=0;R<m.length;R++)m[R]=m[R]/b;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=y,u.mipInt.value=v-i;let T=this._sizeLods[s],P=3*T*(s>v-xs?s-v+xs:0),A=4*(this._cubeSize-T);ya(t,P,A,3*T,2*T),l.setRenderTarget(t),l.render(d,ml)}};function Wg(n){let e=[],t=[],i=[],s=n,r=n-xs+1+rh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-xs?l=rh[a-n+xs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,y=6,_=3,g=2,m=1,b=new Float32Array(_*y*f),v=new Float32Array(g*y*f),T=new Float32Array(m*y*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,z=A>2?0:-1,M=[R,z,0,R+2/3,z,0,R+2/3,z+1,0,R,z,0,R+2/3,z+1,0,R,z+1,0];b.set(M,_*y*A),v.set(u,g*y*A);let E=[A,A,A,A,A,A];T.set(E,m*y*A)}let P=new Dt;P.setAttribute("position",new Lt(b,_)),P.setAttribute("uv",new Lt(v,g)),P.setAttribute("faceIndex",new Lt(T,m)),e.push(P),s>xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lh(n,e,t){let i=new Ln(n,e,t);return i.texture.mapping=io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ya(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Xg(n,e,t){let i=new Float32Array(Hi),s=new I(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:Hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:xc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function ch(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function hh(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function qg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Al||l===Rl,h=l===Ts||l===As;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new Ls(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new Ls(n));let u=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Yg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function $g(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let y in u.attributes)e.remove(u.attributes[y]);for(let y in u.morphAttributes){let _=u.morphAttributes[y];for(let g=0,m=_.length;g<m;g++)e.remove(_[g])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let y in u)e.update(u[y],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let y in f){let _=f[y];for(let g=0,m=_.length;g<m;g++)e.update(_[g],n.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,y=d.attributes.position,_=0;if(f!==null){let b=f.array;_=f.version;for(let v=0,T=b.length;v<T;v+=3){let P=b[v+0],A=b[v+1],R=b[v+2];u.push(P,A,A,R,R,P)}}else if(y!==void 0){let b=y.array;_=y.version;for(let v=0,T=b.length/3-1;v<T;v+=3){let P=v+0,A=v+1,R=v+2;u.push(P,A,A,R,R,P)}}else return;let g=new(Zh(u)?Ba:Fa)(u,1);g.version=_;let m=r.get(d);m&&e.remove(m),r.set(d,g)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Zg(n,e,t,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,y){n.drawElements(r,y,o,f*l),t.update(y,r,1)}function d(f,y,_){if(_===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,y,o,f*l,_),t.update(y,r,_)}function u(f,y,_){if(_===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<_;m++)this.render(f[m]/l,y[m]);else{g.multiDrawElementsWEBGL(r,y,0,o,f,0,_);let m=0;for(let b=0;b<_;b++)m+=y[b];t.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Jg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Kg(n,e){return n[0]-e[0]}function jg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Qg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new bt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,y=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==y){let U=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",U)};_!==void 0&&_.texture.dispose();let b=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,P=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],z=0;b===!0&&(z=1),v===!0&&(z=2),T===!0&&(z=3);let M=h.attributes.position.count*z,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let N=new Float32Array(M*E*4*y),X=new Na(N,M,E,y);X.type=pi,X.needsUpdate=!0;let re=z*4;for(let F=0;F<y;F++){let G=P[F],J=A[F],Z=R[F],q=M*E*4*F;for(let ne=0;ne<G.count;ne++){let ie=ne*re;b===!0&&(a.fromBufferAttribute(G,ne),N[q+ie+0]=a.x,N[q+ie+1]=a.y,N[q+ie+2]=a.z,N[q+ie+3]=0),v===!0&&(a.fromBufferAttribute(J,ne),N[q+ie+4]=a.x,N[q+ie+5]=a.y,N[q+ie+6]=a.z,N[q+ie+7]=0),T===!0&&(a.fromBufferAttribute(Z,ne),N[q+ie+8]=a.x,N[q+ie+9]=a.y,N[q+ie+10]=a.z,N[q+ie+11]=Z.itemSize===4?a.w:1)}}_={count:y,texture:X,size:new le(M,E)},r.set(h,_),h.addEventListener("dispose",U)}let g=0;for(let b=0;b<u.length;b++)g+=u[b];let m=h.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",m),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let f=u===void 0?0:u.length,y=i[h.id];if(y===void 0||y.length!==f){y=[];for(let v=0;v<f;v++)y[v]=[v,0];i[h.id]=y}for(let v=0;v<f;v++){let T=y[v];T[0]=v,T[1]=u[v]}y.sort(jg);for(let v=0;v<8;v++)v<f&&y[v][1]?(o[v][0]=y[v][0],o[v][1]=y[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Kg);let _=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let v=0;v<8;v++){let T=o[v],P=T[0],A=T[1];P!==Number.MAX_SAFE_INTEGER&&A?(_&&h.getAttribute("morphTarget"+v)!==_[P]&&h.setAttribute("morphTarget"+v,_[P]),g&&h.getAttribute("morphNormal"+v)!==g[P]&&h.setAttribute("morphNormal"+v,g[P]),s[v]=A,m+=A):(_&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),g&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),s[v]=0)}let b=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",b),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function e1(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Ga=class extends xn{constructor(e,t,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Gi,h!==Gi&&h!==Rs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Gi&&(i=fi),i===void 0&&h===Rs&&(i=Vi),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Qh=new xn,ed=new Ga(1,1);ed.compareFunction=$h;var td=new Na,nd=new Dl,id=new Ha,dh=[],uh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function Hs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=dh[s];if(r===void 0&&(r=new Float32Array(s),dh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ft(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ao(n,e){let t=uh[e];t===void 0&&(t=new Int32Array(e),uh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function t1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function n1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),Ft(t,e)}}function i1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),Ft(t,e)}}function s1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),Ft(t,e)}}function r1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ft(t,e)}else{if(Ot(t,i))return;mh.set(i),n.uniformMatrix2fv(this.addr,!1,mh),Ft(t,i)}}function a1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ft(t,e)}else{if(Ot(t,i))return;ph.set(i),n.uniformMatrix3fv(this.addr,!1,ph),Ft(t,i)}}function o1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ft(t,e)}else{if(Ot(t,i))return;fh.set(i),n.uniformMatrix4fv(this.addr,!1,fh),Ft(t,i)}}function l1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function c1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),Ft(t,e)}}function h1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),Ft(t,e)}}function d1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),Ft(t,e)}}function u1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function f1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),Ft(t,e)}}function p1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),Ft(t,e)}}function m1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),Ft(t,e)}}function g1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?ed:Qh;t.setTexture2D(e||r,s)}function y1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||nd,s)}function _1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||id,s)}function v1(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||td,s)}function x1(n){switch(n){case 5126:return t1;case 35664:return n1;case 35665:return i1;case 35666:return s1;case 35674:return r1;case 35675:return a1;case 35676:return o1;case 5124:case 35670:return l1;case 35667:case 35671:return c1;case 35668:case 35672:return h1;case 35669:case 35673:return d1;case 5125:return u1;case 36294:return f1;case 36295:return p1;case 36296:return m1;case 35678:case 36198:case 36298:case 36306:case 35682:return g1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return _1;case 36289:case 36303:case 36311:case 36292:return v1}}function b1(n,e){n.uniform1fv(this.addr,e)}function M1(n,e){let t=Hs(e,this.size,2);n.uniform2fv(this.addr,t)}function S1(n,e){let t=Hs(e,this.size,3);n.uniform3fv(this.addr,t)}function w1(n,e){let t=Hs(e,this.size,4);n.uniform4fv(this.addr,t)}function E1(n,e){let t=Hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function T1(n,e){let t=Hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function A1(n,e){let t=Hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function R1(n,e){n.uniform1iv(this.addr,e)}function P1(n,e){n.uniform2iv(this.addr,e)}function C1(n,e){n.uniform3iv(this.addr,e)}function I1(n,e){n.uniform4iv(this.addr,e)}function L1(n,e){n.uniform1uiv(this.addr,e)}function D1(n,e){n.uniform2uiv(this.addr,e)}function U1(n,e){n.uniform3uiv(this.addr,e)}function N1(n,e){n.uniform4uiv(this.addr,e)}function k1(n,e,t){let i=this.cache,s=e.length,r=ao(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Qh,r[a])}function O1(n,e,t){let i=this.cache,s=e.length,r=ao(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||nd,r[a])}function F1(n,e,t){let i=this.cache,s=e.length,r=ao(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||id,r[a])}function B1(n,e,t){let i=this.cache,s=e.length,r=ao(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),Ft(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||td,r[a])}function z1(n){switch(n){case 5126:return b1;case 35664:return M1;case 35665:return S1;case 35666:return w1;case 35674:return E1;case 35675:return T1;case 35676:return A1;case 5124:case 35670:return R1;case 35667:case 35671:return P1;case 35668:case 35672:return C1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return U1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return F1;case 36289:case 36303:case 36311:case 36292:return B1}}var kl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=x1(t.type)}},Ol=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=z1(t.type)}},Fl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},vl=/(\w+)(\])?(\[|\.)?/g;function gh(n,e){n.seq.push(e),n.map[e.id]=e}function H1(n,e,t){let i=n.name,s=i.length;for(vl.lastIndex=0;;){let r=vl.exec(i),a=vl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gh(t,c===void 0?new kl(o,n,e):new Ol(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Fl(o),gh(t,d)),t=d}}}var Es=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);H1(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function yh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var V1=37297,G1=0;function W1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function X1(n){let e=dt.getPrimaries(dt.workingColorSpace),t=dt.getPrimaries(n),i;switch(e===t?i="":e===Pa&&t===Ra?i="LinearDisplayP3ToLinearSRGB":e===Ra&&t===Pa&&(i="LinearSRGBToLinearDisplayP3"),n){case ni:case so:return[i,"LinearTransferOETF"];case xt:case _c:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function _h(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+W1(n.getShaderSource(e),a)}else return s}function q1(n,e){let t=X1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Y1(n,e){let t;switch(e){case ju:t="Linear";break;case Qu:t="Reinhard";break;case ef:t="OptimizedCineon";break;case gc:t="ACESFilmic";break;case nf:t="AgX";break;case tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function $1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(bs).join(`
`)}function Z1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(bs).join(`
`)}function J1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function K1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function bs(n){return n!==""}function vh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(n){return n.replace(j1,ey)}var Q1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ey(n,e){let t=Je[e];if(t===void 0){let i=Q1.get(e);if(i!==void 0)t=Je[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Bl(t)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bh(n){return n.replace(ty,ny)}function ny(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function iy(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Tu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function sy(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ts:case As:e="ENVMAP_TYPE_CUBE";break;case io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ry(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case As:e="ENVMAP_MODE_REFRACTION";break}return e}function ay(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Oh:e="ENVMAP_BLENDING_MULTIPLY";break;case Ju:e="ENVMAP_BLENDING_MIX";break;case Ku:e="ENVMAP_BLENDING_ADD";break}return e}function oy(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function ly(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=iy(t),c=sy(t),h=ry(t),d=ay(t),u=oy(t),f=t.isWebGL2?"":$1(t),y=Z1(t),_=J1(r),g=s.createProgram(),m,b,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bs).join(`
`),m.length>0&&(m+=`
`),b=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(bs).join(`
`),b.length>0&&(b+=`
`)):(m=[Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bs).join(`
`),b=[f,Mh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?Je.tonemapping_pars_fragment:"",t.toneMapping!==gi?Y1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,q1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(bs).join(`
`)),a=Bl(a),a=vh(a,t),a=xh(a,t),o=Bl(o),o=vh(o,t),o=xh(o,t),a=bh(a),o=bh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===H0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===H0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let T=v+m+a,P=v+b+o,A=yh(s,s.VERTEX_SHADER,T),R=yh(s,s.FRAGMENT_SHADER,P);s.attachShader(g,A),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function z(X){if(n.debug.checkShaderErrors){let re=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(A).trim(),F=s.getShaderInfoLog(R).trim(),G=!0,J=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,A,R);else{let Z=_h(s,A,"vertex"),q=_h(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Program Info Log: `+re+`
`+Z+`
`+q)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(U===""||F==="")&&(J=!1);J&&(X.diagnostics={runnable:G,programLog:re,vertexShader:{log:U,prefix:m},fragmentShader:{log:F,prefix:b}})}s.deleteShader(A),s.deleteShader(R),M=new Es(s,g),E=K1(s,g)}let M;this.getUniforms=function(){return M===void 0&&z(this),M};let E;this.getAttributes=function(){return E===void 0&&z(this),E};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,V1)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G1++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=A,this.fragmentShader=R,this}var cy=0,zl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hl(e),t.set(e,i)),i}},Hl=class{constructor(e){this.id=cy++,this.code=e,this.usedTimes=0}};function hy(n,e,t,i,s,r,a){let o=new Oa,l=new zl,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return M===0?"uv":`uv${M}`}function g(M,E,N,X,re){let U=X.fog,F=re.geometry,G=M.isMeshStandardMaterial?X.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||G),Z=J&&J.mapping===io?J.image.height:null,q=y[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ne=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ie=ne!==void 0?ne.length:0,ye=0;F.morphAttributes.position!==void 0&&(ye=1),F.morphAttributes.normal!==void 0&&(ye=2),F.morphAttributes.color!==void 0&&(ye=3);let W,Q,_e,Re;if(q){let nn=Vn[q];W=nn.vertexShader,Q=nn.fragmentShader}else W=M.vertexShader,Q=M.fragmentShader,l.update(M),_e=l.getVertexShaderID(M),Re=l.getFragmentShaderID(M);let be=n.getRenderTarget(),Oe=re.isInstancedMesh===!0,We=re.isBatchedMesh===!0,Pe=!!M.map,Ve=!!M.matcap,C=!!J,he=!!M.aoMap,$=!!M.lightMap,oe=!!M.bumpMap,Y=!!M.normalMap,Ie=!!M.displacementMap,ve=!!M.emissiveMap,S=!!M.metalnessMap,x=!!M.roughnessMap,O=M.anisotropy>0,se=M.clearcoat>0,ee=M.iridescence>0,j=M.sheen>0,Ae=M.transmission>0,pe=O&&!!M.anisotropyMap,Me=se&&!!M.clearcoatMap,De=se&&!!M.clearcoatNormalMap,qe=se&&!!M.clearcoatRoughnessMap,te=ee&&!!M.iridescenceMap,ot=ee&&!!M.iridescenceThicknessMap,nt=j&&!!M.sheenColorMap,Ge=j&&!!M.sheenRoughnessMap,Le=!!M.specularMap,Te=!!M.specularColorMap,Ze=!!M.specularIntensityMap,ht=Ae&&!!M.transmissionMap,Tt=Ae&&!!M.thicknessMap,Qe=!!M.gradientMap,de=!!M.alphaMap,D=M.alphaTest>0,me=!!M.alphaHash,ge=!!M.extensions,Fe=!!F.attributes.uv1,Ue=!!F.attributes.uv2,pt=!!F.attributes.uv3,mt=gi;return M.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(mt=n.toneMapping),{isWebGL2:h,shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:W,fragmentShader:Q,defines:M.defines,customVertexShaderID:_e,customFragmentShaderID:Re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:We,instancing:Oe,instancingColor:Oe&&re.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:ni,map:Pe,matcap:Ve,envMap:C,envMapMode:C&&J.mapping,envMapCubeUVHeight:Z,aoMap:he,lightMap:$,bumpMap:oe,normalMap:Y,displacementMap:u&&Ie,emissiveMap:ve,normalMapObjectSpace:Y&&M.normalMapType===mf,normalMapTangentSpace:Y&&M.normalMapType===Yh,metalnessMap:S,roughnessMap:x,anisotropy:O,anisotropyMap:pe,clearcoat:se,clearcoatMap:Me,clearcoatNormalMap:De,clearcoatRoughnessMap:qe,iridescence:ee,iridescenceMap:te,iridescenceThicknessMap:ot,sheen:j,sheenColorMap:nt,sheenRoughnessMap:Ge,specularMap:Le,specularColorMap:Te,specularIntensityMap:Ze,transmission:Ae,transmissionMap:ht,thicknessMap:Tt,gradientMap:Qe,opaque:M.transparent===!1&&M.blending===Ss,alphaMap:de,alphaTest:D,alphaHash:me,combine:M.combine,mapUv:Pe&&_(M.map.channel),aoMapUv:he&&_(M.aoMap.channel),lightMapUv:$&&_(M.lightMap.channel),bumpMapUv:oe&&_(M.bumpMap.channel),normalMapUv:Y&&_(M.normalMap.channel),displacementMapUv:Ie&&_(M.displacementMap.channel),emissiveMapUv:ve&&_(M.emissiveMap.channel),metalnessMapUv:S&&_(M.metalnessMap.channel),roughnessMapUv:x&&_(M.roughnessMap.channel),anisotropyMapUv:pe&&_(M.anisotropyMap.channel),clearcoatMapUv:Me&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:De&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&_(M.sheenRoughnessMap.channel),specularMapUv:Le&&_(M.specularMap.channel),specularColorMapUv:Te&&_(M.specularColorMap.channel),specularIntensityMapUv:Ze&&_(M.specularIntensityMap.channel),transmissionMapUv:ht&&_(M.transmissionMap.channel),thicknessMapUv:Tt&&_(M.thicknessMap.channel),alphaMapUv:de&&_(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Y||O),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Fe,vertexUv2s:Ue,vertexUv3s:pt,pointsUvs:re.isPoints===!0&&!!F.attributes.uv&&(Pe||de),fog:!!U,useFog:M.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:re.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ye,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&dt.getTransfer(M.map.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===wt,flipSided:M.side===jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ge&&M.extensions.derivatives===!0,extensionFragDepth:ge&&M.extensions.fragDepth===!0,extensionDrawBuffers:ge&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ge&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ge&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function m(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let N in M.defines)E.push(N),E.push(M.defines[N]);return M.isRawShaderMaterial===!1&&(b(E,M),v(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function b(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function v(M,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function T(M){let E=y[M.type],N;if(E){let X=Vn[E];N=Qf.clone(X.uniforms)}else N=M.uniforms;return N}function P(M,E){let N;for(let X=0,re=c.length;X<re;X++){let U=c[X];if(U.cacheKey===E){N=U,++N.usedTimes;break}}return N===void 0&&(N=new ly(n,E,M,r),c.push(N)),N}function A(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),M.destroy()}}function R(M){l.remove(M)}function z(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:T,acquireProgram:P,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:z}}function dy(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function uy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Sh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wh(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,u,f,y,_,g){let m=n[e];return m===void 0?(m={id:d.id,object:d,geometry:u,material:f,groupOrder:y,renderOrder:d.renderOrder,z:_,group:g},n[e]=m):(m.id=d.id,m.object=d,m.geometry=u,m.material=f,m.groupOrder=y,m.renderOrder=d.renderOrder,m.z=_,m.group=g),e++,m}function o(d,u,f,y,_,g){let m=a(d,u,f,y,_,g);f.transmission>0?i.push(m):f.transparent===!0?s.push(m):t.push(m)}function l(d,u,f,y,_,g){let m=a(d,u,f,y,_,g);f.transmission>0?i.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function c(d,u){t.length>1&&t.sort(d||uy),i.length>1&&i.sort(u||Sh),s.length>1&&s.sort(u||Sh)}function h(){for(let d=e,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function fy(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new wh,n.set(i,[a])):s>=r.length?(a=new wh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function py(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new it};break;case"SpotLight":t={position:new I,direction:new I,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function my(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var gy=0;function yy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _y(n,e){let t=new py,i=my(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new Mt,o=new Mt;function l(h,d){let u=0,f=0,y=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let _=0,g=0,m=0,b=0,v=0,T=0,P=0,A=0,R=0,z=0,M=0;h.sort(yy);let E=d===!0?Math.PI:1;for(let X=0,re=h.length;X<re;X++){let U=h[X],F=U.color,G=U.intensity,J=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=F.r*G*E,f+=F.g*G*E,y+=F.b*G*E;else if(U.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(U.sh.coefficients[q],G);M++}else if(U.isDirectionalLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity*E),U.castShadow){let ne=U.shadow,ie=i.get(U);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.directionalShadow[_]=ie,s.directionalShadowMap[_]=Z,s.directionalShadowMatrix[_]=U.shadow.matrix,T++}s.directional[_]=q,_++}else if(U.isSpotLight){let q=t.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(F).multiplyScalar(G*E),q.distance=J,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,s.spot[m]=q;let ne=U.shadow;if(U.map&&(s.spotLightMap[R]=U.map,R++,ne.updateMatrices(U),U.castShadow&&z++),s.spotLightMatrix[m]=ne.matrix,U.castShadow){let ie=i.get(U);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.spotShadow[m]=ie,s.spotShadowMap[m]=Z,A++}m++}else if(U.isRectAreaLight){let q=t.get(U);q.color.copy(F).multiplyScalar(G),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),s.rectArea[b]=q,b++}else if(U.isPointLight){let q=t.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity*E),q.distance=U.distance,q.decay=U.decay,U.castShadow){let ne=U.shadow,ie=i.get(U);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,s.pointShadow[g]=ie,s.pointShadowMap[g]=Z,s.pointShadowMatrix[g]=U.shadow.matrix,P++}s.point[g]=q,g++}else if(U.isHemisphereLight){let q=t.get(U);q.skyColor.copy(U.color).multiplyScalar(G*E),q.groundColor.copy(U.groundColor).multiplyScalar(G*E),s.hemi[v]=q,v++}}b>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_FLOAT_1,s.rectAreaLTC2=ue.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ue.LTC_HALF_1,s.rectAreaLTC2=ue.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=y;let N=s.hash;(N.directionalLength!==_||N.pointLength!==g||N.spotLength!==m||N.rectAreaLength!==b||N.hemiLength!==v||N.numDirectionalShadows!==T||N.numPointShadows!==P||N.numSpotShadows!==A||N.numSpotMaps!==R||N.numLightProbes!==M)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=b,s.point.length=g,s.hemi.length=v,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=A+R-z,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=M,N.directionalLength=_,N.pointLength=g,N.spotLength=m,N.rectAreaLength=b,N.hemiLength=v,N.numDirectionalShadows=T,N.numPointShadows=P,N.numSpotShadows=A,N.numSpotMaps=R,N.numLightProbes=M,s.version=gy++)}function c(h,d){let u=0,f=0,y=0,_=0,g=0,m=d.matrixWorldInverse;for(let b=0,v=h.length;b<v;b++){let T=h[b];if(T.isDirectionalLight){let P=s.directional[u];P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),u++}else if(T.isSpotLight){let P=s.spot[y];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),y++}else if(T.isRectAreaLight){let P=s.rectArea[_];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(m),o.identity(),a.copy(T.matrixWorld),a.premultiply(m),o.extractRotation(a),P.halfWidth.set(T.width*.5,0,0),P.halfHeight.set(0,T.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),_++}else if(T.isPointLight){let P=s.point[f];P.position.setFromMatrixPosition(T.matrixWorld),P.position.applyMatrix4(m),f++}else if(T.isHemisphereLight){let P=s.hemi[g];P.direction.setFromMatrixPosition(T.matrixWorld),P.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function Eh(n,e){let t=new _y(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function l(d){t.setup(i,d)}function c(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function vy(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new Eh(n,e),t.set(r,[l])):a>=o.length?(l=new Eh(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var Vl=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gl=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,by=`uniform sampler2D shadow_pass;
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
}`;function My(n,e,t){let i=new xr,s=new le,r=new le,a=new bt,o=new Vl({depthPacking:pf}),l=new Gl,c={},h=t.maxTextureSize,d={[_i]:jt,[jt]:_i,[wt]:wt},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:xy,fragmentShader:by}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let y=new Dt;y.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new st(y,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let m=this.type;this.render=function(A,R,z){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),E=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),X=n.state;X.setBlending(mi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let re=m!==jn&&this.type===jn,U=m===jn&&this.type!==jn;for(let F=0,G=A.length;F<G;F++){let J=A[F],Z=J.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let q=Z.getFrameExtents();if(s.multiply(q),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,Z.mapSize.y=r.y)),Z.map===null||re===!0||U===!0){let ie=this.type!==jn?{minFilter:on,magFilter:on}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Ln(s.x,s.y,ie),Z.map.texture.name=J.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let ne=Z.getViewportCount();for(let ie=0;ie<ne;ie++){let ye=Z.getViewport(ie);a.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),X.viewport(a),Z.updateMatrices(J,ie),i=Z.getFrustum(),T(R,z,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===jn&&b(Z,z),Z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(M,E,N)};function b(A,R){let z=e.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ln(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,z,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,z,f,_,null)}function v(A,R,z,M){let E=null,N=z.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(N!==void 0)E=N;else if(E=z.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let X=E.uuid,re=R.uuid,U=c[X];U===void 0&&(U={},c[X]=U);let F=U[re];F===void 0&&(F=E.clone(),U[re]=F,R.addEventListener("dispose",P)),E=F}if(E.visible=R.visible,E.wireframe=R.wireframe,M===jn?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:d[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let X=n.properties.get(E);X.light=z}return E}function T(A,R,z,M,E){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===jn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,A.matrixWorld);let re=e.update(A),U=A.material;if(Array.isArray(U)){let F=re.groups;for(let G=0,J=F.length;G<J;G++){let Z=F[G],q=U[Z.materialIndex];if(q&&q.visible){let ne=v(A,q,M,E);A.onBeforeShadow(n,A,R,z,re,ne,Z),n.renderBufferDirect(z,null,re,ne,A,Z),A.onAfterShadow(n,A,R,z,re,ne,Z)}}}else if(U.visible){let F=v(A,U,M,E);A.onBeforeShadow(n,A,R,z,re,F,null),n.renderBufferDirect(z,null,re,F,A,null),A.onAfterShadow(n,A,R,z,re,F,null)}}let X=A.children;for(let re=0,U=X.length;re<U;re++)T(X[re],R,z,M,E)}function P(A){A.target.removeEventListener("dispose",P);for(let z in c){let M=c[z],E=A.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function Sy(n,e,t){let i=t.isWebGL2;function s(){let D=!1,me=new bt,ge=null,Fe=new bt(0,0,0,0);return{setMask:function(Ue){ge!==Ue&&!D&&(n.colorMask(Ue,Ue,Ue,Ue),ge=Ue)},setLocked:function(Ue){D=Ue},setClear:function(Ue,pt,mt,Bt,nn){nn===!0&&(Ue*=Bt,pt*=Bt,mt*=Bt),me.set(Ue,pt,mt,Bt),Fe.equals(me)===!1&&(n.clearColor(Ue,pt,mt,Bt),Fe.copy(me))},reset:function(){D=!1,ge=null,Fe.set(-1,0,0,0)}}}function r(){let D=!1,me=null,ge=null,Fe=null;return{setTest:function(Ue){Ue?We(n.DEPTH_TEST):Pe(n.DEPTH_TEST)},setMask:function(Ue){me!==Ue&&!D&&(n.depthMask(Ue),me=Ue)},setFunc:function(Ue){if(ge!==Ue){switch(Ue){case Gu:n.depthFunc(n.NEVER);break;case Wu:n.depthFunc(n.ALWAYS);break;case Xu:n.depthFunc(n.LESS);break;case wa:n.depthFunc(n.LEQUAL);break;case qu:n.depthFunc(n.EQUAL);break;case Yu:n.depthFunc(n.GEQUAL);break;case $u:n.depthFunc(n.GREATER);break;case Zu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ge=Ue}},setLocked:function(Ue){D=Ue},setClear:function(Ue){Fe!==Ue&&(n.clearDepth(Ue),Fe=Ue)},reset:function(){D=!1,me=null,ge=null,Fe=null}}}function a(){let D=!1,me=null,ge=null,Fe=null,Ue=null,pt=null,mt=null,Bt=null,nn=null;return{setTest:function(gt){D||(gt?We(n.STENCIL_TEST):Pe(n.STENCIL_TEST))},setMask:function(gt){me!==gt&&!D&&(n.stencilMask(gt),me=gt)},setFunc:function(gt,sn,Hn){(ge!==gt||Fe!==sn||Ue!==Hn)&&(n.stencilFunc(gt,sn,Hn),ge=gt,Fe=sn,Ue=Hn)},setOp:function(gt,sn,Hn){(pt!==gt||mt!==sn||Bt!==Hn)&&(n.stencilOp(gt,sn,Hn),pt=gt,mt=sn,Bt=Hn)},setLocked:function(gt){D=gt},setClear:function(gt){nn!==gt&&(n.clearStencil(gt),nn=gt)},reset:function(){D=!1,me=null,ge=null,Fe=null,Ue=null,pt=null,mt=null,Bt=null,nn=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,u={},f={},y=new WeakMap,_=[],g=null,m=!1,b=null,v=null,T=null,P=null,A=null,R=null,z=null,M=new it(0,0,0),E=0,N=!1,X=null,re=null,U=null,F=null,G=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,q=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),Z=q>=1):ne.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),Z=q>=2);let ie=null,ye={},W=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),_e=new bt().fromArray(W),Re=new bt().fromArray(Q);function be(D,me,ge,Fe){let Ue=new Uint8Array(4),pt=n.createTexture();n.bindTexture(D,pt),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let mt=0;mt<ge;mt++)i&&(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)?n.texImage3D(me,0,n.RGBA,1,1,Fe,0,n.RGBA,n.UNSIGNED_BYTE,Ue):n.texImage2D(me+mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ue);return pt}let Oe={};Oe[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Oe[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),We(n.DEPTH_TEST),l.setFunc(wa),ve(!1),S(r0),We(n.CULL_FACE),Y(mi);function We(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Pe(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Ve(D,me){return f[D]!==me?(n.bindFramebuffer(D,me),f[D]=me,i&&(D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=me),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=me)),!0):!1}function C(D,me){let ge=_,Fe=!1;if(D)if(ge=y.get(me),ge===void 0&&(ge=[],y.set(me,ge)),D.isWebGLMultipleRenderTargets){let Ue=D.texture;if(ge.length!==Ue.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,mt=Ue.length;pt<mt;pt++)ge[pt]=n.COLOR_ATTACHMENT0+pt;ge.length=Ue.length,Fe=!0}}else ge[0]!==n.COLOR_ATTACHMENT0&&(ge[0]=n.COLOR_ATTACHMENT0,Fe=!0);else ge[0]!==n.BACK&&(ge[0]=n.BACK,Fe=!0);Fe&&(t.isWebGL2?n.drawBuffers(ge):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ge))}function he(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let $={[zi]:n.FUNC_ADD,[Ru]:n.FUNC_SUBTRACT,[Pu]:n.FUNC_REVERSE_SUBTRACT};if(i)$[l0]=n.MIN,$[c0]=n.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&($[l0]=D.MIN_EXT,$[c0]=D.MAX_EXT)}let oe={[Cu]:n.ZERO,[Iu]:n.ONE,[Lu]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[Fu]:n.SRC_ALPHA_SATURATE,[ku]:n.DST_COLOR,[Uu]:n.DST_ALPHA,[Du]:n.ONE_MINUS_SRC_COLOR,[Tl]:n.ONE_MINUS_SRC_ALPHA,[Ou]:n.ONE_MINUS_DST_COLOR,[Nu]:n.ONE_MINUS_DST_ALPHA,[Bu]:n.CONSTANT_COLOR,[zu]:n.ONE_MINUS_CONSTANT_COLOR,[Hu]:n.CONSTANT_ALPHA,[Vu]:n.ONE_MINUS_CONSTANT_ALPHA};function Y(D,me,ge,Fe,Ue,pt,mt,Bt,nn,gt){if(D===mi){m===!0&&(Pe(n.BLEND),m=!1);return}if(m===!1&&(We(n.BLEND),m=!0),D!==Au){if(D!==b||gt!==N){if((v!==zi||A!==zi)&&(n.blendEquation(n.FUNC_ADD),v=zi,A=zi),gt)switch(D){case Ss:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.ONE,n.ONE);break;case a0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case o0:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ss:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ti:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case a0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case o0:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}T=null,P=null,R=null,z=null,M.set(0,0,0),E=0,b=D,N=gt}return}Ue=Ue||me,pt=pt||ge,mt=mt||Fe,(me!==v||Ue!==A)&&(n.blendEquationSeparate($[me],$[Ue]),v=me,A=Ue),(ge!==T||Fe!==P||pt!==R||mt!==z)&&(n.blendFuncSeparate(oe[ge],oe[Fe],oe[pt],oe[mt]),T=ge,P=Fe,R=pt,z=mt),(Bt.equals(M)===!1||nn!==E)&&(n.blendColor(Bt.r,Bt.g,Bt.b,nn),M.copy(Bt),E=nn),b=D,N=!1}function Ie(D,me){D.side===wt?Pe(n.CULL_FACE):We(n.CULL_FACE);let ge=D.side===jt;me&&(ge=!ge),ve(ge),D.blending===Ss&&D.transparent===!1?Y(mi):Y(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),o.setMask(D.colorWrite);let Fe=D.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),O(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?We(n.SAMPLE_ALPHA_TO_COVERAGE):Pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(D){X!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),X=D)}function S(D){D!==wu?(We(n.CULL_FACE),D!==re&&(D===r0?n.cullFace(n.BACK):D===Eu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Pe(n.CULL_FACE),re=D}function x(D){D!==U&&(Z&&n.lineWidth(D),U=D)}function O(D,me,ge){D?(We(n.POLYGON_OFFSET_FILL),(F!==me||G!==ge)&&(n.polygonOffset(me,ge),F=me,G=ge)):Pe(n.POLYGON_OFFSET_FILL)}function se(D){D?We(n.SCISSOR_TEST):Pe(n.SCISSOR_TEST)}function ee(D){D===void 0&&(D=n.TEXTURE0+J-1),ie!==D&&(n.activeTexture(D),ie=D)}function j(D,me,ge){ge===void 0&&(ie===null?ge=n.TEXTURE0+J-1:ge=ie);let Fe=ye[ge];Fe===void 0&&(Fe={type:void 0,texture:void 0},ye[ge]=Fe),(Fe.type!==D||Fe.texture!==me)&&(ie!==ge&&(n.activeTexture(ge),ie=ge),n.bindTexture(D,me||Oe[D]),Fe.type=D,Fe.texture=me)}function Ae(){let D=ye[ie];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function pe(){try{n.compressedTexImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function De(){try{n.texSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function qe(){try{n.texSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ot(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{n.texStorage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ge(){try{n.texStorage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Le(){try{n.texImage2D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{n.texImage3D.apply(n,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ze(D){_e.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),_e.copy(D))}function ht(D){Re.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Re.copy(D))}function Tt(D,me){let ge=d.get(me);ge===void 0&&(ge=new WeakMap,d.set(me,ge));let Fe=ge.get(D);Fe===void 0&&(Fe=n.getUniformBlockIndex(me,D.name),ge.set(D,Fe))}function Qe(D,me){let Fe=d.get(me).get(D);h.get(me)!==Fe&&(n.uniformBlockBinding(me,Fe,D.__bindingPointIndex),h.set(me,Fe))}function de(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,ye={},f={},y=new WeakMap,_=[],g=null,m=!1,b=null,v=null,T=null,P=null,A=null,R=null,z=null,M=new it(0,0,0),E=0,N=!1,X=null,re=null,U=null,F=null,G=null,_e.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:We,disable:Pe,bindFramebuffer:Ve,drawBuffers:C,useProgram:he,setBlending:Y,setMaterial:Ie,setFlipSided:ve,setCullFace:S,setLineWidth:x,setPolygonOffset:O,setScissorTest:se,activeTexture:ee,bindTexture:j,unbindTexture:Ae,compressedTexImage2D:pe,compressedTexImage3D:Me,texImage2D:Le,texImage3D:Te,updateUBOMapping:Tt,uniformBlockBinding:Qe,texStorage2D:nt,texStorage3D:Ge,texSubImage2D:De,texSubImage3D:qe,compressedTexSubImage2D:te,compressedTexSubImage3D:ot,scissor:Ze,viewport:ht,reset:de}}function wy(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(S,x){return f?new OffscreenCanvas(S,x):La("canvas")}function _(S,x,O,se){let ee=1;if((S.width>se||S.height>se)&&(ee=se/Math.max(S.width,S.height)),ee<1||x===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let j=x?Ia:Math.floor,Ae=j(ee*S.width),pe=j(ee*S.height);d===void 0&&(d=y(Ae,pe));let Me=O?y(Ae,pe):d;return Me.width=Ae,Me.height=pe,Me.getContext("2d").drawImage(S,0,0,Ae,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+Ae+"x"+pe+")."),Me}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function g(S){return Il(S.width)&&Il(S.height)}function m(S){return o?!1:S.wrapS!==Cn||S.wrapT!==Cn||S.minFilter!==on&&S.minFilter!==yn}function b(S,x){return S.generateMipmaps&&x&&S.minFilter!==on&&S.minFilter!==yn}function v(S){n.generateMipmap(S)}function T(S,x,O,se,ee=!1){if(o===!1)return x;if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let j=x;if(x===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8)),x===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),x===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8)),x===n.RGBA){let Ae=ee?Aa:dt.getTransfer(se);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=Ae===_t?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function P(S,x,O){return b(S,O)===!0||S.isFramebufferTexture&&S.minFilter!==on&&S.minFilter!==yn?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function A(S){return S===on||S===h0||S===Xo?n.NEAREST:n.LINEAR}function R(S){let x=S.target;x.removeEventListener("dispose",R),M(x),x.isVideoTexture&&h.delete(x)}function z(S){let x=S.target;x.removeEventListener("dispose",z),N(x)}function M(S){let x=i.get(S);if(x.__webglInit===void 0)return;let O=S.source,se=u.get(O);if(se){let ee=se[x.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(S),Object.keys(se).length===0&&u.delete(O)}i.remove(S)}function E(S){let x=i.get(S);n.deleteTexture(x.__webglTexture);let O=S.source,se=u.get(O);delete se[x.__cacheKey],a.memory.textures--}function N(S){let x=S.texture,O=i.get(S),se=i.get(x);if(se.__webglTexture!==void 0&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(O.__webglFramebuffer[ee]))for(let j=0;j<O.__webglFramebuffer[ee].length;j++)n.deleteFramebuffer(O.__webglFramebuffer[ee][j]);else n.deleteFramebuffer(O.__webglFramebuffer[ee]);O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer[ee])}else{if(Array.isArray(O.__webglFramebuffer))for(let ee=0;ee<O.__webglFramebuffer.length;ee++)n.deleteFramebuffer(O.__webglFramebuffer[ee]);else n.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&n.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&n.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let ee=0;ee<O.__webglColorRenderbuffer.length;ee++)O.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(O.__webglColorRenderbuffer[ee]);O.__webglDepthRenderbuffer&&n.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let ee=0,j=x.length;ee<j;ee++){let Ae=i.get(x[ee]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(x[ee])}i.remove(x),i.remove(S)}let X=0;function re(){X=0}function U(){let S=X;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),X+=1,S}function F(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function G(S,x){let O=i.get(S);if(S.isVideoTexture&&Ie(S),S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){let se=S.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_e(O,S,x);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+x)}function J(S,x){let O=i.get(S);if(S.version>0&&O.__version!==S.version){_e(O,S,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+x)}function Z(S,x){let O=i.get(S);if(S.version>0&&O.__version!==S.version){_e(O,S,x);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+x)}function q(S,x){let O=i.get(S);if(S.version>0&&O.__version!==S.version){Re(O,S,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+x)}let ne={[gr]:n.REPEAT,[Cn]:n.CLAMP_TO_EDGE,[Pl]:n.MIRRORED_REPEAT},ie={[on]:n.NEAREST,[h0]:n.NEAREST_MIPMAP_NEAREST,[Xo]:n.NEAREST_MIPMAP_LINEAR,[yn]:n.LINEAR,[sf]:n.LINEAR_MIPMAP_NEAREST,[yr]:n.LINEAR_MIPMAP_LINEAR},ye={[gf]:n.NEVER,[Mf]:n.ALWAYS,[yf]:n.LESS,[$h]:n.LEQUAL,[_f]:n.EQUAL,[bf]:n.GEQUAL,[vf]:n.GREATER,[xf]:n.NOTEQUAL};function W(S,x,O){if(O?(n.texParameteri(S,n.TEXTURE_WRAP_S,ne[x.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,ne[x.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,ne[x.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,ie[x.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,ie[x.minFilter])):(n.texParameteri(S,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(S,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(x.wrapS!==Cn||x.wrapT!==Cn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(S,n.TEXTURE_MAG_FILTER,A(x.magFilter)),n.texParameteri(S,n.TEXTURE_MIN_FILTER,A(x.minFilter)),x.minFilter!==on&&x.minFilter!==yn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,ye[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(x.magFilter===on||x.minFilter!==Xo&&x.minFilter!==yr||x.type===pi&&e.has("OES_texture_float_linear")===!1||o===!1&&x.type===_r&&e.has("OES_texture_half_float_linear")===!1)return;(x.anisotropy>1||i.get(x).__currentAnisotropy)&&(n.texParameterf(S,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy)}}function Q(S,x){let O=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",R));let se=x.source,ee=u.get(se);ee===void 0&&(ee={},u.set(se,ee));let j=F(x);if(j!==S.__cacheKey){ee[j]===void 0&&(ee[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),ee[j].usedTimes++;let Ae=ee[S.__cacheKey];Ae!==void 0&&(ee[S.__cacheKey].usedTimes--,Ae.usedTimes===0&&E(x)),S.__cacheKey=j,S.__webglTexture=ee[j].texture}return O}function _e(S,x,O){let se=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(se=n.TEXTURE_3D);let ee=Q(S,x),j=x.source;t.bindTexture(se,S.__webglTexture,n.TEXTURE0+O);let Ae=i.get(j);if(j.version!==Ae.__version||ee===!0){t.activeTexture(n.TEXTURE0+O);let pe=dt.getPrimaries(dt.workingColorSpace),Me=x.colorSpace===_n?null:dt.getPrimaries(x.colorSpace),De=x.colorSpace===_n||pe===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let qe=m(x)&&g(x.image)===!1,te=_(x.image,qe,!1,s.maxTextureSize);te=ve(x,te);let ot=g(te)||o,nt=r.convert(x.format,x.colorSpace),Ge=r.convert(x.type),Le=T(x.internalFormat,nt,Ge,x.colorSpace,x.isVideoTexture);W(se,x,ot);let Te,Ze=x.mipmaps,ht=o&&x.isVideoTexture!==!0&&Le!==Xh,Tt=Ae.__version===void 0||ee===!0,Qe=P(x,te,ot);if(x.isDepthTexture)Le=n.DEPTH_COMPONENT,o?x.type===pi?Le=n.DEPTH_COMPONENT32F:x.type===fi?Le=n.DEPTH_COMPONENT24:x.type===Vi?Le=n.DEPTH24_STENCIL8:Le=n.DEPTH_COMPONENT16:x.type===pi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===Gi&&Le===n.DEPTH_COMPONENT&&x.type!==yc&&x.type!==fi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=fi,Ge=r.convert(x.type)),x.format===Rs&&Le===n.DEPTH_COMPONENT&&(Le=n.DEPTH_STENCIL,x.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=Vi,Ge=r.convert(x.type))),Tt&&(ht?t.texStorage2D(n.TEXTURE_2D,1,Le,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Le,te.width,te.height,0,nt,Ge,null));else if(x.isDataTexture)if(Ze.length>0&&ot){ht&&Tt&&t.texStorage2D(n.TEXTURE_2D,Qe,Le,Ze[0].width,Ze[0].height);for(let de=0,D=Ze.length;de<D;de++)Te=Ze[de],ht?t.texSubImage2D(n.TEXTURE_2D,de,0,0,Te.width,Te.height,nt,Ge,Te.data):t.texImage2D(n.TEXTURE_2D,de,Le,Te.width,Te.height,0,nt,Ge,Te.data);x.generateMipmaps=!1}else ht?(Tt&&t.texStorage2D(n.TEXTURE_2D,Qe,Le,te.width,te.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,nt,Ge,te.data)):t.texImage2D(n.TEXTURE_2D,0,Le,te.width,te.height,0,nt,Ge,te.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ht&&Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,Le,Ze[0].width,Ze[0].height,te.depth);for(let de=0,D=Ze.length;de<D;de++)Te=Ze[de],x.format!==In?nt!==null?ht?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Te.width,Te.height,te.depth,nt,Te.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,Le,Te.width,Te.height,te.depth,0,Te.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,Te.width,Te.height,te.depth,nt,Ge,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,Le,Te.width,Te.height,te.depth,0,nt,Ge,Te.data)}else{ht&&Tt&&t.texStorage2D(n.TEXTURE_2D,Qe,Le,Ze[0].width,Ze[0].height);for(let de=0,D=Ze.length;de<D;de++)Te=Ze[de],x.format!==In?nt!==null?ht?t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,Te.width,Te.height,nt,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,de,Le,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?t.texSubImage2D(n.TEXTURE_2D,de,0,0,Te.width,Te.height,nt,Ge,Te.data):t.texImage2D(n.TEXTURE_2D,de,Le,Te.width,Te.height,0,nt,Ge,Te.data)}else if(x.isDataArrayTexture)ht?(Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Qe,Le,te.width,te.height,te.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,nt,Ge,te.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Le,te.width,te.height,te.depth,0,nt,Ge,te.data);else if(x.isData3DTexture)ht?(Tt&&t.texStorage3D(n.TEXTURE_3D,Qe,Le,te.width,te.height,te.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,nt,Ge,te.data)):t.texImage3D(n.TEXTURE_3D,0,Le,te.width,te.height,te.depth,0,nt,Ge,te.data);else if(x.isFramebufferTexture){if(Tt)if(ht)t.texStorage2D(n.TEXTURE_2D,Qe,Le,te.width,te.height);else{let de=te.width,D=te.height;for(let me=0;me<Qe;me++)t.texImage2D(n.TEXTURE_2D,me,Le,de,D,0,nt,Ge,null),de>>=1,D>>=1}}else if(Ze.length>0&&ot){ht&&Tt&&t.texStorage2D(n.TEXTURE_2D,Qe,Le,Ze[0].width,Ze[0].height);for(let de=0,D=Ze.length;de<D;de++)Te=Ze[de],ht?t.texSubImage2D(n.TEXTURE_2D,de,0,0,nt,Ge,Te):t.texImage2D(n.TEXTURE_2D,de,Le,nt,Ge,Te);x.generateMipmaps=!1}else ht?(Tt&&t.texStorage2D(n.TEXTURE_2D,Qe,Le,te.width,te.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,nt,Ge,te)):t.texImage2D(n.TEXTURE_2D,0,Le,nt,Ge,te);b(x,ot)&&v(se),Ae.__version=j.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function Re(S,x,O){if(x.image.length!==6)return;let se=Q(S,x),ee=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+O);let j=i.get(ee);if(ee.version!==j.__version||se===!0){t.activeTexture(n.TEXTURE0+O);let Ae=dt.getPrimaries(dt.workingColorSpace),pe=x.colorSpace===_n?null:dt.getPrimaries(x.colorSpace),Me=x.colorSpace===_n||Ae===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let De=x.isCompressedTexture||x.image[0].isCompressedTexture,qe=x.image[0]&&x.image[0].isDataTexture,te=[];for(let de=0;de<6;de++)!De&&!qe?te[de]=_(x.image[de],!1,!0,s.maxCubemapSize):te[de]=qe?x.image[de].image:x.image[de],te[de]=ve(x,te[de]);let ot=te[0],nt=g(ot)||o,Ge=r.convert(x.format,x.colorSpace),Le=r.convert(x.type),Te=T(x.internalFormat,Ge,Le,x.colorSpace),Ze=o&&x.isVideoTexture!==!0,ht=j.__version===void 0||se===!0,Tt=P(x,ot,nt);W(n.TEXTURE_CUBE_MAP,x,nt);let Qe;if(De){Ze&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Te,ot.width,ot.height);for(let de=0;de<6;de++){Qe=te[de].mipmaps;for(let D=0;D<Qe.length;D++){let me=Qe[D];x.format!==In?Ge!==null?Ze?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,me.width,me.height,Ge,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,Te,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,0,0,me.width,me.height,Ge,Le,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D,Te,me.width,me.height,0,Ge,Le,me.data)}}}else{Qe=x.mipmaps,Ze&&ht&&(Qe.length>0&&Tt++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Te,te[0].width,te[0].height));for(let de=0;de<6;de++)if(qe){Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,te[de].width,te[de].height,Ge,Le,te[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Te,te[de].width,te[de].height,0,Ge,Le,te[de].data);for(let D=0;D<Qe.length;D++){let ge=Qe[D].image[de].image;Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,ge.width,ge.height,Ge,Le,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,Te,ge.width,ge.height,0,Ge,Le,ge.data)}}else{Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Ge,Le,te[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,Te,Ge,Le,te[de]);for(let D=0;D<Qe.length;D++){let me=Qe[D];Ze?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,0,0,Ge,Le,me.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,D+1,Te,Ge,Le,me.image[de])}}}b(x,nt)&&v(n.TEXTURE_CUBE_MAP),j.__version=ee.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function be(S,x,O,se,ee,j){let Ae=r.convert(O.format,O.colorSpace),pe=r.convert(O.type),Me=T(O.internalFormat,Ae,pe,O.colorSpace);if(!i.get(x).__hasExternalTextures){let qe=Math.max(1,x.width>>j),te=Math.max(1,x.height>>j);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,j,Me,qe,te,x.depth,0,Ae,pe,null):t.texImage2D(ee,j,Me,qe,te,0,Ae,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),Y(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,i.get(O).__webglTexture,0,oe(x)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,i.get(O).__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(S,x,O){if(n.bindRenderbuffer(n.RENDERBUFFER,S),x.depthBuffer&&!x.stencilBuffer){let se=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(O||Y(x)){let ee=x.depthTexture;ee&&ee.isDepthTexture&&(ee.type===pi?se=n.DEPTH_COMPONENT32F:ee.type===fi&&(se=n.DEPTH_COMPONENT24));let j=oe(x);Y(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,j,se,x.width,x.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,j,se,x.width,x.height)}else n.renderbufferStorage(n.RENDERBUFFER,se,x.width,x.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,S)}else if(x.depthBuffer&&x.stencilBuffer){let se=oe(x);O&&Y(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,x.width,x.height):Y(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,S)}else{let se=x.isWebGLMultipleRenderTargets===!0?x.texture:[x.texture];for(let ee=0;ee<se.length;ee++){let j=se[ee],Ae=r.convert(j.format,j.colorSpace),pe=r.convert(j.type),Me=T(j.internalFormat,Ae,pe,j.colorSpace),De=oe(x);O&&Y(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Me,x.width,x.height):Y(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Me,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Me,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function We(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G(x.depthTexture,0);let se=i.get(x.depthTexture).__webglTexture,ee=oe(x);if(x.depthTexture.format===Gi)Y(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(x.depthTexture.format===Rs)Y(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Pe(S){let x=i.get(S),O=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");We(x.__webglFramebuffer,S)}else if(O){x.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[se]),x.__webglDepthbuffer[se]=n.createRenderbuffer(),Oe(x.__webglDepthbuffer[se],S,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=n.createRenderbuffer(),Oe(x.__webglDepthbuffer,S,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(S,x,O){let se=i.get(S);x!==void 0&&be(se.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Pe(S)}function C(S){let x=S.texture,O=i.get(S),se=i.get(x);S.addEventListener("dispose",z),S.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=x.version,a.memory.textures++);let ee=S.isWebGLCubeRenderTarget===!0,j=S.isWebGLMultipleRenderTargets===!0,Ae=g(S)||o;if(ee){O.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(o&&x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer[pe]=[];for(let Me=0;Me<x.mipmaps.length;Me++)O.__webglFramebuffer[pe][Me]=n.createFramebuffer()}else O.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(o&&x.mipmaps&&x.mipmaps.length>0){O.__webglFramebuffer=[];for(let pe=0;pe<x.mipmaps.length;pe++)O.__webglFramebuffer[pe]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(j)if(s.drawBuffers){let pe=S.texture;for(let Me=0,De=pe.length;Me<De;Me++){let qe=i.get(pe[Me]);qe.__webglTexture===void 0&&(qe.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&Y(S)===!1){let pe=j?x:[x];O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Me=0;Me<pe.length;Me++){let De=pe[Me];O.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[Me]);let qe=r.convert(De.format,De.colorSpace),te=r.convert(De.type),ot=T(De.internalFormat,qe,te,De.colorSpace,S.isXRRenderTarget===!0),nt=oe(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,ot,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,O.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(O.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),W(n.TEXTURE_CUBE_MAP,x,Ae);for(let pe=0;pe<6;pe++)if(o&&x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)be(O.__webglFramebuffer[pe][Me],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Me);else be(O.__webglFramebuffer[pe],S,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);b(x,Ae)&&v(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(j){let pe=S.texture;for(let Me=0,De=pe.length;Me<De;Me++){let qe=pe[Me],te=i.get(qe);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),W(n.TEXTURE_2D,qe,Ae),be(O.__webglFramebuffer,S,qe,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),b(qe,Ae)&&v(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?pe=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(pe,se.__webglTexture),W(pe,x,Ae),o&&x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)be(O.__webglFramebuffer[Me],S,x,n.COLOR_ATTACHMENT0,pe,Me);else be(O.__webglFramebuffer,S,x,n.COLOR_ATTACHMENT0,pe,0);b(x,Ae)&&v(pe),t.unbindTexture()}S.depthBuffer&&Pe(S)}function he(S){let x=g(S)||o,O=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let se=0,ee=O.length;se<ee;se++){let j=O[se];if(b(j,x)){let Ae=S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,pe=i.get(j).__webglTexture;t.bindTexture(Ae,pe),v(Ae),t.unbindTexture()}}}function $(S){if(o&&S.samples>0&&Y(S)===!1){let x=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],O=S.width,se=S.height,ee=n.COLOR_BUFFER_BIT,j=[],Ae=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(S),Me=S.isWebGLMultipleRenderTargets===!0;if(Me)for(let De=0;De<x.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let De=0;De<x.length;De++){j.push(n.COLOR_ATTACHMENT0+De),S.depthBuffer&&j.push(Ae);let qe=pe.__ignoreDepthValues!==void 0?pe.__ignoreDepthValues:!1;if(qe===!1&&(S.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Me&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[De]),qe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ae]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ae])),Me){let te=i.get(x[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,O,se,0,0,O,se,ee,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let De=0;De<x.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,pe.__webglColorRenderbuffer[De]);let qe=i.get(x[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}}function oe(S){return Math.min(s.maxSamples,S.samples)}function Y(S){let x=i.get(S);return o&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ie(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function ve(S,x){let O=S.colorSpace,se=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===Cl||O!==ni&&O!==_n&&(dt.getTransfer(O)===_t?o===!1?e.has("EXT_sRGB")===!0&&se===In?(S.format=Cl,S.minFilter=yn,S.generateMipmaps=!1):x=Da.sRGBToLinear(x):(se!==In||ee!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),x}this.allocateTextureUnit=U,this.resetTextureUnits=re,this.setTexture2D=G,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=q,this.rebindTextures=Ve,this.setupRenderTarget=C,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Y}function Ey(n,e,t){let i=t.isWebGL2;function s(r,a=_n){let o,l=dt.getTransfer(a);if(r===yi)return n.UNSIGNED_BYTE;if(r===zh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Hh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===rf)return n.BYTE;if(r===af)return n.SHORT;if(r===yc)return n.UNSIGNED_SHORT;if(r===Bh)return n.INT;if(r===fi)return n.UNSIGNED_INT;if(r===pi)return n.FLOAT;if(r===_r)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===of)return n.ALPHA;if(r===In)return n.RGBA;if(r===lf)return n.LUMINANCE;if(r===cf)return n.LUMINANCE_ALPHA;if(r===Gi)return n.DEPTH_COMPONENT;if(r===Rs)return n.DEPTH_STENCIL;if(r===Cl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===hf)return n.RED;if(r===Vh)return n.RED_INTEGER;if(r===df)return n.RG;if(r===Gh)return n.RG_INTEGER;if(r===Wh)return n.RGBA_INTEGER;if(r===qo||r===Yo||r===$o||r===Zo)if(l===_t)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===qo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Yo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===$o)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Zo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===qo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Yo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===$o)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Zo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===d0||r===u0||r===f0||r===p0)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===d0)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===u0)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===f0)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===p0)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===m0||r===g0)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===m0)return l===_t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===g0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===y0||r===_0||r===v0||r===x0||r===b0||r===M0||r===S0||r===w0||r===E0||r===T0||r===A0||r===R0||r===P0||r===C0)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===y0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===v0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===x0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===b0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===M0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===S0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===w0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===E0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===T0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===A0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===R0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===P0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===C0)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Jo||r===I0||r===L0)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Jo)return l===_t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===I0)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===L0)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===uf||r===D0||r===U0||r===N0)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Jo)return o.COMPRESSED_RED_RGTC1_EXT;if(r===D0)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===U0)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===N0)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Vi?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Wl=class extends Xt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},vn=class extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ty={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,y=.005;c.inputState.pinching&&u>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ty)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xl=class extends vi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,y=null,_=t.getContextAttributes(),g=null,m=null,b=[],v=[],T=new le,P=null,A=new Xt;A.layers.enable(1),A.viewport=new bt;let R=new Xt;R.layers.enable(2),R.viewport=new bt;let z=[A,R],M=new Wl;M.layers.enable(1),M.layers.enable(2);let E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=b[W];return Q===void 0&&(Q=new ur,b[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=b[W];return Q===void 0&&(Q=new ur,b[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=b[W];return Q===void 0&&(Q=new ur,b[W]=Q),Q.getHandSpace()};function X(W){let Q=v.indexOf(W.inputSource);if(Q===-1)return;let _e=b[Q];_e!==void 0&&(_e.update(W.inputSource,W.frame,c||a),_e.dispatchEvent({type:W.type,data:W.inputSource}))}function re(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",U);for(let W=0;W<b.length;W++){let Q=v[W];Q!==null&&(v[W]=null,b[W].disconnect(Q))}E=null,N=null,e.setRenderTarget(g),f=null,u=null,d=null,s=null,m=null,ye.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",re),s.addEventListener("inputsourceschange",U),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Q={antialias:s.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),m=new Ln(f.framebufferWidth,f.framebufferHeight,{format:In,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil})}else{let Q=null,_e=null,Re=null;_.depth&&(Re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=_.stencil?Rs:Gi,_e=_.stencil?Vi:fi);let be={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),m=new Ln(u.textureWidth,u.textureHeight,{format:In,type:yi,depthTexture:new Ga(u.textureWidth,u.textureHeight,_e,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0});let Oe=e.properties.get(m);Oe.__ignoreDepthValues=u.ignoreDepthValues}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ye.setContext(s),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function U(W){for(let Q=0;Q<W.removed.length;Q++){let _e=W.removed[Q],Re=v.indexOf(_e);Re>=0&&(v[Re]=null,b[Re].disconnect(_e))}for(let Q=0;Q<W.added.length;Q++){let _e=W.added[Q],Re=v.indexOf(_e);if(Re===-1){for(let Oe=0;Oe<b.length;Oe++)if(Oe>=v.length){v.push(_e),Re=Oe;break}else if(v[Oe]===null){v[Oe]=_e,Re=Oe;break}if(Re===-1)break}let be=b[Re];be&&be.connect(_e)}}let F=new I,G=new I;function J(W,Q,_e){F.setFromMatrixPosition(Q.matrixWorld),G.setFromMatrixPosition(_e.matrixWorld);let Re=F.distanceTo(G),be=Q.projectionMatrix.elements,Oe=_e.projectionMatrix.elements,We=be[14]/(be[10]-1),Pe=be[14]/(be[10]+1),Ve=(be[9]+1)/be[5],C=(be[9]-1)/be[5],he=(be[8]-1)/be[0],$=(Oe[8]+1)/Oe[0],oe=We*he,Y=We*$,Ie=Re/(-he+$),ve=Ie*-he;Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ve),W.translateZ(Ie),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let S=We+Ie,x=Pe+Ie,O=oe-ve,se=Y+(Re-ve),ee=Ve*Pe/x*S,j=C*Pe/x*S;W.projectionMatrix.makePerspective(O,se,ee,j,S,x),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function Z(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;M.near=R.near=A.near=W.near,M.far=R.far=A.far=W.far,(E!==M.near||N!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,N=M.far);let Q=W.parent,_e=M.cameras;Z(M,Q);for(let Re=0;Re<_e.length;Re++)Z(_e[Re],Q);_e.length===2?J(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),q(W,M,Q)};function q(W,Q,_e){_e===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(_e.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=vr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)};let ne=null;function ie(W,Q){if(h=Q.getViewerPose(c||a),y=Q,h!==null){let _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(m,f.framebuffer),e.setRenderTarget(m));let Re=!1;_e.length!==M.cameras.length&&(M.cameras.length=0,Re=!0);for(let be=0;be<_e.length;be++){let Oe=_e[be],We=null;if(f!==null)We=f.getViewport(Oe);else{let Ve=d.getViewSubImage(u,Oe);We=Ve.viewport,be===0&&(e.setRenderTargetTextures(m,Ve.colorTexture,u.ignoreDepthValues?void 0:Ve.depthStencilTexture),e.setRenderTarget(m))}let Pe=z[be];Pe===void 0&&(Pe=new Xt,Pe.layers.enable(be),Pe.viewport=new bt,z[be]=Pe),Pe.matrix.fromArray(Oe.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(Oe.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(We.x,We.y,We.width,We.height),be===0&&(M.matrix.copy(Pe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Re===!0&&M.cameras.push(Pe)}}for(let _e=0;_e<b.length;_e++){let Re=v[_e],be=b[_e];Re!==null&&be!==void 0&&be.update(Re,Q,c||a)}ne&&ne(W,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),y=null}let ye=new jh;ye.setAnimationLoop(ie),this.setAnimationLoop=function(W){ne=W},this.dispose=function(){}}};function Ay(n,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Kh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,b,v,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),y(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,b,v):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===jt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===jt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let b=e.get(m).envMap;if(b&&(g.envMap.value=b,g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let v=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*v,t(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,b,v){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*b,g.scale.value=v*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),e.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,b){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===jt&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let b=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Ry(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,v){let T=v.program;i.uniformBlockBinding(b,T)}function c(b,v){let T=s[b.id];T===void 0&&(y(b),T=h(b),s[b.id]=T,b.addEventListener("dispose",g));let P=v.program;i.updateUBOMapping(b,P);let A=e.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){let v=d();b.__bindingPointIndex=v;let T=n.createBuffer(),P=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,P,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,T),T}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let v=s[b.id],T=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let A=0,R=T.length;A<R;A++){let z=Array.isArray(T[A])?T[A]:[T[A]];for(let M=0,E=z.length;M<E;M++){let N=z[M];if(f(N,A,M,P)===!0){let X=N.__offset,re=Array.isArray(N.value)?N.value:[N.value],U=0;for(let F=0;F<re.length;F++){let G=re[F],J=_(G);typeof G=="number"||typeof G=="boolean"?(N.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,X+U,N.__data)):G.isMatrix3?(N.__data[0]=G.elements[0],N.__data[1]=G.elements[1],N.__data[2]=G.elements[2],N.__data[3]=0,N.__data[4]=G.elements[3],N.__data[5]=G.elements[4],N.__data[6]=G.elements[5],N.__data[7]=0,N.__data[8]=G.elements[6],N.__data[9]=G.elements[7],N.__data[10]=G.elements[8],N.__data[11]=0):(G.toArray(N.__data,U),U+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,v,T,P){let A=b.value,R=v+"_"+T;if(P[R]===void 0)return typeof A=="number"||typeof A=="boolean"?P[R]=A:P[R]=A.clone(),!0;{let z=P[R];if(typeof A=="number"||typeof A=="boolean"){if(z!==A)return P[R]=A,!0}else if(z.equals(A)===!1)return z.copy(A),!0}return!1}function y(b){let v=b.uniforms,T=0,P=16;for(let R=0,z=v.length;R<z;R++){let M=Array.isArray(v[R])?v[R]:[v[R]];for(let E=0,N=M.length;E<N;E++){let X=M[E],re=Array.isArray(X.value)?X.value:[X.value];for(let U=0,F=re.length;U<F;U++){let G=re[U],J=_(G),Z=T%P;Z!==0&&P-Z<J.boundary&&(T+=P-Z),X.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=T,T+=J.storage}}}let A=T%P;return A>0&&(T+=P-A),b.__size=T,b.__cache={},this}function _(b){let v={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(v.boundary=4,v.storage=4):b.isVector2?(v.boundary=8,v.storage=8):b.isVector3||b.isColor?(v.boundary=16,v.storage=12):b.isVector4?(v.boundary=16,v.storage=16):b.isMatrix3?(v.boundary=48,v.storage=48):b.isMatrix4?(v.boundary=64,v.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),v}function g(b){let v=b.target;v.removeEventListener("dispose",g);let T=a.indexOf(v.__bindingPointIndex);a.splice(T,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var br=class{constructor(e={}){let{canvas:t=Of(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let f=new Uint32Array(4),y=new Int32Array(4),_=null,g=null,m=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this._useLegacyLights=!1,this.toneMapping=gi,this.toneMappingExposure=1;let v=this,T=!1,P=0,A=0,R=null,z=-1,M=null,E=new bt,N=new bt,X=null,re=new it(0),U=0,F=t.width,G=t.height,J=1,Z=null,q=null,ne=new bt(0,0,F,G),ie=new bt(0,0,F,G),ye=!1,W=new xr,Q=!1,_e=!1,Re=null,be=new Mt,Oe=new le,We=new I,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ve(){return R===null?J:1}let C=i;function he(w,k){for(let H=0;H<w.length;H++){let V=w[H],B=t.getContext(V,k);if(B!==null)return B}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${mc}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",me,!1),C===null){let k=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&k.shift(),C=he(k,w),C===null)throw he(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&C instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),C.getShaderPrecisionFormat===void 0&&(C.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,oe,Y,Ie,ve,S,x,O,se,ee,j,Ae,pe,Me,De,qe,te,ot,nt,Ge,Le,Te,Ze,ht;function Tt(){$=new Yg(C),oe=new Hg(C,$,e),$.init(oe),Te=new Ey(C,$,oe),Y=new Sy(C,$,oe),Ie=new Jg(C),ve=new dy,S=new wy(C,$,Y,ve,oe,Te,Ie),x=new Gg(v),O=new qg(v),se=new sp(C,oe),Ze=new Bg(C,$,se,oe),ee=new $g(C,se,Ie,Ze),j=new e1(C,ee,se,Ie),nt=new Qg(C,oe,S),qe=new Vg(ve),Ae=new hy(v,x,O,$,oe,Ze,qe),pe=new Ay(v,ve),Me=new fy,De=new vy($,oe),ot=new Fg(v,x,O,Y,j,u,l),te=new My(v,j,oe),ht=new Ry(C,Ie,oe,Y),Ge=new zg(C,$,Ie,oe),Le=new Zg(C,$,Ie,oe),Ie.programs=Ae.programs,v.capabilities=oe,v.extensions=$,v.properties=ve,v.renderLists=Me,v.shadowMap=te,v.state=Y,v.info=Ie}Tt();let Qe=new Xl(v,C);this.xr=Qe,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize(F,G,!1))},this.getSize=function(w){return w.set(F,G)},this.setSize=function(w,k,H=!0){if(Qe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,G=k,t.width=Math.floor(w*J),t.height=Math.floor(k*J),H===!0&&(t.style.width=w+"px",t.style.height=k+"px"),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(F*J,G*J).floor()},this.setDrawingBufferSize=function(w,k,H){F=w,G=k,J=H,t.width=Math.floor(w*H),t.height=Math.floor(k*H),this.setViewport(0,0,w,k)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(ne)},this.setViewport=function(w,k,H,V){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,k,H,V),Y.viewport(E.copy(ne).multiplyScalar(J).floor())},this.getScissor=function(w){return w.copy(ie)},this.setScissor=function(w,k,H,V){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,k,H,V),Y.scissor(N.copy(ie).multiplyScalar(J).floor())},this.getScissorTest=function(){return ye},this.setScissorTest=function(w){Y.setScissorTest(ye=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){q=w},this.getClearColor=function(w){return w.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor.apply(ot,arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha.apply(ot,arguments)},this.clear=function(w=!0,k=!0,H=!0){let V=0;if(w){let B=!1;if(R!==null){let xe=R.texture.format;B=xe===Wh||xe===Gh||xe===Vh}if(B){let xe=R.texture.type,Ce=xe===yi||xe===fi||xe===yc||xe===Vi||xe===zh||xe===Hh,ke=ot.getClearColor(),Be=ot.getClearAlpha(),Ke=ke.r,Xe=ke.g,Ye=ke.b;Ce?(f[0]=Ke,f[1]=Xe,f[2]=Ye,f[3]=Be,C.clearBufferuiv(C.COLOR,0,f)):(y[0]=Ke,y[1]=Xe,y[2]=Ye,y[3]=Be,C.clearBufferiv(C.COLOR,0,y))}else V|=C.COLOR_BUFFER_BIT}k&&(V|=C.DEPTH_BUFFER_BIT),H&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Me.dispose(),De.dispose(),ve.dispose(),x.dispose(),O.dispose(),j.dispose(),Ze.dispose(),ht.dispose(),Ae.dispose(),Qe.dispose(),Qe.removeEventListener("sessionstart",nn),Qe.removeEventListener("sessionend",gt),Re&&(Re.dispose(),Re=null),sn.stop()};function de(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Ie.autoReset,k=te.enabled,H=te.autoUpdate,V=te.needsUpdate,B=te.type;Tt(),Ie.autoReset=w,te.enabled=k,te.autoUpdate=H,te.needsUpdate=V,te.type=B}function me(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ge(w){let k=w.target;k.removeEventListener("dispose",ge),Fe(k)}function Fe(w){Ue(w),ve.remove(w)}function Ue(w){let k=ve.get(w).programs;k!==void 0&&(k.forEach(function(H){Ae.releaseProgram(H)}),w.isShaderMaterial&&Ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,H,V,B,xe){k===null&&(k=Pe);let Ce=B.isMesh&&B.matrixWorld.determinant()<0,ke=xu(w,k,H,V,B);Y.setMaterial(V,Ce);let Be=H.index,Ke=1;if(V.wireframe===!0){if(Be=ee.getWireframeAttribute(H),Be===void 0)return;Ke=2}let Xe=H.drawRange,Ye=H.attributes.position,It=Xe.start*Ke,hn=(Xe.start+Xe.count)*Ke;xe!==null&&(It=Math.max(It,xe.start*Ke),hn=Math.min(hn,(xe.start+xe.count)*Ke)),Be!==null?(It=Math.max(It,0),hn=Math.min(hn,Be.count)):Ye!=null&&(It=Math.max(It,0),hn=Math.min(hn,Ye.count));let zt=hn-It;if(zt<0||zt===1/0)return;Ze.setup(B,V,ke,H,Be);let qn,St=Ge;if(Be!==null&&(qn=se.get(Be),St=Le,St.setIndex(qn)),B.isMesh)V.wireframe===!0?(Y.setLineWidth(V.wireframeLinewidth*Ve()),St.setMode(C.LINES)):St.setMode(C.TRIANGLES);else if(B.isLine){let et=V.linewidth;et===void 0&&(et=1),Y.setLineWidth(et*Ve()),B.isLineSegments?St.setMode(C.LINES):B.isLineLoop?St.setMode(C.LINE_LOOP):St.setMode(C.LINE_STRIP)}else B.isPoints?St.setMode(C.POINTS):B.isSprite&&St.setMode(C.TRIANGLES);if(B.isBatchedMesh)St.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else if(B.isInstancedMesh)St.renderInstances(It,zt,B.count);else if(H.isInstancedBufferGeometry){let et=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ho=Math.min(H.instanceCount,et);St.renderInstances(It,zt,Ho)}else St.render(It,zt)};function pt(w,k,H){w.transparent===!0&&w.side===wt&&w.forceSinglePass===!1?(w.side=jt,w.needsUpdate=!0,Zr(w,k,H),w.side=_i,w.needsUpdate=!0,Zr(w,k,H),w.side=wt):Zr(w,k,H)}this.compile=function(w,k,H=null){H===null&&(H=w),g=De.get(H),g.init(),b.push(g),H.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),w!==H&&w.traverseVisible(function(B){B.isLight&&B.layers.test(k.layers)&&(g.pushLight(B),B.castShadow&&g.pushShadow(B))}),g.setupLights(v._useLegacyLights);let V=new Set;return w.traverse(function(B){let xe=B.material;if(xe)if(Array.isArray(xe))for(let Ce=0;Ce<xe.length;Ce++){let ke=xe[Ce];pt(ke,H,B),V.add(ke)}else pt(xe,H,B),V.add(xe)}),b.pop(),g=null,V},this.compileAsync=function(w,k,H=null){let V=this.compile(w,k,H);return new Promise(B=>{function xe(){if(V.forEach(function(Ce){ve.get(Ce).currentProgram.isReady()&&V.delete(Ce)}),V.size===0){B(w);return}setTimeout(xe,10)}$.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let mt=null;function Bt(w){mt&&mt(w)}function nn(){sn.stop()}function gt(){sn.start()}let sn=new jh;sn.setAnimationLoop(Bt),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(w){mt=w,Qe.setAnimationLoop(w),w===null?sn.stop():sn.start()},Qe.addEventListener("sessionstart",nn),Qe.addEventListener("sessionend",gt),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Qe.enabled===!0&&Qe.isPresenting===!0&&(Qe.cameraAutoUpdate===!0&&Qe.updateCamera(k),k=Qe.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,k,R),g=De.get(w,b.length),g.init(),b.push(g),be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),W.setFromProjectionMatrix(be),_e=this.localClippingEnabled,Q=qe.init(this.clippingPlanes,_e),_=Me.get(w,m.length),_.init(),m.push(_),Hn(w,k,0,v.sortObjects),_.finish(),v.sortObjects===!0&&_.sort(Z,q),this.info.render.frame++,Q===!0&&qe.beginShadows();let H=g.state.shadowsArray;if(te.render(H,w,k),Q===!0&&qe.endShadows(),this.info.autoReset===!0&&this.info.reset(),ot.render(_,w),g.setupLights(v._useLegacyLights),k.isArrayCamera){let V=k.cameras;for(let B=0,xe=V.length;B<xe;B++){let Ce=V[B];Qc(_,w,Ce,Ce.viewport)}}else Qc(_,w,k);R!==null&&(S.updateMultisampleRenderTarget(R),S.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,k),Ze.resetDefaultState(),z=-1,M=null,b.pop(),b.length>0?g=b[b.length-1]:g=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function Hn(w,k,H,V){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)g.pushLight(w),w.castShadow&&g.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||W.intersectsSprite(w)){V&&We.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);let Ce=j.update(w),ke=w.material;ke.visible&&_.push(w,Ce,ke,H,We.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||W.intersectsObject(w))){let Ce=j.update(w),ke=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),We.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),We.copy(Ce.boundingSphere.center)),We.applyMatrix4(w.matrixWorld).applyMatrix4(be)),Array.isArray(ke)){let Be=Ce.groups;for(let Ke=0,Xe=Be.length;Ke<Xe;Ke++){let Ye=Be[Ke],It=ke[Ye.materialIndex];It&&It.visible&&_.push(w,Ce,It,H,We.z,Ye)}}else ke.visible&&_.push(w,Ce,ke,H,We.z,null)}}let xe=w.children;for(let Ce=0,ke=xe.length;Ce<ke;Ce++)Hn(xe[Ce],k,H,V)}function Qc(w,k,H,V){let B=w.opaque,xe=w.transmissive,Ce=w.transparent;g.setupLightsView(H),Q===!0&&qe.setGlobalState(v.clippingPlanes,H),xe.length>0&&vu(B,xe,k,H),V&&Y.viewport(E.copy(V)),B.length>0&&$r(B,k,H),xe.length>0&&$r(xe,k,H),Ce.length>0&&$r(Ce,k,H),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function vu(w,k,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;let xe=oe.isWebGL2;Re===null&&(Re=new Ln(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?_r:yi,minFilter:yr,samples:xe?4:0})),v.getDrawingBufferSize(Oe),xe?Re.setSize(Oe.x,Oe.y):Re.setSize(Ia(Oe.x),Ia(Oe.y));let Ce=v.getRenderTarget();v.setRenderTarget(Re),v.getClearColor(re),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear();let ke=v.toneMapping;v.toneMapping=gi,$r(w,H,V),S.updateMultisampleRenderTarget(Re),S.updateRenderTargetMipmap(Re);let Be=!1;for(let Ke=0,Xe=k.length;Ke<Xe;Ke++){let Ye=k[Ke],It=Ye.object,hn=Ye.geometry,zt=Ye.material,qn=Ye.group;if(zt.side===wt&&It.layers.test(V.layers)){let St=zt.side;zt.side=jt,zt.needsUpdate=!0,e0(It,H,V,hn,zt,qn),zt.side=St,zt.needsUpdate=!0,Be=!0}}Be===!0&&(S.updateMultisampleRenderTarget(Re),S.updateRenderTargetMipmap(Re)),v.setRenderTarget(Ce),v.setClearColor(re,U),v.toneMapping=ke}function $r(w,k,H){let V=k.isScene===!0?k.overrideMaterial:null;for(let B=0,xe=w.length;B<xe;B++){let Ce=w[B],ke=Ce.object,Be=Ce.geometry,Ke=V===null?Ce.material:V,Xe=Ce.group;ke.layers.test(H.layers)&&e0(ke,k,H,Be,Ke,Xe)}}function e0(w,k,H,V,B,xe){w.onBeforeRender(v,k,H,V,B,xe),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),B.onBeforeRender(v,k,H,V,w,xe),B.transparent===!0&&B.side===wt&&B.forceSinglePass===!1?(B.side=jt,B.needsUpdate=!0,v.renderBufferDirect(H,k,V,B,w,xe),B.side=_i,B.needsUpdate=!0,v.renderBufferDirect(H,k,V,B,w,xe),B.side=wt):v.renderBufferDirect(H,k,V,B,w,xe),w.onAfterRender(v,k,H,V,B,xe)}function Zr(w,k,H){k.isScene!==!0&&(k=Pe);let V=ve.get(w),B=g.state.lights,xe=g.state.shadowsArray,Ce=B.state.version,ke=Ae.getParameters(w,B.state,xe,k,H),Be=Ae.getProgramCacheKey(ke),Ke=V.programs;V.environment=w.isMeshStandardMaterial?k.environment:null,V.fog=k.fog,V.envMap=(w.isMeshStandardMaterial?O:x).get(w.envMap||V.environment),Ke===void 0&&(w.addEventListener("dispose",ge),Ke=new Map,V.programs=Ke);let Xe=Ke.get(Be);if(Xe!==void 0){if(V.currentProgram===Xe&&V.lightsStateVersion===Ce)return n0(w,ke),Xe}else ke.uniforms=Ae.getUniforms(w),w.onBuild(H,ke,v),w.onBeforeCompile(ke,v),Xe=Ae.acquireProgram(ke,Be),Ke.set(Be,Xe),V.uniforms=ke.uniforms;let Ye=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ye.clippingPlanes=qe.uniform),n0(w,ke),V.needsLights=Mu(w),V.lightsStateVersion=Ce,V.needsLights&&(Ye.ambientLightColor.value=B.state.ambient,Ye.lightProbe.value=B.state.probe,Ye.directionalLights.value=B.state.directional,Ye.directionalLightShadows.value=B.state.directionalShadow,Ye.spotLights.value=B.state.spot,Ye.spotLightShadows.value=B.state.spotShadow,Ye.rectAreaLights.value=B.state.rectArea,Ye.ltc_1.value=B.state.rectAreaLTC1,Ye.ltc_2.value=B.state.rectAreaLTC2,Ye.pointLights.value=B.state.point,Ye.pointLightShadows.value=B.state.pointShadow,Ye.hemisphereLights.value=B.state.hemi,Ye.directionalShadowMap.value=B.state.directionalShadowMap,Ye.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ye.spotShadowMap.value=B.state.spotShadowMap,Ye.spotLightMatrix.value=B.state.spotLightMatrix,Ye.spotLightMap.value=B.state.spotLightMap,Ye.pointShadowMap.value=B.state.pointShadowMap,Ye.pointShadowMatrix.value=B.state.pointShadowMatrix),V.currentProgram=Xe,V.uniformsList=null,Xe}function t0(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=Es.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function n0(w,k){let H=ve.get(w);H.outputColorSpace=k.outputColorSpace,H.batching=k.batching,H.instancing=k.instancing,H.instancingColor=k.instancingColor,H.skinning=k.skinning,H.morphTargets=k.morphTargets,H.morphNormals=k.morphNormals,H.morphColors=k.morphColors,H.morphTargetsCount=k.morphTargetsCount,H.numClippingPlanes=k.numClippingPlanes,H.numIntersection=k.numClipIntersection,H.vertexAlphas=k.vertexAlphas,H.vertexTangents=k.vertexTangents,H.toneMapping=k.toneMapping}function xu(w,k,H,V,B){k.isScene!==!0&&(k=Pe),S.resetTextureUnits();let xe=k.fog,Ce=V.isMeshStandardMaterial?k.environment:null,ke=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ni,Be=(V.isMeshStandardMaterial?O:x).get(V.envMap||Ce),Ke=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Xe=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ye=!!H.morphAttributes.position,It=!!H.morphAttributes.normal,hn=!!H.morphAttributes.color,zt=gi;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=v.toneMapping);let qn=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,St=qn!==void 0?qn.length:0,et=ve.get(V),Ho=g.state.lights;if(Q===!0&&(_e===!0||w!==M)){let mn=w===M&&V.id===z;qe.setState(V,w,mn)}let At=!1;V.version===et.__version?(et.needsLights&&et.lightsStateVersion!==Ho.state.version||et.outputColorSpace!==ke||B.isBatchedMesh&&et.batching===!1||!B.isBatchedMesh&&et.batching===!0||B.isInstancedMesh&&et.instancing===!1||!B.isInstancedMesh&&et.instancing===!0||B.isSkinnedMesh&&et.skinning===!1||!B.isSkinnedMesh&&et.skinning===!0||B.isInstancedMesh&&et.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&et.instancingColor===!1&&B.instanceColor!==null||et.envMap!==Be||V.fog===!0&&et.fog!==xe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==qe.numPlanes||et.numIntersection!==qe.numIntersection)||et.vertexAlphas!==Ke||et.vertexTangents!==Xe||et.morphTargets!==Ye||et.morphNormals!==It||et.morphColors!==hn||et.toneMapping!==zt||oe.isWebGL2===!0&&et.morphTargetsCount!==St)&&(At=!0):(At=!0,et.__version=V.version);let Di=et.currentProgram;At===!0&&(Di=Zr(V,k,B));let i0=!1,ir=!1,Vo=!1,Zt=Di.getUniforms(),Ui=et.uniforms;if(Y.useProgram(Di.program)&&(i0=!0,ir=!0,Vo=!0),V.id!==z&&(z=V.id,ir=!0),i0||M!==w){Zt.setValue(C,"projectionMatrix",w.projectionMatrix),Zt.setValue(C,"viewMatrix",w.matrixWorldInverse);let mn=Zt.map.cameraPosition;mn!==void 0&&mn.setValue(C,We.setFromMatrixPosition(w.matrixWorld)),oe.logarithmicDepthBuffer&&Zt.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Zt.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,ir=!0,Vo=!0)}if(B.isSkinnedMesh){Zt.setOptional(C,B,"bindMatrix"),Zt.setOptional(C,B,"bindMatrixInverse");let mn=B.skeleton;mn&&(oe.floatVertexTextures?(mn.boneTexture===null&&mn.computeBoneTexture(),Zt.setValue(C,"boneTexture",mn.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}B.isBatchedMesh&&(Zt.setOptional(C,B,"batchingTexture"),Zt.setValue(C,"batchingTexture",B._matricesTexture,S));let Go=H.morphAttributes;if((Go.position!==void 0||Go.normal!==void 0||Go.color!==void 0&&oe.isWebGL2===!0)&&nt.update(B,H,Di),(ir||et.receiveShadow!==B.receiveShadow)&&(et.receiveShadow=B.receiveShadow,Zt.setValue(C,"receiveShadow",B.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Ui.envMap.value=Be,Ui.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),ir&&(Zt.setValue(C,"toneMappingExposure",v.toneMappingExposure),et.needsLights&&bu(Ui,Vo),xe&&V.fog===!0&&pe.refreshFogUniforms(Ui,xe),pe.refreshMaterialUniforms(Ui,V,J,G,Re),Es.upload(C,t0(et),Ui,S)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Es.upload(C,t0(et),Ui,S),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Zt.setValue(C,"center",B.center),Zt.setValue(C,"modelViewMatrix",B.modelViewMatrix),Zt.setValue(C,"normalMatrix",B.normalMatrix),Zt.setValue(C,"modelMatrix",B.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let mn=V.uniformsGroups;for(let Wo=0,Su=mn.length;Wo<Su;Wo++)if(oe.isWebGL2){let s0=mn[Wo];ht.update(s0,Di),ht.bind(s0,Di)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Di}function bu(w,k){w.ambientLightColor.needsUpdate=k,w.lightProbe.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function Mu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,k,H){ve.get(w.texture).__webglTexture=k,ve.get(w.depthTexture).__webglTexture=H;let V=ve.get(w);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,k){let H=ve.get(w);H.__webglFramebuffer=k,H.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,H=0){R=w,P=k,A=H;let V=!0,B=null,xe=!1,Ce=!1;if(w){let Be=ve.get(w);Be.__useDefaultFramebuffer!==void 0?(Y.bindFramebuffer(C.FRAMEBUFFER,null),V=!1):Be.__webglFramebuffer===void 0?S.setupRenderTarget(w):Be.__hasExternalTextures&&S.rebindTextures(w,ve.get(w.texture).__webglTexture,ve.get(w.depthTexture).__webglTexture);let Ke=w.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ce=!0);let Xe=ve.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[k])?B=Xe[k][H]:B=Xe[k],xe=!0):oe.isWebGL2&&w.samples>0&&S.useMultisampledRTT(w)===!1?B=ve.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?B=Xe[H]:B=Xe,E.copy(w.viewport),N.copy(w.scissor),X=w.scissorTest}else E.copy(ne).multiplyScalar(J).floor(),N.copy(ie).multiplyScalar(J).floor(),X=ye;if(Y.bindFramebuffer(C.FRAMEBUFFER,B)&&oe.drawBuffers&&V&&Y.drawBuffers(w,B),Y.viewport(E),Y.scissor(N),Y.setScissorTest(X),xe){let Be=ve.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+k,Be.__webglTexture,H)}else if(Ce){let Be=ve.get(w.texture),Ke=k||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Be.__webglTexture,H||0,Ke)}z=-1},this.readRenderTargetPixels=function(w,k,H,V,B,xe,Ce){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=ve.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ce!==void 0&&(ke=ke[Ce]),ke){Y.bindFramebuffer(C.FRAMEBUFFER,ke);try{let Be=w.texture,Ke=Be.format,Xe=Be.type;if(Ke!==In&&Te.convert(Ke)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ye=Xe===_r&&($.has("EXT_color_buffer_half_float")||oe.isWebGL2&&$.has("EXT_color_buffer_float"));if(Xe!==yi&&Te.convert(Xe)!==C.getParameter(C.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xe===pi&&(oe.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float")))&&!Ye){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-V&&H>=0&&H<=w.height-B&&C.readPixels(k,H,V,B,Te.convert(Ke),Te.convert(Xe),xe)}finally{let Be=R!==null?ve.get(R).__webglFramebuffer:null;Y.bindFramebuffer(C.FRAMEBUFFER,Be)}}},this.copyFramebufferToTexture=function(w,k,H=0){let V=Math.pow(2,-H),B=Math.floor(k.image.width*V),xe=Math.floor(k.image.height*V);S.setTexture2D(k,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,w.x,w.y,B,xe),Y.unbindTexture()},this.copyTextureToTexture=function(w,k,H,V=0){let B=k.image.width,xe=k.image.height,Ce=Te.convert(H.format),ke=Te.convert(H.type);S.setTexture2D(H,0),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,H.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,H.unpackAlignment),k.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,V,w.x,w.y,B,xe,Ce,ke,k.image.data):k.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,V,w.x,w.y,k.mipmaps[0].width,k.mipmaps[0].height,Ce,k.mipmaps[0].data):C.texSubImage2D(C.TEXTURE_2D,V,w.x,w.y,Ce,ke,k.image),V===0&&H.generateMipmaps&&C.generateMipmap(C.TEXTURE_2D),Y.unbindTexture()},this.copyTextureToTexture3D=function(w,k,H,V,B=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let xe=w.max.x-w.min.x+1,Ce=w.max.y-w.min.y+1,ke=w.max.z-w.min.z+1,Be=Te.convert(V.format),Ke=Te.convert(V.type),Xe;if(V.isData3DTexture)S.setTexture3D(V,0),Xe=C.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)S.setTexture2DArray(V,0),Xe=C.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,V.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,V.unpackAlignment);let Ye=C.getParameter(C.UNPACK_ROW_LENGTH),It=C.getParameter(C.UNPACK_IMAGE_HEIGHT),hn=C.getParameter(C.UNPACK_SKIP_PIXELS),zt=C.getParameter(C.UNPACK_SKIP_ROWS),qn=C.getParameter(C.UNPACK_SKIP_IMAGES),St=H.isCompressedTexture?H.mipmaps[B]:H.image;C.pixelStorei(C.UNPACK_ROW_LENGTH,St.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,St.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,w.min.x),C.pixelStorei(C.UNPACK_SKIP_ROWS,w.min.y),C.pixelStorei(C.UNPACK_SKIP_IMAGES,w.min.z),H.isDataTexture||H.isData3DTexture?C.texSubImage3D(Xe,B,k.x,k.y,k.z,xe,Ce,ke,Be,Ke,St.data):H.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),C.compressedTexSubImage3D(Xe,B,k.x,k.y,k.z,xe,Ce,ke,Be,St.data)):C.texSubImage3D(Xe,B,k.x,k.y,k.z,xe,Ce,ke,Be,Ke,St),C.pixelStorei(C.UNPACK_ROW_LENGTH,Ye),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,It),C.pixelStorei(C.UNPACK_SKIP_PIXELS,hn),C.pixelStorei(C.UNPACK_SKIP_ROWS,zt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qn),B===0&&V.generateMipmaps&&C.generateMipmap(Xe),Y.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?S.setTextureCube(w,0):w.isData3DTexture?S.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?S.setTexture2DArray(w,0):S.setTexture2D(w,0),Y.unbindTexture()},this.resetState=function(){P=0,A=0,R=null,Y.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===_c?"display-p3":"srgb",t.unpackColorSpace=dt.workingColorSpace===so?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xt?Wi:qh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Wi?xt:ni}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},ql=class extends br{};ql.prototype.isWebGL1Renderer=!0;var Ds=class extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Us=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new Mt,Yl=new ka,_a=new Ps,va=new I,Ns=class extends Qt{constructor(e=new Dt,t=new Us){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),_a.radius+=r,e.ray.intersectsSphere(_a)===!1)return;Th.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(Th);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let y=u,_=f;y<_;y++){let g=c.getX(y);va.fromBufferAttribute(d,g),Ah(va,g,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let y=u,_=f;y<_;y++)va.fromBufferAttribute(d,y),Ah(va,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ah(n,e,t,i,s,r,a){let o=Yl.distanceSqToPoint(n);if(o<t){let l=new I;Yl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var bn=class extends xn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Mn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new le:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],a=[],o=new I,l=new Mt;for(let f=0;f<=e;f++){let y=f/e;s[f]=this.getTangentAt(y,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Vt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,y))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Vt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let y=1;y<=e;y++)r[y].applyMatrix4(l.makeRotationAxis(s[y],f*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Mr=class extends Mn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new le,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$l=class extends Mr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function bc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var xa=new I,xl=new bc,bl=new bc,Ml=new bc,Zl=class extends Mn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xa.subVectors(s[0],s[1]).add(s[0]),c=xa);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,y=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),y<1e-4&&(y=_),g<1e-4&&(g=_),xl.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,y,_,g),bl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,y,_,g),Ml.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,y,_,g)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),bl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Ml.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(xl.calc(l),bl.calc(l),Ml.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Rh(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Py(n,e){let t=1-n;return t*t*e}function Cy(n,e){return 2*(1-n)*n*e}function Iy(n,e){return n*n*e}function fr(n,e,t,i){return Py(n,e)+Cy(n,t)+Iy(n,i)}function Ly(n,e){let t=1-n;return t*t*t*e}function Dy(n,e){let t=1-n;return 3*t*t*n*e}function Uy(n,e){return 3*(1-n)*n*n*e}function Ny(n,e){return n*n*n*e}function pr(n,e,t,i,s){return Ly(n,e)+Dy(n,t)+Uy(n,i)+Ny(n,s)}var Wa=class extends Mn{constructor(e=new le,t=new le,i=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jl=class extends Mn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(pr(e,s.x,r.x,a.x,o.x),pr(e,s.y,r.y,a.y,o.y),pr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Mn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kl=class extends Mn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Mn{constructor(e=new le,t=new le,i=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new le){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jl=class extends Mn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(fr(e,s.x,r.x,a.x),fr(e,s.y,r.y,a.y),fr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Rh(o,l.x,c.x,h.x,d.x),Rh(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},Ql=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:Zl,CubicBezierCurve:Wa,CubicBezierCurve3:Jl,EllipseCurve:Mr,LineCurve:Xa,LineCurve3:Kl,QuadraticBezierCurve:qa,QuadraticBezierCurve3:jl,SplineCurve:Ya}),ec=class extends Mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ql[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ql[s.type]().fromJSON(s))}return this}},Sr=class extends ec{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Xa(this.currentPoint.clone(),new le(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new qa(this.currentPoint.clone(),new le(e,t),new le(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Wa(this.currentPoint.clone(),new le(e,t),new le(i,s),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ya(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new Mr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ks=class n extends Dt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Vt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new I,u=new le,f=new I,y=new I,_=new I,g=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,f.x=m*1,f.y=-g,f.z=m*0,y.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(y)}for(let b=0;b<=t;b++){let v=i+b*h*s,T=Math.sin(v),P=Math.cos(v);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*T,d.y=e[A].y,d.z=e[A].x*P,a.push(d.x,d.y,d.z),u.x=b/t,u.y=A/(e.length-1),o.push(u.x,u.y);let R=l[3*A+0]*T,z=l[3*A+1],M=l[3*A+0]*P;c.push(R,z,M)}}for(let b=0;b<t;b++)for(let v=0;v<e.length-1;v++){let T=v+b*e.length,P=T,A=T+e.length,R=T+e.length+1,z=T+1;r.push(P,A,z),r.push(R,z,A)}this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},$a=class n extends ks{constructor(e=1,t=1,i=4,s=8){let r=new Sr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Za=class n extends Dt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ct(a,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ri=class n extends Dt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],y=0,_=[],g=i/2,m=0;b(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function b(){let T=new I,P=new I,A=0,R=(t-e)/i;for(let z=0;z<=r;z++){let M=[],E=z/r,N=E*(t-e)+e;for(let X=0;X<=s;X++){let re=X/s,U=re*l+o,F=Math.sin(U),G=Math.cos(U);P.x=N*F,P.y=-E*i+g,P.z=N*G,d.push(P.x,P.y,P.z),T.set(F,R,G).normalize(),u.push(T.x,T.y,T.z),f.push(re,1-E),M.push(y++)}_.push(M)}for(let z=0;z<s;z++)for(let M=0;M<r;M++){let E=_[M][z],N=_[M+1][z],X=_[M+1][z+1],re=_[M][z+1];h.push(E,N,re),h.push(N,X,re),A+=6}c.addGroup(m,A,0),m+=A}function v(T){let P=y,A=new le,R=new I,z=0,M=T===!0?e:t,E=T===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,g*E,0),u.push(0,E,0),f.push(.5,.5),y++;let N=y;for(let X=0;X<=s;X++){let U=X/s*l+o,F=Math.cos(U),G=Math.sin(U);R.x=M*G,R.y=g*E,R.z=M*F,d.push(R.x,R.y,R.z),u.push(0,E,0),A.x=F*.5+.5,A.y=G*.5*E+.5,f.push(A.x,A.y),y++}for(let X=0;X<s;X++){let re=P+X,U=N+X;T===!0?h.push(U,U+1,re):h.push(U+1,U,re),z+=3}c.addGroup(m,z,T===!0?1:2),m+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ja=class n extends ri{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var wr=class extends Sr{constructor(e){super(e),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Sr().fromJSON(s))}return this}},ky={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=sd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(i&&(r=Hy(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let y=t;y<s;y+=t)d=n[y],u=n[y+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Er(r,a,t,o,l,f,0),a}};function sd(n,e,t,i,s){let r,a;if(s===jy(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Ph(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Ph(r,n[r],n[r+1],a);return a&&oo(a,a.next)&&(Ar(a),a=a.next),a}function Xi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(oo(t,t.next)||Et(t.prev,t,t.next)===0)){if(Ar(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Er(n,e,t,i,s,r,a){if(!n)return;!a&&r&&qy(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?Fy(n,i,s,r):Oy(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Ar(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=By(Xi(n),e,t),Er(n,e,t,i,s,r,2)):a===2&&zy(n,e,t,i,s,r):Er(Xi(n),e,t,i,s,r,1);break}}}function Oy(n){let e=n.prev,t=n,i=n.next;if(Et(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,y=i.next;for(;y!==e;){if(y.x>=h&&y.x<=u&&y.y>=d&&y.y<=f&&Ms(s,o,r,l,a,c,y.x,y.y)&&Et(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Fy(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,y=h<d?h<u?h:u:d<u?d:u,_=o>l?o>c?o:c:l>c?l:c,g=h>d?h>u?h:u:d>u?d:u,m=tc(f,y,e,t,i),b=tc(_,g,e,t,i),v=n.prevZ,T=n.nextZ;for(;v&&v.z>=m&&T&&T.z<=b;){if(v.x>=f&&v.x<=_&&v.y>=y&&v.y<=g&&v!==s&&v!==a&&Ms(o,h,l,d,c,u,v.x,v.y)&&Et(v.prev,v,v.next)>=0||(v=v.prevZ,T.x>=f&&T.x<=_&&T.y>=y&&T.y<=g&&T!==s&&T!==a&&Ms(o,h,l,d,c,u,T.x,T.y)&&Et(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=_&&v.y>=y&&v.y<=g&&v!==s&&v!==a&&Ms(o,h,l,d,c,u,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;T&&T.z<=b;){if(T.x>=f&&T.x<=_&&T.y>=y&&T.y<=g&&T!==s&&T!==a&&Ms(o,h,l,d,c,u,T.x,T.y)&&Et(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function By(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!oo(s,r)&&rd(s,i,i.next,r)&&Tr(s,r)&&Tr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Ar(i),Ar(i.next),i=n=r),i=i.next}while(i!==n);return Xi(i)}function zy(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Zy(a,o)){let l=ad(a,o);a=Xi(a,a.next),l=Xi(l,l.next),Er(a,e,t,i,s,r,0),Er(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Hy(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=sd(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push($y(c));for(s.sort(Vy),r=0;r<s.length;r++)t=Gy(s[r],t);return t}function Vy(n,e){return n.x-e.x}function Gy(n,e){let t=Wy(n,e);if(!t)return e;let i=ad(t,n);return Xi(i,i.next),Xi(t,t.next)}function Wy(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&Ms(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),Tr(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&Xy(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function Xy(n,e){return Et(n.prev,n,e.prev)<0&&Et(e.next,n,n.next)<0}function qy(n,e,t,i){let s=n;do s.z===0&&(s.z=tc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Yy(s)}function Yy(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function tc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function $y(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ms(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Zy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Jy(n,e)&&(Tr(n,e)&&Tr(e,n)&&Ky(n,e)&&(Et(n.prev,n,e.prev)||Et(n,e.prev,e))||oo(n,e)&&Et(n.prev,n,n.next)>0&&Et(e.prev,e,e.next)>0)}function Et(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function oo(n,e){return n.x===e.x&&n.y===e.y}function rd(n,e,t,i){let s=Ma(Et(n,e,t)),r=Ma(Et(n,e,i)),a=Ma(Et(t,i,n)),o=Ma(Et(t,i,e));return!!(s!==r&&a!==o||s===0&&ba(n,t,e)||r===0&&ba(n,i,e)||a===0&&ba(t,n,i)||o===0&&ba(t,e,i))}function ba(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ma(n){return n>0?1:n<0?-1:0}function Jy(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&rd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Tr(n,e){return Et(n.prev,n,n.next)<0?Et(n,e,n.next)>=0&&Et(n,n.prev,e)>=0:Et(n,e,n.prev)<0||Et(n,n.next,e)<0}function Ky(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ad(n,e){let t=new nc(n.i,n.x,n.y),i=new nc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ph(n,e,t,i){let s=new nc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ar(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function nc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function jy(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var mr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Ch(e),Ih(i,e);let a=e.length;t.forEach(Ch);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ih(i,t[l]);let o=ky.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ch(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ih(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ka=class n extends Dt{constructor(e=new wr([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,y=t.bevelSize!==void 0?t.bevelSize:f-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Qy,v,T=!1,P,A,R,z;m&&(v=m.getSpacedPoints(h),T=!0,u=!1,P=m.computeFrenetFrames(h,!1),A=new I,R=new I,z=new I),u||(g=0,f=0,y=0,_=0);let M=o.extractPoints(c),E=M.shape,N=M.holes;if(!mr.isClockWise(E)){E=E.reverse();for(let C=0,he=N.length;C<he;C++){let $=N[C];mr.isClockWise($)&&(N[C]=$.reverse())}}let re=mr.triangulateShape(E,N),U=E;for(let C=0,he=N.length;C<he;C++){let $=N[C];E=E.concat($)}function F(C,he,$){return he||console.error("THREE.ExtrudeGeometry: vec does not exist"),C.clone().addScaledVector(he,$)}let G=E.length,J=re.length;function Z(C,he,$){let oe,Y,Ie,ve=C.x-he.x,S=C.y-he.y,x=$.x-C.x,O=$.y-C.y,se=ve*ve+S*S,ee=ve*O-S*x;if(Math.abs(ee)>Number.EPSILON){let j=Math.sqrt(se),Ae=Math.sqrt(x*x+O*O),pe=he.x-S/j,Me=he.y+ve/j,De=$.x-O/Ae,qe=$.y+x/Ae,te=((De-pe)*O-(qe-Me)*x)/(ve*O-S*x);oe=pe+ve*te-C.x,Y=Me+S*te-C.y;let ot=oe*oe+Y*Y;if(ot<=2)return new le(oe,Y);Ie=Math.sqrt(ot/2)}else{let j=!1;ve>Number.EPSILON?x>Number.EPSILON&&(j=!0):ve<-Number.EPSILON?x<-Number.EPSILON&&(j=!0):Math.sign(S)===Math.sign(O)&&(j=!0),j?(oe=-S,Y=ve,Ie=Math.sqrt(se)):(oe=ve,Y=S,Ie=Math.sqrt(se/2))}return new le(oe/Ie,Y/Ie)}let q=[];for(let C=0,he=U.length,$=he-1,oe=C+1;C<he;C++,$++,oe++)$===he&&($=0),oe===he&&(oe=0),q[C]=Z(U[C],U[$],U[oe]);let ne=[],ie,ye=q.concat();for(let C=0,he=N.length;C<he;C++){let $=N[C];ie=[];for(let oe=0,Y=$.length,Ie=Y-1,ve=oe+1;oe<Y;oe++,Ie++,ve++)Ie===Y&&(Ie=0),ve===Y&&(ve=0),ie[oe]=Z($[oe],$[Ie],$[ve]);ne.push(ie),ye=ye.concat(ie)}for(let C=0;C<g;C++){let he=C/g,$=f*Math.cos(he*Math.PI/2),oe=y*Math.sin(he*Math.PI/2)+_;for(let Y=0,Ie=U.length;Y<Ie;Y++){let ve=F(U[Y],q[Y],oe);be(ve.x,ve.y,-$)}for(let Y=0,Ie=N.length;Y<Ie;Y++){let ve=N[Y];ie=ne[Y];for(let S=0,x=ve.length;S<x;S++){let O=F(ve[S],ie[S],oe);be(O.x,O.y,-$)}}}let W=y+_;for(let C=0;C<G;C++){let he=u?F(E[C],ye[C],W):E[C];T?(R.copy(P.normals[0]).multiplyScalar(he.x),A.copy(P.binormals[0]).multiplyScalar(he.y),z.copy(v[0]).add(R).add(A),be(z.x,z.y,z.z)):be(he.x,he.y,0)}for(let C=1;C<=h;C++)for(let he=0;he<G;he++){let $=u?F(E[he],ye[he],W):E[he];T?(R.copy(P.normals[C]).multiplyScalar($.x),A.copy(P.binormals[C]).multiplyScalar($.y),z.copy(v[C]).add(R).add(A),be(z.x,z.y,z.z)):be($.x,$.y,d/h*C)}for(let C=g-1;C>=0;C--){let he=C/g,$=f*Math.cos(he*Math.PI/2),oe=y*Math.sin(he*Math.PI/2)+_;for(let Y=0,Ie=U.length;Y<Ie;Y++){let ve=F(U[Y],q[Y],oe);be(ve.x,ve.y,d+$)}for(let Y=0,Ie=N.length;Y<Ie;Y++){let ve=N[Y];ie=ne[Y];for(let S=0,x=ve.length;S<x;S++){let O=F(ve[S],ie[S],oe);T?be(O.x,O.y+v[h-1].y,v[h-1].x+$):be(O.x,O.y,d+$)}}}Q(),_e();function Q(){let C=s.length/3;if(u){let he=0,$=G*he;for(let oe=0;oe<J;oe++){let Y=re[oe];Oe(Y[2]+$,Y[1]+$,Y[0]+$)}he=h+g*2,$=G*he;for(let oe=0;oe<J;oe++){let Y=re[oe];Oe(Y[0]+$,Y[1]+$,Y[2]+$)}}else{for(let he=0;he<J;he++){let $=re[he];Oe($[2],$[1],$[0])}for(let he=0;he<J;he++){let $=re[he];Oe($[0]+G*h,$[1]+G*h,$[2]+G*h)}}i.addGroup(C,s.length/3-C,0)}function _e(){let C=s.length/3,he=0;Re(U,he),he+=U.length;for(let $=0,oe=N.length;$<oe;$++){let Y=N[$];Re(Y,he),he+=Y.length}i.addGroup(C,s.length/3-C,1)}function Re(C,he){let $=C.length;for(;--$>=0;){let oe=$,Y=$-1;Y<0&&(Y=C.length-1);for(let Ie=0,ve=h+g*2;Ie<ve;Ie++){let S=G*Ie,x=G*(Ie+1),O=he+oe+S,se=he+Y+S,ee=he+Y+x,j=he+oe+x;We(O,se,ee,j)}}}function be(C,he,$){l.push(C),l.push(he),l.push($)}function Oe(C,he,$){Pe(C),Pe(he),Pe($);let oe=s.length/3,Y=b.generateTopUV(i,s,oe-3,oe-2,oe-1);Ve(Y[0]),Ve(Y[1]),Ve(Y[2])}function We(C,he,$,oe){Pe(C),Pe(he),Pe(oe),Pe(he),Pe($),Pe(oe);let Y=s.length/3,Ie=b.generateSideWallUV(i,s,Y-6,Y-3,Y-2,Y-1);Ve(Ie[0]),Ve(Ie[1]),Ve(Ie[3]),Ve(Ie[1]),Ve(Ie[2]),Ve(Ie[3])}function Pe(C){s.push(l[C*3+0]),s.push(l[C*3+1]),s.push(l[C*3+2])}function Ve(C){r.push(C.x),r.push(C.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return e_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ql[s.type]().fromJSON(s)),new n(i,e.options)}},Qy={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],y=e[s*3+2],_=e[r*3],g=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-d),new le(u,1-y),new le(_,1-m)]:[new le(o,1-l),new le(h,1-d),new le(f,1-y),new le(g,1-m)]}};function e_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ja=class n extends Dt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new I,y=new le;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),y.x=(f.x/t+1)/2,y.y=(f.y/t+1)/2,h.push(y.x,y.y)}d+=u}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let b=m+g,v=b,T=b+i+1,P=b+i+2,A=b+1;o.push(v,T,A),o.push(T,P,A)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Qa=class n extends Dt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,f=[],y=[],_=[],g=[];for(let m=0;m<=i;m++){let b=[],v=m/i,T=0;m===0&&a===0?T=.5/t:m===i&&l===Math.PI&&(T=-.5/t);for(let P=0;P<=t;P++){let A=P/t;d.x=-e*Math.cos(s+A*r)*Math.sin(a+v*o),d.y=e*Math.cos(a+v*o),d.z=e*Math.sin(s+A*r)*Math.sin(a+v*o),y.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),g.push(A+T,1-v),b.push(c++)}h.push(b)}for(let m=0;m<i;m++)for(let b=0;b<t;b++){let v=h[m][b+1],T=h[m][b],P=h[m+1][b],A=h[m+1][b+1];(m!==0||a>0)&&f.push(v,T,A),(m!==i-1||l<Math.PI)&&f.push(T,P,A)}this.setIndex(f),this.setAttribute("position",new ct(y,3)),this.setAttribute("normal",new ct(_,3)),this.setAttribute("uv",new ct(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Os=class n extends Dt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=i;f++)for(let y=0;y<=s;y++){let _=y/s*r,g=f/i*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(_),d.y=(e+t*Math.cos(g))*Math.sin(_),d.z=t*Math.sin(g),o.push(d.x,d.y,d.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(y/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let y=1;y<=s;y++){let _=(s+1)*f+y-1,g=(s+1)*(f-1)+y-1,m=(s+1)*(f-1)+y,b=(s+1)*f+y;a.push(_,g,b),a.push(g,m,b)}this.setIndex(a),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ut=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yh,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Sa(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function t_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ic=class extends Fs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:k0,endingEnd:k0}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case O0:r=e,o=2*t-i;break;case F0:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case O0:a=e,l=2*i-t;break;case F0:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,y=(i-t)/(s-t),_=y*y,g=_*y,m=-u*g+2*u*_-u*y,b=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*y+1,v=(-1-f)*g+(1.5+f)*_+.5*y,T=f*g-f*_;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+b*a[c+P]+v*a[l+P]+T*a[d+P];return r}},sc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},rc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Un=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sa(t,this.TimeBufferType),this.values=Sa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Sa(e.times,Array),values:Sa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ic(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ea:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case Ko:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&t_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ko,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let y=0;y!==i;++y){let _=t[d+y];if(_!==t[u+y]||_!==t[f+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=Ta;var qi=class extends Un{};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Ea;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends Un{};ac.prototype.ValueTypeName="color";var oc=class extends Un{};oc.prototype.ValueTypeName="number";var lc=class extends Fs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)qt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rr=class extends Un{InterpolantFactoryMethodLinear(e){return new lc(this.times,this.values,this.getValueSize(),e)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.DefaultInterpolation=Ta;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends Un{};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Ea;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var cc=class extends Un{};cc.prototype.ValueTypeName="vector";var hc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],y=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null}}},n_=new hc,dc=class{constructor(e){this.manager=e!==void 0?e:n_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pr=class extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},eo=class extends Pr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Sl=new Mt,Lh=new I,Dh=new I,to=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xr,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Lh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Lh),Dh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Dh),t.updateMatrixWorld(),Sl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Sl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Uh=new Mt,lr=new I,wl=new I,uc=class extends to{constructor(){super(new Xt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new bt(2,1,1,1),new bt(0,1,1,1),new bt(3,1,1,1),new bt(1,1,1,1),new bt(3,0,1,1),new bt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),lr.setFromMatrixPosition(e.matrixWorld),i.position.copy(lr),wl.copy(i.position),wl.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(wl),i.updateMatrixWorld(),s.makeTranslation(-lr.x,-lr.y,-lr.z),Uh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh)}},Bs=class extends Pr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},fc=class extends to{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Pr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new fc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var no=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Nh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Nh(){return(typeof performance>"u"?Date:performance).now()}var Mc="\\[\\]\\.:\\/",i_=new RegExp("["+Mc+"]","g"),Sc="[^"+Mc+"]",s_="[^"+Mc.replace("\\.","")+"]",r_=/((?:WC+[\/:])*)/.source.replace("WC",Sc),a_=/(WCOD+)?/.source.replace("WCOD",s_),o_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),l_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),c_=new RegExp("^"+r_+a_+o_+l_+"$"),h_=["material","materials","bones","map"],pc=class{constructor(e,t,i){let s=i||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},vt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i_,"")}static parseTrackName(e){let t=c_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);h_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vt.Composite=pc;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mc);var lo=class extends Ds{constructor(e=null){super();let t=new Dn;t.deleteAttribute("uv");let i=new Ut({side:jt}),s=new Ut,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new Bs(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new st(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new st(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new st(t,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new st(t,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let d=new st(t,s);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let u=new st(t,s);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new st(t,s);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let y=new st(t,Vs(50));y.position.set(-16.116,14.37,8.208),y.scale.set(.1,2.428,2.739),this.add(y);let _=new st(t,Vs(50));_.position.set(-16.109,18.021,-8.207),_.scale.set(.1,2.425,2.751),this.add(_);let g=new st(t,Vs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let m=new st(t,Vs(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let b=new st(t,Vs(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,.1),this.add(b);let v=new st(t,Vs(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Vs(n){let e=new kt;return e.color.setScalar(n),e}var Cr=new I;function Sn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Cr.copy(e),Cr[i]=0,Cr.normalize();let c=.5*a/(a+o),h=1-Cr.angleTo(n)/l;return Math.sign(Cr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var co=class extends Dn{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,y=new I,_=.5/s;for(let g=0,m=0;g<h.length;g+=3,m+=2)switch(o.fromArray(h,g),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[g+0]=c.x*Math.sign(o.x)+l.x*r,h[g+1]=c.y*Math.sign(o.y)+l.y*r,h[g+2]=c.z*Math.sign(o.z)+l.z*r,d[g+0]=l.x,d[g+1]=l.y,d[g+2]=l.z,Math.floor(g/f)){case 0:y.set(1,0,0),u[m+0]=Sn(y,l,"z","y",r,i),u[m+1]=1-Sn(y,l,"y","z",r,t);break;case 1:y.set(-1,0,0),u[m+0]=1-Sn(y,l,"z","y",r,i),u[m+1]=1-Sn(y,l,"y","z",r,t);break;case 2:y.set(0,1,0),u[m+0]=1-Sn(y,l,"x","z",r,e),u[m+1]=Sn(y,l,"z","x",r,i);break;case 3:y.set(0,-1,0),u[m+0]=1-Sn(y,l,"x","z",r,e),u[m+1]=1-Sn(y,l,"z","x",r,i);break;case 4:y.set(0,0,1),u[m+0]=1-Sn(y,l,"x","y",r,e),u[m+1]=1-Sn(y,l,"y","x",r,t);break;case 5:y.set(0,0,-1),u[m+0]=Sn(y,l,"x","y",r,e),u[m+1]=1-Sn(y,l,"y","x",r,t);break}}};function ld(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Dt,c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let y=0;y<f.count;++y)d.push(f.getX(y)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=od(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let y=od(f);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(y)}}return l}function od(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<n.length;++c)a.set(n[c].array,o),o+=n[c].array.length;let l=new Lt(a,t,i);return s!==void 0&&(l.gpuType=s),l}var cd=new Map;function Nn(n,e){let t=cd.get(n);return t||(t=e(),cd.set(n,t)),t}function kn(n,e){let t=new st(n,e);return t.castShadow=!1,t.receiveShadow=!1,t}function dd(n,e=0,t=0,i=0,s=0,r=0,a=0,o){return n.position.set(e,t,i),n.rotation.set(s,r,a),o!==void 0&&(Array.isArray(o)?n.scale.set(o[0],o[1],o[2]):n.scale.setScalar(o)),n}function Se(n,e=0,t=0,i=0,s=0,r=0,a=0){let o=new vn;return dd(o,e,t,i,s,r,a),n&&n.add(o),o}function L(n,e,t,i,s){return i=Math.min(i,n/2-.001,e/2-.001,t/2-.001),kn(Nn(`rb${n},${e},${t},${i}`,()=>new co(n,e,t,2,i)),s)}function Gn(n,e,t,i){return kn(Nn(`b${n},${e},${t}`,()=>new Dn(n,e,t)),i)}function On(n,e,t){return kn(Nn(`c${n},${e}`,()=>new $a(n,e,4,12)),t)}function Ee(n,e,t=20,i=14,s=0,r=Math.PI*2,a=0,o=Math.PI){return kn(Nn(`s${n},${t},${i},${s},${r},${a},${o}`,()=>new Qa(n,t,i,s,r,a,o)),e)}function ce(n,e,t,i,s=16,r=!1,a=0,o=Math.PI*2){return kn(Nn(`y${n},${e},${t},${s},${r},${a},${o}`,()=>new ri(n,e,t,s,1,r,a,o)),i)}function $e(n,e,t,i=10){return kn(Nn(`k${n},${e},${i}`,()=>new Ja(n,e,i)),t)}function ze(n,e,t,i=Math.PI*2,s=8,r=24){return kn(Nn(`t${n},${e},${i}`,()=>new Os(n,e,s,r,i)),t)}function ae(n,e,t,i=.008,s=!1){let r=`e${n.join("|")},${e},${i},${s}`;return kn(Nn(r,()=>{let a=new wr;if(s){a.moveTo(n[0][0],n[0][1]);for(let l=1;l<n.length;l+=2){let c=n[l],h=n[l+1]||n[0];a.quadraticCurveTo(c[0],c[1],h[0],h[1])}}else n.forEach(([l,c],h)=>h?a.lineTo(l,c):a.moveTo(l,c));a.closePath();let o=new Ka(a,{depth:Math.max(.001,e-i*2),bevelEnabled:i>0,bevelThickness:i,bevelSize:i,bevelSegments:1,curveSegments:8});return o.translate(0,0,-(e-i*2)/2),o.computeVertexNormals(),o}),t)}function Gs(n,e,t){return kn(Nn(`p${n},${e}`,()=>new bi(n,e)),t)}function p(n,e,t,i,s,r,a,o,l){return dd(e,t,i,s,r,a,o,l),n.add(e),e}function at(n,e,t=18,i=0,s=Math.PI*2){let r=`L${n.join("|")},${t},${i},${s}`;return kn(Nn(r,()=>{let a=n.slice();return a[0][0]>0&&a.unshift([0,a[0][1]]),a[a.length-1][0]>0&&a.push([0,a[a.length-1][1]]),new ks(a.map(([o,l])=>new le(o,l)),t,i,s)}),e)}function fe(n,e,t,i,s,r=20){let a=`S${n.join("|")},${e},${t},${i},${r}`;return kn(Nn(a,()=>{let o=n.length,[l,c]=n[0],[h,d]=n[o-1],u=[[Math.max(0,l-e),c],[l-e*.25,c],[l,c+e*.6]];for(let y=1;y<o-1;y++)u.push(n[y]);u.push([h,d-e*.6],[Math.max(0,h-e*.25),d],[Math.max(0,h-e),d-(h<e*2?e:0)]);for(let y=o-2;y>=1;y--)u.push([Math.max(0,n[y][0]-e),n[y][1]-(n[y][0]<e*2?e*.7:0)]);u.push(u[0].slice());let f=new ks(u.map(([y,_])=>new le(y,_)),Math.max(3,Math.round(r*i/(Math.PI*2))+2),t,i);return f.computeVertexNormals(),f}),s)}function Gt(n,e,t,i=.006){for(let[s,r,a,o=Math.PI/2,l=0,c=0]of t)p(n,ce(i,i,.006,e,6),s,r,a,o,l,c)}function Ws(n){for(;n.children.length;){let e=n.children[0];e.geometry&&e.geometry.userData.baked&&e.geometry.dispose(),n.remove(e)}}var hd=new Mt,Ec=new Mt;function Mi(n,e=!0){n.updateMatrixWorld(!0),hd.copy(n.matrixWorld).invert();let t=new Map,i=[],s=r=>{for(let a of r.children)if(a.isMesh&&!a.userData.keep){i.push(a),Ec.multiplyMatrices(hd,a.matrixWorld);let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let l of Object.keys(o.attributes))["position","normal","uv"].includes(l)||o.deleteAttribute(l);if(o.attributes.uv||o.setAttribute("uv",new Lt(new Float32Array(o.attributes.position.count*2),2)),o.clearGroups(),o.applyMatrix4(Ec),Ec.determinant()<0)for(let l of["position","normal","uv"]){let c=o.attributes[l],h=c.itemSize,d=c.array;for(let u=0;u<c.count;u+=3)for(let f=0;f<h;f++){let y=d[(u+1)*h+f];d[(u+1)*h+f]=d[(u+2)*h+f],d[(u+2)*h+f]=y}}t.has(a.material)||t.set(a.material,[]),t.get(a.material).push(o)}else e&&a.isGroup&&!a.userData.keep&&(s(a),i.push(a))};s(n);for(let r of i)r.parent&&r.parent.remove(r);for(let[r,a]of t){let o=ld(a,!1);if(a.forEach(c=>c.dispose()),!o)continue;o.userData.baked=!0;let l=new st(o,r);n.add(l)}return n}function Xs(n,e,t=1){let i=document.createElement("canvas");i.width=i.height=n,e(i.getContext("2d"),n);let s=new bn(i);return s.wrapS=s.wrapT=gr,s.repeat.set(t,t),s.anisotropy=2,s}function d_(){return Xs(128,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<e;t+=8)n.fillStyle="#b0b0b0",n.fillRect(0,t,e,3),n.fillStyle="#505050",n.fillRect(0,t+4,e,2);for(let t=0;t<400;t++)n.fillStyle=`rgba(${Math.random()>.5?255:0},0,0,0.06)`,n.fillRect(Math.random()*e,Math.random()*e,2,2)},6)}function u_(){return Xs(128,(n,e)=>{n.fillStyle="#707070",n.fillRect(0,0,e,e);for(let t=0;t<e+8;t+=8)for(let i=0;i<e+8;i+=8){let s=t/8%2?4:0,r=n.createRadialGradient(i+s,t,0,i+s,t,6);r.addColorStop(0,"#c8c8c8"),r.addColorStop(1,"#404040"),n.fillStyle=r,n.beginPath(),n.arc(i+s,t,5,0,Math.PI*2),n.fill()}},4)}function f_(){return Xs(256,(n,e)=>{n.fillStyle="#7a7a7a",n.fillRect(0,0,e,e);for(let t=0;t<900;t++){let i=90+Math.random()*120|0;n.fillStyle=`rgba(${i},${i},${i},0.35)`;let s=Math.random()*10+1;n.fillRect(Math.random()*e,Math.random()*e,s,Math.random()*2+.5)}},2)}function p_(){return Xs(64,(n,e)=>{for(let t=0;t<e;t+=8)for(let i=0;i<e;i+=8){let r=(i+t)/8%2?n.createLinearGradient(i,t,i+8,t):n.createLinearGradient(i,t,i,t+8);r.addColorStop(0,"#9a9a9a"),r.addColorStop(.5,"#ffffff"),r.addColorStop(1,"#8a8a8a"),n.fillStyle=r,n.fillRect(i,t,8,8)}},10)}function ud(){let n=f_(),e=p_(),t={primary:new Ut({color:6187854,side:wt,metalness:.35,roughness:.55,roughnessMap:n}),secondary:new Ut({color:6187854,side:wt,metalness:.35,roughness:.55,roughnessMap:n}),suit:new Ut({color:2369322,side:wt,metalness:.1,roughness:.85,bumpMap:d_(),bumpScale:.6}),metal:new Ut({color:6120040,side:wt,metalness:.85,roughness:.32}),dark:new Ut({color:1382170,side:wt,metalness:.3,roughness:.6}),visor:new Ut({color:14722106,side:wt,metalness:1,roughness:.06,envMapIntensity:2.2,emissive:0}),glow:new kt({color:5228799,toneMapped:!1}),padGlow:new kt({color:6284287,toneMapped:!1,transparent:!0,opacity:.85}),skin:new Ut({color:4934214,side:wt,metalness:.05,roughness:.75,bumpMap:u_(),bumpScale:.8}),eye:new kt({color:16757575,toneMapped:!1}),mouth:new Ut({color:2757654,roughness:.5}),mouth2:new Ut({color:9054778,roughness:.35}),tooth:new Ut({color:13616814,roughness:.4}),emblem:new Ut({transparent:!0,metalness:.2,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4}),accentWhite:new Ut({color:15000796,roughness:.5}),accentBlue:new kt({color:5622015,toneMapped:!1}),blade:new Ut({color:12568268,metalness:1,roughness:.15})};return t._carbon=e,t._wear=n,t}var Tc={};function fd(n){let e=n;return()=>(e=e*16807%2147483647,e/2147483647)}var je=n=>`rgb(${n},${n},${n})`,m_={brushed(n,e,t){n.fillStyle=je(225),n.fillRect(0,0,e,e);for(let i=0;i<500;i++)n.fillStyle=je(180+t()*75|0),n.fillRect(0,t()*e,e,1)},tiles(n,e){n.fillStyle=je(245),n.fillRect(0,0,e,e),n.fillStyle=je(120);for(let t=0;t<e;t+=32)n.fillRect(t,0,2,e),n.fillRect(0,t,e,2)},scratches(n,e,t){n.fillStyle=je(220),n.fillRect(0,0,e,e);for(let i=0;i<160;i++){n.strokeStyle=t()>.5?je(255):je(110),n.lineWidth=t()*1.5+.5,n.beginPath();let s=t()*e,r=t()*e;n.moveTo(s,r),n.lineTo(s+(t()-.5)*60,r+(t()-.5)*60),n.stroke()}for(let i=0;i<20;i++)n.fillStyle="rgba(40,30,20,0.35)",n.beginPath(),n.arc(t()*e,t()*e,t()*14+3,0,7),n.fill()},rust(n,e,t){n.fillStyle=je(210),n.fillRect(0,0,e,e);for(let i=0;i<90;i++){let s=["rgba(140,70,30,0.5)","rgba(90,45,20,0.5)","rgba(170,95,45,0.4)"][i%3];n.fillStyle=s,n.beginPath(),n.arc(t()*e,t()*e,t()*22+4,0,7),n.fill()}},camo(n,e,t){Ac(n,e,t,[je(255),je(170),je(95),je(60)],26)},camo2(n,e,t){Ac(n,e,t,["rgb(255,250,235)","rgb(225,205,170)","rgb(190,165,125)"],30)},arctic(n,e,t){Ac(n,e,t,[je(255),je(225),je(175)],22)},urban(n,e,t){n.fillStyle=je(230),n.fillRect(0,0,e,e);for(let i=0;i<70;i++)n.fillStyle=[je(150),je(90),je(255)][i%3],n.fillRect(t()*e,t()*e,t()*50+10,t()*30+8)},digital(n,e,t){let i=[je(255),je(185),je(120),je(70)];for(let s=0;s<e;s+=8)for(let r=0;r<e;r+=8)n.fillStyle=i[Math.min(3,Math.sin(r*.05)+Math.cos(s*.07)+t()*1.6+2|0)],n.fillRect(r,s,8,8)},tiger(n,e,t){n.fillStyle=je(240),n.fillRect(0,0,e,e),n.fillStyle=je(55);for(let i=0;i<18;i++){let s=t()*e;n.beginPath(),n.moveTo(0,s);for(let r=0;r<=e;r+=16)n.lineTo(r,s+Math.sin(r*.05+i)*10+(t()-.5)*6);for(let r=e;r>=0;r-=16)n.lineTo(r,s+6+Math.sin(r*.05+i)*6);n.fill()}},hex(n,e){n.fillStyle=je(235),n.fillRect(0,0,e,e),n.strokeStyle=je(110),n.lineWidth=2;let t=14;for(let i=0;i<e+t;i+=t*1.5)for(let s=0;s<e+t;s+=t*1.732){let r=s+(i/(t*1.5)%2?t*.866:0);n.beginPath();for(let a=0;a<6;a++){let o=Math.PI/6+a*Math.PI/3;n.lineTo(r+Math.cos(o)*t,i+Math.sin(o)*t)}n.closePath(),n.stroke()}},hazard(n,e){n.fillStyle=je(255),n.fillRect(0,0,e,e),n.fillStyle=je(40);for(let t=-e;t<e*2;t+=48)n.beginPath(),n.moveTo(t,0),n.lineTo(t+24,0),n.lineTo(t+24-e,e),n.lineTo(t-e,e),n.fill()},circuit(n,e,t){n.fillStyle=je(150),n.fillRect(0,0,e,e),n.strokeStyle=je(255),n.fillStyle=je(255),n.lineWidth=2;for(let i=0;i<40;i++){let s=(t()*16|0)*16,r=(t()*16|0)*16;n.beginPath(),n.moveTo(s,r);for(let a=0;a<4;a++)t()>.5?s+=(t()>.5?1:-1)*32:r+=(t()>.5?1:-1)*32,n.lineTo(s,r);n.stroke(),n.beginPath(),n.arc(s,r,3,0,7),n.fill()}},scales(n,e){n.fillStyle=je(120),n.fillRect(0,0,e,e);for(let t=-16;t<e+16;t+=14)for(let i=-16;i<e+16;i+=20){let s=i+(t/14%2?10:0),r=n.createRadialGradient(s,t-4,2,s,t,14);r.addColorStop(0,je(255)),r.addColorStop(1,je(140)),n.fillStyle=r,n.beginPath(),n.arc(s,t,12,0,Math.PI),n.fill()}},damascus(n,e){let t=n.createImageData(e,e);for(let i=0;i<e;i++)for(let s=0;s<e;s++){let a=170+Math.sin((s+Math.sin(i*.06)*30+Math.sin(s*.03)*20)*.25)*80,o=(i*e+s)*4;t.data[o]=t.data[o+1]=t.data[o+2]=a,t.data[o+3]=255}n.putImageData(t,0,0)},hammered(n,e,t){n.fillStyle=je(210),n.fillRect(0,0,e,e);for(let i=0;i<160;i++){let s=t()*e,r=t()*e,a=t()*10+6,o=n.createRadialGradient(s-a*.3,r-a*.3,1,s,r,a);o.addColorStop(0,je(255)),o.addColorStop(1,"rgba(120,120,120,0)"),n.fillStyle=o,n.beginPath(),n.arc(s,r,a,0,7),n.fill()}},cracks(n,e,t){n.fillStyle=je(90),n.fillRect(0,0,e,e),n.strokeStyle=je(30),n.lineWidth=2;for(let i=0;i<30;i++){let s=t()*e,r=t()*e;n.beginPath(),n.moveTo(s,r);for(let a=0;a<6;a++)s+=(t()-.5)*40,r+=(t()-.5)*40,n.lineTo(s,r);n.stroke()}}};function Ac(n,e,t,i,s){n.fillStyle=i[0],n.fillRect(0,0,e,e);for(let r=1;r<i.length;r++)for(let a=0;a<26;a++){n.fillStyle=i[r];let o=t()*e,l=t()*e;for(let c=0;c<4;c++)n.beginPath(),n.ellipse(o+(t()-.5)*s,l+(t()-.5)*s,t()*s+6,t()*s*.6+5,t()*3,0,7),n.fill()}}function g_(n){if(Tc[n])return Tc[n];let e=Xs(256,(t,i)=>m_[n](t,i,fd(n.length*7919+13)),2);return e.colorSpace=xt,Tc[n]=e}var ho;function y_(){return ho||(ho=Xs(256,(n,e)=>{let t=fd(99);n.fillStyle="#000",n.fillRect(0,0,e,e),n.strokeStyle="#fff",n.lineWidth=2;for(let i=0;i<30;i++){let s=t()*e,r=t()*e;n.beginPath(),n.moveTo(s,r);for(let a=0;a<6;a++)s+=(t()-.5)*40,r+=(t()-.5)*40,n.lineTo(s,r);n.stroke()}},2),ho)}function pd(n,e){for(let t of["primary","secondary"]){let i=n[t];i.metalness=e.metal,i.roughness=e.rough,i.map=e.carbon?n._carbon:e.pattern?g_(e.pattern):null,i.roughnessMap=e.rough<.3||e.pattern?null:n._wear,i.envMapIntensity=e.id==="chrome"?1.6:1,e.pattern==="cracks"?(i.emissive.set(16734746),i.emissiveMap=y_(),i.emissiveIntensity=1.4):(i.emissive.set(0),i.emissiveMap=null),i.needsUpdate=!0}}var Ir=Math.PI/180,Lr=[[.112,-.165],[.136,-.115],[.149,-.045],[.153,.025],[.148,.085],[.128,.14],[.088,.178],[.035,.194],[0,.197]],__=1.1;function Fn(n){if(n<=Lr[0][1])return Lr[0][0];for(let e=0;e<Lr.length-1;e++){let[t,i]=Lr[e],[s,r]=Lr[e+1];if(n>=i&&n<=r)return t+(s-t)*((n-i)/(r-i||1))}return 0}function gd(n,e,t,i=6){let s=[];for(let r=0;r<=i;r++){let a=n+(e-n)*r/i;s.push([Math.max(.002,Fn(a)+t),a])}return s}function v_(n,e,t){var o,l;let i=[t.sx||1,t.sy||1,(t.sz||1)*__],s=t.seg||44,r=t.seg?Math.PI/t.seg:0,a={g:n,M:e,o:t,S:i,seg:s,vw:t.vw||58,vt:(o=t.vt)!=null?o:.07,vb:(l=t.vb)!=null?l:-.035,plate(c,h,d,u,f,y,_,g){let m=fe(g||gd(h,d,y),_,(u-f/2)*Ir,f*Ir,c,Math.max(8,Math.round(s*f/360)*1+6));return p(n,m,0,0,-.005,0,0,0,i),m},at(c,h,d=0){let u=Fn(h)+d;return[Math.sin(c*Ir)*u*i[0],h*i[1],Math.cos(c*Ir)*u*i[2]-.005]},put(c,h,d,u,f=0,y=0){let[_,g,m]=a.at(h,d,u);return p(n,c,_,g,m,f,h*Ir,y)}};return a}function x_(n){let{M:e}=n;p(n.g,at(gd(-.16,.19,-.02,10),e.dark,28),0,0,-.005,0,0,0,n.S),p(n.g,ze(.1,.018,e.dark,Math.PI*2,8,24),0,-.165*n.S[1],-.01,Math.PI/2)}var uo={smooth(n){n.plate(n.M.primary,n.vt+.004,.197,0,360,0,.026)},ridge(n){uo.smooth(n),n.plate(n.M.primary,n.vt+.03,.192,0,34,.012,.02),n.plate(n.M.primary,n.vt+.03,.17,180,40,.01,.02)},split(n){uo.smooth(n);for(let e of[1,-1])n.plate(n.M.primary,n.vt+.035,.165,e*52,64,.011,.02);n.plate(n.M.dark,n.vt+.03,.19,0,14,.004,.012)},armored(n){uo.smooth(n),n.plate(n.M.secondary,n.vt+.045,.175,0,200,.013,.022),n.plate(n.M.primary,.13,.192,0,360,.02,.02)}},b_={bigpeak(n){let e=Fn(n.vt);n.plate(n.M.primary,0,0,0,2*n.vw+30,0,.03,[[e+.07,n.vt-.004],[e+.055,n.vt+.016],[Fn(n.vt+.04)+.02,n.vt+.04],[Fn(n.vt+.07)+.01,n.vt+.07]])},flat(n){n.plate(n.M.primary,n.vt-.006,n.vt+.04,0,2*n.vw+26,.014,.03)},heavy(n){n.plate(n.M.primary,n.vt-.012,n.vt+.05,0,2*n.vw+30,.022,.04),n.plate(n.M.dark,n.vt+.05,n.vt+.056,0,2*n.vw+20,.024,.008)},peak(n){let e=Fn(n.vt);n.plate(n.M.primary,0,0,0,2*n.vw+24,0,.026,[[e+.04,n.vt-.008],[e+.03,n.vt+.012],[Fn(n.vt+.03)+.016,n.vt+.03],[Fn(n.vt+.055)+.008,n.vt+.055]])}};function M_(n){let{M:e,vw:t,vt:i,vb:s,o:r}=n,a=t+2,o=152,l=o-a;for(let c of[1,-1]){if(n.plate(e.primary,s-.095,i-.002,c*(a+l/2),l,.01,.03),r.cheek==="layered"&&n.plate(e.secondary,s-.07,i-.02,c*(a+22),40,.024,.02),r.cheek==="vented"||r.cheek==="layered")for(let h=0;h<3;h++)n.put(L(.028,.006,.012,.002,e.dark),c*(a+14),s-.04-h*.014,r.cheek==="layered"?.032:.04);n.plate(e.dark,s-.004,i-.002,c*(t+1),3,0,.012)}n.plate(e.primary,-.12,i-.002,180,360-2*o-4,.012,.03),n.plate(e.secondary,-.175,-.11,180,120,0,.022,[[.125,-.18],[.14,-.14],[Fn(-.11)+.015,-.11]])}var Rc={none(){},round(n){n.plate(n.M.primary,-.17,n.vb-.006,0,2*n.vw+6,.016,.03),n.put(L(.05,.022,.012,.004,n.M.dark),0,n.vb-.04,.03)},square(n){Rc.round(n),n.put(L(.09,.05,.03,.01,n.M.secondary),0,-.13,.03,.2)},pointed(n){let e=t=>Fn(t);n.plate(n.M.primary,0,0,0,2*n.vw-4,0,.03,[[e(-.175)+.01,-.175],[e(-.13)+.05,-.13],[e(-.08)+.03,-.08],[e(n.vb-.006)+.016,n.vb-.006]]);for(let t of[1,-1])n.plate(n.M.secondary,-.16,n.vb-.01,t*(n.vw-4),22,.02,.02)},heavy(n){Rc.round(n),n.plate(n.M.secondary,-.185,-.11,0,2*n.vw+20,.03,.026);for(let e of[1,-1])n.put(ce(.022,.026,.05,n.M.metal,12),e*24,-.12,.05,Math.PI/2)},grille(n){n.plate(n.M.primary,-.17,n.vb-.006,0,2*n.vw+6,.016,.03),n.put(L(.07,.06,.02,.008,n.M.dark),0,-.095,.016,.3);for(let e=0;e<5;e++)n.put(L(.006,.045,.012,.002,n.M.metal),(e-2)*5,-.095,.024,.3)}},wn=7;function S_(n){n.plate(n.M.visor,n.vb-.012,n.vt+.012,0,2*n.vw+8,-.012,.008)}var yd={browV(n,e=.03,t=30){for(let i=0;i<wn;i++)n.plate(n.M.primary,n.vt-e*(1-i/wn),n.vt+.01,0,2*t*(i+1)/wn,.012,.026)},browBridge(n,e=.026,t=9){n.plate(n.M.primary,n.vt-e,n.vt+.01,0,2*t,.012,.026),yd.browV(n,e*.5,t+18)},chinPeak(n,e=.03,t=28){for(let i=0;i<wn;i++)n.plate(n.M.primary,n.vb-.01,n.vb+e*(1-i/wn),0,2*t*(i+1)/wn,.014,.028)},chinStep(n,e=.014,t=40){n.plate(n.M.primary,n.vb-.01,n.vb+e,0,2*t,.014,.028)},cornerLow(n,e=.045,t=26){for(let i of[1,-1])for(let s=0;s<wn;s++){let r=n.vw-t*(1-s/wn);n.plate(n.M.primary,n.vb-.008,n.vb+e*(s+1)/wn,i*(r+(n.vw+3-r)/2),n.vw+3-r,.01,.03)}},cornerHigh(n,e=.035,t=22){for(let i of[1,-1])for(let s=0;s<wn;s++){let r=n.vw-t*(1-s/wn);n.plate(n.M.primary,n.vt-e*(s+1)/wn,n.vt+.008,i*(r+(n.vw+3-r)/2),n.vw+3-r,.012,.026)}},taper(n,e=14){for(let t of[1,-1])n.plate(n.M.secondary,(n.vt+n.vb)/2,n.vt+.006,t*(n.vw-e/2+1),e+2,.016,.022)},hood(n){n.plate(n.M.secondary,n.vt-.012,n.vt+.02,0,2*n.vw+10,.03,.03)}},_d={none(){},pods(n){for(let e of[1,-1]){let t=Se(null);p(t,ce(.04,.045,.024,n.M.secondary,20),0,0,0,Math.PI/2),p(t,ce(.028,.028,.03,n.M.dark,16),0,0,.003,Math.PI/2),p(t,ce(.008,.008,.034,n.M.accentBlue,8),0,.012,.004,Math.PI/2),n.put(t,e*92,-.02,.026)}},box(n){for(let e of[1,-1]){let t=Se(null);p(t,L(.06,.07,.024,.008,n.M.secondary),0,0,0);for(let i=0;i<3;i++)p(t,L(.04,.006,.006,.002,n.M.dark),0,.02-i*.016,.013);n.put(t,e*95,-.03,.028)}},lights(n){_d.box(n);for(let e of[1,-1])for(let t of[.018,-.002])n.put(L(.012,.008,.006,.002,n.M.accentBlue),e*80,-.03+t,.04)}},md={stripe(n){for(let e of[0,180])n.plate(n.M.secondary,n.vt+.035,.196,e,e?34:30,.018,.014)},ribs(n){for(let e of[1,-1])for(let t=0;t<3;t++)n.plate(n.M.primary,n.vt+.05,.17-t*.01,e*(24+t*9),4,.024,.01)},lampbar(n){n.put(L(.05,.009,.01,.003,n.M.accentWhite),0,n.vt+.04,.032,-.3)},topblock(n){p(n.g,L(.07,.045,.17,.012,n.M.dark),0,.2*n.S[1],0),p(n.g,L(.08,.02,.05,.006,n.M.dark),0,.2*n.S[1],.1,.4)},darkcrown(n){n.plate(n.M.dark,.1,.197,0,360,.02,.012);for(let e of[1,-1])n.plate(n.M.primary,n.vt+.03,.16,e*60,40,.024,.016)},sideboxes(n){for(let e of[1,-1])n.put(L(.07,.05,.03,.01,n.M.secondary),e*98,-.05,.035),n.put(L(.05,.04,.03,.01,n.M.secondary),e*118,.03,.03)},bubble(n){let e=n.vb-.1,t=n.vt+.03,i=[];for(let s=0;s<=8;s++){let r=s/8,a=e+(t-e)*r;i.push([Fn(a)+.008+Math.sin(r*Math.PI)*.03,a])}n.plate(n.M.visor,0,0,0,2*n.vw+10,0,.012,i);for(let s of[1,-1])n.plate(n.M.primary,n.vb-.11,n.vt+.03,s*(n.vw+6),8,.024,.02);n.plate(n.M.primary,n.vt+.022,n.vt+.045,0,2*n.vw+20,.024,.02),n.plate(n.M.primary,-.18,n.vb-.1,0,2*n.vw+20,.02,.022)},antenna(n){let[e,t,i]=n.at(120,.05,.03);p(n.g,ce(.004,.003,.22,n.M.metal,5),e,t+.1,i,-.25),p(n.g,ce(.014,.016,.02,n.M.dark,10),e,t,i)},lamp(n){let e=Se(null);p(e,L(.03,.03,.05,.008,n.M.metal),0,0,0),p(e,ce(.011,.011,.006,n.M.accentBlue,10),0,0,.026,Math.PI/2),n.put(e,-70,n.vt+.03,.04)},range(n){let e=Se(null);p(e,L(.028,.04,.08,.01,n.M.metal),0,0,0),p(e,ce(.01,.01,.012,n.M.visor,10),0,0,.042,Math.PI/2),n.put(e,70,.02,.05)},sensor(n){let e=Se(null);p(e,L(.03,.016,.014,.005,n.M.dark),0,0,0),p(e,L(.018,.006,.004,.002,n.M.accentBlue),0,0,.008),n.put(e,0,n.vt+.06,.024,-.5)},rebreather(n){for(let e of[1,-1]){let t=Se(null);p(t,ce(.024,.028,.06,n.M.metal,14),0,0,0,Math.PI/2),p(t,ce(.017,.017,.064,n.M.dark,10),0,0,.003,Math.PI/2),n.put(t,e*38,-.12,.04,.3)}},bolts(n){for(let e of[1,-1])for(let t of[n.vb-.03,n.vt-.02])n.put(ce(.006,.006,.008,n.M.metal,6),e*(n.vw+18),t,.04,Math.PI/2)}};function w_(n){return(e,t)=>{let i=v_(e,t,n);x_(i),n.bubble?md.bubble(i):S_(i),uo[n.crown||"smooth"](i),b_[n.brow||"flat"](i),M_(i),Rc[n.jaw||"round"](i);for(let s of n.frame||[]){let[r,...a]=Array.isArray(s)?s:[s];yd[r](i,...a)}_d[n.ears||"none"](i);for(let s of n.extra||[])md[s](i)}}var rt=(n,e,t,i,s,r,a=[],o={},l)=>({o:{frame:n,brow:e,jaw:t,cheek:i,crown:s,ears:r,extra:a,...o},desc:l}),vd={sentrymk:rt(["cornerLow","chinStep"],"bigpeak","round","vented","ridge","pods",[],{vw:60},"Peaked assault helmet with vented cheeks and ear discs."),paragon:rt(["cornerLow"],"peak","round","layered","smooth","pods",[],{vw:62,vt:.072},"Smooth-crowned helmet with a wide sunk visor and layered cheeks."),lighthouse:rt(["browBridge",["chinPeak",.03,24],["cornerLow",.05,26]],"flat","pointed","layered","smooth","pods",["stripe","ribs","lampbar"],{},"Ribbed accent-striped helmet with a brow lamp and nose bridge."),seal:rt([],"flat","none","plain","smooth","box",[],{bubble:!0,vw:70,vt:.08,vb:-.02},"Vacuum-sealed helmet with a full-face visor dome."),breaker:rt([["browV",.02,30],["chinPeak",.025,22]],"heavy","square","layered","smooth","none",["darkcrown"],{vw:46,vt:.045,vb:-.012,seg:10},"Faceted close-combat helmet with a dark crown and narrow visor."),overwatch:rt(["cornerLow"],"bigpeak","round","vented","smooth","pods",["darkcrown","topblock"],{vw:62},"Dark-crowned helmet with a mounted top module."),strider:rt(["chinStep",["cornerLow",.04,22]],"bigpeak","pointed","plain","split","none",["stripe","lampbar"],{vw:58,sz:1.06},"Swept, striped helmet with a forward peak and brow light."),bulb:rt([],"flat","none","plain","armored","none",["sideboxes"],{bubble:!0,vw:76,vt:.09,vb:-.03,sx:1.04},"Pressurized pilot helmet with a bulbous visor and side modules."),trooper:rt(["cornerLow","chinStep"],"flat","round","vented","smooth","pods",["lampbar"],{vw:60,sy:1.02},"Rounded drop-trooper helmet with ear discs."),riptide:rt([["cornerLow",.04,24]],"bigpeak","pointed","plain","smooth","none",["stripe"],{vw:56,sz:1.05},"Peaked helmet with a broad accent stripe."),vanguard:rt(["cornerLow","chinStep"],"flat","round","plain","ridge","pods",[],{},"Standard assault helmet. Wide visor set deep inside the cheek and chin plates."),rook:rt([["browBridge"],["cornerLow",.05,30],"taper"],"heavy","square","layered","split","box",["antenna"],{seg:12},"Faceted command helmet; a bridged brow splits the visor."),nomad:rt(["hood",["cornerHigh",.03,18]],"peak","grille","plain","smooth","lights",["range"],{},"Recon helmet with a hooded brow over a shaded visor."),kestrel:rt([["browV",.03,26],["chinPeak",.02,22]],"peak","pointed","plain","ridge","none",["sensor"],{vw:46,vt:.064,vb:-.024,sz:1.06},"Jump-trooper helmet; brow and chin pinch the visor into a diamond."),bulwark:rt(["hood",["chinStep",.03,46],["cornerLow",.05,30]],"heavy","heavy","layered","armored","box",["rebreather","bolts"],{sx:1.07,seg:14},"Heavy breacher helmet; thick plates leave a narrow armored view-port."),harrier:rt([["cornerHigh",.04,28],["chinPeak",.03,30]],"heavy","pointed","vented","split","pods",[],{vw:62,vt:.066},"Aggressive helm; angled brow plates sweep down over the visor."),paladin:rt(["browBridge","cornerLow"],"flat","heavy","layered","armored","pods",["bolts"],{vw:55},"Ceremonial guard helmet with a central nose bridge."),lancer:rt([["browV",.022,30],["cornerLow",.03,18]],"peak","pointed","plain","smooth","none",["sensor"],{vw:42,vt:.058,vb:-.016,sz:1.08},"Interceptor helm with a narrow, swept visor."),corsair:rt([["chinStep",.03,60],"hood"],"flat","grille","vented","ridge","box",[],{},"Boarding helmet; chin and hood squeeze the visor to a band."),ranger:rt([["cornerHigh",.025,20],"chinStep"],"peak","round","plain","smooth","lights",["range","lamp"],{vw:64},"Long-patrol helmet with rangefinder and lamp."),reaper:rt([["browV",.04,34],["chinPeak",.035,34]],"heavy","square","layered","split","none",[],{seg:10},"Faceted helmet; deep V-brow and chin spike."),hoplite:rt(["browBridge",["cornerLow",.05,28],"taper"],"peak","pointed","layered","ridge","pods",[],{},"Line-infantry helmet with nose bridge and cheek guards."),centurion:rt(["hood",["cornerLow",.04,22]],"heavy","grille","layered","armored","box",["bolts"],{vw:50},"Officer helmet with reinforced hood."),gladius:rt([["browV",.03,22],["cornerLow",.045,26]],"peak","pointed","vented","split","pods",[],{seg:10},"Faceted duelist helmet with angular visor cuts."),basilisk:rt(["taper",["chinPeak",.028,26],"hood"],"heavy","grille","plain","ridge","none",["rebreather"],{sz:1.06},"Filtered helmet with a tapered, hooded visor."),cyclops:rt([["chinStep",.025,52],["cornerHigh",.03,26]],"flat","heavy","layered","armored","box",["lamp"],{sx:1.05,seg:14},"Blocky siege helmet; plates frame a low wide view-port."),trident:rt(["browBridge",["chinPeak",.02,20]],"flat","round","vented","ridge","lights",["antenna"],{},"Sensor helmet; bridge and chin divide the visor into two lobes."),valkyrie:rt([["cornerHigh",.035,24],["cornerLow",.035,24]],"peak","pointed","plain","split","pods",["sensor"],{vw:50},"Honor-guard helmet; all four corners cut into a hexagon."),ironclad:rt(["hood",["chinStep",.03,50],"taper"],"heavy","heavy","layered","armored","box",["bolts","rebreather"],{sx:1.08,seg:8},"Armored-box helmet with a deeply sheltered view-port."),outrider:rt([["browV",.02,40],"cornerLow"],"flat","grille","vented","smooth","lights",["antenna"],{},"Scout helmet with a shallow V-brow."),vigil:rt(["chinStep"],"heavy","square","layered","armored","none",["lamp"],{vw:84,vt:.05,vb:0,seg:12},"Watch helmet with a thin panoramic band."),frostbite:rt(["hood",["chinPeak",.025,30]],"peak","grille","layered","smooth","pods",["rebreather"],{sy:1.03},"Cold-world helmet; hooded and sealed."),sabre:rt([["cornerHigh",.045,30],["cornerLow",.02,14]],"flat","pointed","vented","ridge","none",[],{vw:54,sz:1.06},"Strike helmet; swept brow plates angle the visor."),kodiak:rt(["hood",["chinStep",.02,50]],"heavy","heavy","plain","armored","pods",[],{sx:1.1,sy:.97},"Broad heavy helmet for big frames."),marauder:rt([["browV",.035,30],["cornerLow",.05,30]],"heavy","grille","vented","split","box",["bolts"],{seg:10},"Faceted raider helmet with an aggressive V-brow."),templar:rt(["browBridge",["chinPeak",.035,14],"taper"],"flat","square","layered","ridge","none",["bolts"],{},"Crusader helmet; bridge, chin and blinders divide the visor.")},xd=Object.fromEntries(Object.entries(vd).map(([n,e])=>[n,w_(e.o)])),Pc=Object.fromEntries(Object.entries(vd).map(([n,e])=>[n,e.desc]));var K=Math.PI/180,mo=1.32,go=.86,Ys=[[.125,-.09],[.13,-.02],[.118,.08],[.122,.16],[.138,.26],[.15,.34],[.148,.4],[.13,.45],[.09,.49],[.055,.51]],$s=[[.055,-.44],[.062,-.39],[.074,-.28],[.084,-.15],[.088,-.06],[.08,0],[.06,.03]],bd=[[.038,-.43],[.042,-.37],[.058,-.24],[.066,-.14],[.06,-.05],[.052,0]],E_=[[.044,-.29],[.05,-.23],[.058,-.13],[.062,-.06],[.062,0]],T_=[[.034,-.26],[.038,-.22],[.05,-.12],[.052,-.05],[.046,0]];function A_(n,e){if(e<=n[0][1])return n[0][0];for(let t=0;t<n.length-1;t++){let[i,s]=n[t],[r,a]=n[t+1];if(e>=s&&e<=a)return i+(r-i)*((e-s)/(a-s||1))}return n[n.length-1][0]}function Rt(n,e,t,i,s=5){let r=[];for(let a=0;a<=s;a++){let o=e+(t-e)*a/s;r.push([A_(n,o)+i,o])}return r}function Md(n){let e=Se(null),t={root:e,fingers:{},thumbs:{}},i=t.pelvis=Se(e,0,1,0),s=[1.25,1,.92];p(i,at([[.1,-.12],[.135,-.06],[.14,0],[.13,.07]],n.suit,22),0,0,0,0,0,0,s),p(i,fe([[.143,0],[.146,.055]],.018,0,Math.PI*2,n.secondary,30),0,0,0,0,0,0,s),p(i,L(.07,.045,.02,.008,n.metal),0,.028,.133),p(i,L(.04,.02,.01,.004,n.dark),0,.028,.145),p(i,fe([[.06,-.13],[.11,-.085],[.14,-.025],[.146,0]],.016,-28*K,56*K,n.primary,24),0,0,.004,0,0,0,[1.25,1,.95]),p(i,fe([[.12,-.12],[.142,-.05],[.146,0]],.016,125*K,110*K,n.primary,24),0,0,0,0,0,0,[1.25,1,.95]);for(let c of[1,-1])p(i,fe([[.158,-.15],[.162,-.07],[.156,-.005]],.014,(c>0?62:-118)*K,56*K,n.secondary,24),0,0,0,0,0,0,s),Gt(i,n.metal,[[c*.2,-.03,0,0,0,Math.PI/2]]);for(let c of[1,-1]){let h=c>0?"L":"R",d=Se(i,c*.095,-.05,0,-.02,0,c*.025);p(d,at($s,n.suit),0,0,0,0,0,0,[1,1,1.05]),p(d,fe([[.07,-.38],[.089,-.27],[.1,-.15],[.103,-.06]],.017,-80*K,150*K,n.primary),0,0,0,0,0,0,[1,1,1.08]),p(d,fe([[.08,-.3],[.095,-.18],[.098,-.08]],.013,(c>0?55:-125)*K,70*K,n.secondary),0,0,0),p(d,fe(Rt($s,-.3,-.29,.016,1),.006,-70*K,140*K,n.dark),0,0,0,0,0,0,[1,1,1.08]);let u=Se(d,0,-.43,0,.05);p(u,Ee(.055,n.suit,14,10),0,0,0),p(u,at(bd,n.suit),0,0,0),p(u,fe([[.054,-.38],[.065,-.3],[.079,-.2],[.083,-.12],[.075,-.05]],.017,-112*K,220*K,n.primary),0,0,0),p(u,fe([[.064,-.26],[.072,-.16],[.066,-.08]],.012,140*K,80*K,n.secondary),0,0,0),p(u,L(.012,.16,.012,.004,n.secondary),0,-.2,.08,.05),t["knee"+h]=Se(u);let f=Se(u,0,-.43,0,-.03);t["hipJ"+h]=d,t["kneeJ"+h]=u,t["ankleJ"+h]=f,p(f,ze(.044,.012,n.dark,Math.PI*2,6,18),0,.01,0,Math.PI/2),p(f,ae([[-.065,.05],[-.07,-.02],[-.06,-.068],[.16,-.068],[.19,-.05],[.185,-.025],[.11,0],[.06,.03],[.05,.075],[-.055,.085]],.1,n.primary,.012),0,0,0,0,-Math.PI/2,0),p(f,L(.108,.024,.275,.008,n.dark),0,-.074,.06),p(f,L(.098,.03,.075,.012,n.secondary),0,-.045,.145,.22),p(f,L(.104,.014,.1,.005,n.dark),0,-.02,.07,.35);for(let y of[1,-1])p(f,ce(.02,.02,.012,n.metal,10),y*.055,0,-.005,0,0,Math.PI/2);t["hip"+h]=d,c<0&&(t.utility=Se(d))}let r=t.torso=Se(i,0,.06,0);p(r,at(Ys,n.suit,26),0,0,0,0,0,0,[mo,1,go]),t.chest=Se(r);let a=t.neck=Se(r,0,.47,.005);p(a,at([[.058,0],[.054,.08],[.05,.14]],n.suit,14)),p(a,ze(.056,.01,n.dark,Math.PI*2,6,18),0,.03,0,Math.PI/2);let o=t.head=Se(a,0,.18,.012);p(o,Ee(.1,n.suit,14,10),0,-.01,0),t.helmet=Se(o);for(let c of[1,-1]){let h=c>0?"L":"R",d=Se(r,c*.215,.44,-.01,0,0,c*.1);p(d,Ee(.074,n.suit,16,12),0,0,0,0,0,0,[1,.95,1.05]),t["shoulder"+h]=Se(d,0,0,0,0,0,c*-.02),c<0&&(t["shoulder"+h].scale.x=-1),p(d,at(E_,n.suit),0,0,0),p(d,fe([[.056,-.24],[.066,-.15],[.072,-.08],[.071,-.04]],.015,c*90*K-95*K,190*K,n.primary),0,0,0);let u=Se(d,0,-.29,0,-.22,0,c*-.04);p(u,Ee(.046,n.suit,12,10),0,0,0),p(u,Ee(.042,n.secondary,12,8,0,Math.PI*2,0,Math.PI/2),0,.005,-.03,-Math.PI/2,0,0,[1,.7,1.15]),p(u,at(T_,n.suit),0,0,0),t["wrist"+h]=Se(u),c<0&&(t["wrist"+h].scale.x=-1);let f=Se(u,0,-.262,.005,.06);Object.assign(t,{["_h"+h]:R_(f,n,c,!0)}),t.fingers[h]=t["_h"+h].fingers,t.thumbs[h]=t["_h"+h].thumb,t["hand"+h]=f,t["elbow"+h]=u,t["arm"+h]=d}let l=[];return e.traverse(c=>{c.isGroup&&l.push(c)}),l.forEach(c=>Mi(c,!1)),{root:e,rig:t}}function R_(n,e,t,i=!1){p(n,L(.032,.085,.082,.013,e.dark),0,-.04,0),p(n,L(.012,.058,.068,.005,e.primary),t*.018,-.035,0);let s=[];for(let a=0;a<4;a++){let o=.03-a*.02,l=Se(n,t*.002,-.082,o,0,0,-t*(i?1.45:.25+a*.05));p(l,On(.0095,.024,e.dark),0,-.02,0),p(l,L(.008,.018,.014,.003,e.primary),t*.009,-.02,0);let c=Se(l,0,-.042,0,0,0,-t*(i?1.5:.6));p(c,On(.0085,.02,e.dark),0,-.017,0),s.push({f:l,f2:c})}let r=Se(n,-t*.006,-.03,.042,i?.9:.55,0,-t*(i?.9:.35));return p(r,On(.011,.026,e.dark),0,-.024,0),{fingers:s,thumb:r}}var Bn=[[.085,-.13],[.115,-.09],[.128,-.03],[.133,.03],[.127,.09],[.105,.145],[.065,.175],[0,.186]],Si=1.12,fn=(n,e,t=Si,i=1)=>p(n,e,0,0,-.005,0,0,0,[i,1,t]);function Zi(n,e,t=2.1,i=1.27,s=.55,r=.012,a=[1.04,1,1.2],o=-.004){p(n,Ee(.128,e.visor,28,10,Math.PI/2-t/2,t,i,s),0,r,o,0,0,0,a)}function Sd(n,e,t){for(let i of[1,-1])p(n,ae([[0,.045],[.07,.03],[.065,-.06],[0,-.075]],.02,t,.006),i*.105,-.05,.07,0,i*.95,0)}var wd=[[.098,-.142],[.125,-.105],[.138,-.065],[.141,-.035]];function fo(n,e,t=-.01){for(let i of[1,-1])p(n,ce(.04,.046,.03,e.secondary,18),i*.13,t,-.01,0,0,Math.PI/2),p(n,ce(.025,.025,.036,e.dark,14),i*.132,t,-.01,0,0,Math.PI/2)}var Uc={vanguard(n,e){fn(n,at(Bn,e.primary,28)),Zi(n,e),fn(n,fe(Rt(Bn,.07,.11,.008),.014,-72*K,144*K,e.primary,30)),fn(n,fe(wd,.02,-60*K,120*K,e.primary,24),1.14),Sd(n,e,e.primary);for(let t=0;t<3;t++)p(n,L(.05-t*.008,.006,.012,.002,e.dark),0,-.078-t*.015,.149-t*.004,-.4);p(n,L(.012,.075,.012,.004,e.secondary),0,-.088,.152,-.45),fo(n,e),p(n,fe([[.112,-.155],[.124,-.1],[.13,-.05]],.014,120*K,120*K,e.primary),0,0,-.005,0,0,0,[1,1,Si]),fn(n,fe(Rt(Bn,.1,.178,.004),.008,-7*K,14*K,e.secondary,8))},rook(n,e){p(n,at([[.092,-.135],[.125,-.08],[.137,0],[.132,.09],[.102,.152],[0,.182]],e.primary,8,Math.PI/8),0,0,-.005,0,0,0,[1,1,1.12]),p(n,L(.175,.055,.02,.008,e.dark),0,.022,.135),p(n,L(.155,.026,.02,.008,e.visor),0,.024,.142),p(n,ae([[-.1,0],[.1,0],[.07,-.1],[0,-.12],[-.07,-.1]],.04,e.primary,.008),0,-.02,.122,.12);for(let i=0;i<3;i++)p(n,L(.004,.045,.01,.002,e.dark),(i-1)*.022,-.075,.145,.12);p(n,L(.03,.022,.3,.008,e.secondary),0,.172,-.025,.12);for(let i of[1,-1]){for(let s=0;s<3;s++)p(n,L(.01,.006,.05,.002,e.dark),i*.137,-.04-s*.016,.03);p(n,ce(.03,.03,.02,e.secondary,8),i*.138,.01,-.03,0,0,Math.PI/2)}p(n,ce(.005,.004,.24,e.metal,6),.15,.14,-.09,-.3)},nomad(n,e){fn(n,at(Bn,e.primary,28),1.1),fn(n,fe(Rt(Bn,-.07,.07,.006),.012,-56*K,112*K,e.dark,24),1.1);for(let t of[1,-1])p(n,ce(.033,.038,.035,e.secondary,20),t*.047,.018,.148,Math.PI/2),p(n,ce(.026,.026,.012,e.visor,20),t*.047,.018,.167,Math.PI/2),p(n,ze(.034,.004,e.metal,Math.PI*2,4,20),t*.047,.018,.166);fn(n,fe([[.095,-.145],[.12,-.11],[.132,-.075],[.134,-.06]],.018,-45*K,90*K,e.primary),1.12);for(let t=0;t<4;t++)p(n,L(.006,.03,.01,.002,e.dark),(t-1.5)*.014,-.098,.142,-.35);p(n,ae([[0,0],[.24,0],[.22,.035],[.02,.05]],.022,e.secondary,.006),0,.165,.09,.12,Math.PI/2),p(n,L(.035,.045,.11,.012,e.metal),-.145,.03,.04),p(n,ce(.011,.011,.04,e.visor,10),-.145,.03,.1,Math.PI/2),fo(n,e,-.03)},kestrel(n,e){let t=[[.08,-.13],[.112,-.09],[.126,-.03],[.13,.03],[.122,.09],[.1,.14],[.06,.17],[0,.178]];p(n,at(t,e.primary,28),0,0,-.02,0,0,0,[.98,1,1.22]),Zi(n,e,1.7,1.33,.42,.012,[1,1,1.3],-.02),p(n,fe(Rt(t,.048,.07,.016),.012,-66*K,132*K,e.secondary,28),0,0,-.02,0,0,0,[.98,1,1.22]),p(n,ae([[-.085,.04],[.085,.04],[.045,-.06],[0,-.1],[-.045,-.06]],.07,e.primary,.01),0,-.06,.115,-.15),p(n,L(.05,.008,.01,.003,e.dark),0,-.07,.152,-.2);for(let i of[1,-1])p(n,ae([[0,0],[.15,.05],[.19,.035],[.06,-.025]],.014,e.secondary,.004),i*.11,.075,-.13,0,Math.PI/2-i*.22,0),p(n,ce(.03,.034,.024,e.dark,14),i*.125,-.02,-.02,0,0,Math.PI/2)},bulwark(n,e){let t=[[.1,-.142],[.135,-.1],[.146,-.02],[.146,.06],[.132,.13],[.09,.17],[0,.182]];p(n,at(t,e.primary,10,Math.PI/10),0,0,-.005,0,0,0,[1.05,1,1.1]),p(n,L(.2,.12,.05,.02,e.secondary),0,.01,.135),p(n,L(.13,.036,.02,.008,e.dark),0,.03,.158),p(n,L(.11,.022,.016,.006,e.visor),0,.03,.165),p(n,L(.17,.08,.06,.02,e.primary),0,-.09,.12,.25);for(let i of[1,-1])p(n,ce(.026,.03,.06,e.metal,14),i*.05,-.1,.158,Math.PI/2+.25),p(n,ce(.018,.018,.064,e.dark,10),i*.05,-.1,.16,Math.PI/2+.25),p(n,L(.03,.17,.2,.01,e.secondary),i*.152,-.01,-.01);p(n,fe(Rt(t,.11,.18,.012),.016,0,Math.PI*2,e.secondary,10),0,0,-.005,0,Math.PI/10,0,[1.05,1,1.1]),Gt(n,e.metal,[[-.08,.06,.162],[.08,.06,.162],[-.08,-.04,.162],[.08,-.04,.162]],.007)},harrier(n,e){fn(n,at(Bn,e.primary,28)),Zi(n,e,2.3,1.3,.5),fn(n,fe(Rt(Bn,.065,.11,.014),.02,-70*K,140*K,e.secondary,30)),p(n,ae([[0,0],[.24,0],[.31,.085],[.08,.05]],.016,e.secondary,.005),0,.165,.12,0,Math.PI/2);for(let t of[1,-1])p(n,ae([[0,.05],[.085,.035],[.075,-.07],[0,-.055]],.022,e.primary,.006),t*.095,-.06,.09,0,t*.62,0);p(n,ae([[-.07,.02],[.07,.02],[.025,-.075],[-.025,-.075]],.06,e.primary,.01),0,-.07,.122,.15),p(n,L(.03,.006,.012,.002,e.dark),0,-.1,.152,.15),fo(n,e)}};function pn(n,e,t,i,s,r,a=1){return p(n,fe(t,i,s,r,e,30),0,0,0,0,0,0,[mo*a,1,go*a])}function ln(n,e,t=1,i={}){let s=[[.146,.19],[.165,.27],[.177,.33],[.175,.39],[.158,.44],[.128,.478]];pn(n,e.primary,s,.024,-95*K,190*K,t),pn(n,e.dark,[[.167,.272],[.168,.278]],.004,-70*K,140*K,t),p(n,L(.012,.2,.014,.005,e.secondary),0,.34,.155*t,.05),pn(n,e.primary,[[.14,.18],[.155,.27],[.165,.35],[.16,.42],[.14,.46]],.022,95*K,170*K,t);for(let r=0;r<3;r++){let a=.04+r*.052;pn(n,e.secondary,Rt(Ys,a,a+.044,.012,2),.012,-58*K,116*K)}for(let r of[1,-1])pn(n,e.secondary,Rt(Ys,.11,.24,.01,3),.012,(r>0?62:-118)*K,56*K);p(n,ze(.068,.018,e.secondary,Math.PI*2,8,24),0,.472,0,Math.PI/2,0,0,[1.3,1.05,1]),P_(n,e,t,i.pack||"std"),n.userData.emblem=[-.085,.365,.144*t,-.36]}function P_(n,e,t,i){let s=-.172*t;if(i==="none"){p(n,L(.2,.2,.04,.015,e.secondary),0,.32,s+.01);return}if(i==="tank"){for(let r of[-.065,.065])p(n,ce(.048,.048,.3,e.metal,16),r,.3,s-.04),p(n,Ee(.048,e.metal,14,8,0,Math.PI*2,0,Math.PI/2),r,.45,s-.04),p(n,ce(.05,.05,.02,e.dark,16),r,.22,s-.04);p(n,ce(.008,.008,.16,e.dark,6),0,.47,s-.03,0,0,Math.PI/2);return}if(i==="jet"){p(n,L(.26,.24,.09,.03,e.secondary),0,.33,s-.01);for(let r of[-.09,.09])p(n,ce(.035,.045,.16,e.metal,14),r,.2,s-.06),p(n,ce(.03,.03,.012,e.accentBlue,14),r,.118,s-.06),p(n,L(.012,.12,.07,.004,e.primary),r*1.55,.3,s-.04);return}if(i==="cells"){p(n,L(.26,.26,.05,.015,e.dark),0,.32,s);for(let r of[-.08,0,.08])p(n,L(.06,.22,.05,.012,e.secondary),r,.32,s-.04),p(n,L(.012,.16,.006,.003,e.accentBlue),r,.32,s-.067);return}p(n,L(.24,.25,.075,.025,e.primary),0,.32,s),p(n,L(.2,.06,.02,.008,e.secondary),0,.42,s-.038);for(let r=0;r<3;r++)p(n,L(.15,.01,.014,.004,e.dark),0,.33-r*.025,s-.039);for(let r of[1,-1])p(n,ce(.024,.028,.05,e.metal,12),r*.075,.18,s-.003),p(n,ce(.018,.018,.012,e.dark,12),r*.075,.154,s-.003);if(Gt(n,e.metal,[[-.1,.4,s-.038],[.1,.4,s-.038],[-.1,.22,s-.038],[.1,.22,s-.038]],.006),i==="radio")p(n,L(.14,.16,.06,.015,e.secondary),.04,.3,s-.07),p(n,ce(.004,.003,.6,e.metal,5),.09,.66,s-.08,-.12),p(n,Ee(.01,e.accentBlue,8,6),.09,.96,s-.115);else if(i==="roll"){p(n,ce(.05,.05,.3,e.dark,16),0,.47,s-.03,0,0,Math.PI/2);for(let r of[-.08,.08])p(n,ze(.052,.006,e.metal,Math.PI*2,4,16),r,.47,s-.03,0,Math.PI/2,0)}else i==="drone"&&(p(n,ce(.08,.08,.025,e.secondary,20),0,.42,s-.06,Math.PI/2-.4),p(n,ce(.03,.03,.03,e.accentBlue,14),0,.42,s-.07,Math.PI/2-.4))}var Nc={standard(n,e){ln(n,e)},assault(n,e){ln(n,e),pn(n,e.dark,Rt(Ys,.175,.2,.024,2),.01,-80*K,160*K);for(let[t,i]of[[-.1,-.5],[0,0],[.1,.5]])p(n,L(.075,.075,.045,.014,e.secondary),t,.15,.135-Math.abs(t)*.25,0,i),p(n,L(.078,.02,.05,.006,e.dark),t,.185,.137-Math.abs(t)*.25,0,i)},vest(n,e){ln(n,e);for(let t=0;t<4;t++){let i=.4-t*.05;pn(n,e.secondary,[[.168-t*.003,i-.036],[.172,i]],.012,-70*K,140*K)}n.userData.emblem=[-.08,.455,.115,-.36]},breacher(n,e){ln(n,e);let t=p(n,Se(null),0,.3,0,0,0,0,[mo,1,go]),i=p(t,Se(null),0,0,0,0,0,.7);p(i,ze(.19,.016,e.dark,Math.PI*2,6,40),0,0,0,Math.PI/2);for(let s=-3;s<=3;s++){let r=s*.22;p(i,ce(.015,.015,.05,e.metal,8),Math.sin(r)*.2,0,Math.cos(r)*.2),p(i,ce(.016,.016,.012,e.secondary,8),Math.sin(r)*.2,.028,Math.cos(r)*.2)}for(let s of[.06,.13])p(n,ce(.032,.032,.13,e.secondary,14),s,.3,-.225)},comms(n,e){ln(n,e),p(n,L(.28,.3,.12,.03,e.secondary),0,.3,-.23),p(n,L(.22,.04,.02,.008,e.dark),0,.36,-.295);for(let t=0;t<4;t++)p(n,L(.004,.08,.014,.002,e.dark),-.06+t*.04,.25,-.293);p(n,ce(.022,.028,.06,e.metal,10),.1,.48,-.23),p(n,ce(.004,.003,.7,e.metal,5),.1,.83,-.25,-.1),p(n,Ee(.011,e.accentBlue,8,6),.1,1.18,-.285),p(n,Ee(.008,e.accentBlue,8,6),-.1,.42,-.292)},heavy(n,e){ln(n,e,1.08),p(n,fe([[.085,.44],[.098,.5],[.104,.54]],.018,0,Math.PI*2,e.secondary,26),0,0,0,0,0,0,[1.3,1,1.05]);for(let t of[1,-1])pn(n,e.secondary,[[.172,.3],[.18,.35],[.178,.41]],.02,(t>0?8:-88)*K,80*K,1.08);pn(n,e.primary,Rt(Ys,.05,.2,.03,3),.02,-55*K,110*K),n.userData.emblem=[-.09,.37,.158,-.36]}},C_=[[.1,-.075],[.108,-.03],[.1,.02],[.078,.058],[.045,.08],[0,.088]];function zn(n,e,t=e.primary,i=.035,s=.04,r=-.32,a=1.12,o=220,l=26){p(n,fe(C_,.016,(90-o/2)*K,o*K,t,l),i,s,0,0,0,r,[a,a,a*1.15]),p(n,fe([[.104*a,-.082*a],[.11*a,-.06*a]],.01,(90-o/2)*K,o*K,e.secondary,26),i,s,0,0,0,r,[1,1,1.15])}var po={standard(n,e){zn(n,e),Gt(n,e.metal,[[.09,.07,.06,0,0,-.32+Math.PI/2],[.09,.07,-.06,0,0,-.32+Math.PI/2]],.006)},layered(n,e){zn(n,e,e.primary,.035,.04,-.32,1.12),zn(n,e,e.secondary,.07,-.025,-.55,1.04,200),zn(n,e,e.primary,.095,-.085,-.75,.94,180)},blade(n,e){zn(n,e),p(n,ae([[-.11,0],[.11,0],[.05,.085],[-.09,.05]],.018,e.secondary,.005),.055,.115,0,0,Math.PI/2,-.32)},bruiser(n,e){zn(n,e,e.primary,.045,.045,-.3,1.32),p(n,L(.03,.12,.2,.012,e.secondary),.15,-.01,0,0,0,-.3),p(n,L(.05,.03,.22,.01,e.primary),.12,.1,0,0,0,-.65)},guardian(n,e){zn(n,e,e.primary,.035,.04,-.32,1.18),p(n,fe([[.075,0],[.08,.06],[.078,.12]],.016,215*K,110*K,e.secondary),.02,.03,0,0,0,-.1),p(n,L(.03,.2,.05,.008,e.dark),.115,-.08,0,0,0,-.32),p(n,L(.035,.03,.06,.008,e.metal),.12,-.05,0,0,0,-.32)}},Cc=[[.047,-.25],[.052,-.22],[.065,-.12],[.067,-.06],[.062,-.035]];function Ur(n,e){p(n,fe(Cc,.014,-60*K,300*K,e.primary,24)),p(n,fe(Rt(Cc,-.155,-.145,.004,1),.006,-40*K,260*K,e.dark,24)),p(n,ze(.042,.009,e.dark,Math.PI*2,6,18),0,-.24,0,Math.PI/2)}var Ed={standard(n,e){Ur(n,e)},tactical(n,e){Ur(n,e),p(n,L(.014,.08,.06,.006,e.dark),.062,-.12,0),p(n,Gs(.066,.048,e.padGlow),.07,-.12,0,0,Math.PI/2,Math.PI/2)},cuffed(n,e){Ur(n,e),p(n,fe([[.05,-.255],[.068,-.21],[.071,-.18]],.012,0,Math.PI*2,e.secondary,24))},blade(n,e){Ur(n,e),p(n,L(.03,.14,.04,.01,e.metal),.064,-.13,0),p(n,ae([[0,0],[.016,0],[.006,-.3]],.006,e.blade,.002),.072,-.18,.008,0,Math.PI/2)}},Td={pouch(n,e){p(n,fe(Rt($s,-.2,-.185,.008,1),.006,0,Math.PI*2,e.dark)),p(n,L(.05,.09,.1,.016,e.secondary),-.112,-.14,0),p(n,L(.054,.03,.104,.008,e.dark),-.114,-.1,0)},holster(n,e){p(n,fe(Rt($s,-.26,-.245,.008,1),.006,0,Math.PI*2,e.dark)),p(n,L(.045,.19,.1,.014,e.dark),-.118,-.17,0),p(n,L(.04,.1,.045,.01,e.metal),-.118,-.04,-.025,-.25),p(n,L(.04,.035,.11,.01,e.metal),-.118,-.075,.025)},knife(n,e){p(n,L(.032,.21,.045,.012,e.dark),-.105,-.2,.075,.12,0,.2),p(n,ce(.015,.015,.08,e.metal,8),-.093,-.06,.06,.12,0,.2)},canister(n,e){for(let t of[-.035,.04])p(n,ce(.028,.028,.12,e.secondary,12),-.12,-.13,t),p(n,ce(.02,.02,.02,e.accentBlue,10),-.12,-.06,t)},medkit(n,e){p(n,L(.06,.11,.12,.02,e.accentWhite),-.115,-.14,.01),p(n,Gn(.004,.05,.016,e.accentBlue),-.146,-.14,.01),p(n,Gn(.004,.016,.05,e.accentBlue),-.146,-.14,.01)}};function Nr(n,e,t=.048){p(n,Ee(t,e.secondary,16,8,0,Math.PI*2,0,Math.PI/2),0,-.005,.038,Math.PI/2,0,0,[1.05,.6,1.2])}var Ad={standard(n,e){Nr(n,e)},guard(n,e){Nr(n,e,.056),p(n,fe([[.064,-.13],[.07,-.06],[.064,0]],.014,-55*K,110*K,e.secondary))},greaves(n,e){Nr(n,e,.052),p(n,fe([[.058,-.36],[.08,-.2],[.084,-.12],[.076,-.04]],.014,-95*K,190*K,e.secondary)),p(n,L(.01,.2,.012,.004,e.dark),0,-.21,.085)},armored(n,e){Nr(n,e,.062),p(n,fe([[.06,-.36],[.083,-.2],[.088,-.12],[.08,-.04]],.016,-100*K,200*K,e.primary)),p(n,fe([[.07,.03],[.085,.1],[.09,.15]],.016,-70*K,140*K,e.secondary)),Gt(n,e.metal,[[.03,-.1,.083],[-.03,-.1,.083]],.006)}},I_=[400,500,600,700,800,900,1e3,1100,1200,1400,1600,1800,2e3,2200,2500,2800,3200,3600,4e3,5e3];function L_(n){let e=n.sx||1,t=n.sy||1,i=n.sz||Si;return{sx:e,sy:t,sz:i,fz:n.dome==="box"?.152:.133*i-.005}}var Ic={wrap:(n,e,t,i)=>Zi(n,e,2.1,1.27,.55,.012,[1.04*i.sx,i.sy,1.2*i.sz/Si]),wide:(n,e,t,i)=>Zi(n,e,2.6,1.22,.62,.012,[1.04*i.sx,i.sy,1.2*i.sz/Si]),narrow:(n,e,t,i)=>Zi(n,e,1.5,1.34,.3,.012,[1.04*i.sx,i.sy,1.2*i.sz/Si]),band:(n,e,t,i)=>Zi(n,e,4.4,1.34,.3,.012,[1.04*i.sx,i.sy,1.2*i.sz/Si]),slit:(n,e,t,i)=>{p(n,L(.18,.05,.02,.008,e.dark),0,.022,i.fz-.004),p(n,L(.155,.024,.02,.008,e.visor),0,.024,i.fz+.002)},twin:(n,e,t,i)=>{for(let s of[1,-1])p(n,ce(.033,.038,.035,e.secondary,20),s*.047,.018,i.fz+.005,Math.PI/2),p(n,ce(.026,.026,.012,e.visor,20),s*.047,.018,i.fz+.024,Math.PI/2)},tee:(n,e,t,i)=>{Ic.slit(n,e,t,i),p(n,L(.05,.1,.016,.006,e.dark),0,-.025,i.fz-.004),p(n,L(.03,.085,.02,.008,e.visor),0,-.025,i.fz+.002)},cross:(n,e,t,i)=>{Ic.slit(n,e,t,i),p(n,L(.026,.15,.02,.008,e.visor),0,.02,i.fz+.003)},mono:(n,e,t,i)=>{p(n,ce(.046,.052,.03,e.secondary,22),0,.02,i.fz+.004,Math.PI/2),p(n,ce(.037,.037,.012,e.visor,22),0,.02,i.fz+.02,Math.PI/2),p(n,ze(.047,.005,e.metal,Math.PI*2,4,22),0,.02,i.fz+.02)},tri:(n,e,t,i)=>{for(let[s,r]of[[0,.05],[.042,0],[-.042,0]])p(n,ce(.024,.028,.03,e.secondary,16),s,r,i.fz+.004,Math.PI/2),p(n,ce(.018,.018,.012,e.visor,16),s,r,i.fz+.02,Math.PI/2)}},Lc={none(){},guard:(n,e)=>fn(n,fe(wd,.02,-60*K,120*K,e.primary,24),1.14),beak:(n,e,t,i)=>p(n,ae([[-.085,.04],[.085,.04],[.045,-.06],[0,-.1],[-.045,-.06]],.07,e.primary,.01),0,-.06,i.fz-.03,-.15),breather:(n,e,t,i)=>{p(n,L(.17,.08,.06,.02,e.primary),0,-.09,i.fz-.025,.25);for(let s of[1,-1])p(n,ce(.026,.03,.06,e.metal,14),s*.05,-.1,i.fz+.013,Math.PI/2+.25),p(n,ce(.018,.018,.064,e.dark,10),s*.05,-.1,i.fz+.015,Math.PI/2+.25)},flat:(n,e,t,i)=>p(n,ae([[-.1,0],[.1,0],[.07,-.1],[0,-.12],[-.07,-.1]],.04,e.primary,.008),0,-.02,i.fz-.02,.12),mask:(n,e,t,i)=>{Lc.guard(n,e);for(let s=0;s<5;s++)p(n,L(.006,.032,.01,.002,e.dark),(s-2)*.013,-.095,i.fz+.003,-.35)},snout:(n,e,t,i)=>{Lc.guard(n,e),p(n,ce(.03,.036,.06,e.metal,14),0,-.088,i.fz+.02,Math.PI/2+.3),p(n,ce(.022,.022,.012,e.dark,12),0,-.098,i.fz+.05,Math.PI/2+.3)}},D_={crest:(n,e,t,i)=>p(n,ae([[0,0],[.24,0],[.31,.085],[.08,.05]],.016,e.secondary,.005),0,.165*i.sy,.12,0,Math.PI/2),plume:(n,e,t,i)=>p(n,ae([[0,0],[.3,0],[.36,.2],[.12,.1]],.012,e.secondary,.004),0,.16*i.sy,.08,0,Math.PI/2),mohawk:(n,e,t,i)=>p(n,L(.03,.024,.28,.008,e.secondary),0,.178*i.sy,-.02,.12),fins:(n,e)=>{for(let t of[1,-1])p(n,ae([[0,0],[.15,.05],[.19,.035],[.06,-.025]],.014,e.secondary,.004),t*.11,.075,-.13,0,Math.PI/2-t*.22,0)},wings:(n,e)=>{for(let t of[1,-1])p(n,ae([[0,0],[.13,.05],[.17,.13],[.04,.03]],.012,e.secondary,.004),t*.125,.04,0,0,Math.PI/2,t*.2)},antenna:(n,e)=>{p(n,ce(.005,.004,.24,e.metal,6),.15,.14,-.09,-.3),p(n,ce(.02,.02,.03,e.dark,10),.145,.03,-.07,0,0,Math.PI/2)},ears:(n,e)=>fo(n,e),horns:(n,e)=>{for(let t of[1,-1])p(n,$e(.022,.12,e.secondary,10),t*.1,.13,.02,-.5,0,-t*.55)},brow:(n,e)=>fn(n,fe(Rt(Bn,.065,.11,.014),.02,-70*K,140*K,e.secondary,30)),cheeks:(n,e)=>Sd(n,e,e.secondary),lamp:(n,e)=>{p(n,L(.03,.03,.06,.008,e.metal),.135,.05,.04),p(n,Ee(.013,e.accentBlue,10,8),.135,.05,.072)},range:(n,e)=>{p(n,L(.035,.045,.11,.012,e.metal),-.145,.03,.04),p(n,ce(.011,.011,.04,e.visor,10),-.145,.03,.1,Math.PI/2)},neck:(n,e)=>p(n,fe([[.112,-.155],[.124,-.1],[.13,-.05]],.014,120*K,120*K,e.secondary),0,0,-.005,0,0,0,[1,1,Si]),vents:(n,e)=>{for(let t of[1,-1])for(let i=0;i<3;i++)p(n,L(.01,.006,.05,.002,e.dark),t*.135,-.04-i*.016,.02)},spikes:(n,e,t,i)=>{for(let s of[-.07,-.01,.05])p(n,$e(.014,.07,e.secondary,6),0,.17*i.sy+.02,s,.25)},sidepods:(n,e)=>{for(let t of[1,-1])p(n,L(.03,.17,.2,.01,e.secondary),t*.152,-.01,-.01)},topplate:(n,e)=>fn(n,fe(Rt(Bn,.11,.18,.012),.016,0,Math.PI*2,e.secondary,24)),stripe:(n,e)=>fn(n,fe(Rt(Bn,.1,.178,.004),.008,-7*K,14*K,e.secondary,8))};function U_(n){return(e,t)=>{let i=L_(n);n.dome==="box"?p(e,L(.28*i.sx,.3*i.sy,.3,.075,t.primary),0,.02,-.005):p(e,at(Bn,t.primary,n.facets||28,n.facets?Math.PI/n.facets:0),0,0,-.005,0,0,0,[i.sx,i.sy,i.sz]),Ic[n.visor||"wrap"](e,t,n,i),Lc[n.jaw||"guard"](e,t,n,i);for(let s of n.add||[])D_[s](e,t,n,i)}}var N_=[["paladin","Paladin","Ceremonial guard helm with a raised crest.",{visor:"wrap",jaw:"guard",add:["brow","ears","crest"]}],["lancer","Lancer","Elongated interceptor helm with a pointed faceplate.",{sz:1.24,visor:"narrow",jaw:"beak",add:["fins","stripe"]}],["corsair","Corsair","Boarding helm with a slit visor and filtered mask.",{visor:"slit",jaw:"mask",add:["mohawk","vents"]}],["ranger","Ranger","Long-patrol helm with rangefinder and lamp.",{sx:1.03,visor:"wide",jaw:"guard",add:["range","ears","lamp"]}],["reaper","Reaper","Hexagonal assault helm with a T-visor and spikes.",{facets:6,visor:"tee",jaw:"flat",add:["spikes","neck"]}],["hoplite","Hoplite","Line-infantry helm with a tall plume and cheek guards.",{visor:"tee",jaw:"guard",add:["plume","cheeks"]}],["centurion","Centurion","Officer helm with brow ridge and side plating.",{visor:"wide",jaw:"mask",add:["plume","brow","sidepods"]}],["gladius","Gladius","Octagonal duelist helm with a mohawk ridge.",{facets:8,visor:"slit",jaw:"beak",add:["mohawk","cheeks"]}],["basilisk","Basilisk","Long helm with a single optic and spined crown.",{sz:1.22,visor:"mono",jaw:"snout",add:["spikes","fins"]}],["cyclops","Cyclops","Boxy siege helm with one huge optic.",{dome:"box",visor:"mono",jaw:"breather",add:["topplate","lamp"]}],["trident","Trident","Tri-optic sensor helm with horn-mounted relays.",{visor:"tri",jaw:"guard",add:["antenna","horns"]}],["valkyrie","Valkyrie","Winged honor-guard helm.",{visor:"narrow",jaw:"beak",add:["wings","stripe","ears"]}],["ironclad","Ironclad","Armored-box helm for heavy breaching teams.",{dome:"box",visor:"slit",jaw:"breather",add:["sidepods","topplate","vents"]}],["outrider","Outrider","Twin-lens recon helm with comms mast.",{visor:"twin",jaw:"mask",add:["antenna","neck"]}],["vigil","Vigil","Panoramic-band watch helm.",{facets:8,visor:"band",jaw:"flat",add:["lamp","brow"]}],["frostbite","Frostbite","Cold-world helm with a sealed rebreather.",{sy:1.05,visor:"wide",jaw:"snout",add:["ears","vents","neck"]}],["sabre","Sabre","Sleek strike helm with a swept crest.",{sz:1.2,visor:"wrap",jaw:"beak",add:["crest","cheeks"]}],["kodiak","Kodiak","Broad, heavy helm for big frames.",{sx:1.1,sy:.96,visor:"slit",jaw:"breather",add:["ears","topplate"]}],["marauder","Marauder","Horned raider helm with a vented mask.",{facets:6,visor:"wrap",jaw:"mask",add:["horns","spikes"]}],["templar","Templar","Cross-visor crusader helm.",{dome:"box",visor:"cross",jaw:"flat",add:["stripe","cheeks","brow"]}]],Dc={pouches2:(n,e)=>Dc._pouches(n,e,2),pouches3:(n,e)=>Dc._pouches(n,e,3),_pouches(n,e,t){for(let i=0;i<t;i++){let s=(i-(t-1)/2)*.1;p(n,L(.075,.075,.045,.014,e.secondary),s,.15,.135-Math.abs(s)*.25,0,s*5),p(n,L(.078,.02,.05,.006,e.dark),s,.185,.137-Math.abs(s)*.25,0,s*5)}},slats3:(n,e)=>{for(let t=0;t<3;t++){let i=.4-t*.05;pn(n,e.secondary,[[.172-t*.003,i-.036],[.176,i]],.012,-70*K,140*K)}},slats4:(n,e)=>{for(let t=0;t<4;t++){let i=.42-t*.05;pn(n,e.secondary,[[.172-t*.003,i-.036],[.176,i]],.012,-70*K,140*K)}},band:(n,e)=>{let t=p(n,Se(null),0,.3,0,0,0,0,[mo,1,go]),i=p(t,Se(null),0,0,0,0,0,.7);p(i,ze(.195,.016,e.dark,Math.PI*2,6,40),0,0,0,Math.PI/2);for(let s=-3;s<=3;s++){let r=s*.22;p(i,ce(.015,.015,.05,e.metal,8),Math.sin(r)*.205,0,Math.cos(r)*.205)}},gorget:(n,e)=>p(n,fe([[.085,.44],[.098,.5],[.104,.54]],.018,0,Math.PI*2,e.secondary,26),0,0,0,0,0,0,[1.3,1,1.05]),pecs:(n,e)=>{for(let t of[1,-1])pn(n,e.secondary,[[.18,.3],[.188,.35],[.186,.41]],.02,(t>0?8:-88)*K,80*K)},straps:(n,e)=>{for(let t of[1,-1])pn(n,e.dark,Rt(Ys,.12,.47,.034,6),.008,(t*28-6)*K,12*K)},lights:(n,e)=>{for(let t of[1,-1])p(n,L(.012,.05,.01,.004,e.accentBlue),t*.2,.33,.06,0,t*.9,0)},grenades:(n,e)=>{for(let t=0;t<3;t++)p(n,Ee(.022,e.metal,10,8),.075+t*.008,.38-t*.06,.15-t*.004)},holo:(n,e)=>{p(n,L(.06,.045,.012,.005,e.dark),.09,.4,.15,0,.35,0),p(n,Gs(.05,.035,e.padGlow),.093,.4,.158,0,.35,0)},plate:(n,e)=>p(n,ae([[-.05,.05],[.05,.05],[.06,-.03],[0,-.08],[-.06,-.03]],.02,e.secondary,.006),0,.3,.158,.05),sidebags:(n,e)=>{for(let t of[1,-1])p(n,L(.05,.08,.09,.015,e.secondary),t*.18,.12,.02,0,0,0)},knife:(n,e)=>{p(n,L(.03,.17,.02,.008,e.dark),.11,.32,.15,0,.35,.35),p(n,ce(.012,.012,.07,e.metal,8),.14,.43,.14,0,.35,.35)},med:(n,e)=>{p(n,L(.06,.05,.03,.01,e.accentWhite),.1,.43,.13,0,.35,0),p(n,Gn(.034,.01,.004,e.accentBlue),.103,.43,.147,0,.35,0),p(n,Gn(.01,.034,.004,e.accentBlue),.103,.43,.147,0,.35,0)}};function k_(n){return(e,t)=>{ln(e,t,n.k||1,{pack:n.pack});for(let i of n.add||[])Dc[i](e,t)}}var O_=[["ranger","Ranger","Long-range kit with bedroll and webbing.",{pack:"roll",add:["straps","pouches2"]}],["grenadier","Grenadier","Chest-slung grenades and ammo pouches.",{add:["straps","grenades","pouches3"]}],["sapper","Sapper","Twin pressurized tanks and a charge bandolier.",{pack:"tank",add:["band","sidebags"]}],["pilot","Pilot","Low-profile flight vest with status lights.",{pack:"none",add:["gorget","lights","holo"]}],["medic","Field Medic","Medical webbing and side kits.",{add:["straps","med","sidebags"]}],["recon","Recon","Long-range radio pack and chest knife.",{pack:"radio",add:["straps","knife"]}],["siege","Siege","Reinforced plate with raised gorget.",{k:1.1,add:["pecs","gorget","plate"]}],["para","Paratrooper","Jump-jet harness for orbital drops.",{pack:"jet",add:["straps"]}],["demo","Demolitions","Power-cell rack and breaching charges.",{pack:"cells",add:["band","pouches3"]}],["marksman","Marksman","Light vest with chest knife and mag pouches.",{add:["knife","pouches2","lights"]}],["tanker","Tanker","Crew armor with side bags and sternum plate.",{k:1.06,add:["plate","sidebags","gorget"]}],["engineer","Engineer","Pressure tanks and a holo-display.",{pack:"tank",add:["holo","pouches2","sidebags"]}],["commando","Commando","Bedroll, bandolier, blade, grenades.",{pack:"roll",add:["band","knife","grenades"]}],["rampart","Rampart","Slatted heavy plate built to soak fire.",{k:1.12,add:["pecs","slats3","gorget"]}],["tactician","Tactician","Command radio, holo-display, plate insignia.",{pack:"radio",add:["holo","lights","plate"]}],["specops","Spec Ops","Stripped-down webbing for quiet work.",{pack:"none",add:["straps","knife","pouches3"]}],["gunner","Heavy Gunner","Power cells and a full ammo bandolier.",{k:1.08,pack:"cells",add:["band","pecs","sidebags"]}],["infiltrator","Infiltrator","Minimal plate with signal lights.",{pack:"none",add:["lights","plate"]}],["jumpmaster","Jumpmaster","Jump-jets, gorget and drop display.",{pack:"jet",add:["gorget","holo","lights"]}],["fortress","Fortress","Maximum plating and a support drone.",{k:1.1,pack:"drone",add:["pecs","slats4","gorget","sidebags"]}]],F_={layers:(n,e)=>{zn(n,e,e.secondary,.07,-.025,-.55,1.04,200),zn(n,e,e.primary,.095,-.085,-.75,.94,180)},layer1:(n,e)=>zn(n,e,e.secondary,.07,-.03,-.6,1,200),fin:(n,e)=>p(n,ae([[-.11,0],[.11,0],[.05,.085],[-.09,.05]],.018,e.secondary,.005),.055,.115,0,0,Math.PI/2,-.32),spikes:(n,e)=>{for(let t of[-.06,0,.06])p(n,$e(.016,.08,e.secondary,6),.08,.13,t,0,0,-.5)},block:(n,e)=>{p(n,L(.03,.12,.2,.012,e.secondary),.15,-.01,0,0,0,-.3),p(n,L(.05,.03,.22,.01,e.primary),.12,.1,0,0,0,-.65)},ring:(n,e)=>p(n,fe([[.075,0],[.08,.06],[.078,.12]],.016,215*K,110*K,e.secondary),.02,.03,0,0,0,-.1),strap:(n,e)=>{p(n,L(.03,.2,.05,.008,e.dark),.115,-.08,0,0,0,-.32),p(n,L(.035,.03,.06,.008,e.metal),.12,-.05,0,0,0,-.32)},lamp:(n,e)=>{p(n,L(.04,.035,.05,.01,e.metal),.1,.06,.1,0,0,-.3),p(n,Ee(.014,e.accentBlue,10,8),.1,.06,.128)},shield:(n,e)=>p(n,ae([[-.1,.07],[.1,.07],[.09,-.12],[0,-.17],[-.09,-.12]],.016,e.secondary,.005),.16,-.05,0,0,Math.PI/2,.3),studs:(n,e)=>Gt(n,e.metal,[[.1,.07,.08,0,0,-.35+Math.PI/2],[.1,.07,-.08,0,0,-.35+Math.PI/2],[.12,.03,0,0,0,-.35+Math.PI/2]],.007),canister:(n,e)=>{p(n,ce(.022,.022,.1,e.metal,12),.04,.12,-.06,Math.PI/2),p(n,ce(.016,.016,.012,e.accentBlue,10),.04,.12,-0)},antenna:(n,e)=>p(n,ce(.004,.003,.3,e.metal,5),.06,.25,-.05,-.15,0,-.2),trim:(n,e)=>p(n,ze(.118,.008,e.secondary,Math.PI*1.2,5,22),.035,.035,0,Math.PI/2,-.32,0,[1,1.15,1])};function B_(n){return(e,t)=>{zn(e,t,n.alt?t.secondary:t.primary,.035,.04,n.rz||-.32,n.sc||1.12,n.arc||220,n.seg||26);for(let i of n.add||[])F_[i](e,t)}}var z_=[["aegis","Aegis","Pauldron with an outer deflector plate.",{add:["shield","studs"]}],["rampart","Rampart","Heavy stacked plates and a riot shield.",{sc:1.2,add:["layers","shield"]}],["spur","Spur","Studded pad with three short spikes.",{add:["spikes","studs"]}],["hawk","Hawk","Faceted pad with a tall fin.",{seg:6,add:["fin"]}],["mantle","Mantle","Wide-coverage pad with collar ring.",{sc:1.2,arc:260,add:["ring","trim"]}],["carapace","Carapace","Layered shell plating.",{add:["layer1","trim","studs"]}],["spike","Impaler","Spiked fin for close-quarters fighting.",{seg:8,add:["spikes","fin"]}],["commsmount","Comms Mount","Pad with mast antenna and signal lamp.",{add:["antenna","lamp"]}],["halberd","Halberd","Angular pad with strap and blade fin.",{seg:6,sc:1.18,add:["fin","strap"]}],["ironside","Ironside","Blocky impact armor.",{sc:1.25,add:["block","studs"]}],["warder","Warder","Collar guard with outer shield.",{add:["ring","shield"]}],["ridge","Ridge","Ridged trim and a coolant canister.",{alt:!0,add:["trim","canister"]}],["cleaver","Cleaver","Wide flat pad with heavy fin.",{sc:1.22,rz:-.45,add:["fin","block"]}],["mortar","Mortar","Pad-mounted canister and layering.",{add:["canister","layer1"]}],["pathlight","Pathlight","Scout pad with search lamp.",{sc:1,add:["lamp","strap"]}],["titan","Titan","Massive tiered pauldron.",{sc:1.3,add:["layers","block","studs"]}],["crusader","Crusader","Shield-faced pad with collar ring.",{seg:8,add:["shield","ring","trim"]}],["brigand","Brigand","Spiked raider pad with strap.",{alt:!0,add:["spikes","strap"]}],["sentry","Watchman","Antenna, lamp and studs for perimeter duty.",{add:["antenna","lamp","studs"]}],["monolith","Monolith","Slab-sided faceted pauldron.",{seg:4,sc:1.25,add:["block","trim"]}]],Rd={screen:(n,e)=>{p(n,L(.014,.08,.06,.006,e.dark),.066,-.12,0),p(n,Gs(.066,.048,e.padGlow),.074,-.12,0,0,Math.PI/2,Math.PI/2)},blade:(n,e)=>{p(n,L(.03,.14,.04,.01,e.metal),.068,-.13,0),p(n,ae([[0,0],[.016,0],[.006,-.3]],.006,e.blade,.002),.076,-.18,.008,0,Math.PI/2)},twinblade:(n,e)=>{Rd.blade(n,e),p(n,ae([[0,0],[.014,0],[.005,-.26]],.006,e.blade,.002),.076,-.17,-.016,0,Math.PI/2)},cuff:(n,e)=>p(n,fe([[.054,-.255],[.072,-.21],[.075,-.18]],.012,0,Math.PI*2,e.secondary,24)),spikes:(n,e)=>{for(let t of[-.06,-.12,-.18])p(n,$e(.012,.05,e.secondary,6),.075,t,0,0,0,-Math.PI/2)},ridges:(n,e)=>{for(let t of[-.08,-.12,-.16])p(n,fe(Rt(Cc,t-.006,t+.006,.004,1),.006,-40*K,260*K,e.dark,24))},launcher:(n,e)=>{p(n,ce(.016,.016,.16,e.metal,10),.06,-.12,.045),p(n,ce(.011,.011,.01,e.accentBlue,10),.06,-.205,.045)},disc:(n,e)=>{p(n,ce(.045,.045,.006,e.accentBlue,24),.074,-.13,0,0,0,Math.PI/2),p(n,ze(.046,.006,e.metal,Math.PI*2,4,24),.075,-.13,0,0,Math.PI/2,0)},cable:(n,e)=>p(n,ze(.05,.006,e.dark,Math.PI*1.1,4,18),.03,-.12,-.04,0,Math.PI/2,0),studs:(n,e)=>Gt(n,e.metal,[[.067,-.06,.02,0,0,Math.PI/2],[.067,-.06,-.02,0,0,Math.PI/2],[.067,-.18,.02,0,0,Math.PI/2],[.067,-.18,-.02,0,0,Math.PI/2]],.006),lamp:(n,e)=>{p(n,L(.02,.03,.04,.006,e.metal),0,-.2,.062),p(n,Ee(.01,e.accentBlue,8,6),0,-.215,.075)},plate:(n,e)=>p(n,ae([[-.03,.06],[.03,.06],[.035,-.08],[0,-.1],[-.035,-.08]],.014,e.secondary,.004),.072,-.12,0,0,Math.PI/2,0),claws:(n,e)=>{for(let t of[-.025,0,.025])p(n,ae([[0,0],[.01,0],[.004,-.09]],.005,e.blade,.002),.045,-.24,t,0,Math.PI/2)},rings:(n,e)=>{for(let t of[-.05,-.2])p(n,fe([[.07,t-.012],[.071,t+.012]],.01,0,Math.PI*2,e.secondary,24))}};function H_(n){return(e,t)=>{Ur(e,t);for(let i of n.add||[])Rd[i](e,t)}}var V_=[["brawler","Brawler","Studded knuckle-duster gauntlet.",{add:["studs","rings"]}],["datalink","Datalink","Wrist computer with data cable.",{add:["screen","cable"]}],["grapple","Grapple","Forearm grapple launcher.",{add:["launcher","ridges"]}],["spiked","Spiked","Spiked outer plating.",{add:["spikes","cuff"]}],["siegebreaker","Siegebreaker","Armored plate and reinforced cuff.",{add:["plate","cuff","studs"]}],["arc","Arc Emitter","Projected energy buckler.",{add:["disc","ridges"]}],["fieldkit","Field Kit","Display, lamp and cable for field repairs.",{add:["screen","lamp","cable"]}],["ironfist","Ironfist","Heavy rings and studs.",{add:["rings","studs","plate"]}],["claw","Talon Claw","Three short punch blades.",{add:["claws","ridges"]}],["bracer","Bracer","Classic ridged bracer.",{add:["ridges","cuff"]}],["launcher","Launcher","Wrist launcher with targeting display.",{add:["launcher","screen"]}],["shield","Shield Emitter","Buckler emitter with studded housing.",{add:["disc","studs","cuff"]}],["engineer","Engineer","Tool lamp, cable and outer plate.",{add:["lamp","cable","plate"]}],["riot","Riot","Outer plate, rings and spikes.",{add:["plate","rings","spikes"]}],["fencer","Fencer","Single deployed blade with a ridged guard.",{add:["blade","ridges"]}],["scoutband","Scout Band","Compact display and lamp.",{add:["screen","lamp"]}],["heavycuff","Heavy Cuff","Oversized armored cuff with rings.",{add:["cuff","rings","studs"]}],["twinblade","Twin Blade","Paired forearm blades.",{add:["twinblade","cuff"]}],["commander","Commander","Command display and buckler emitter.",{add:["screen","disc"]}],["phalanx","Phalanx","Spiked plate with launcher.",{add:["plate","spikes","launcher"]}]],G_={strap:(n,e)=>p(n,fe(Rt($s,-.2,-.185,.008,1),.006,0,Math.PI*2,e.dark)),strap2:(n,e)=>p(n,fe(Rt($s,-.32,-.305,.008,1),.006,0,Math.PI*2,e.dark)),pouch:(n,e)=>{p(n,L(.05,.09,.1,.016,e.secondary),-.112,-.14,0),p(n,L(.054,.03,.104,.008,e.dark),-.114,-.1,0)},pouchFront:(n,e)=>{p(n,L(.08,.08,.04,.014,e.secondary),-.02,-.18,.1),p(n,L(.084,.024,.044,.006,e.dark),-.02,-.145,.1)},holster:(n,e)=>{p(n,L(.045,.19,.1,.014,e.dark),-.118,-.17,0),p(n,L(.04,.1,.045,.01,e.metal),-.118,-.04,-.025,-.25)},knife:(n,e)=>{p(n,L(.032,.21,.045,.012,e.dark),-.1,-.2,.075,.12,0,.2),p(n,ce(.015,.015,.08,e.metal,8),-.088,-.06,.06,.12,0,.2)},canisters:(n,e)=>{for(let t of[-.035,.04])p(n,ce(.028,.028,.12,e.secondary,12),-.12,-.13,t),p(n,ce(.02,.02,.02,e.accentBlue,10),-.12,-.06,t)},medkit:(n,e)=>{p(n,L(.06,.11,.12,.02,e.accentWhite),-.115,-.14,.01),p(n,Gn(.004,.05,.016,e.accentBlue),-.146,-.14,.01),p(n,Gn(.004,.016,.05,e.accentBlue),-.146,-.14,.01)},grenades:(n,e)=>{for(let t=0;t<3;t++)p(n,Ee(.022,e.metal,10,8),-.06+t*.045,-.19,.095-Math.abs(t-1)*.01)},radio:(n,e)=>{p(n,L(.045,.12,.07,.012,e.dark),-.115,-.13,-.04),p(n,ce(.004,.004,.18,e.metal,5),-.115,0,-.06)},mags:(n,e)=>{for(let t=0;t<3;t++)p(n,L(.03,.09,.05,.008,e.metal),-.05+t*.035,-.15,.1)},tool:(n,e)=>{p(n,L(.02,.18,.025,.006,e.metal),-.11,-.16,-.06,.1),p(n,ze(.022,.008,e.metal,Math.PI*1.4,4,12),-.11,-.06,-.07,0,Math.PI/2,0)},hatchet:(n,e)=>{p(n,ce(.011,.011,.24,e.dark,8),-.11,-.17,-.07,.15),p(n,ae([[0,0],[.07,.02],[.07,-.05],[0,-.03]],.008,e.blade,.002),-.11,-.04,-.09,.15,-Math.PI/2,0)},flares:(n,e)=>{for(let t=0;t<3;t++)p(n,ce(.011,.011,.11,e.secondary,8),-.11,-.15,-.03+t*.03),p(n,ce(.011,.011,.015,e.accentBlue,8),-.11,-.09,-.03+t*.03)},drone:(n,e)=>{p(n,ce(.05,.05,.02,e.secondary,18),-.12,-.15,0,0,0,Math.PI/2),p(n,ce(.018,.018,.024,e.accentBlue,12),-.122,-.15,0,0,0,Math.PI/2)},case:(n,e)=>p(n,L(.11,.14,.035,.01,e.secondary),0,-.17,-.1),beacon:(n,e)=>{p(n,ce(.022,.022,.08,e.metal,12),-.115,-.12,.04),p(n,Ee(.02,e.accentBlue,10,8),-.115,-.07,.04)}};function W_(n){return(e,t)=>{for(let i of n.add)G_[i](e,t)}}var X_=[["grenadier","Grenade Rig","Three fragmentation grenades on a thigh strap.",["strap","grenades"]],["radioman","Radio","Thigh-mounted field radio.",["strap","radio"]],["magazines","Mag Carrier","Three spare magazines up front.",["strap","mags"]],["mechanic","Mechanic","Wrench and tool pouch.",["strap","tool","pouch"]],["woodsman","Hatchet","Survival hatchet and pouch.",["strap","hatchet","pouchFront"]],["signal","Signal Flares","Three emergency flares.",["strap","flares"]],["dronebay","Drone Dock","Folded recon drone.",["strap","drone"]],["courier","Courier","Rear document case and front pouch.",["strap","case","pouchFront"]],["beacon","Beacon","Rescue beacon and pouch.",["strap","beacon","pouch"]],["gunslinger","Gunslinger","Holster with spare magazines.",["strap","holster","mags"]],["survivor","Survivalist","Knife, hatchet and flares.",["strap","strap2","knife","hatchet"]],["breacher","Breacher","Grenades, canisters and a tool.",["strap","strap2","grenades","canisters"]],["corpsman","Corpsman","Medkit and flares.",["strap","medkit","flares"]],["operator","Operator","Knife, mags and radio.",["strap","strap2","knife","mags","radio"]],["scavenger","Scavenger","Tool, case and pouch.",["strap","tool","case","pouchFront"]],["pathfinder","Pathfinder","Beacon, flares and front pouch.",["strap","beacon","pouchFront"]],["sapper","Sapper","Canisters and a demolition case.",["strap","canisters","case"]],["duelist","Quickdraw","Low-slung holster with a blade.",["strap2","holster","knife"]],["technician","Technician","Drone, radio and tool.",["strap","strap2","drone","tool"]],["loaded","Fully Loaded","Everything that fits.",["strap","strap2","pouch","mags","grenades","case"]]],q_={plate:(n,e)=>p(n,fe([[.064,-.13],[.07,-.06],[.064,0]],.014,-55*K,110*K,e.secondary)),greave:(n,e)=>p(n,fe([[.058,-.36],[.08,-.2],[.084,-.12],[.076,-.04]],.014,-95*K,190*K,e.secondary)),thigh:(n,e)=>p(n,fe([[.07,.03],[.085,.1],[.09,.15]],.016,-70*K,140*K,e.secondary)),spike:(n,e)=>p(n,$e(.016,.07,e.secondary,6),0,0,.09,Math.PI/2),sides:(n,e)=>{for(let t of[1,-1])p(n,Ee(.035,e.secondary,12,6,0,Math.PI*2,0,Math.PI/2),t*.058,0,0,0,0,-t*Math.PI/2,[1,.5,1])},ridges:(n,e)=>{for(let t of[-.16,-.22,-.28])p(n,fe(Rt(bd,t-.005,t+.005,.02,1),.006,-80*K,160*K,e.dark))},lamp:(n,e)=>{p(n,L(.03,.02,.02,.006,e.metal),0,-.1,.085),p(n,L(.022,.008,.006,.002,e.accentBlue),0,-.1,.096)},studs:(n,e)=>Gt(n,e.metal,[[.03,-.1,.083],[-.03,-.1,.083],[.03,-.25,.088],[-.03,-.25,.088]],.006),cap2:(n,e)=>p(n,Ee(.04,e.primary,14,6,0,Math.PI*2,0,Math.PI/2),0,-.045,.05,Math.PI/2+.3,0,0,[1,.5,1.1]),fin:(n,e)=>p(n,ae([[0,0],[.08,0],[.03,.05]],.012,e.secondary,.004),0,.02,.07,0,-Math.PI/2,0)};function Y_(n){return(e,t)=>{Nr(e,t,n.r||.05);for(let i of n.add||[])q_[i](e,t)}}var $_=[["spiked","Spiked","Knee cap with a forward spike.",{r:.052,add:["spike"]}],["skirmisher","Skirmisher","Cap with side guards.",{add:["sides"]}],["ridged","Ridged","Ridged shin plating.",{add:["plate","ridges"]}],["patrol","Patrol","Shin lamp for night marches.",{add:["plate","lamp"]}],["bolted","Bolted","Riveted greaves.",{add:["greave","studs"]}],["layered","Layered","Double-plated knee.",{r:.056,add:["cap2","plate"]}],["raider","Raider","Spiked greaves.",{add:["greave","spike"]}],["thighguard","Thigh Guard","Covers the lower thigh too.",{add:["thigh","sides"]}],["finned","Finned","Knee fin and shin plate.",{add:["fin","plate"]}],["sentinel","Bastion","Full side and front guards.",{r:.06,add:["sides","greave","thigh"]}],["scoutk","Scout","Light cap with lamp.",{r:.044,add:["lamp"]}],["crusher","Crusher","Huge cap and studded greaves.",{r:.066,add:["greave","studs","cap2"]}],["striker","Striker","Spiked, finned and ridged.",{add:["spike","fin","ridges"]}],["grenadierk","Trench","Ridged greave with side guards.",{add:["greave","ridges","sides"]}],["nightops","Night Ops","Thigh plate and lamp.",{add:["thigh","lamp","plate"]}],["juggernaut","Juggernaut","Every plate available.",{r:.066,add:["greave","thigh","sides","studs"]}],["ranger","Ranger","Layered cap and ridges.",{add:["cap2","ridges"]}],["knight","Knight","Fin, sides and full greave.",{r:.058,add:["fin","sides","greave"]}],["bruiser","Bruiser","Spike, studs and thigh guard.",{r:.06,add:["spike","studs","thigh"]}],["vanguardk","Forward","Layered cap, lamp and greave.",{add:["cap2","lamp","greave"]}]];function qs(n,e,t,i=0){return e.map(([s,r,a,o],l)=>(n[s]=t(o),{id:s,name:r,desc:a,price:I_[l]+i}))}var Ji={helmet:qs(Uc,N_,U_,200),chest:qs(Nc,O_,k_),shoulder:qs(po,z_,B_),wrist:qs(Ed,V_,H_),utility:qs(Td,X_.map(([n,e,t,i])=>[n,e,t,{add:i}]),W_),knees:qs(Ad,$_,Y_)};function Dr(n,e,{h:t=.13,w:i=.075,slots:s=!0,x:r=.125}={}){for(let a of[1,-1])if(p(n,L(i,t,.27,.018,e.primary),a*r,.47,-.01,0,0,a*-.12),p(n,L(i*.9,t*.6,.05,.012,e.primary),a*(r+.005),.46,.13,.35,0,a*-.12),s)for(let o of[.07,-.06])p(n,L(i*.55,.012,.04,.003,e.dark),a*r,.47+t/2,o,0,0,a*-.12)}function Z_(n,e,t=3,i=.3){for(let s of[1,-1])for(let r=0;r<t;r++)p(n,L(.012,.012,.07,.004,e.dark),s*.218,i-r*.03,.05,0,s*.5,0)}function J_(n,e,t=.2){for(let i of[1,-1])p(n,L(.02,.05,.03,.006,e.dark),i*.215,t,.03),p(n,L(.006,.03,.008,.002,e.accentWhite),i*.227,t,.03)}var K_={bastionplate(n,e){ln(n,e,1.04),Dr(n,e),Z_(n,e),p(n,ae([[-.07,.04],[.07,.04],[.05,-.05],[-.05,-.05]],.03,e.secondary,.008),0,.15,.15,-.15),p(n,L(.05,.02,.012,.004,e.dark),0,.42,.155)},rockslide(n,e){ln(n,e,1.08);for(let t of[1,-1])p(n,ae([[0,.06],[.12,.05],[.13,-.04],[.02,-.07]],.04,e.primary,.01),t*.02,.37,.16,0,t>0?0:Math.PI,0),p(n,ae([[0,.04],[.09,.03],[.1,-.04],[.01,-.05]],.035,e.primary,.01),t*.03,.22,.155,0,t>0?0:Math.PI,0),p(n,L(.07,.1,.24,.02,e.primary),t*.17,.44,-.01,0,0,t*-.3);p(n,L(.05,.07,.03,.01,e.primary),0,.06,.13),p(n,ae([[-.05,.03],[.05,.03],[.03,-.03],[-.03,-.03]],.03,e.primary,.008),0,.29,.17)},carrier(n,e){ln(n,e),Dr(n,e,{h:.1}),p(n,L(.035,.3,.02,.006,e.dark),0,.3,.165);for(let t of[.4,.3,.2])p(n,L(.05,.016,.026,.004,e.metal),0,t,.172);for(let t of[1,-1])p(n,L(.012,.22,.014,.004,e.dark),t*.11,.33,.16),p(n,L(.04,.02,.012,.004,e.dark),t*.12,.25,.165);p(n,L(.08,.04,.012,.004,e.dark),0,.27,-.2)},sensorrig(n,e){ln(n,e),Dr(n,e),p(n,L(.17,.055,.05,.012,e.dark),0,.12,.14);for(let t=0;t<4;t++)p(n,L(.024,.03,.01,.004,e.metal),-.054+t*.036,.12,.166);p(n,L(.12,.006,.006,.002,e.accentBlue),0,.148,.163);for(let t of[1,-1])for(let i of[.4,.36])p(n,L(.03,.014,.01,.003,e.dark),t*.07,i,.152)},wedge(n,e){ln(n,e),Dr(n,e,{h:.16,w:.07,x:.12}),p(n,ae([[-.16,.12],[-.08,.12],[0,-.03],[.08,.12],[.16,.12],[.05,-.17],[-.05,-.17]],.035,e.primary,.01),0,.3,.155),p(n,L(.06,.07,.03,.01,e.primary),0,.1,.14),p(n,L(.03,.008,.008,.003,e.accentWhite),0,.125,.157),J_(n,e)},desertcarrier(n,e){ln(n,e,1.03),p(n,ae([[-.16,.06],[.16,.06],[.13,-.05],[-.13,-.05]],.03,e.primary,.01),0,.33,.16),p(n,ae([[-.045,.03],[.045,.03],[.035,-.04],[0,-.06],[-.035,-.04]],.03,e.primary,.008),0,.22,.165);for(let[t,i]of[[-.015,.23],[.015,.23],[0,.2]])p(n,ce(.004,.004,.006,e.dark,6),t,i,.182,Math.PI/2);for(let t of[1,-1])p(n,L(.03,.1,.03,.006,e.dark),t*.2,.3,.06),p(n,L(.032,.03,.034,.006,e.metal),t*.2,.32,.06),p(n,L(.07,.11,.22,.02,e.primary),t*.15,.46,-.01,0,0,t*-.35)},bracerplate(n,e){ln(n,e,1.04),Dr(n,e,{h:.09,slots:!1});for(let t=0;t<3;t++)p(n,L(.06,.012,.012,.003,e.dark),0,.33-t*.025,.165);for(let t of[1,-1])p(n,ae([[0,.05],[.1,.05],[.11,-.04],[0,-.05]],.03,e.primary,.008),t*.05,.32,.158,0,t>0?0:Math.PI,0),p(n,L(.02,.05,.014,.004,e.dark),t*.16,.2,.12,0,t*.6,0),p(n,L(.012,.03,.006,.002,e.metal),t*.166,.2,.128,0,t*.6,0);for(let t=0;t<3;t++)p(n,L(.2-t*.03,.035,.03,.01,e.primary),0,.17-t*.04,.13)},shadowplate(n,e){ln(n,e,1.03),p(n,L(.12,.1,.03,.012,e.primary),0,.3,.165),p(n,L(.09,.07,.012,.008,e.dark),0,.3,.181);let t=p(n,Se(null),.06,.38,.15,0,0,-.75);p(t,L(.045,.34,.03,.01,e.primary),0,0,0);for(let i=-1;i<=1;i++)p(t,L(.03,.03,.012,.004,e.dark),0,i*.09,.018);for(let i of[1,-1])p(n,$e(.008,.016,e.metal,3),i*.13,.22,.15,Math.PI/2)}};Object.assign(Nc,K_);function ai(n,e){let t=p(n,Se(null),.075,.035,0,0,0,-.3,1.25);e(t)}var j_={ribbed:(n,e)=>ai(n,t=>{p(t,L(.16,.15,.24,.035,e.primary),0,0,0),p(t,L(.12,.04,.18,.015,e.primary),-.01,.085,0);for(let i of[.01,-.03])p(t,L(.012,.014,.08,.004,e.dark),.082,i,.02);p(t,L(.05,.02,.012,.004,e.dark),.03,-.06,.12)}),tiered:(n,e)=>ai(n,t=>{p(t,Ee(.13,e.primary,20,10,0,Math.PI*2,0,Math.PI/2),0,-.04,0,0,0,0,[1,1.1,1.05]),p(t,L(.1,.05,.2,.02,e.primary),-.01,.1,0),p(t,L(.07,.04,.16,.015,e.primary),-.01,.14,0),p(t,L(.06,.016,.012,.004,e.dark),.04,-.06,.12)}),inset:(n,e)=>ai(n,t=>{p(t,L(.17,.14,.27,.03,e.primary),0,0,0),p(t,L(.012,.09,.12,.006,e.primary),.09,0,0),p(t,L(.01,.07,.1,.004,e.secondary),.093,0,0),p(t,L(.1,.04,.12,.012,e.primary),-.02,.085,0)}),device:(n,e)=>ai(n,t=>{p(t,L(.15,.15,.23,.035,e.primary),0,0,0),p(t,L(.04,.12,.08,.01,e.dark),.09,0,0),p(t,L(.006,.01,.03,.002,e.accentWhite),.112,.045,0);for(let i of[0,-.03])p(t,L(.012,.012,.05,.004,e.dark),.07,i,-.08);p(t,L(.11,.04,.16,.015,e.primary),-.01,.085,0)}),beacon:(n,e)=>ai(n,t=>{p(t,L(.17,.15,.25,.04,e.primary),0,0,0),p(t,L(.07,.05,.1,.012,e.primary),-.02,.09,0),p(t,L(.012,.05,.035,.004,e.dark),.088,.02,.04),p(t,L(.012,.006,.03,.002,e.accentWhite),.088,-.06,.11),p(t,L(.08,.012,.012,.003,e.dark),.02,-.06,.128)}),peaked:(n,e)=>ai(n,t=>{p(t,ae([[-.12,-.08],[.12,-.08],[.1,.04],[.02,.15],[-.04,.15],[-.1,.04]],.15,e.primary,.02),0,0,0,0,Math.PI/2,0);for(let[i,s]of[[.04,.02],[.04,-.02],[.01,.02],[.01,-.02]])p(t,ce(.005,.005,.006,e.dark,6),.078,i,s,0,0,Math.PI/2);for(let i=0;i<3;i++)p(t,L(.012,.008,.05,.002,e.dark),.078,-.04-i*.012,0)}),antenna:(n,e)=>ai(n,t=>{p(t,ae([[-.12,-.07],[.12,-.07],[.12,.04],[.05,.1],[-.05,.1],[-.12,.04]],.16,e.primary,.016),0,0,0,0,Math.PI/2,0),p(t,L(.012,.07,.04,.004,e.metal),.085,-0,0);for(let i of[-.05,.05])p(t,ce(.006,.006,.12,e.metal,6),0,.15,i,i*3,0,0),p(t,L(.02,.02,.02,.004,e.dark),0,.1,i)}),handle:(n,e)=>ai(n,t=>{p(t,Ee(.13,e.primary,20,10,0,Math.PI*2,0,Math.PI/2),0,-.03,0,0,0,0,[1,.9,1.1]),p(t,L(.15,.06,.22,.02,e.primary),0,-.07,0);for(let i of[.07,-.07])p(t,ae([[-.03,.03],[.03,.03],[.04,0],[.02,-.03],[-.02,-.03],[-.04,0]],.01,e.dark,.003),.09,0,i,0,Math.PI/2,0);p(t,ze(.025,.007,e.dark,Math.PI,4,12),0,.09,0)}),crimsonfacet:(n,e)=>ai(n,t=>{p(t,fe([[.13,-.08],[.135,-.02],[.11,.04],[.06,.08],[0,.09]],.02,-20*K,220*K,e.primary,6),0,0,0,0,0,0,[1,1,1.1]),p(t,L(.09,.03,.08,.01,e.metal),-.01,.09,0),p(t,L(.012,.06,.04,.006,e.metal),.13,-.03,0),p(t,L(.03,.05,.03,.006,e.primary),.12,.02,0)})};Object.assign(po,j_);Object.assign(Uc,xd);function Pd(n,e,t,i){let s=!i,r=(a,o,l)=>{if(!(!s&&i!==a))for(let c of[].concat(o))Ws(c),(l[e[a]]||Object.values(l)[0])(c,t),Mi(c,!0)};return r("helmet",n.helmet,Uc),r("chest",n.chest,Nc),r("shoulderL",n.shoulderL,po),r("shoulderR",n.shoulderR,po),r("wrist",[n.wristL,n.wristR],Ed),r("utility",n.utility,Td),r("knees",[n.kneeL,n.kneeR],Ad),n.chest.userData.emblem}var Ei=Math.PI/180,kr=[[0,-.095],[.08,-.08],[.105,-.04],[.11,0],[.1,.05],[.08,.092],[.052,.12],[.026,.136],[0,.142]],ji=[1.2,1,.55],yo=[[0,-.01],[.085,0],[.09,.045],[.075,.09],[.048,.125],[.02,.142],[0,.146]],_o=[1.12,1,.42],wi=Math.PI/2;function kc(n,e){for(let t=0;t<n.length-1;t++){let[i,s]=n[t],[r,a]=n[t+1];if(e>=s&&e<=a)return i+(r-i)*((e-s)/(a-s||1))}return 0}function Cd(n,e,t,i=4){let s=[];for(let r=0;r<=i;r++){let a=n+(e-n)*r/i;s.push([Math.max(.006,kc(kr,a)+t),a])}return s}var vo=(n,e)=>n.map(([t,i])=>[Math.max(.006,t+e),i]);function Dd(n,e,t){p(n,at(kr,e.skin,28,Math.PI/2,Math.PI),0,0,0,wi,0,0,ji),p(n,at(vo(kr,-.006),e.mouth2,24),0,-.002,0,wi,0,0,[ji[0],1,.06]);for(let r of[1,-1]){for(let a=0;a<9;a++){let o=-.05+a*.022,l=r*kc(kr,o)*ji[0]*.98;p(n,Ee(.012,e.tooth,8,6),l,-.002,o,0,0,0,[.7,.55,1.2]),a>0&&p(n,$e(.0055,.03,e.tooth,5),l*.9,-.016,o,Math.PI+.35,0,0)}p(n,$e(.009,.075,e.tooth,6),r*.034,-.035,.1,Math.PI+.45,0,r*.1),p(n,Ee(.013,e.eye,14,10),r*.121,.014,.04,0,0,0,[.7,1,1.2]),p(n,Gn(.0015,.018,.004,e.dark),r*.1302,.014,.041),p(n,Ee(.012,e.skin,10,8),r*.12,0,.04,0,0,0,[.9,.5,1.8]),p(n,Ee(.007,e.dark,6,5),r*.018,.016,.13),p(n,Ee(.006,e.dark,6,5),r*.094,-.004,.09)}let i=t.jaw=Se(n,0,-.012,-.07,.3);p(i,at(yo,e.skin,24,-Math.PI/2,Math.PI),0,0,0,wi,0,0,_o),p(i,at(vo(yo,-.008),e.mouth2,20),0,.002,.004,wi,0,0,[_o[0],1,.05]),p(i,at(vo(yo,-.03),e.tooth,18,-Math.PI/2,Math.PI),0,-.004,.02,wi,0,0,[_o[0]*.9,.85,.5]);for(let r of[1,-1])for(let a=1;a<9;a++){let o=a*.016;p(i,$e(.005,.026,e.tooth,5),r*kc(yo,o)*_o[0]*.92,.012,o,-.35,0,0)}let s=Se(i,0,.008,.03,-.1);p(s,On(.006,.1,e.mouth2),0,0,.06,Math.PI/2,0,0);for(let r of[1,-1])p(s,On(.0035,.03,e.mouth2),r*.006,0,.13,Math.PI/2,r*.3,0)}function Q_(n,e,t){let i=t.k||1,s=(t.cov||116)*Ei;p(n,fe(vo(kr,.014),.02,Math.PI-s/2,s,e.primary,34),0,0,0,wi,0,0,[ji[0]*i,i,ji[2]*i*1.08]);for(let r of[1,-1])p(n,ae([[0,0],[.1,.004],[.12,-.012],[.01,-.014]],.026,e.secondary,.006),r*.11,.036,-.035,0,-Math.PI/2,-r*.35);for(let r=0;r<3;r++){let a=-.065+r*.055;p(n,fe(Cd(a,a+.045,.026),.012,Math.PI-.35,.7,r%2?e.primary:e.secondary,14),0,0,0,wi,0,0,ji)}p(n,fe(Cd(.085,.138,.022),.014,Math.PI-.9,1.8,e.secondary,16),0,0,0,wi,0,0,ji);for(let r of[1,-1])p(n,ae([[0,.03],[.08,.02],[.07,-.04],[0,-.04]],.016,e.primary,.005),r*.122,-.012,-.08,0,r*Math.PI/2-r*.1,0)}function Id(n,e,{r:t=.22,w:i=75,tilt:s=-.85,y:r=.02,z:a=-.06,mat:o,sy:l=1,split:c=!1}={}){let h=[[.06,0],[.1,.02],[t*.7,.05],[t,.065]],d=p(n,Se(null),0,r,a,s,0,0,[1,l,1]),u=o||e.primary;if(c)for(let f of[1,-1])p(d,fe(h,.014,(f>0?12:-i)*Ei,(i-12)*Ei,u,20),0,0,0,-Math.PI/2,0,0);else p(d,fe(h,.014,-i*Ei,2*i*Ei,u,28),0,0,0,-Math.PI/2,0,0);return{holder:d,prof:h,r:t,w:i}}function Ld(n,e){let t=[];for(let i=0;i<=e;i++){let s=(-n.w+2*n.w*i/e)*Ei;t.push([Math.sin(s)*n.r,Math.cos(s)*n.r,-.065,s])}return t}var Ki={frill:(n,e)=>Ki._f(n,e,{}),frillLarge:(n,e)=>Ki._f(n,e,{r:.3,w:82}),frillTall:(n,e)=>Ki._f(n,e,{r:.26,w:55,sy:1.35,tilt:-.6}),frillSplit:(n,e)=>Ki._f(n,e,{r:.26,w:85,split:!0}),_f(n,e,t){let i=Id(n,e,t);return n.userData.frill=i,i},frillDouble:(n,e)=>{Ki._f(n,e,{r:.28,w:80}),Id(n,e,{r:.2,w:70,tilt:-1.1,mat:e.secondary,z:-.04})},spikes:(n,e)=>{let t=n.userData.frill;if(t)for(let[i,s,r,a]of Ld(t,t.w>70?8:6))p(t.holder,$e(.016,.08,e.secondary,6),i*1.12,s*1.12,r,0,0,-a)},scallops:(n,e)=>{let t=n.userData.frill;if(t)for(let[i,s,r]of Ld(t,10))p(t.holder,Ee(.022,e.secondary,8,6),i*1.02,s*1.02,r,0,0,0,[1,1,.5])},rimGlow:(n,e)=>{let t=n.userData.frill;t&&p(t.holder,ze(t.r*.93,.005,e.glow,2*t.w*Ei,4,32),0,0,-.064,0,0,Math.PI/2-t.w*Ei)},fenestra:(n,e)=>{let t=n.userData.frill;if(t)for(let i of[1,-1])p(t.holder,Ee(.035,e.glow,12,8),i*t.r*.42,t.r*.6,-.052,0,0,0,[1,1.3,.3])},browHorns:(n,e)=>{for(let t of[1,-1])p(n,$e(.02,.2,e.tooth,10),t*.07,.09,.03,1.05,0,-t*.18)},longHorns:(n,e)=>{for(let t of[1,-1])p(n,$e(.026,.32,e.tooth,10),t*.075,.11,0,1,0,-t*.22)},noseHorn:(n,e)=>p(n,$e(.018,.09,e.tooth,8),0,.055,.1,.55,0,0),sideHorns:(n,e)=>{for(let t of[1,-1])p(n,$e(.022,.16,e.secondary,8),t*.16,.03,-.1,0,0,-t*1.25)},glow:(n,e)=>{for(let t of[1,-1])p(n,L(.01,.01,.17,.004,e.glow),t*.045,.074,.01,.12,t*.12,0)},gem:(n,e)=>{p(n,Ee(.02,e.glow,12,10),0,.078,.045),p(n,ze(.022,.006,e.secondary,Math.PI*2,4,16),0,.078,.045,1.2)},crown:(n,e)=>{for(let t=-2;t<=2;t++)p(n,$e(.016,.1-Math.abs(t)*.015,e.secondary,6),t*.035,.085,-.03-Math.abs(t)*.01,-.5,0,-t*.25)},cheekPlates:(n,e)=>{for(let t of[1,-1])p(n,ae([[0,.02],[.12,.02],[.1,-.03],[0,-.04]],.014,e.secondary,.004),t*.135,-.002,-.03,0,t*Math.PI/2,0)}};Object.assign(Ki,{sweptSpikes:(n,e)=>{for(let[t,i,s,r,a]of[[0,.07,-.02,1.25,0],[.05,.06,-.04,.9,-.35],[-.05,.06,-.04,.9,.35]])p(n,ae([[0,0],[.2*r,.03],[.3*r,.11*r],[.12*r,.03]],.022,e.primary,.006),t,i,s+.08,0,Math.PI/2,a)},sweptFin:(n,e)=>{p(n,ae([[0,0],[.18,.02],[.34,.12],[.36,.16],[.14,.06]],.03,e.primary,.008),0,.06,.12,0,Math.PI/2),p(n,ae([[0,0],[.16,.01],[.3,.09],[.12,.04]],.034,e.secondary,.006),0,.055,.1,0,Math.PI/2)},eyeSlits:(n,e)=>{for(let t of[1,-1])p(n,L(.006,.008,.05,.003,e.glow),t*.13,.03,.02,0,t*.2,0)},jawGuards:(n,e)=>{for(let t of[1,-1])p(n,ae([[0,.03],[.1,.02],[.08,-.05],[0,-.06]],.016,e.primary,.005),t*.128,-.03,-.02,0,t*Math.PI/2,0),p(n,$e(.008,.045,e.tooth,6),t*.11,-.07,.06,Math.PI,0,0)},sideBars:(n,e)=>{for(let t of[1,-1])for(let i of[0,.05])p(n,L(.016,.09,.022,.005,e.secondary),t*.13,-.04,i);for(let t of[1,-1])p(n,L(.02,.04,.06,.006,e.primary),t*.135,.01,-.06)}});var Ud=[["bloodfang","Swept blade crest, glowing eye slits and fanged jaw guards.",{add:["sweptSpikes","eyeSlits","jawGuards"]}],["stormcrest","Two-tone swept fin with barred jaw guards.",{add:["sweptFin","eyeSlits","sideBars"]}],["stalker","Low armored cap with a short frill.",{add:["frill"]}],["prowler","Night-raid cap with glowing channels and brow horns.",{add:["frill","glow","browHorns"]}],["crested","Tall ceremonial frill. Marks a veteran.",{add:["frillTall","scallops"]}],["tempest","Long brow horns and a glowing frill rim.",{add:["frill","longHorns","rimGlow"]}],["warlord","Huge spiked double frill of a fleet commander.",{k:1.04,add:["frillDouble","spikes","gem","noseHorn"]}],["asp","Compact cap with a nose horn.",{add:["noseHorn"]}],["cobra","Hood-wide frill like a striking serpent.",{add:["frillLarge","glow"]}],["mamba","Sleek cap with glowing channels.",{add:["glow","cheekPlates"]}],["krait","Split frill with banded plates.",{add:["frillSplit","cheekPlates"]}],["taipan","Spiked frill and nose horn.",{add:["frill","spikes","noseHorn"]}],["adder","Sideways horns for ramming.",{add:["sideHorns","gem"]}],["boomslang","Scalloped frill with a jeweled brow.",{add:["frill","scallops","gem"]}],["viper","Three-horned brawler cap.",{add:["browHorns","noseHorn","cheekPlates"]}],["sidewinder","Split frill with side horns.",{add:["frillSplit","sideHorns"]}],["rattler","Spiked frill rim and glowing channels.",{add:["frill","spikes","glow"]}],["hydra","Crown of short horns over a large frill.",{k:1.03,add:["frillLarge","crown"]}],["wyrm","Elder frill with glowing eye-spots.",{add:["frillTall","fenestra","rimGlow"]}],["drake","Long horns and a scalloped frill.",{add:["frill","longHorns","scallops"]}],["gorgon","Glowing eye-spots and a spiked frill.",{add:["frillLarge","fenestra","spikes"]}],["leviathan","Massive double frill and side horns.",{k:1.05,add:["frillDouble","sideHorns"]}],["naga","Temple cap with crown and gem.",{add:["crown","gem","glow"]}],["coil","Split frill with glowing rim.",{add:["frillSplit","rimGlow","noseHorn"]}],["ferdelance","Lance-horned champion cap.",{add:["frill","longHorns","noseHorn","cheekPlates"]}],["copperhead","Three horns over a scalloped frill.",{add:["frillLarge","scallops","browHorns","noseHorn"]}],["python","Supreme frill: double, spiked, glowing, crowned.",{k:1.06,add:["frillDouble","spikes","rimGlow","longHorns","gem"]}]];function ev(n){return(e,t)=>{e.userData.frill=null,Q_(e,t,n);for(let i of n.add)Ki[i](e,t)}}var Nd=Object.fromEntries(Ud.map(([n,,e])=>[n,ev(e)])),Oc=Object.fromEntries(Ud.map(([n,e])=>[n,e]));var ut=Math.PI/180,tv=[[.13,-.06],[.125,.06],[.14,.18],[.17,.3],[.18,.4],[.17,.48],[.13,.54],[.07,.58]];function kd(n){let e=Se(null),t={root:e,fingers:{}},i=t.pelvis=Se(e,0,1.16,0),s=[1.3,1,.92];p(i,at([[.11,-.1],[.145,-.04],[.15,.02],[.14,.08]],n.suit,22),0,0,0,0,0,0,s),p(i,fe([[.152,.02],[.156,.075]],.02,0,Math.PI*2,n.secondary,30),0,0,0,0,0,0,s),p(i,fe([[.159,.04],[.16,.05]],.006,0,Math.PI*2,n.glow,30),0,0,0,0,0,0,s),p(i,Ee(.03,n.glow,12,8),0,.048,.148),p(i,ze(.036,.008,n.metal,Math.PI*2,6,18),0,.048,.146),p(i,fe([[.1,-.32],[.13,-.18],[.15,-.06],[.155,0]],.014,-24*ut,48*ut,n.primary,20),0,0,.01,0,0,0,[1.3,1,.98]),p(i,fe([[.096,-.3],[.098,-.18],[.1,-.06]],.004,-5*ut,10*ut,n.glow,6),0,0,.03,0,0,0,[1.3,1,1.3]),p(i,fe([[.11,-.3],[.14,-.15],[.155,0]],.014,150*ut,60*ut,n.primary,20),0,0,-.01,0,0,0,[1.3,1,.98]);for(let c of[1,-1])p(i,fe([[.16,-.16],[.168,-.07],[.162,0]],.014,(c>0?60:-120)*ut,60*ut,n.secondary,20),0,0,0,0,0,0,s),Gt(i,n.metal,[[c*.205,-.03,0,0,0,Math.PI/2]],.008);for(let c of[1,-1]){let h=c>0?"L":"R",d=Se(i,c*.13,-.04,0);p(d,at([[.06,-.47],[.075,-.4],[.1,-.26],[.115,-.12],[.11,-.02],[.085,.04]],n.suit),0,0,0,0,0,0,[1,1,1.15]);let u=Se(d,0,-.46,0);p(u,Ee(.075,n.suit),0,0,0),p(u,at([[.042,-.43],[.05,-.34],[.07,-.2],[.072,-.1],[.062,0]],n.suit),0,0,0);let f=Se(u,0,-.42,0);p(f,Ee(.058,n.skin,14,10),0,0,0),p(f,at([[.07,-.3],[.068,-.22],[.072,-.1],[.06,0]],n.skin),0,0,0,0,0,0,[1.15,1,1.05]),p(f,fe([[.075,-.27],[.08,-.18],[.075,-.08]],.016,120*ut,120*ut,n.secondary,18),0,0,0),p(f,$e(.02,.09,n.tooth,6),0,-.02,-.05,-2.3,0,0);let y=Se(f,0,-.3,0);nv(y,n,c),t["thigh"+h]=Se(d),t["shin"+h]=Se(u),c<0&&(t["thigh"+h].scale.x=-1,t["shin"+h].scale.x=-1),t["hipJ"+h]=d,t["kneeJ"+h]=u,t["ankleJ"+h]=f,t["foot"+h]=y}let r=t.torso=Se(i,0,.08,0);p(r,at(tv,n.suit,26),0,0,0,0,0,0,[1.45,1,.95]),t.chest=Se(r,0,.36,0),t.chest.scale.setScalar(1.15);let a=t.neck=Se(r,0,.55,.03);p(a,at([[.095,-.02],[.08,.08],[.07,.16],[.068,.24]],n.skin,16),0,0,0,0,0,0,[1,1,1.15]);for(let c=0;c<4;c++)p(a,$e(.014,.05,n.skin,5),0,.03+c*.06,-.07,-1.9,0,0);let o=t.head=Se(a,0,.25,.02);o.scale.setScalar(1.6),Dd(o,n,t),t.helmet=Se(o);for(let c of[1,-1]){let h=c>0?"L":"R",d=Se(r,c*.35,.49,0);p(d,Ee(.1,n.suit),0,0,0),(t["shoulder"+h]=Se(d)).scale.set(c<0?-1.2:1.2,1.2,1.2),p(d,at([[.06,-.37],[.072,-.3],[.092,-.18],[.1,-.08],[.095,0]],n.suit),0,0,0);let f=Se(d,0,-.37,0);p(f,Ee(.068,n.suit),0,0,0),p(f,at([[.05,-.33],[.056,-.28],[.076,-.15],[.078,-.06],[.066,0]],n.suit),0,0,0),(t["wrist"+h]=Se(f,0,-.16,0)).scale.set(c<0?-1.12:1.12,1.05,1.12);let _=Se(f,0,-.35,0);t.fingers[h]=iv(_,n,c),t["arm"+h]=d,t["elbow"+h]=f,t["hand"+h]=_}let l=[];return e.traverse(c=>{c.isGroup&&l.push(c)}),l.forEach(c=>Mi(c,!1)),{root:e,rig:t}}function nv(n,e,t){p(n,Ee(.095,e.skin,22,16),0,.012,.03,0,0,0,[1.15,.72,1.3]),p(n,Ee(.07,e.skin,16,12),0,0,-.06,0,0,0,[1.05,.75,.9]);for(let i of[1,-1]){let s=Se(n,i*.05,-.005,.11,0,i*.12,0);p(s,Ee(.058,e.skin,18,14),0,0,.02,0,0,0,[.95,.85,1.25]),p(s,Ee(.042,e.skin,16,12),0,-.004,.08,0,0,0,[.95,.85,1]),p(s,Ee(.03,e.tooth,14,10,0,Math.PI*2,0,Math.PI/2),0,.004,.11,.9,0,0,[1,.8,1.2]),p(s,Ee(.044,e.secondary,14,8,0,Math.PI*2,0,Math.PI/2),0,.022,.03,.2,0,0,[1,.45,1.3])}p(n,Ee(.09,e.secondary,18,10,0,Math.PI*2,0,Math.PI/2),0,.03,0,.1,0,0,[1.05,.5,1.2]),p(n,ze(.06,.008,e.glow,Math.PI,4,16),0,.05,0,-Math.PI/2+.1,0,Math.PI,[1.2,1,1])}function iv(n,e,t){p(n,Ee(.055,e.skin,14,10),0,-.03,0,0,0,0,[.75,1.2,1]),p(n,L(.03,.06,.07,.01,e.secondary),t*.035,-.025,0);let i=[];for(let r=0;r<3;r++){let a=(r-1)*.032,o=Se(n,0,-.085,a,(r-1)*.25,0,-t*.3),l={f:o};p(o,On(.015,.05,e.skin),0,-.035,0);let c=Se(o,0,-.07,0,0,0,-t*.45);l.f2=c,i.push(l),p(c,On(.013,.035,e.skin),0,-.025,0),p(c,$e(.012,.055,e.tooth,6),0,-.07,0,Math.PI,0,t*.3)}let s=Se(n,-t*.02,-.04,.05,.9,0,-t*.4);return p(s,On(.016,.045,e.skin),0,-.03,0),p(s,$e(.012,.045,e.tooth,6),0,-.075,0,Math.PI,0,0),i}function Zs(n,e,t=1,i=1,s=1){p(n,Ee(.14,e.primary,22,12,0,Math.PI*2,0,Math.PI*.55),0,.03,-.05,0,0,0,[.88*t,.8*i,1.35*s]),p(n,ae([[-.065,0],[.065,0],[.05,.03],[0,.045],[-.05,.03]],.13,e.secondary,.008),0,.062,.1,.12);for(let r of[1,-1])p(n,ae([[0,.02],[.17,.03],[.2,-.02],[.02,-.05]],.02,e.primary),r*.1,0,-.06,0,r*Math.PI/2,0)}var Fc={stalker(n,e){Zs(n,e),p(n,ae([[0,0],[.28,0],[.33,.05],[.05,.05]],.02,e.secondary),0,.11,.1,0,Math.PI/2)},prowler(n,e){Zs(n,e);for(let t of[1,-1])p(n,ae([[0,0],[.22,.06],[.26,.12],[.03,.05]],.018,e.secondary),t*.11,.05,.04,0,t>0?Math.PI/2+.25:Math.PI/2-.25,0),p(n,L(.015,.02,.2,.005,e.glow),t*.05,.1,0,.1);p(n,L(.04,.03,.28,.01,e.secondary),0,.14,-.04,.1)},crested(n,e){Zs(n,e),p(n,ae([[0,0],[.3,0],[.42,.22],[.3,.2],[.08,.06]],.025,e.secondary),0,.1,.1,0,Math.PI/2),p(n,ae([[0,0],[.26,0],[.36,.17],[.08,.04]],.012,e.glow,.003),0,.125,.07,0,Math.PI/2)},tempest(n,e){Zs(n,e,1.05,1.05,1.05);for(let t of[1,-1]){let i=p(n,Se(null),t*.08,.1,-.08,-.9,0,t*-.35);p(i,$e(.035,.26,e.secondary,10),0,.12,0),p(i,ze(.036,.008,e.glow,Math.PI*2,4,14),0,.02,0,Math.PI/2),p(n,L(.012,.012,.16,.004,e.glow),t*.04,.065,.14,.25,t*.15)}},warlord(n,e){Zs(n,e,1.08,1.1,1.05),p(n,ae([[0,0],[.12,0],[.1,.44],[.04,.36]],.03,e.secondary),0,.08,0,-.25,Math.PI/2);for(let t of[1,-1])p(n,ae([[0,0],[.1,0],[.1,.32],[.04,.26]],.022,e.secondary),t*.07,.07,-.03,-.35,Math.PI/2,t*.3),p(n,ae([[0,0],[.08,0],[.06,.24]],.015,e.glow,.003),t*.05,.1,-.02,-.3,Math.PI/2,t*.15);p(n,L(.17,.04,.05,.015,e.secondary),0,.07,.17,.3)}};function Qi(n,e,t=1){p(n,Ee(.25,e.primary,26,16,0,Math.PI*2,0,Math.PI*.62),0,-.02,0,0,0,0,[1.05*t,.85*t,.78*t]),p(n,Ee(.22,e.secondary,22,10,Math.PI*.25,Math.PI*.5,Math.PI*.35,Math.PI*.3),0,-.02,.03,0,0,0,[1.08*t,.95,.84*t]);for(let i of[1,-1])p(n,ze(.2*t,.005,e.glow,.9,4,18),0,-.02,.012,0,0,i>0?.25:Math.PI-1.15,[1.05,.75,1]),p(n,ae([[0,0],[.09,.03],[.1,-.02],[.01,-.04]],.03,e.secondary,.008),i*.12,.1,.12,.3,i>0?-.5:Math.PI+.5,0);for(let i=0;i<3;i++){let s=-.24+i*.043;p(n,fe([[.121+i*.006,s],[.125+i*.006,s+.034]],.012,-72*ut,144*ut,i%2?e.primary:e.secondary,24),0,0,0,0,0,0,[1.45,1,.95])}p(n,L(.016,.12,.012,.005,e.glow),0,-.2,.128,.1),p(n,ze(.085,.022,e.secondary,Math.PI*2,8,24),0,.15,.02,Math.PI/2-.3,0,0,[1.25,1.1,1]),p(n,Ee(.24,e.primary,22,12,Math.PI*.62,Math.PI*.76,.25,Math.PI*.5),0,-.04,-.02,0,0,0,[1.05*t,.9*t,.85*t]);for(let i=0;i<3;i++)p(n,ae([[0,0],[.09,0],[.03,.06]],.02,e.secondary,.006),0,.08-i*.09,-.22*t+i*.01,-.4,Math.PI/2);p(n,L(.014,.25,.014,.005,e.glow),0,-.02,-.215*t,-.15),Gt(n,e.metal,[[-.17,.05,.13,Math.PI/2,0,0],[.17,.05,.13,Math.PI/2,0,0]],.009),n.userData.emblem=[-.11,.04,.2*t,-.4]}var Bc={skirmish(n,e){Qi(n,e)},raider(n,e){Qi(n,e),p(n,L(.03,.24,.02,.008,e.glow),0,-.04,.205,-.25);for(let t of[1,-1])p(n,L(.12,.03,.03,.01,e.secondary),t*.1,-.14,.15,0,t*.4)},champion(n,e){Qi(n,e,1.06),p(n,Ee(.045,e.glow,14,10),0,.02,.21),p(n,ze(.06,.014,e.secondary,Math.PI*2,8,20),0,.02,.205);for(let t of[1,-1])p(n,ae([[0,0],[.14,.04],[.16,-.04],[.02,-.06]],.03,e.secondary),t*.06,-.1,.17,0,t>0?0:Math.PI,0);n.userData.emblem=[-.13,.1,.205]},overseer(n,e){Qi(n,e,1.05),p(n,ce(.15,.2,.14,e.secondary,18,!0),0,.2,-.03,-.35);for(let t=0;t<3;t++)p(n,ae([[0,0],[.12,0],[.04,.18-t*.03]],.02,e.secondary),0,.12-t*.12,-.24-t*.01,-.3,Math.PI/2);p(n,L(.02,.2,.02,.006,e.glow),0,0,-.235)}},Br={swept(n,e){p(n,Ee(.15,e.primary,22,10,0,Math.PI*2,0,Math.PI/2),.04,0,0,0,0,-.35,[1,.75,1.3]),p(n,Ee(.12,e.secondary,18,8,0,Math.PI*2,0,Math.PI/2),.06,.035,0,0,0,-.35,[1,.6,1.25]),p(n,ze(.148,.011,e.secondary,Math.PI*2,5,28),.04,0,0,Math.PI/2,-.35,0,[1,1.3,1]),p(n,ze(.152,.004,e.glow,Math.PI,4,20),.042,.004,0,Math.PI/2,-.35,0,[1,1.3,1]),Gt(n,e.metal,[[.1,.07,.08,0,0,-.35+Math.PI/2],[.1,.07,-.08,0,0,-.35+Math.PI/2]],.008)},flared(n,e){p(n,Ee(.17,e.primary,22,10,0,Math.PI*2,0,Math.PI/2),.07,0,0,0,0,-.6,[1.1,.6,1.3]),p(n,ae([[0,0],[.18,.06],[.2,-0],[.04,-.04]],.2,e.secondary),.08,.02,0,0,0,.1),p(n,ze(.175,.005,e.glow,Math.PI,4,20),.07,0,0,Math.PI/2,-.6,0,[1.1,1.3,1])},spined(n,e){Br.swept(n,e);for(let t=0;t<3;t++)p(n,$e(.022,.16,e.secondary,6),.06+t*.03,.08-t*.03,-.08+t*.05,-.8,0,-.6)},crescent(n,e){p(n,ae([[0,.12],[.2,.1],[.24,-.06],[.14,.02],[.02,0],[-.02,.06]],.3,e.primary),0,0,0,0,0,-.1),p(n,ae([[.02,.1],[.2,.085],[.22,-.02],[.16,.04],[.03,.03]],.31,e.glow,0),0,.006,0,0,0,-.1)}},sv=[[.06,-.3],[.072,-.22],[.082,-.12],[.082,-.04],[.075,0]];function xo(n,e){p(n,fe(sv,.016,-55*ut,290*ut,e.primary,24),0,.12,0);for(let t of[.1,-.06])p(n,fe([[.085,t-.015],[.088,t+.01]],.012,0,Math.PI*2,e.secondary,24));p(n,ae([[0,0],[.16,0],[.13,.03],[.02,.03]],.02,e.secondary,.006),.075,.08,0,0,Math.PI/2,-Math.PI/2)}var Od={banded(n,e){xo(n,e)},spurred(n,e){xo(n,e),p(n,$e(.025,.18,e.secondary,6),0,.1,-.09,-.5),p(n,$e(.018,.12,e.secondary,6),.03,0,-.085,-.6)},gilded(n,e){xo(n,e);for(let t of[.06,-.02,-.1])p(n,ze(.083,.005,e.glow,Math.PI*2,4,24),0,t,0,Math.PI/2)}},rv=[[.085,-.4],[.11,-.28],[.122,-.14],[.118,-.05]],av=[[.058,-.36],[.076,-.22],[.08,-.12],[.072,-.04]],Fr={strider(n,e,t){p(n,fe(rv,.018,-70*ut,140*ut,t.primary),0,0,0,0,0,0,[1,1,1.18]),p(n,fe([[.1,-.33],[.118,-.2],[.12,-.1]],.014,60*ut,60*ut,t.secondary),0,0,0),p(e,fe(av,.016,110*ut,140*ut,t.primary),0,0,0),p(e,L(.012,.18,.012,.004,t.glow),0,-.2,-.085)},raptor(n,e,t){Fr.strider(n,e,t),p(e,ae([[0,0],[.12,.02],[.18,-.06],[.04,-.05]],.1,t.secondary),0,.02,0,0,Math.PI/2,-.2),Gt(n,t.metal,[[0,-.2,.14],[0,-.3,.12]],.008)},bladed(n,e,t){p(n,fe([[.09,-.42],[.118,-.28],[.13,-.14],[.126,-.04]],.02,-80*ut,160*ut,t.primary),0,0,0,0,0,0,[1,1,1.18]),p(n,fe([[.11,-.35],[.126,-.2],[.128,-.1]],.016,55*ut,70*ut,t.secondary),0,0,0),p(e,fe([[.062,-.38],[.082,-.22],[.086,-.12],[.078,-.03]],.018,100*ut,160*ut,t.primary),0,0,0),p(e,ae([[0,0],[.04,0],[.02,-.28]],.02,t.blade,.003),0,-.04,-.12),p(e,L(.014,.24,.014,.005,t.glow),0,-.2,-.092)}},ov=[400,500,600,700,800,900,1e3,1100,1200,1400,1600,1800,2e3,2200,2500,2800,3200,3600,4e3,5e3],lv={lowcrest:(n,e)=>p(n,ae([[0,0],[.28,0],[.33,.05],[.05,.05]],.02,e.secondary),0,.11,.1,0,Math.PI/2),tallcrest:(n,e)=>p(n,ae([[0,0],[.3,0],[.42,.22],[.3,.2],[.08,.06]],.025,e.secondary),0,.1,.1,0,Math.PI/2),glowcrest:(n,e)=>p(n,ae([[0,0],[.26,0],[.36,.17],[.08,.04]],.012,e.glow,.003),0,.125,.07,0,Math.PI/2),fan:(n,e)=>{for(let t of[-.5,0,.5])p(n,ae([[0,0],[.22,0],[.3,.12],[.06,.05]],.014,e.secondary,.004),t*.12,.11,.02,0,Math.PI/2,t)},double:(n,e)=>{for(let t of[1,-1])p(n,ae([[0,0],[.3,0],[.34,.06],[.05,.05]],.016,e.secondary,.004),t*.045,.1,.1,0,Math.PI/2,t*.2)},backswept:(n,e)=>p(n,ae([[0,0],[.42,.03],[.48,.08],[.05,.045]],.016,e.secondary,.004),0,.115,.1,0,Math.PI/2),horns:(n,e)=>{for(let t of[1,-1]){let i=p(n,Se(null),t*.08,.1,-.08,-.9,0,t*-.35);p(i,$e(.035,.26,e.secondary,10),0,.12,0),p(i,ze(.036,.008,e.glow,Math.PI*2,4,14),0,.02,0,Math.PI/2)}},ram:(n,e)=>{for(let t of[1,-1])p(n,ze(.065,.018,e.secondary,Math.PI*1.35,6,18),t*.115,.05,-.08,0,Math.PI/2,.4)},spikes:(n,e)=>{for(let t=0;t<4;t++)p(n,$e(.016,.08-t*.008,e.secondary,6),0,.13-t*.015,-.03-t*.055,-1.2)},sidefins:(n,e)=>{for(let t of[1,-1])p(n,ae([[0,0],[.22,.06],[.26,.12],[.03,.05]],.018,e.secondary),t*.11,.05,.04,0,t>0?Math.PI/2+.25:Math.PI/2-.25,0)},glow:(n,e)=>{for(let t of[1,-1])p(n,L(.012,.012,.18,.004,e.glow),t*.05,.1,0,.1)},crown:(n,e)=>{p(n,ae([[0,0],[.12,0],[.1,.44],[.04,.36]],.03,e.secondary),0,.08,0,-.25,Math.PI/2);for(let t of[1,-1])p(n,ae([[0,0],[.1,0],[.1,.32],[.04,.26]],.022,e.secondary),t*.07,.07,-.03,-.35,Math.PI/2,t*.3)},snout:(n,e)=>{p(n,L(.085,.016,.2,.006,e.secondary),0,.035,.19,.12),p(n,L(.01,.006,.17,.002,e.glow),0,.045,.19,.12)},cheek:(n,e)=>{for(let t of[1,-1])p(n,ae([[0,.03],[.1,.02],[.08,-.04],[0,-.03]],.014,e.secondary,.004),t*.085,-.01,0,0,Math.PI/2,0)},gem:(n,e)=>{p(n,Ee(.022,e.glow,12,10),0,.105,.11),p(n,ze(.024,.006,e.secondary,Math.PI*2,4,16),0,.105,.11)},hood:(n,e)=>{for(let t of[1,-1])p(n,ae([[0,0],[.12,.07],[.18,0],[.15,-.09],[.04,-.07]],.012,e.primary,.004),t*.09,-0,-.06,0,t*-1.2,0)},tusks:(n,e)=>{for(let t of[1,-1])p(n,$e(.014,.09,e.tooth,8),t*.09,-.05,.08,Math.PI/2+.6,0,t*.2)},antlers:(n,e)=>{for(let t of[1,-1]){let i=p(n,Se(null),t*.06,.12,-.06,-.5,0,-t*.5);p(i,$e(.016,.22,e.secondary,6),0,.11,0),p(i,$e(.01,.1,e.secondary,6),0,.12,0,.8,0,0),p(i,$e(.01,.08,e.secondary,6),0,.06,0,-.8,0,0)}}};function cv(n){return(e,t)=>{Zs(e,t,n.s||1,n.s||1,n.s||1);for(let i of n.add)lv[i](e,t)}}var hv=[["asp","Asp","Low hunting helm with a snout guard.",{add:["lowcrest","snout"]}],["cobra","Cobra","Hooded helm that flares like a striking serpent.",{add:["hood","glow","lowcrest"]}],["mamba","Mamba","Sleek backswept speed helm.",{add:["backswept","glow"]}],["krait","Krait","Banded twin-crest helm.",{add:["double","cheek"]}],["taipan","Taipan","Fanned crest of three blades.",{add:["fan","snout"]}],["adder","Adder","Ram-horned brawler helm.",{add:["ram","spikes"]}],["boomslang","Boomslang","Arboreal hunter with side fins and gem.",{add:["sidefins","gem"]}],["viper","Viper","Tusked ambush helm.",{add:["tusks","lowcrest","cheek"]}],["sidewinder","Sidewinder","Desert helm with spined crown.",{add:["spikes","sidefins"]}],["rattler","Rattler","Hood plates and rattling spines.",{add:["hood","spikes","snout"]}],["hydra","Hydra","Many-horned clan helm.",{s:1.05,add:["horns","fan"]}],["wyrm","Wyrm","Antlered elder helm.",{add:["antlers","gem"]}],["drake","Drake","Tall glowing crest with cheek guards.",{add:["tallcrest","glowcrest","cheek"]}],["gorgon","Gorgon","Hood, tusks and burning gem.",{add:["hood","tusks","gem"]}],["leviathan","Leviathan","Massive ram horns and crown.",{s:1.08,add:["ram","crown"]}],["naga","Naga","Temple helm with gem and twin crests.",{add:["double","gem","glow"]}],["coil","Coil","Spiral-horned stalker.",{add:["ram","backswept"]}],["ferdelance","Fer-de-Lance","Lance-crested champion helm.",{add:["backswept","tallcrest","snout"]}],["copperhead","Copperhead","Antlers, tusks and cheek armor.",{add:["antlers","tusks","cheek"]}],["python","Python","Supreme crown with glowing channels.",{s:1.1,add:["crown","glow","hood","gem"]}]],dv={line:(n,e)=>p(n,L(.03,.24,.02,.008,e.glow),0,-.04,.205,-.25),core:(n,e)=>{p(n,Ee(.045,e.glow,14,10),0,.02,.21),p(n,ze(.06,.014,e.secondary,Math.PI*2,8,20),0,.02,.205)},collar:(n,e)=>p(n,ce(.15,.2,.14,e.secondary,18,!0),0,.2,-.03,-.35),spines:(n,e)=>{for(let t=0;t<3;t++)p(n,ae([[0,0],[.12,0],[.04,.18-t*.03]],.02,e.secondary),0,.12-t*.12,-.24-t*.01,-.3,Math.PI/2)},wings:(n,e)=>{for(let t of[1,-1])p(n,ae([[0,0],[.14,.04],[.16,-.04],[.02,-.06]],.03,e.secondary),t*.06,-.1,.17,0,t>0?0:Math.PI,0)},spikes:(n,e)=>{for(let t of[1,-1])for(let i=0;i<2;i++)p(n,$e(.016,.07,e.secondary,6),t*(.1+i*.05),.08-i*.04,.19-i*.02,Math.PI/2-.3)},gem:(n,e)=>{p(n,Ee(.03,e.glow,12,8),0,.12,.19),p(n,ze(.034,.008,e.metal,Math.PI*2,4,16),0,.12,.188)},ribs:(n,e)=>{for(let t=0;t<3;t++)p(n,ze(.15+t*.01,.004,e.glow,1.2,4,16),0,-.1-t*.04,0,Math.PI/2,0,Math.PI/2-.6,[1.4,1,1])},layer:(n,e)=>p(n,Ee(.23,e.secondary,22,8,Math.PI*.3,Math.PI*.4,Math.PI*.3,Math.PI*.18),0,0,.05,0,0,0,[1.12,.9,.86]),sash:(n,e)=>p(n,ze(.22,.016,e.dark,Math.PI*2,6,32),0,-.02,0,Math.PI/2,.55,0,[1.05,.85,1]),trophies:(n,e)=>{for(let t=0;t<5;t++)p(n,$e(.01,.05,e.tooth,5),-.12+t*.06,-.06-Math.abs(t-2)*.02,.205-Math.abs(t-2)*.012,Math.PI)},studs:(n,e)=>Gt(n,e.metal,[[-.08,.1,.2,Math.PI/2],[.08,.1,.2,Math.PI/2],[-.14,0,.18,Math.PI/2],[.14,0,.18,Math.PI/2]],.009)};function uv(n){return(e,t)=>{Qi(e,t,n.s||1);for(let i of n.add)dv[i](e,t)}}var fv=[["warband","Warband","Clan sash and trophy teeth.",{add:["sash","trophies"]}],["huntersmail","Hunter's Mail","Ribbed glow and core.",{add:["ribs","core"]}],["fangbearer","Fangbearer","Necklace of trophies over spiked plates.",{add:["trophies","spikes"]}],["ironscale","Ironscale","Layered plates and studs.",{add:["layer","studs"]}],["sunforged","Sunforged","Radiant gem with wing plates.",{add:["gem","wings"]}],["bloodsworn","Bloodsworn","Spiked chest and glowing seam.",{add:["spikes","line"]}],["ascendant","Ascendant","High collar and gem.",{s:1.05,add:["collar","gem"]}],["duskmail","Duskmail","Dark sash over ribbed glow.",{add:["sash","ribs"]}],["stormguard","Stormguard","Spinal fins and core.",{add:["spines","core","line"]}],["spinebreaker","Spinebreaker","Spikes, spines and studs.",{add:["spikes","spines","studs"]}],["templeguard","Templeguard","Collar, layered plate and gem.",{s:1.05,add:["collar","layer","gem"]}],["venomcoat","Venomcoat","Ribbed glow and wing plates.",{add:["ribs","wings","line"]}],["ridgeback","Ridgeback","Spinal ridge and layered front.",{add:["spines","layer"]}],["starborn","Starborn","Gem, core and studs.",{add:["gem","core","studs"]}],["oathkeeper","Oathkeeper","Sash, collar and trophies.",{s:1.04,add:["sash","collar","trophies"]}],["riftwalker","Riftwalker","Glowing ribs and spines.",{add:["ribs","spines","gem"]}],["ashen","Ashen","Layered plating with wing guards.",{add:["layer","wings","studs"]}],["crownguard","Crownguard","Collar, spines and core.",{s:1.06,add:["collar","spines","core"]}],["deepscale","Deepscale","Heavy layers and trophies.",{s:1.08,add:["layer","trophies","line"]}],["highborn","Highborn","Every honor of the clan.",{s:1.08,add:["collar","spines","gem","wings","ribs"]}]],pv={spikes:(n,e)=>{for(let t=0;t<3;t++)p(n,$e(.022,.16,e.secondary,6),.06+t*.03,.08-t*.03,-.08+t*.05,-.8,0,-.6)},layer:(n,e)=>p(n,Ee(.12,e.secondary,18,8,0,Math.PI*2,0,Math.PI/2),.1,-.06,0,0,0,-.7,[1,.6,1.2]),fin:(n,e)=>p(n,ae([[-.12,0],[.12,0],[.04,.1],[-.1,.06]],.018,e.secondary,.005),.05,.1,0,0,Math.PI/2,-.35),horn:(n,e)=>p(n,$e(.03,.2,e.secondary,8),.1,.12,-.02,-.3,0,-.9),gem:(n,e)=>p(n,Ee(.02,e.glow,10,8),.1,.09,.1),glowtrim:(n,e)=>p(n,ze(.152,.004,e.glow,Math.PI,4,20),.042,.004,0,Math.PI/2,-.35,0,[1,1.3,1]),studs:(n,e)=>Gt(n,e.metal,[[.1,.07,.08,0,0,-.35+Math.PI/2],[.1,.07,-.08,0,0,-.35+Math.PI/2],[.13,.02,0,0,0,-.35+Math.PI/2]],.008),blade:(n,e)=>p(n,ae([[0,0],[.22,.02],[.05,.05]],.012,e.blade,.003),.12,0,.05,0,Math.PI,-.2)};function mv(n){return(e,t)=>{Br[n.base](e,t);for(let i of n.add)pv[i](e,t)}}var gv=[["thorned","Thorned","Swept plates with a horn.",{base:"swept",add:["horn"]}],["tiered","Tiered","Double-layered guard.",{base:"swept",add:["layer","studs"]}],["finback","Finback","Flared plate with a fin.",{base:"flared",add:["fin"]}],["jeweled","Jeweled","Set with a glowing gem.",{base:"swept",add:["gem","studs"]}],["razor","Razor","Crescent with an edge blade.",{base:"crescent",add:["blade"]}],["bristle","Bristle","Flared with spikes.",{base:"flared",add:["spikes"]}],["sentinelguard","Warden Plate","Layered with fin and trim.",{base:"swept",add:["layer","fin"]}],["horned","Horned","Crescent with horn.",{base:"crescent",add:["horn","gem"]}],["storm","Stormcaller","Flared, glowing trim and gem.",{base:"flared",add:["gem","studs"]}],["ironhide","Ironhide","Studded layered plates.",{base:"spined",add:["layer"]}],["wingblade","Wingblade","Fin and edge blade.",{base:"swept",add:["fin","blade"]}],["crowned","Crowned","Spikes and gem.",{base:"swept",add:["spikes","gem"]}],["moonblade","Moonblade","Crescent with layering and studs.",{base:"crescent",add:["layer","studs"]}],["ravager","Ravager","Horn and spikes.",{base:"flared",add:["horn","spikes"]}],["bastion","Bulwark Plate","Heavy layering with horn.",{base:"flared",add:["layer","horn"]}],["eclipse","Eclipse","Crescent with fin and spikes.",{base:"crescent",add:["fin","spikes"]}],["seraph","Seraph","Swept, glowing, finned.",{base:"swept",add:["glowtrim","fin","gem"]}],["dreadspike","Dreadspike","Spined with horn and blade.",{base:"spined",add:["horn","blade"]}],["overlord","Overlord","Flared, layered, horned.",{base:"flared",add:["layer","horn","studs"]}],["apex","Apex","The most decorated pauldron.",{base:"crescent",add:["horn","gem","fin","layer"]}]],yv={spur:(n,e)=>p(n,$e(.025,.18,e.secondary,6),0,.1,-.09,-.5),rings:(n,e)=>{for(let t of[.06,-.02,-.1])p(n,ze(.083,.005,e.glow,Math.PI*2,4,24),0,t,0,Math.PI/2)},blade:(n,e)=>p(n,ae([[0,0],[.025,0],[.01,-.36]],.008,e.blade,.002),.085,.08,0,0,Math.PI/2),shield:(n,e)=>{p(n,ce(.07,.07,.006,e.glow,24),.09,-.02,0,0,0,Math.PI/2),p(n,ze(.07,.008,e.secondary,Math.PI*2,4,24),.092,-.02,0,0,Math.PI/2,0)},spikes:(n,e)=>{for(let t of[.08,0,-.08])p(n,$e(.014,.06,e.secondary,6),.088,t,0,0,0,-Math.PI/2)},fin:(n,e)=>p(n,ae([[0,0],[.2,0],[.16,.05],[.02,.04]],.016,e.secondary,.005),.08,.1,0,0,Math.PI/2,-Math.PI/2),gem:(n,e)=>p(n,Ee(.018,e.glow,10,8),.088,.02,0),studs:(n,e)=>Gt(n,e.metal,[[.088,.05,.03,0,0,Math.PI/2],[.088,.05,-.03,0,0,Math.PI/2],[.088,-.08,.03,0,0,Math.PI/2],[.088,-.08,-.03,0,0,Math.PI/2]],.007)};function _v(n){return(e,t)=>{xo(e,t);for(let i of n.add)yv[i](e,t)}}var vv=[["razorback","Razorback","Long forearm blade.",["blade"]],["aegisband","Aegis Band","Energy buckler.",["shield"]],["thornguard","Thornguard","Row of spikes.",["spikes"]],["finned","Finned","Swept forearm fin.",["fin"]],["jeweled","Jeweled","Gem-set and studded.",["gem","studs"]],["spurblade","Spurblade","Spur and blade.",["spur","blade"]],["radiant","Radiant","Glow rings and gem.",["rings","gem"]],["bulwark","Bulwark","Buckler and studs.",["shield","studs"]],["ripper","Ripper","Spikes and spur.",["spikes","spur"]],["storm","Storm","Rings and fin.",["rings","fin"]],["executioner","Executioner","Blade with glowing rings.",["blade","rings"]],["warden","Keeper","Fin and buckler.",["fin","shield"]],["impaler","Impaler","Blade and spikes.",["blade","spikes"]],["sunband","Sunband","Gem, rings and studs.",["gem","rings","studs"]],["hookclaw","Hookclaw","Spur, fin and studs.",["spur","fin","studs"]],["phalanx","Phalanx","Buckler and spikes.",["shield","spikes"]],["nightblade","Nightblade","Blade, spur and gem.",["blade","spur","gem"]],["tempestband","Tempest Band","Fin, rings and buckler.",["fin","rings","shield"]],["bonecrusher","Bonecrusher","Studs, spikes and spur.",["studs","spikes","spur"]],["paragon","Paragon","Every enhancement.",["blade","shield","rings","gem"]]],xv={hook:(n,e,t)=>p(e,ae([[0,0],[.12,.02],[.18,-.06],[.04,-.05]],.1,t.secondary),0,.02,0,0,Math.PI/2,-.2),blade:(n,e,t)=>p(e,ae([[0,0],[.04,0],[.02,-.28]],.02,t.blade,.003),0,-.04,-.12),glow:(n,e,t)=>{p(e,L(.014,.24,.014,.005,t.glow),0,-.2,-.092),p(n,L(.014,.2,.014,.005,t.glow),0,-.22,.15,.08)},spikes:(n,e,t)=>{for(let i of[-.12,-.22,-.32])p(n,$e(.016,.07,t.secondary,6),.12,i,.02,0,0,-Math.PI/2)},cap:(n,e,t)=>p(e,Ee(.07,t.secondary,16,8,0,Math.PI*2,0,Math.PI/2),0,0,0,Math.PI/2,0,0,[1.1,.6,1.1]),fins:(n,e,t)=>p(n,ae([[0,0],[.2,0],[.16,.06],[.02,.05]],.016,t.secondary,.005),.12,-.1,0,0,0,-Math.PI/2),studs:(n,e,t)=>Gt(n,t.metal,[[0,-.2,.145],[0,-.3,.125],[.05,-.12,.14]],.008),layer:(n,e,t)=>p(n,fe([[.1,-.2],[.13,-.1],[.13,-.04]],.016,-60*ut,120*ut,t.secondary),0,0,0,0,0,0,[1,1,1.22])};function bv(n){return(e,t,i)=>{Fr[n.base](e,t,i);for(let s of n.add)xv[s](e,t,i)}}var Mv=[["spurred","Spurred","Knee caps and spikes.",{base:"strider",add:["cap","spikes"]}],["glowstride","Glowstride","Glowing energy seams.",{base:"strider",add:["glow"]}],["hooked","Hooked","Hooked knee guards and studs.",{base:"strider",add:["hook","studs"]}],["finned","Finned","Thigh fins.",{base:"strider",add:["fins"]}],["layered","Layered","Double thigh plates.",{base:"strider",add:["layer","cap"]}],["reaver","Reaver","Blades and hooks.",{base:"strider",add:["blade","hook"]}],["thornleg","Thornleg","Spikes and glow.",{base:"strider",add:["spikes","glow"]}],["ironstride","Ironstride","Studded layers.",{base:"bladed",add:["studs","layer"]}],["skyrunner","Skyrunner","Fins and glow.",{base:"strider",add:["fins","glow"]}],["executor","Executor","Bladed with knee caps.",{base:"bladed",add:["cap"]}],["ravager","Ravager","Bladed with spikes.",{base:"bladed",add:["spikes","hook"]}],["moonstride","Moonstride","Layered with glow.",{base:"strider",add:["layer","glow"]}],["carapace","Carapace","Caps, layers and studs.",{base:"strider",add:["cap","layer","studs"]}],["wraithleg","Shadestride","Fins and blades.",{base:"strider",add:["fins","blade"]}],["warstride","Warstride","Bladed with fins.",{base:"bladed",add:["fins","studs"]}],["venomleg","Venomstride","Spikes, hooks and glow.",{base:"strider",add:["spikes","hook","glow"]}],["colossus","Colossus","Bladed with layers and caps.",{base:"bladed",add:["layer","cap"]}],["nightstride","Nightstride","Glowing blades.",{base:"bladed",add:["glow","hook"]}],["tyrant","Tyrant","Fins, spikes and caps.",{base:"bladed",add:["fins","spikes","cap"]}],["sovereign","Sovereign","Every plate and blade.",{base:"bladed",add:["layer","cap","fins","studs","hook"]}]];function Or(n,e,t){return e.map(([i,s,r,a],o)=>(n[i]=t(a),{id:i,name:s,desc:r,price:ov[o]}))}var Js={helmet:Or(Fc,hv,cv),harness:Or(Bc,fv,uv),shoulder:Or(Br,gv,mv),wrist:Or(Od,vv.map(([n,e,t,i])=>[n,e,t,{add:i}]),_v),legs:Or(Fr,Mv,bv)};Object.assign(Bc,{bloodplate(n,e){Qi(n,e,1.04),p(n,ce(.13,.17,.16,e.primary,16,!0),0,.2,-.04,-.3);for(let t of[1,-1])p(n,ae([[0,.08],[.14,.06],[.16,-.06],[.02,-.1]],.04,e.primary,.01),t*.02,.02,.17,0,t>0?0:Math.PI,0),p(n,L(.06,.012,.01,.004,e.glow),t*.09,0,.205,0,0,t*-.3);p(n,L(.025,.2,.02,.008,e.dark),0,.02,.2)},tidewall(n,e){Qi(n,e,1.03);for(let t of[1,-1])p(n,ae([[0,.12],[.16,.08],[.2,-.04],[.06,-.06]],.035,e.secondary,.01),t*.01,.06,.16,0,t>0?0:Math.PI,0),p(n,L(.07,.012,.01,.004,e.glow),t*.08,-.02,.2,0,0,t*.25);p(n,ae([[-.06,0],[.06,0],[0,-.1]],.04,e.secondary,.01),0,-.1,.18),p(n,ze(.1,.02,e.secondary,Math.PI*2,8,24),0,.17,.02,Math.PI/2-.3,0,0,[1.3,1.1,1])}});Object.assign(Br,{hoodspike(n,e){p(n,$e(.14,.3,e.primary,18),.05,.08,0,0,0,-.35,[1,1,1.2]),p(n,ze(.03,.006,e.secondary,Math.PI*2,6,16),.12,.08,.06,0,Math.PI/2,0),p(n,Ee(.14,e.primary,18,6,0,Math.PI*2,Math.PI/2,Math.PI/6),.05,0,0,0,0,-.35,[1,1,1.2])},sweptcrown(n,e){p(n,Ee(.15,e.primary,22,10,0,Math.PI*2,0,Math.PI/2),.04,0,0,0,0,-.35,[1,.85,1.3]);for(let t of[.06,-.06])p(n,ae([[0,0],[.2,.02],[.26,.12],[.06,.05]],.02,e.secondary,.006),.04,.08,t,0,Math.PI/2+(t>0?-.3:.3),-.3);p(n,ze(.152,.005,e.glow,Math.PI,4,20),.042,.004,0,Math.PI/2,-.35,0,[1,1.3,1])}});Object.assign(Fc,Nd);function Fd(n,e,t,i){let s=!i,r=(a,o,l)=>{if(!(!s&&i!==a))for(let c of o)Ws(c),(l[e[a]]||Object.values(l)[0])(c,t),Mi(c,!0)};if(r("helmet",[n.helmet],Fc),r("harness",[n.chest],Bc),r("shoulder",[n.shoulderL,n.shoulderR],Br),r("wrist",[n.wristL,n.wristR],Od),s||i==="legs")for(let a of["L","R"])Ws(n["thigh"+a]),Ws(n["shin"+a]),(Fr[e.legs]||Fr.strider)(n["thigh"+a],n["shin"+a],t),Mi(n["thigh"+a],!0),Mi(n["shin"+a],!0);return n.chest.userData.emblem}var zr=new qt,Bd=new qt,Hc=new qt,Hd=new Cs,Vd=new I(0,-1,0);function Sv(n,e,t){let i=n.root.localToWorld(new I(...t));return e.parent.worldToLocal(i)}function wv(n,e,t){let i=n.root.getWorldQuaternion(new qt),s=e.parent.getWorldQuaternion(new qt).invert();return new I(...t).normalize().applyQuaternion(i).applyQuaternion(s)}function zc(n,e,t,i,s,r,a,o){e.parent.updateMatrixWorld(!0);let l=Sv(n,e,r),c=wv(n,e,a),h=e.position.clone(),d=l.clone().sub(h),u=ro.clamp(d.length(),Math.abs(i-s)+.01,(i+s)*.995),f=d.normalize(),y=ro.clamp((i*i+u*u-s*s)/(2*i*u),-1,1),_=Math.sqrt(1-y*y),g=c.clone().sub(f.clone().multiplyScalar(c.dot(f)));g.lengthSq()<1e-6&&g.set(0,0,o),g.normalize();let m=h.clone().add(f.clone().multiplyScalar(i*y)).add(g.multiplyScalar(i*_)),b=h.clone().add(f.clone().multiplyScalar(u)),v=m.clone().sub(h).normalize();zr.setFromUnitVectors(Vd,v);let T=new I(0,0,o).applyQuaternion(zr),P=b.clone().sub(m),A=P.clone().sub(v.clone().multiplyScalar(P.dot(v))).normalize(),R=Math.atan2(T.clone().cross(A).dot(v),T.dot(A));Bd.setFromAxisAngle(v,R),e.quaternion.copy(Bd.multiply(zr));let z=P.normalize(),M=Math.acos(ro.clamp(v.dot(z),-1,1));t.rotation.set(o>0?-M:M,0,0),e.updateMatrixWorld(!0)}function zd(n,e,t,i,s){e.parent.updateMatrixWorld(!0);let r=n.root.getWorldQuaternion(new qt),a=e.parent.getWorldQuaternion(new qt).invert();Hc.setFromEuler(Hd.set(t,i,s)),e.quaternion.copy(a.multiply(r).multiply(Hc))}function Ev(n,e,t){let i=e==="L"?1:-1,s=n.fingers[e],r={fist:[1.45,1.5],relaxed:[.3,.6],open:[.05,.08],point:[1.45,1.5]}[t]||[.3,.6];s.forEach(({f:o,f2:l},c)=>{let h=r;t==="point"&&c===0&&(h=[.02,.02]),o.rotation.z=-i*h[0],l.rotation.z=-i*h[1]});let a=n.thumbs[e];t==="fist"||t==="point"?a.rotation.set(.9,0,-i*.9):t==="open"?a.rotation.set(.3,0,-i*.15):a.rotation.set(.55,0,-i*.35)}function Tv(n,e,t){let i=e==="L"?1:-1,s={spread:[.3,.45],curl:[1.3,1.4],relaxed:[.6,.7]}[t]||[.3,.45];n.fingers[e].forEach(({f:r,f2:a},o)=>{r.rotation.set((o-1)*(t==="spread"?.35:.15),0,-i*s[0]),a.rotation.z=-i*s[1]})}var Av={arm:[.29,.262],leg:[.43,.43],rest:{L:[0,0,.1],R:[0,0,-.1]}},Rv={arm:[.37,.35],leg:[.46,.42],meta:.3,rest:{L:[-.15,0,.2],R:[-.15,0,-.2]}};function Gd(n,e,t){let i=e==="elite",s=i?Rv:Av,r={...i?Cv:Pv,...t};n.pelvis.position.y=r.py,n.pelvis.rotation.set(...r.pelvis),n.torso.rotation.set(...r.torso),n.neck.rotation.set(...r.neck),n.head.rotation.set(...r.head),n.jaw&&(n.jaw.rotation.x=r.jaw),n.root.updateMatrixWorld(!0);for(let a of["L","R"]){let o=a==="L"?1:-1,l=r["foot"+a],c=l[3]||0,h=l[4]||0,d=n["hipJ"+a],u=n["kneeJ"+a],f=n["ankleJ"+a],y=r["kneePole"+a]||[o*.15,0,1];if(!i)zc(n,d,u,s.leg[0],s.leg[1],l.slice(0,3),y,-1),zd(n,f,h,c,0);else{let g=Math.sqrt(s.meta*s.meta-.016900000000000002),m=[l[0]-Math.sin(c)*.13,l[1]+g,l[2]-Math.cos(c)*.13];zc(n,d,u,s.leg[0],s.leg[1],m,y,-1),u.updateMatrixWorld(!0);let b=f.getWorldPosition(new I),T=n.root.localToWorld(new I(l[0],l[1],l[2])).sub(b).normalize(),P=u.getWorldQuaternion(new qt).invert();zr.setFromUnitVectors(Vd,T),f.quaternion.copy(P.multiply(zr)),zd(n,n["foot"+a],h,c,0)}}for(let a of["L","R"]){let o=a==="L"?1:-1,l=n["arm"+a],c=n["elbow"+a],h=r["elbowPole"+a]||[o*.45,-.1,-1];zc(n,l,c,s.arm[0],s.arm[1],r["hand"+a],h,1);let d=r["handRot"+a]||(i?[.2,0,0]:[.06,0,0]);n["hand"+a].rotation.set(d[0],d[1]*o,d[2]*o);let u=Hc.setFromEuler(Hd.set(...s.rest[a])),f=l.quaternion.clone().invert().multiply(u),y=n["shoulder"+a];y.quaternion.identity().slerp(f,.6),i&&y.rotateZ(-o*.1),(i?Tv:Ev)(n,a,r["grip"+a]||(i?"spread":"relaxed"))}n._base=null}var Pv={py:.97,pelvis:[0,0,0],torso:[0,0,0],neck:[0,0,0],head:[0,0,0],footL:[.12,.09,.03,.12],footR:[-.12,.09,0,-.12],handL:[.28,.88,.04],handR:[-.28,.88,.04]},bo=[{id:"combat",name:"Combat Stance",desc:"Planted feet, lead fist up, ready for anything.",py:.9,pelvis:[.02,.32,-.03],torso:[.1,-.42,.05],head:[.08,.05,.03],footL:[.16,.09,.3,.3],footR:[-.2,.09,-.26,-.3],handL:[.1,1.34,.36],gripL:"fist",elbowPoleL:[1,-.6,-.4],handRotL:[.2,0,-.3],handR:[-.3,.98,.08],gripR:"fist"},{id:"attention",name:"Attention",desc:"Heels together, arms locked, eyes front.",py:.975,footL:[.08,.09,.02,.25],footR:[-.08,.09,.02,-.25],handL:[.255,.9,0],handR:[-.255,.9,0],gripL:"fist",gripR:"fist"},{id:"salute",name:"Salute",desc:"Formal salute to a commanding officer.",py:.975,torso:[-.03,0,0],head:[-.05,0,0],footL:[.08,.09,.02,.25],footR:[-.08,.09,.02,-.25],handL:[.255,.9,0],gripL:"fist",handR:[-.1,1.74,.16],gripR:"open",elbowPoleR:[-1,-.1,.2],handRotR:[0,-1.2,-.3]},{id:"ease",name:"At Ease",desc:"Feet apart, hands clasped behind the back.",py:.95,head:[-.04,0,0],footL:[.2,.09,0,.2],footR:[-.2,.09,0,-.2],handL:[.05,.98,-.2],handR:[-.05,.99,-.21],elbowPoleL:[1,0,-.1],elbowPoleR:[-1,0,-.1],gripL:"relaxed",gripR:"fist"},{id:"relaxed",name:"Relaxed",desc:"Weight on one leg, loose and confident.",py:.95,pelvis:[0,.15,.06],torso:[0,-.1,-.08],head:[.05,.25,.05],footL:[.15,.09,.12,.45],footR:[-.09,.09,-.04,-.15],handL:[.29,.9,.1],handR:[-.24,.92,.06]},{id:"crossed",name:"Arms Crossed",desc:"Unimpressed. Waiting on you.",py:.96,torso:[-.04,0,0],head:[.05,-.1,0],footL:[.16,.09,.03,.2],footR:[-.16,.09,0,-.2],handL:[-.17,1.27,.16],handR:[.17,1.31,.2],gripL:"open",gripR:"fist",elbowPoleL:[1,-1,.3],elbowPoleR:[-1,-1,.5],handRotL:[0,0,1.2],handRotR:[0,0,1.2]},{id:"hips",name:"Hands on Hips",desc:"The classic hero stance.",py:.95,torso:[-.05,0,0],head:[-.08,0,0],footL:[.2,.09,.02,.25],footR:[-.2,.09,.02,-.25],handL:[.21,1.06,.03],handR:[-.21,1.06,.03],gripL:"fist",gripR:"fist",elbowPoleL:[1,0,-.2],elbowPoleR:[-1,0,-.2]},{id:"victory",name:"Victory",desc:"Fist to the sky. Mission accomplished.",py:.94,torso:[-.1,.1,.06],head:[-.3,.1,0],footL:[.2,.09,.06,.3],footR:[-.18,.09,-.04,-.3],handR:[-.22,2.08,.06],gripR:"fist",elbowPoleR:[-1,0,.2],handL:[.33,.98,.12],gripL:"fist"},{id:"flex",name:"Flex",desc:"Double biceps. Peak augmentation.",py:.93,torso:[-.05,0,0],head:[-.05,0,0],footL:[.24,.09,0,.3],footR:[-.24,.09,0,-.3],handL:[.34,1.72,.08],handR:[-.34,1.72,.08],gripL:"fist",gripR:"fist",elbowPoleL:[1,-1,-.1],elbowPoleR:[-1,-1,-.1]},{id:"point",name:"Point",desc:"Target spotted. Move out.",py:.94,pelvis:[0,-.15,0],torso:[.02,-.15,0],head:[.02,-.25,0],footL:[.18,.09,.1,.1],footR:[-.16,.09,-.08,-.4],handR:[-.66,1.56,.3],gripR:"point",elbowPoleR:[-.3,-1,0],handL:[.21,1.06,.03],gripL:"fist",elbowPoleL:[1,0,-.2]},{id:"wave",name:"Wave",desc:"A friendly greeting from the front line.",py:.96,pelvis:[0,.1,.04],head:[0,.15,-.08],footL:[.14,.09,.05,.3],footR:[-.12,.09,-.02,-.2],handR:[-.42,1.78,.16],gripR:"open",elbowPoleR:[-1,-.6,0],handRotR:[0,-1.4,.1],handL:[.28,.9,.06]},{id:"think",name:"Deep Thought",desc:"Calculating the odds.",py:.95,torso:[.06,0,0],head:[.2,0,.12],footL:[.14,.09,.04,.25],footR:[-.14,.09,0,-.25],handL:[-.02,1.16,.2],gripL:"open",elbowPoleL:[1,-.5,-.2],handRotL:[0,0,1.3],handR:[-.03,1.6,.21],gripR:"fist",elbowPoleR:[-.6,-1,.2]},{id:"crouch",name:"Crouch Ready",desc:"Low and coiled, waiting to spring.",py:.66,pelvis:[.15,.1,0],torso:[.3,-.1,0],head:[-.35,0,0],footL:[.24,.09,.18,.35],footR:[-.24,.09,-.12,-.35],kneePoleL:[.6,0,1],kneePoleR:[-.6,0,1],handL:[.2,1.06,.42],handR:[-.14,1,.35],gripL:"fist",gripR:"fist"},{id:"kneel",name:"Hero Kneel",desc:"One knee down, fist planted. Just landed.",py:.55,pelvis:[.1,.1,0],torso:[.38,-.1,0],head:[-.4,0,0],footL:[.17,.09,.34,.15],footR:[-.15,.13,-.44,-.1,.7],kneePoleR:[0,-1,.6],handR:[-.24,.11,.3],gripR:"fist",elbowPoleR:[-1,0,-.3],handL:[.2,.62,.46],gripL:"relaxed"},{id:"sprint",name:"Sprint",desc:"Full speed, mid-stride.",py:.92,pelvis:[.12,0,0],torso:[.28,.12,0],head:[-.3,-.05,0],footL:[.1,.42,.32,0,-.3],footR:[-.1,.12,-.42,0,.6],kneePoleL:[0,-.3,1],handR:[-.16,1.32,.38],gripR:"fist",elbowPoleR:[-.4,-1,0],handL:[.24,1,-.34],gripL:"fist",elbowPoleL:[.4,0,-1]},{id:"lunge",name:"Lunge Strike",desc:"All weight behind one punch.",py:.72,pelvis:[.1,-.25,0],torso:[.15,.15,0],head:[-.15,.1,0],footL:[.16,.09,.5,.1],footR:[-.2,.09,-.46,-.6],handL:[.05,1.3,.85],gripL:"fist",handR:[-.22,1.08,-.06],gripR:"fist",elbowPoleR:[-.5,0,-1]},{id:"aim",name:"Marksman",desc:"Shouldering an invisible rifle.",py:.93,pelvis:[0,-.35,0],torso:[.08,.25,0],head:[.12,.1,.2],footL:[.14,.09,.2,-.1],footR:[-.16,.09,-.14,-.7],handR:[-.1,1.42,.22],gripR:"fist",elbowPoleR:[-1,-.3,-.2],handL:[.04,1.36,.55],gripL:"relaxed",elbowPoleL:[.5,-1,0]},{id:"guard",name:"Guard Up",desc:"Forearms raised, braced for impact.",py:.88,torso:[.12,0,0],head:[.15,0,0],footL:[.18,.09,.14,.2],footR:[-.18,.09,-.12,-.3],handL:[.1,1.62,.34],handR:[-.1,1.55,.3],gripL:"fist",gripR:"fist",elbowPoleL:[.6,-1,.3],elbowPoleR:[-.6,-1,.3],handRotL:[0,0,-.4],handRotR:[0,0,-.4]},{id:"look",name:"Scout",desc:"Shielding the visor, scanning the horizon.",py:.94,pelvis:[0,.2,0],torso:[.05,-.25,0],head:[-.05,-.2,0],footL:[.2,.09,.12,.4],footR:[-.12,.09,-.08,-.1],handR:[-.05,1.82,.22],gripR:"open",elbowPoleR:[-1,-.3,.3],handRotR:[.3,-1.4,0],handL:[.21,1.06,.03],gripL:"fist",elbowPoleL:[1,0,-.2]},{id:"stretch",name:"Stretch",desc:"Loosening up before deployment.",py:.95,torso:[-.06,0,.12],head:[-.1,0,.1],footL:[.22,.09,0,.3],footR:[-.22,.09,0,-.3],handL:[-.02,2.08,.02],handR:[.02,2.08,-.02],gripL:"open",gripR:"open",elbowPoleL:[1,0,0],elbowPoleR:[-1,0,0]}],Cv={py:1.12,pelvis:[0,0,0],torso:[.2,0,0],neck:[.45,0,0],head:[-.65,0,0],jaw:.08,footL:[.17,.05,.05,.15],footR:[-.17,.05,.05,-.15],handL:[.45,1.05,.15],handR:[-.45,1.05,.15]},Mo=[{id:"crouch",name:"Battle Crouch",desc:"Deep predatory stance, claws spread wide.",py:1,pelvis:[.05,-.12,.03],torso:[.42,.12,-.03],neck:[.15,-.05,0],head:[-.5,.05,.08],jaw:.26,footL:[.24,.05,-.28,.4],footR:[-.2,.05,.32,-.15],handL:[.8,1.25,.35],handR:[-.72,1.32,.48]},{id:"tall",name:"Stand Tall",desc:"Upright and proud. A warrior of rank.",py:1.14,torso:[.12,0,0],neck:[.45,0,0],head:[-.58,0,0],jaw:.02,handL:[.44,1,.12],handR:[-.44,1,.12],gripL:"relaxed",gripR:"relaxed"},{id:"roar",name:"Roar",desc:"Arms flung up, jaws wide. A challenge to all.",py:1.08,torso:[-.12,0,0],neck:[.05,0,0],head:[-.15,0,0],jaw:.55,footL:[.24,.05,.02,.35],footR:[-.24,.05,.02,-.35],handL:[.78,2.15,.12],handR:[-.78,2.15,.12],elbowPoleL:[1,-1,-.5],elbowPoleR:[-1,-1,-.5]},{id:"stalk",name:"Stalk",desc:"Creeping low toward the prey.",py:.9,pelvis:[.15,.1,0],torso:[.6,-.05,0],neck:[0,0,0],head:[-.5,.15,0],jaw:.12,footL:[.16,.05,.36,.1],footR:[-.17,.05,-.3,-.2],handL:[.32,.85,.78],handR:[-.42,.95,-.05],gripL:"spread",gripR:"relaxed"},{id:"crossed",name:"Arms Crossed",desc:"Contempt for lesser warriors.",py:1.13,torso:[.1,0,0],neck:[.4,0,0],head:[-.48,-.15,0],jaw:0,handL:[-.2,1.55,.36],handR:[.2,1.6,.4],gripL:"curl",gripR:"curl",elbowPoleL:[1,-1,.2],elbowPoleR:[-1,-1,.4]},{id:"pounce",name:"Pounce",desc:"Lunging forward, claws first.",py:.88,pelvis:[.3,0,0],torso:[.45,0,0],neck:[0,0,0],head:[-.4,0,0],jaw:.42,footL:[.26,.05,-.05,.3],footR:[-.22,.05,-.32,-.3],handL:[.3,1.25,.95],handR:[-.28,1.15,.9],elbowPoleL:[1,-.5,0],elbowPoleR:[-1,-.5,0]},{id:"kneel",name:"Kneel",desc:"One knee down, fist planted in the dirt.",py:.68,pelvis:[.1,.1,0],torso:[.35,-.1,0],neck:[.2,0,0],head:[-.6,0,0],jaw:0,footL:[.2,.05,.42,.15],footR:[-.18,.05,-.5,-.1],kneePoleR:[0,-1,.8],handR:[-.38,.14,.45],gripR:"curl",handL:[.3,.8,.55],gripL:"relaxed"},{id:"claws",name:"Claws Raised",desc:"Talons up at eye level, ready to rend.",py:1,torso:[.3,0,0],neck:[.25,0,0],head:[-.5,0,0],jaw:.35,footL:[.26,.05,.12,.35],footR:[-.24,.05,-.15,-.35],handL:[.42,1.88,.55],handR:[-.42,1.88,.55],elbowPoleL:[1,-1,0],elbowPoleR:[-1,-1,0],handRotL:[-.4,0,0],handRotR:[-.4,0,0]},{id:"howl",name:"Victory Howl",desc:"One fist high. Glory to the clan.",py:1.1,torso:[-.08,.1,.05],neck:[.05,0,0],head:[-.05,.1,0],jaw:.55,footL:[.22,.05,.05,.3],footR:[-.2,.05,-.02,-.3],handR:[-.32,2.5,.12],gripR:"curl",elbowPoleR:[-1,0,0],handL:[.48,1.05,.15],gripL:"relaxed"},{id:"charge",name:"Charge",desc:"Sprinting into battle, arms swept back.",py:1.02,pelvis:[.2,0,0],torso:[.6,0,0],neck:[0,0,0],head:[-.6,0,0],jaw:.3,footL:[.14,.38,.42,0,-.4],footR:[-.14,.05,-.45,0,.3],handL:[.45,1.25,-.5],handR:[-.45,1.25,-.5],elbowPoleL:[1,-.3,.3],elbowPoleR:[-1,-.3,.3]},{id:"guard",name:"Guard",desc:"Forearm raised to block, claw ready to strike.",py:1,pelvis:[0,.25,0],torso:[.35,-.2,0],neck:[.2,0,0],head:[-.5,-.05,0],jaw:.15,footL:[.2,.05,.25,.35],footR:[-.22,.05,-.2,-.2],handL:[.05,1.92,.55],elbowPoleL:[1,-1,.3],gripL:"curl",handRotL:[0,0,-.6],handR:[-.45,1.15,.45]},{id:"lurk",name:"Lurk",desc:"Hunched and still. Something is watching.",py:1,torso:[.7,0,0],neck:[-.1,0,0],head:[-.5,.25,.1],jaw:.05,footL:[.2,.05,0,.25],footR:[-.2,.05,-.05,-.25],handL:[.28,.78,.5],handR:[-.3,.8,.48],gripL:"relaxed",gripR:"relaxed"},{id:"taunt",name:"Taunt",desc:"Beckoning the enemy closer.",py:1.1,pelvis:[0,-.2,0],torso:[.15,.2,.05],neck:[.35,0,0],head:[-.45,.3,.2],jaw:.2,footL:[.2,.05,.1,.3],footR:[-.16,.05,-.08,-.3],handR:[-.28,1.42,.7],gripR:"relaxed",handRotR:[-1.2,0,0],elbowPoleR:[-1,-1,0],handL:[.42,1.22,.02],gripL:"curl",elbowPoleL:[1,0,-.3]},{id:"duel",name:"Duelist",desc:"Side-on stance, one claw forward.",py:1.02,pelvis:[0,.75,0],torso:[.25,-.5,0],neck:[.3,0,0],head:[-.55,-.2,0],jaw:.12,footL:[.08,.05,.38,.6],footR:[-.1,.05,-.3,.9],handL:[.25,1.55,.7],handR:[-.4,1.75,-.25],elbowPoleR:[-1,-.5,-.5]},{id:"scan",name:"Scent the Air",desc:"Head raised, tasting the wind.",py:1.12,torso:[.1,0,0],neck:[.2,.2,0],head:[-.45,.3,0],jaw:.18,handL:[.4,1.12,.3],handR:[-.46,1,.1],gripL:"relaxed",gripR:"relaxed"}];var Ti=[{id:"steel",name:"Steel",hex:"#5b6066"},{id:"silver",name:"Silver",hex:"#a7adb3"},{id:"white",name:"Ivory",hex:"#d9d6cc"},{id:"olive",name:"Drab",hex:"#5e6b4e"},{id:"sage",name:"Sage",hex:"#7f8f6a"},{id:"forest",name:"Forest",hex:"#2f4a33"},{id:"red",name:"Red",hex:"#a3282a"},{id:"crimson",name:"Crimson",hex:"#6e1418"},{id:"coral",name:"Coral",hex:"#d0644f"},{id:"orange",name:"Orange",hex:"#d0741e"},{id:"gold",name:"Gold",hex:"#c79a2e"},{id:"yellow",name:"Yellow",hex:"#d8c13a"},{id:"tan",name:"Tan",hex:"#a68b62"},{id:"brown",name:"Brown",hex:"#5c4230"},{id:"teal",name:"Teal",hex:"#2d7f7a"},{id:"cyan",name:"Cyan",hex:"#3ba8c4"},{id:"blue",name:"Blue",hex:"#2c55a8"},{id:"cobalt",name:"Cobalt",hex:"#24357a"},{id:"navy",name:"Navy",hex:"#18213f"},{id:"violet",name:"Violet",hex:"#5a3a92"},{id:"orchid",name:"Orchid",hex:"#9a5aa8"},{id:"pink",name:"Rose",hex:"#c76b8e"},{id:"charcoal",name:"Charcoal",hex:"#2b2d30"},{id:"black",name:"Onyx",hex:"#141517"},{id:"gunmetal",name:"Gunmetal",hex:"#3d4249"},{id:"slate",name:"Slate",hex:"#4f5d6b"},{id:"sand",name:"Sand",hex:"#c9b48a"},{id:"khaki",name:"Khaki",hex:"#8f8660"},{id:"moss",name:"Moss",hex:"#4e5c2b"},{id:"lime",name:"Lime",hex:"#8cbf3a"},{id:"emerald",name:"Emerald",hex:"#1f8a55"},{id:"mint",name:"Mint",hex:"#7ccfae"},{id:"ice",name:"Ice",hex:"#a9d4e6"},{id:"sky",name:"Sky",hex:"#5f9ed8"},{id:"indigo",name:"Indigo",hex:"#33307a"},{id:"plum",name:"Plum",hex:"#5a2849"},{id:"magenta",name:"Magenta",hex:"#b32f86"},{id:"salmon",name:"Salmon",hex:"#e08a74"},{id:"rust",name:"Rust",hex:"#8c3d1e"},{id:"bronze",name:"Bronze",hex:"#8c6a34"},{id:"copper",name:"Copper",hex:"#b06a3b"},{id:"burgundy",name:"Burgundy",hex:"#4c1222"},{id:"bone",name:"Bone",hex:"#e8e1cf"},{id:"snow",name:"Snow",hex:"#f2f4f5"}],So=[{id:"standard",name:"Standard",price:0,desc:"Field-issue matte coating.",metal:.35,rough:.55},{id:"polished",name:"Polished",price:800,desc:"Hand-buffed plating with a mirror sheen.",metal:.75,rough:.22},{id:"weathered",name:"Weathered",price:600,desc:"Scuffed, sun-baked plates from a long campaign.",metal:.2,rough:.85},{id:"chrome",name:"Chrome",price:3500,desc:"Ceremonial full-reflective alloy.",metal:1,rough:.08},{id:"carbon",name:"Carbon",price:2200,desc:"Woven composite shell. Light and dark.",metal:.1,rough:.4,carbon:!0},{id:"satin",name:"Satin",price:400,desc:"Soft low-gloss sheen.",metal:.45,rough:.38},{id:"gunmetal",name:"Gunmetal",price:500,desc:"Dark, oiled metal plating.",metal:.9,rough:.3,pattern:"brushed"},{id:"brushed",name:"Brushed",price:600,desc:"Fine directional machining marks.",metal:.8,rough:.32,pattern:"brushed"},{id:"ceramic",name:"Ceramic",price:700,desc:"Glossy fired ceramic tiles.",metal:0,rough:.18,pattern:"tiles"},{id:"pearl",name:"Pearl",price:900,desc:"Lustrous nacre coating.",metal:.55,rough:.12},{id:"scarred",name:"Battle-Scarred",price:1e3,desc:"Gouged and burned from a hundred fights.",metal:.4,rough:.65,pattern:"scratches"},{id:"rusted",name:"Rusted",price:1100,desc:"Left out in the rain on a dead world.",metal:.3,rough:.9,pattern:"rust"},{id:"woodland",name:"Woodland Camo",price:1200,desc:"Blotched forest pattern.",metal:.15,rough:.7,pattern:"camo"},{id:"desert",name:"Desert Camo",price:1200,desc:"Sun-faded dune pattern.",metal:.15,rough:.75,pattern:"camo2"},{id:"urban",name:"Urban Camo",price:1400,desc:"Hard-edged city blocks.",metal:.2,rough:.6,pattern:"urban"},{id:"digital",name:"Digital Camo",price:1600,desc:"Pixelated disruption pattern.",metal:.2,rough:.6,pattern:"digital"},{id:"arctic",name:"Arctic Camo",price:1600,desc:"Broken white and grey.",metal:.15,rough:.6,pattern:"arctic"},{id:"tiger",name:"Tiger Stripe",price:1800,desc:"Jungle hunter stripes.",metal:.2,rough:.6,pattern:"tiger"},{id:"hex",name:"Hex Lattice",price:2e3,desc:"Honeycomb armor weave.",metal:.6,rough:.35,pattern:"hex"},{id:"hazard",name:"Hazard",price:2200,desc:"Warning stripes. Stay back.",metal:.3,rough:.5,pattern:"hazard"},{id:"circuit",name:"Circuit",price:2600,desc:"Etched conductive traces.",metal:.7,rough:.3,pattern:"circuit"},{id:"scales",name:"Scaled",price:2800,desc:"Overlapping reptilian scales.",metal:.5,rough:.35,pattern:"scales"},{id:"damascus",name:"Damascus",price:3200,desc:"Folded-steel ripple pattern.",metal:.9,rough:.25,pattern:"damascus"},{id:"forged",name:"Forged",price:3800,desc:"Hammered, hand-forged plates.",metal:.85,rough:.35,pattern:"hammered"},{id:"obsidianf",name:"Volcanic",price:4500,desc:"Black glass veined with cracks.",metal:.6,rough:.1,pattern:"cracks"}],Ks=[{id:"none",name:"None",price:0},{id:"chevron",name:"Chevron",price:0},{id:"star",name:"Star",price:0},{id:"bolt",name:"Bolt",price:300},{id:"crosshair",name:"Crosshair",price:300},{id:"wings",name:"Wings",price:600},{id:"flame",name:"Flame",price:600},{id:"fang",name:"Fang",price:800},{id:"eye",name:"Eye",price:900},{id:"crown",name:"Crown",price:1200},{id:"spear",name:"Spearhead",price:1e3},{id:"atom",name:"Orbit",price:1500},{id:"skull",name:"Skull",price:400},{id:"swords",name:"Crossed Blades",price:500},{id:"anchor",name:"Anchor",price:400},{id:"heart",name:"Heart",price:300},{id:"moon",name:"Crescent Moon",price:400},{id:"sun",name:"Sun",price:500},{id:"paw",name:"Paw",price:600},{id:"claws",name:"Claw Marks",price:700},{id:"trident",name:"Trident",price:800},{id:"hammer",name:"Hammer",price:700},{id:"compass",name:"Compass Star",price:900},{id:"feather",name:"Feather",price:800},{id:"hourglass",name:"Hourglass",price:900},{id:"infinity",name:"Infinity",price:1e3},{id:"shuriken",name:"Shuriken",price:1e3},{id:"snowflake",name:"Snowflake",price:1100},{id:"leaf",name:"Leaf",price:600},{id:"gem",name:"Gem",price:1200},{id:"arrows",name:"Arrows",price:1200},{id:"tower",name:"Tower",price:1400}],Vr=[{id:"none",name:"None",price:0},{id:"circle",name:"Circle",price:0},{id:"shield",name:"Shield",price:0},{id:"hex",name:"Hexagon",price:250},{id:"diamond",name:"Diamond",price:250},{id:"square",name:"Square",price:200},{id:"burst",name:"Burst",price:700},{id:"ring",name:"Ring",price:500},{id:"octagon",name:"Octagon",price:250},{id:"triangle",name:"Triangle",price:250},{id:"invtri",name:"Inverted Triangle",price:250},{id:"pentagon",name:"Pentagon",price:300},{id:"star4",name:"Four Point Star",price:400},{id:"star6",name:"Six Point Star",price:400},{id:"cross",name:"Cross",price:400},{id:"rsquare",name:"Rounded Square",price:300},{id:"oval",name:"Oval",price:300},{id:"dring",name:"Double Ring",price:600},{id:"banner",name:"Banner",price:600},{id:"chevbg",name:"Chevron",price:500},{id:"gear",name:"Gear",price:800},{id:"heater",name:"Heater Shield",price:500},{id:"kite",name:"Kite",price:500},{id:"wreath",name:"Wreath",price:1e3},{id:"flag",name:"Flag",price:700},{id:"split",name:"Split Circle",price:600},{id:"crescent",name:"Crescent",price:600},{id:"badge",name:"Badge",price:900}],wo=[{id:"none",name:"None",price:0,desc:"No armor effect."},{id:"embers",name:"Embers",price:2500,desc:"Smoldering sparks drift up from the armor."},{id:"static",name:"Static",price:3e3,desc:"Arcing electrical discharge crawls over the suit."},{id:"rings",name:"Orbitals",price:3500,desc:"Rings of hard light orbit the wearer."},{id:"motes",name:"Fireflies",price:4e3,desc:"Drifting points of light circle in the air."},{id:"aura",name:"Aura",price:6e3,desc:"A pulsing column of energy. For legends only."},{id:"frost",name:"Frostfall",price:2e3,desc:"Snow drifts down around you.",fx:["fall","#cfefff",80,.06,.25]},{id:"inferno",name:"Inferno",price:4500,desc:"A roaring column of flame.",fx:["rise","#ff5a1a",140,.09,.45]},{id:"toxic",name:"Toxic Fumes",price:2500,desc:"Slow green vapor seeps out.",fx:["rise","#7dff5a",60,.14,.12]},{id:"bloodmoon",name:"Blood Moon",price:3e3,desc:"Crimson motes orbit slowly.",fx:["orbit","#ff2d3c",70,.07,.3]},{id:"helix",name:"Helix",price:3500,desc:"A double spiral of light.",fx:["helix","#4fe0ff",90,.06,.6]},{id:"shockwave",name:"Shockwave",price:3e3,desc:"Pulses ripple out across the floor.",fx:["pulse","#66e0ff",3,0,.5]},{id:"voidswarm",name:"Void Swarm",price:4e3,desc:"A restless cloud of dark sparks.",fx:["swarm","#a35bff",90,.06,.8]},{id:"cyclone",name:"Cyclone",price:4e3,desc:"A spinning funnel of wind-blown sparks.",fx:["vortex","#bfe9ff",120,.05,1.2]},{id:"starlight",name:"Starlight",price:2200,desc:"Gentle white stars hang in the air.",fx:["orbit","#ffffff",60,.05,.15]},{id:"lightning",name:"Lightning Cage",price:3800,desc:"Crackling blue energy.",fx:["flicker","#5fb8ff",110,.06,0]},{id:"sunring",name:"Sun Crown",price:5e3,desc:"A ring of light above the head.",fx:["crown","#ffd76a",60,.07,.7]},{id:"spectral",name:"Spectral",price:4200,desc:"A ghostly green column.",fx:["aura","#7dffb2",40,.05,.3]},{id:"glitch",name:"Glitch",price:3300,desc:"Corrupted magenta pixels.",fx:["flicker","#ff3ad0",90,.07,0]},{id:"pollen",name:"Pollen",price:1800,desc:"Golden specks drift lazily.",fx:["swarm","#ffe066",70,.04,.25]},{id:"ashstorm",name:"Ash Storm",price:2800,desc:"Grey ash whirls about.",fx:["vortex","#9a9a9a",110,.06,.8]},{id:"plasma",name:"Plasma Orbit",price:3600,desc:"Violet bolts circle fast.",fx:["orbit","#b97aff",50,.08,1.4]},{id:"bubbles",name:"Bubbles",price:1500,desc:"Rising bubbles. Inexplicable.",fx:["rise","#9fe8ff",40,.12,.2]},{id:"confetti",name:"Confetti",price:2600,desc:"A celebration that never ends.",fx:["fall","rainbow",120,.06,.35]},{id:"emberhelix",name:"Firewheel",price:4800,desc:"Spiraling embers.",fx:["helix","#ff8a2a",110,.07,.9]},{id:"goldcrown",name:"Halo of Sparks",price:5500,desc:"Gold sparks orbit above the head.",fx:["crown","#fff1a8",100,.05,1.5]}],Wt={helmet:[{id:"vanguard",name:"Vanguard",price:0,desc:"Standard-issue assault helmet with a wide panoramic visor."},{id:"rook",name:"Rook",price:750,desc:"Angular command helmet with a narrow slit visor and comms spine."},{id:"nomad",name:"Nomad",price:1500,desc:"Long-range scout helm with twin optical lenses and a raised crest."},{id:"kestrel",name:"Kestrel",price:1200,desc:"Aerodynamic jump-trooper helmet with swept-back fins."},{id:"bulwark",name:"Bulwark",price:2e3,desc:"Heavy breacher helmet. Triple-layer ceramic plating and rebreather jaw."},{id:"harrier",name:"Harrier",price:3e3,desc:"Aggressive vanguard helm with a blade crest and heavy brow."}],visor:[{id:"gold",name:"Gold",price:0,hex:"#e0a43a",desc:"Polarized gold reflective coating."},{id:"silver",name:"Silver",price:300,hex:"#c8d2da",desc:"High-albedo mirror visor."},{id:"cyan",name:"Cyan",price:400,hex:"#35c2e0",desc:"Low-light enhancement tint."},{id:"emerald",name:"Emerald",price:400,hex:"#2fb36b",desc:"Jungle-pattern spectral filter."},{id:"crimson",name:"Crimson",price:600,hex:"#d03a32",desc:"Thermal-tuned red visor."},{id:"amethyst",name:"Amethyst",price:800,hex:"#9a5ae0",desc:"Experimental violet layering."},{id:"obsidian",name:"Obsidian",price:800,hex:"#20242a",desc:"Blackout visor. Gives nothing away."},{id:"prismatic",name:"Prismatic",price:2500,hex:"#ff7ad9",desc:"Iridescent shifting coating.",prismatic:!0},...[["amber","Amber","#ff9d1a"],["sunset","Sunset","#ff6a3d"],["rose","Rose","#ff7aa8"],["magenta","Magenta","#e03ad0"],["indigo","Indigo","#5a4dff"],["azure","Azure","#3a8dff"],["teal","Teal","#20c2b0"],["lime","Lime","#a6ff3a"],["mint","Mint","#7affc8"],["ice","Ice","#cdf4ff"],["pearl","Pearl","#f0e8f8"],["bronze","Bronze","#b07a3a"],["copper","Copper","#d0703a"],["ruby","Ruby","#b0102a"],["sapphire","Sapphire","#1a3ab0"],["jade","Jade","#1a8a5a"],["smoke","Smoke","#5a5f66"],["midnight","Midnight","#141a3a"],["citrine","Citrine","#ffd23a"]].map(([n,e,t],i)=>({id:n,name:e,hex:t,price:300+i*60,desc:`${e}-tinted reflective coating.`})),{id:"aurora",name:"Aurora",price:4e3,hex:"#3affc8",desc:"Slow-shifting polar lights.",prismatic:!0}],chest:[{id:"standard",name:"Standard",price:0,desc:"Standard torso plating with integrated collar."},{id:"assault",name:"Assault Rig",price:600,desc:"Front-mounted utility pouches for extended deployments."},{id:"vest",name:"Plated Vest",price:900,desc:"Overlapping ablative slats across the chest."},{id:"breacher",name:"Breacher",price:1200,desc:"Diagonal munitions bandolier with charge canisters."},{id:"comms",name:"Commlink",price:1500,desc:"Back-mounted long-range transmitter with whip antenna."},{id:"heavy",name:"Juggernaut",price:2e3,desc:"Reinforced layered cuirass with raised gorget."}],shoulderL:"shoulder",shoulderR:"shoulder",shoulder:[{id:"standard",name:"Standard",price:0,desc:"Curved deflector pauldron."},{id:"layered",name:"Layered",price:500,desc:"Three overlapping articulated plates."},{id:"blade",name:"Blade",price:900,desc:"Angular pauldron with a raised deflector fin."},{id:"bruiser",name:"Bruiser",price:1500,desc:"Oversized impact block for close-quarters work."},{id:"guardian",name:"Guardian",price:1800,desc:"Ringed collar guard with rivetted strap."}],wrist:[{id:"standard",name:"Standard",price:0,desc:"Reinforced forearm guard."},{id:"tactical",name:"Tactical Pad",price:400,desc:"Wrist-mounted holographic data pad."},{id:"cuffed",name:"Cuffed",price:700,desc:"Heavy flared gauntlet cuffs."},{id:"blade",name:"Wrist Blade",price:1600,desc:"Retractable forearm blade, deployed."}],utility:[{id:"pouch",name:"Pouch",price:0,desc:"Basic thigh pouch."},{id:"holster",name:"Holster",price:500,desc:"Sidearm holster on the right thigh."},{id:"knife",name:"Combat Knife",price:700,desc:"Sheathed fighting knife."},{id:"canister",name:"Canisters",price:900,desc:"Pair of coolant canisters."},{id:"medkit",name:"Field Medic",price:1100,desc:"Biofoam medical kit with marking."}],knees:[{id:"standard",name:"Standard",price:0,desc:"Basic knee caps."},{id:"guard",name:"Guard",price:500,desc:"Extended knee guards."},{id:"greaves",name:"Greaves",price:1200,desc:"Full-length shin greaves."},{id:"armored",name:"Armored",price:1800,desc:"Heavy layered leg armor."}]};Wt.helmet.push(...Ji.helmet);Wt.chest.push(...Ji.chest);Wt.shoulder.push(...Ji.shoulder);Wt.wrist.push(...Ji.wrist);Wt.utility.push(...Ji.utility);Wt.knees.push(...Ji.knees);Wt.helmet.push({id:"sentrymk",name:"Sentry",price:2600},{id:"paragon",name:"Paragon",price:2400},{id:"lighthouse",name:"Lighthouse",price:3e3},{id:"seal",name:"Vacuum Seal",price:2800},{id:"breaker",name:"Breaker",price:2700},{id:"overwatch",name:"Overwatch",price:3200},{id:"strider",name:"Strider",price:2900},{id:"bulb",name:"Pressure Pilot",price:3100},{id:"trooper",name:"Drop Trooper",price:2300},{id:"riptide",name:"Riptide",price:2500});Wt.chest.push({id:"bastionplate",name:"Bastion Plate",price:2600,desc:"Tall shoulder yokes, side vents and a sternum plate."},{id:"rockslide",name:"Rockslide",price:2800,desc:"Chunky segmented slabs over chest and abdomen."},{id:"carrier",name:"Plate Carrier",price:2200,desc:"Yoked carrier with a buckled center strap."},{id:"sensorrig",name:"Sensor Rig",price:2700,desc:"Yoked plate with an abdominal sensor module."},{id:"wedge",name:"Wedge",price:3e3,desc:"V-shaped plating with side and chest lights."},{id:"desertcarrier",name:"Desert Carrier",price:2500,desc:"Field carrier with side clips and a center plate."},{id:"bracerplate",name:"Bracer Plate",price:2600,desc:"Layered chest and stacked abdominal plates."},{id:"shadowplate",name:"Shadow Plate",price:2900,desc:"Diagonal sling plate over a squared chest."});Wt.shoulder.push({id:"ribbed",name:"Ribbed",price:1600,desc:"Boxy pauldron with vent slots."},{id:"tiered",name:"Tiered",price:1700,desc:"Domed pad with stepped top plates."},{id:"inset",name:"Inset",price:1500,desc:"Broad pad with a recessed accent panel."},{id:"device",name:"Device Mount",price:1900,desc:"Pauldron carrying a sealed equipment box."},{id:"beacon",name:"Beacon",price:1800,desc:"Pad with an inspection window and lamp."},{id:"peaked",name:"Peaked",price:1700,desc:"Tall pointed pad with sensor dots."},{id:"antenna",name:"Twin Antenna",price:2e3,desc:"Angular pad with paired antennas."},{id:"handle",name:"Carry Handle",price:1600,desc:"Rounded pad with hex plates and a grab handle."},{id:"crimsonfacet",name:"Faceted",price:2100,desc:"Hard-faceted pad with metal inserts."});Wt.helmet.forEach(n=>{Pc[n.id]&&(n.desc=Pc[n.id])});var Wd=n=>n.map(({id:e,name:t,desc:i})=>({id:e,name:t,desc:i,price:0})),en={helmet:[{id:"stalker",name:"Stalker",price:0,desc:"Close-fitting hunter helm with a low swept crest."},{id:"prowler",name:"Prowler",price:900,desc:"Ridged night-raid helm with side fins."},{id:"crested",name:"Crested",price:1500,desc:"Tall ceremonial crest. Marks a veteran of many hunts."},{id:"tempest",name:"Tempest",price:2200,desc:"Twin-horned storm helm with glowing brow channels."},{id:"warlord",name:"Warlord",price:3500,desc:"Towering crown-crest helm worn by fleet commanders."}],harness:[{id:"skirmish",name:"Skirmish",price:0,desc:"Light combat harness."},{id:"raider",name:"Raider",price:800,desc:"Ridged harness with a forward energy channel."},{id:"champion",name:"Champion",price:1600,desc:"Layered plates with a radiant core."},{id:"overseer",name:"Overseer",price:2400,desc:"High-collared command harness with spinal fins."}],shoulder:[{id:"swept",name:"Swept",price:0,desc:"Curved deflector plates."},{id:"flared",name:"Flared",price:700,desc:"Wide upturned pauldrons."},{id:"spined",name:"Spined",price:1200,desc:"Plates fitted with rear-facing spines."},{id:"crescent",name:"Crescent",price:1800,desc:"Sweeping crescent guards with energy seams."}],wrist:[{id:"banded",name:"Banded",price:0,desc:"Segmented forearm bands."},{id:"spurred",name:"Spurred",price:600,desc:"Gauntlets with a rear spur."},{id:"gilded",name:"Glowing",price:1400,desc:"Gauntlets laced with energy filament."}],legs:[{id:"strider",name:"Strider",price:0,desc:"Light thigh and shin plates."},{id:"raptor",name:"Raptor",price:900,desc:"Ridged plates with hooked knee guards."},{id:"bladed",name:"Bladed",price:1700,desc:"Heavy greaves with forward blades."}],energy:[{id:"sky",name:"Azure",price:0,hex:"#4fc8ff",desc:"Standard energy coupling."},{id:"violet",name:"Violet",price:600,hex:"#a35bff",desc:"Sanctified violet plasma."},{id:"venom",name:"Venom",price:600,hex:"#7dff5a",desc:"Unstable green discharge."},{id:"ember",name:"Ember",price:900,hex:"#ff8a2a",desc:"Molten orange core."},{id:"solar",name:"Solar",price:1200,hex:"#ffe066",desc:"Blinding golden radiance."},{id:"blood",name:"Bloodfire",price:1500,hex:"#ff2d3c",desc:"Reserved for those who never retreat."},...[["frost","Frost","#c8f4ff"],["abyss","Abyssal","#2a3aff"],["rose","Rose","#ff6ab0"],["teal","Teal","#2affd0"],["amber","Amber","#ffb02a"],["lilac","Lilac","#d2a6ff"],["toxic","Toxic","#c8ff2a"],["white","White Star","#ffffff"],["magenta","Magenta","#ff2ad8"],["cyan","Cyan","#2ae8ff"],["scarlet","Scarlet","#ff4a2a"],["jade","Jade","#2aff8a"],["indigo","Indigo","#6a4aff"],["gold","Gold","#ffd700"],["coral","Coral","#ff7f6a"],["ice","Glacier","#9ad8ff"],["plasma","Plasma","#8a2aff"],["sun","Sunflare","#fff06a"],["ember","Dying Ember","#c84a1a"],["spirit","Spirit","#aaffee"]].map(([n,e,t],i)=>({id:"e_"+n,name:e,hex:t,price:500+i*100,desc:`${e} energy coupling.`}))],skin:[{id:"slate",name:"Slate",price:0,hex:"#4b4a46",desc:"Common hide tone."},{id:"umber",name:"Umber",price:0,hex:"#5a4636",desc:"Warm dark hide."},{id:"ash",name:"Ash",price:300,hex:"#77756d",desc:"Pale grey hide."},{id:"moss",name:"Moss",price:400,hex:"#4b5a3c",desc:"Swamp-world clans."},{id:"ochre",name:"Ochre",price:500,hex:"#8a6a3a",desc:"Desert-world clans."},{id:"abyss",name:"Abyss",price:800,hex:"#26303a",desc:"Deep-world clans. Rare."},...[["crimson","Crimson","#6a2a26"],["jungle","Jungle","#2f4a2a"],["sand","Sandscale","#a6946a"],["ivory","Ivory","#c8c2b0"],["charcoal","Charcoal","#25262a"],["rust","Rust","#7a4026"],["teal","Teal","#2f5a5a"],["violet","Violet","#4a3a5a"],["albino","Albino","#e6e0d6"],["copper","Copper","#8a5a3a"],["indigo","Indigo","#2e3058"],["emerald","Emerald","#2a6a4a"],["bone","Bone","#b0a890"],["ember","Ember","#8a3a1a"],["frost","Frost","#8aa6b6"],["golden","Golden","#a68a3a"],["venom","Venom","#4a6a1a"],["blood","Bloodscale","#4a1418"],["dusk","Dusk","#5a4a6a"],["obsidian","Obsidian","#121418"]].map(([n,e,t],i)=>({id:"s_"+n,name:e,hex:t,price:300+i*80,desc:`${e} hide.`}))]};en.helmet.push(...Js.helmet);en.harness.push(...Js.harness);en.shoulder.push(...Js.shoulder);en.wrist.push(...Js.wrist);en.legs.push(...Js.legs);en.helmet.push({id:"bloodfang",name:"Bloodfang",price:3400},{id:"stormcrest",name:"Stormcrest",price:3400});en.harness.push({id:"bloodplate",name:"Bloodplate",price:3e3,desc:"High-collared plate with glowing slits."},{id:"tidewall",name:"Tidewall",price:3e3,desc:"Layered two-tone plates with cyan seams."});en.shoulder.push({id:"hoodspike",name:"Hooded Spike",price:2400,desc:"Tall pointed pauldron."},{id:"sweptcrown",name:"Swept Crown",price:2600,desc:"Domed pad with swept blades and glowing trim."});en.helmet.forEach(n=>{Oc[n.id]&&(n.desc=Oc[n.id])});var Yt={spartan:{label:"SPARTAN",slots:[{key:"pose",label:"POSE",items:Wd(bo),focus:"full"},{key:"helmet",label:"HELMET",items:Wt.helmet,focus:"head"},{key:"visor",label:"VISOR",items:Wt.visor,focus:"head",type:"swatchItems"},{key:"chest",label:"CHEST",items:Wt.chest,focus:"chest"},{key:"shoulderL",label:"LEFT SHOULDER",items:Wt.shoulder,focus:"shoulderL",own:"shoulder"},{key:"shoulderR",label:"RIGHT SHOULDER",items:Wt.shoulder,focus:"shoulderR",own:"shoulder"},{key:"wrist",label:"WRIST",items:Wt.wrist,focus:"arms"},{key:"utility",label:"UTILITY",items:Wt.utility,focus:"legs"},{key:"knees",label:"KNEES",items:Wt.knees,focus:"legs"},{key:"finish",label:"ARMOR FINISH",items:So,focus:"full"},{key:"effect",label:"ARMOR EFFECT",items:wo,focus:"full"},{key:"primary",label:"PRIMARY COLOR",type:"color",focus:"full"},{key:"secondary",label:"SECONDARY COLOR",type:"color",focus:"full"},{key:"emblem",label:"EMBLEM",type:"emblem",focus:"chest"}],defaults:{pose:"combat",helmet:"vanguard",visor:"gold",chest:"standard",shoulderL:"standard",shoulderR:"standard",wrist:"standard",utility:"pouch",knees:"standard",finish:"standard",effect:"none",primary:"olive",secondary:"olive",emblemFg:"chevron",emblemBg:"shield",emblemFgColor:"white",emblemBgColor:"charcoal"}},elite:{label:"ELITE",slots:[{key:"pose",label:"POSE",items:Wd(Mo),focus:"full"},{key:"helmet",label:"HELMET",items:en.helmet,focus:"head"},{key:"harness",label:"HARNESS",items:en.harness,focus:"chest"},{key:"shoulder",label:"SHOULDERS",items:en.shoulder,focus:"chest"},{key:"wrist",label:"GAUNTLETS",items:en.wrist,focus:"arms"},{key:"legs",label:"GREAVES",items:en.legs,focus:"legs"},{key:"energy",label:"ENERGY",items:en.energy,focus:"full",type:"swatchItems"},{key:"skin",label:"HIDE",items:en.skin,focus:"head",type:"swatchItems"},{key:"finish",label:"ARMOR FINISH",items:So,focus:"full"},{key:"effect",label:"ARMOR EFFECT",items:wo,focus:"full"},{key:"primary",label:"PRIMARY COLOR",type:"color",focus:"full"},{key:"secondary",label:"SECONDARY COLOR",type:"color",focus:"full"},{key:"emblem",label:"EMBLEM",type:"emblem",focus:"chest"}],defaults:{pose:"crouch",helmet:"stalker",harness:"skirmish",shoulder:"swept",wrist:"banded",legs:"strider",energy:"sky",skin:"slate",finish:"standard",effect:"none",primary:"cobalt",secondary:"silver",emblemFg:"fang",emblemBg:"none",emblemFgColor:"cyan",emblemBgColor:"black"}}};function Eo(n,e){return e.key==="finish"||e.key==="effect"?e.key:`${n}.${e.own||e.key}`}function $t(n,e){return n.find(t=>t.id===e)||n[0]}function Ai(n){return(Ti.find(e=>e.id===n)||Ti[0]).hex}var Hr=[{name:"RECRUIT",at:0},{name:"PRIVATE",at:1e3},{name:"CORPORAL",at:2500},{name:"SERGEANT",at:5e3},{name:"STAFF SERGEANT",at:8e3},{name:"WARRANT OFFICER",at:12e3},{name:"LIEUTENANT",at:17e3},{name:"CAPTAIN",at:24e3},{name:"MAJOR",at:32e3},{name:"COMMANDER",at:42e3},{name:"COLONEL",at:55e3},{name:"BRIGADIER",at:7e4},{name:"GENERAL",at:9e4}];function Vc(n){let e=0;Hr.forEach((i,s)=>{n>=i.at&&(e=s)});let t=Hr[e+1];return{idx:e,rank:Hr[e],next:t,progress:t?(n-Hr[e].at)/(t.at-Hr[e].at):1}}function yt(n,e){n.beginPath(),e.forEach(([t,i],s)=>s?n.lineTo(t,i):n.moveTo(t,i)),n.closePath()}function Xd(n,e,t,i){let s=[];for(let r=0;r<e;r++){let a=i+r*Math.PI*2/e;s.push([64+Math.cos(a)*t,64+Math.sin(a)*t])}yt(n,s)}function $d(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function js(n,e){n.globalCompositeOperation="destination-out",e(),n.globalCompositeOperation="source-over"}function es(n,e,t,i,s,r){let a=[];for(let o=0;o<r*2;o++){let l=o%2?s:i,c=-Math.PI/2+o*Math.PI/r;a.push([e+Math.cos(c)*l,t+Math.sin(c)*l])}yt(n,a)}var qd={none(){},circle(n){n.beginPath(),n.arc(64,64,58,0,Math.PI*2),n.fill()},shield(n){n.beginPath(),n.moveTo(14,12),n.lineTo(114,12),n.lineTo(114,60),n.quadraticCurveTo(110,100,64,122),n.quadraticCurveTo(18,100,14,60),n.closePath(),n.fill()},hex(n){let e=[];for(let t=0;t<6;t++){let i=Math.PI/6+t*Math.PI/3;e.push([64+Math.cos(i)*60,64+Math.sin(i)*60])}yt(n,e),n.fill()},diamond(n){yt(n,[[64,4],[124,64],[64,124],[4,64]]),n.fill()},square(n){n.fillRect(10,10,108,108)},burst(n){es(n,64,64,62,40,12),n.fill()},ring(n){n.beginPath(),n.arc(64,64,58,0,Math.PI*2),n.arc(64,64,44,0,Math.PI*2,!0),n.fill()},octagon(n){Xd(n,8,60,Math.PI/8),n.fill()},triangle(n){yt(n,[[64,6],[122,112],[6,112]]),n.fill()},invtri(n){yt(n,[[6,16],[122,16],[64,122]]),n.fill()},pentagon(n){Xd(n,5,60,-Math.PI/2),n.fill()},star4(n){es(n,64,64,62,22,4),n.fill()},star6(n){es(n,64,64,62,36,6),n.fill()},cross(n){n.fillRect(44,6,40,116),n.fillRect(6,44,116,40)},rsquare(n){$d(n,10,10,108,108,24),n.fill()},oval(n){n.beginPath(),n.ellipse(64,64,44,60,0,0,Math.PI*2),n.fill()},dring(n){n.beginPath(),n.arc(64,64,60,0,7),n.arc(64,64,50,0,7,!0),n.fill(),n.beginPath(),n.arc(64,64,44,0,7),n.arc(64,64,36,0,7,!0),n.fill()},banner(n){yt(n,[[16,6],[112,6],[112,122],[64,96],[16,122]]),n.fill()},chevbg(n){yt(n,[[6,10],[64,50],[122,10],[122,78],[64,120],[6,78]]),n.fill()},gear(n){n.beginPath();for(let e=0;e<24;e++){let t=e/24*Math.PI*2,i=e%2?50:62;n.lineTo(64+Math.cos(t)*i,64+Math.sin(t)*i)}n.closePath(),n.fill()},heater(n){n.beginPath(),n.moveTo(10,8),n.lineTo(118,8),n.lineTo(118,50),n.bezierCurveTo(118,90,90,110,64,124),n.bezierCurveTo(38,110,10,90,10,50),n.closePath(),n.fill()},kite(n){yt(n,[[64,4],[116,40],[64,124],[12,40]]),n.fill()},wreath(n){for(let e=0;e<18;e++){let t=e/18*Math.PI*2;n.save(),n.translate(64+Math.cos(t)*50,64+Math.sin(t)*50),n.rotate(t+.8),n.beginPath(),n.ellipse(0,0,14,6,0,0,7),n.fill(),n.restore()}},flag(n){n.beginPath(),n.moveTo(8,14),n.quadraticCurveTo(64,-6,120,14),n.lineTo(120,104),n.quadraticCurveTo(64,84,8,104),n.closePath(),n.fill()},split(n){n.beginPath(),n.arc(64,64,58,Math.PI/2,Math.PI*1.5),n.fill(),n.globalAlpha=.55,n.beginPath(),n.arc(64,64,58,-Math.PI/2,Math.PI/2),n.fill(),n.globalAlpha=1},crescent(n){n.beginPath(),n.arc(64,64,60,0,7),n.arc(84,52,50,0,7,!0),n.fill("evenodd")},badge(n){n.beginPath();for(let e=0;e<16;e++){let t=e/16*Math.PI*2;n.arc(64+Math.cos(t)*50,64+Math.sin(t)*50,12,0,7)}n.fill(),n.beginPath(),n.arc(64,64,52,0,7),n.fill()}},Yd={none(){},chevron(n){yt(n,[[24,40],[64,66],[104,40],[104,60],[64,86],[24,60]]),n.fill(),yt(n,[[34,76],[64,95],[94,76],[94,88],[64,107],[34,88]]),n.fill()},star(n){es(n,64,66,46,19,5),n.fill()},bolt(n){yt(n,[[72,14],[34,70],[60,70],[50,114],[94,52],[68,52],[80,14]]),n.fill()},crosshair(n){n.lineWidth=9,n.beginPath(),n.arc(64,64,34,0,Math.PI*2),n.stroke(),n.fillRect(59,14,10,32),n.fillRect(59,82,10,32),n.fillRect(14,59,32,10),n.fillRect(82,59,32,10),n.beginPath(),n.arc(64,64,6,0,Math.PI*2),n.fill()},wings(n){for(let e of[-1,1])n.save(),n.translate(64,60),n.scale(e,1),yt(n,[[6,0],[56,-26],[50,-12],[60,-10],[46,4],[52,8],[34,16],[8,14]]),n.fill(),n.restore();n.beginPath(),n.arc(64,66,10,0,Math.PI*2),n.fill()},flame(n){n.beginPath(),n.moveTo(64,10),n.bezierCurveTo(86,40,100,58,94,84),n.bezierCurveTo(90,106,76,116,64,116),n.bezierCurveTo(46,116,32,102,34,82),n.bezierCurveTo(36,66,48,60,50,44),n.bezierCurveTo(58,54,60,62,60,70),n.bezierCurveTo(70,56,70,32,64,10),n.fill()},fang(n){yt(n,[[20,28],[108,28],[100,44],[84,44],[72,112],[64,58],[56,112],[44,44],[28,44]]),n.fill()},eye(n){n.beginPath(),n.moveTo(10,64),n.quadraticCurveTo(64,10,118,64),n.quadraticCurveTo(64,118,10,64),n.closePath(),n.fill(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(64,64,22,0,Math.PI*2),n.fill(),n.globalCompositeOperation="source-over",n.beginPath(),n.arc(64,64,11,0,Math.PI*2),n.fill()},crown(n){yt(n,[[16,96],[16,40],[40,64],[64,26],[88,64],[112,40],[112,96]]),n.fill(),n.fillRect(16,102,96,12)},spear(n){yt(n,[[64,8],[92,64],[72,58],[72,120],[56,120],[56,58],[36,64]]),n.fill()},atom(n){n.lineWidth=7;for(let e=0;e<3;e++)n.save(),n.translate(64,64),n.rotate(e*Math.PI/3),n.beginPath(),n.ellipse(0,0,52,18,0,0,Math.PI*2),n.stroke(),n.restore();n.beginPath(),n.arc(64,64,10,0,Math.PI*2),n.fill()},skull(n){n.beginPath(),n.arc(64,54,40,Math.PI,0),n.lineTo(104,74),n.quadraticCurveTo(100,88,86,90),n.lineTo(86,110),n.lineTo(42,110),n.lineTo(42,90),n.quadraticCurveTo(28,88,24,74),n.closePath(),n.fill(),js(n,()=>{n.beginPath(),n.ellipse(48,64,12,14,0,0,7),n.ellipse(80,64,12,14,0,0,7),n.fill(),yt(n,[[64,76],[70,88],[58,88]]),n.fill();for(let e=0;e<4;e++)n.fillRect(48+e*10,96,3,14)})},swords(n){for(let e of[1,-1])n.save(),n.translate(64,64),n.rotate(e*Math.PI/4),yt(n,[[-5,-56],[0,-64],[5,-56],[5,26],[-5,26]]),n.fill(),n.fillRect(-18,26,36,7),n.fillRect(-4,33,8,22),n.restore()},anchor(n){n.lineWidth=10,n.beginPath(),n.arc(64,22,10,0,7),n.stroke(),n.fillRect(59,30,10,80),n.fillRect(36,44,56,9),n.beginPath(),n.arc(64,72,42,.2,Math.PI-.2),n.stroke(),yt(n,[[20,74],[14,60],[30,64]]),n.fill(),yt(n,[[108,74],[114,60],[98,64]]),n.fill()},heart(n){n.beginPath(),n.moveTo(64,112),n.bezierCurveTo(10,72,14,20,64,40),n.bezierCurveTo(114,20,118,72,64,112),n.fill()},moon(n){n.beginPath(),n.arc(60,64,50,0,7),n.fill(),js(n,()=>{n.beginPath(),n.arc(84,52,42,0,7),n.fill()})},sun(n){n.beginPath(),n.arc(64,64,26,0,7),n.fill();for(let e=0;e<12;e++)n.save(),n.translate(64,64),n.rotate(e*Math.PI/6),yt(n,[[-6,-34],[0,-58],[6,-34]]),n.fill(),n.restore()},paw(n){n.beginPath(),n.ellipse(64,82,28,24,0,0,7),n.fill();for(let[e,t]of[[30,50],[50,32],[78,32],[98,50]])n.beginPath(),n.ellipse(e,t,11,14,0,0,7),n.fill()},claws(n){for(let e=0;e<3;e++)n.save(),n.translate(36+e*28,64),n.rotate(.3),yt(n,[[0,-56],[8,-20],[6,40],[0,58],[-6,40],[-8,-20]]),n.fill(),n.restore()},trident(n){n.fillRect(59,40,10,84),yt(n,[[64,4],[72,30],[56,30]]),n.fill(),n.lineWidth=9,n.beginPath(),n.moveTo(28,14),n.quadraticCurveTo(28,52,64,52),n.quadraticCurveTo(100,52,100,14),n.stroke()},hammer(n){$d(n,26,14,76,34,6),n.fill(),n.fillRect(57,46,14,76)},compass(n){es(n,64,64,62,14,4),n.fill(),n.save(),n.translate(64,64),n.rotate(Math.PI/4),n.translate(-64,-64),es(n,64,64,40,10,4),n.fill(),n.restore()},feather(n){n.beginPath(),n.moveTo(96,8),n.bezierCurveTo(40,20,20,70,34,104),n.lineTo(20,122),n.lineTo(40,108),n.bezierCurveTo(80,100,110,50,96,8),n.fill()},hourglass(n){n.fillRect(24,8,80,10),n.fillRect(24,110,80,10),yt(n,[[32,18],[96,18],[70,64],[96,110],[32,110],[58,64]]),n.fill()},infinity(n){n.lineWidth=14,n.beginPath(),n.moveTo(64,64),n.bezierCurveTo(84,30,120,40,120,64),n.bezierCurveTo(120,88,84,98,64,64),n.bezierCurveTo(44,30,8,40,8,64),n.bezierCurveTo(8,88,44,98,64,64),n.stroke()},shuriken(n){es(n,64,64,60,16,4),n.fill(),js(n,()=>{n.beginPath(),n.arc(64,64,9,0,7),n.fill()})},snowflake(n){n.lineWidth=8;for(let e=0;e<6;e++)n.save(),n.translate(64,64),n.rotate(e*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-56),n.moveTo(0,-34),n.lineTo(-14,-48),n.moveTo(0,-34),n.lineTo(14,-48),n.stroke(),n.restore()},leaf(n){n.beginPath(),n.moveTo(64,6),n.bezierCurveTo(120,40,110,100,64,118),n.bezierCurveTo(18,100,8,40,64,6),n.fill(),js(n,()=>n.fillRect(62,20,4,96))},gem(n){yt(n,[[30,20],[98,20],[120,50],[64,120],[8,50]]),n.fill(),js(n,()=>{n.lineWidth=4,n.beginPath(),n.moveTo(8,50),n.lineTo(120,50),n.moveTo(44,50),n.lineTo(64,118),n.lineTo(84,50),n.stroke()})},arrows(n){for(let e of[1,-1])n.save(),n.translate(64,64),n.rotate(e*.5),n.fillRect(-4,-40,8,96),yt(n,[[0,-62],[14,-36],[-14,-36]]),n.fill(),n.restore()},tower(n){n.fillRect(34,40,60,80);for(let e=0;e<4;e++)n.fillRect(30+e*19,18,12,24);n.fillRect(30,34,68,10),js(n,()=>{n.beginPath(),n.arc(64,120,14,Math.PI,0),n.fill(),n.fillRect(56,60,16,22)})}};function Iv(n,{fg:e,bg:t,fgColor:i,bgColor:s},r=0,a=0,o=1){n.save(),n.translate(r,a),n.scale(o,o),n.fillStyle=s,n.strokeStyle=s,(qd[t]||qd.none)(n),n.fillStyle=i,n.strokeStyle=i;let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d");c.fillStyle=i,c.strokeStyle=i;let h=t==="none"?1:.72;c.translate(64,64),c.scale(h,h),c.translate(-64,-64),(Yd[e]||Yd.none)(c),n.drawImage(l,0,0),n.restore()}function To(n,e=128){let t=document.createElement("canvas");return t.width=t.height=e,Iv(t.getContext("2d"),n,0,0,e/128),t}var Ao={low:{ratio:1,aa:!1,fps:30},balanced:{ratio:1.5,aa:!0,fps:60},high:{ratio:2,aa:!0,fps:60}},Ro={spartan:{full:[.98,5.1,1.15],head:[1.73,1.9,1.78],chest:[1.4,2.6,1.52],shoulderL:[1.5,2.3,1.62],shoulderR:[1.5,2.3,1.62],arms:[1.15,2.9,1.3],legs:[.55,3.2,.8]},elite:{full:[1.05,6,1.3],head:[1.72,2,1.8],chest:[1.45,3.3,1.65],arms:[1.3,3.8,1.45],legs:[.55,3.8,.85]}},Zd={shoulderL:.7,shoulderR:-.7,arms:.35},Po=class{constructor(e,t="balanced"){this.canvas=e,this.q=Ao[t]||Ao.balanced,this.renderer=new br({canvas:e,antialias:this.q.aa,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.ratio)),this.renderer.outputColorSpace=xt,this.renderer.toneMapping=gc,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(0,0),this.scene=new Ds;let i=new Ls(this.renderer);this.scene.environment=i.fromScene(new lo,.04).texture,i.dispose(),this.camera=new Xt(30,1,.05,60),this.lookAt=new I(0,1,0),this.camTarget={look:1,dist:4,h:1.2},this.camCur={look:1,dist:4,h:1.2},this.panX=0,this.lights(),this.platform(),this.M=ud(),this.turn=new vn,this.scene.add(this.turn),this.yaw=.35,this.yawVel=0,this.yawTarget=null,this.zoom=1,this.effect=null,this.clock=new no,this.paused=!1,this.lastFrame=0,this.resize(),window.addEventListener("resize",()=>this.resize()),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}lights(){let e=this.scene;e.add(new eo(10471679,1709072,.55));let t=new zs(16773596,2.2);t.position.set(2.5,4,3.5),e.add(t);let i=new zs(5822719,2.6);i.position.set(-3,2.5,-3.5),e.add(i);let s=new zs(9417983,1.2);s.position.set(3.5,1.5,-2.5),e.add(s);let r=new Bs(3127551,3,4,2);r.position.set(0,.25,.9),e.add(r)}platform(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=t.createRadialGradient(256,256,10,256,256,256);i.addColorStop(0,"rgba(60,200,255,0.30)"),i.addColorStop(.55,"rgba(30,120,170,0.12)"),i.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=i,t.fillRect(0,0,512,512),t.strokeStyle="rgba(120,225,255,0.55)",t.lineWidth=3;for(let u of[235,200])t.beginPath(),t.arc(256,256,u,0,Math.PI*2),t.stroke();t.lineWidth=6,t.strokeStyle="rgba(120,225,255,0.8)";for(let u=0;u<24;u++){let f=u/24*Math.PI*2;t.beginPath(),t.arc(256,256,218,f,f+.12),t.stroke()}t.strokeStyle="rgba(120,225,255,0.12)",t.lineWidth=1.5;for(let u=-6;u<=6;u++)for(let f=-6;f<=6;f++){let y=256+f*34+(u%2?17:0),_=256+u*30;if(!(Math.hypot(y-256,_-256)>190)){t.beginPath();for(let g=0;g<6;g++){let m=Math.PI/6+g*Math.PI/3,b=y+Math.cos(m)*17,v=_+Math.sin(m)*17;g?t.lineTo(b,v):t.moveTo(b,v)}t.closePath(),t.stroke()}}let s=new bn(e);s.colorSpace=xt;let r=new st(new bi(3.2,3.2),new kt({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.y=.002,this.scene.add(r),this.disc=r;let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(0,0,0,0.75)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128);let c=new st(new bi(1.3,1.3),new kt({map:new bn(a),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.004,this.scene.add(c);let h=new st(new Za(9,40),new Ut({color:329996,roughness:.35,metalness:.6,transparent:!0,opacity:.85}));h.rotation.x=-Math.PI/2,this.scene.add(h);let d=new st(new ri(1.45,1.6,.06,48,1,!0),new kt({color:4641023,transparent:!0,opacity:.35,side:wt,toneMapped:!1}));d.position.y=.03,this.scene.add(d)}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setQuality(e){this.q=Ao[e]||Ao.balanced,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.ratio)),this.resize()}setCharacter(e,t){this.char&&this.turn.remove(this.char.root),this.species=e;let i=e==="elite"?kd(this.M):Md(this.M);this.char=i,this.cfg={...t},this.yaw=.35,this.yawVel=0,this.turn.add(i.root),this.applyAll()}pose(e){let t=this.species==="elite"?Mo:bo,i=t.find(a=>a.id===e)||t[0],s=this.char.root;s.position.y=0,s.updateMatrixWorld(!0),Gd(this.char.rig,this.species,i),s.updateMatrixWorld(!0);let r=new ii().setFromObject(s);s.position.y=-r.min.y}applyAll(){this.update(this.cfg,null)}update(e,t){this.cfg={...e};let i=this.M;i.primary.color.set(Ai(e.primary)),i.secondary.color.set(Ai(e.secondary)),pd(i,$t(So,e.finish));let s=Yt[this.species];if(this.species==="spartan"){let o=$t(s.slots.find(l=>l.key==="visor").items,e.visor);i.visor.color.set(o.hex),this.prismatic=!!o.prismatic,i.visor.emissive.set(o.hex).multiplyScalar(o.id==="obsidian"?.02:.28),i.visor.roughness=o.id==="obsidian"?.2:.06}else{let o=$t(s.slots.find(c=>c.key==="energy").items,e.energy);i.glow.color.set(o.hex);let l=$t(s.slots.find(c=>c.key==="skin").items,e.skin);i.skin.color.set(l.hex),this.prismatic=!1}let r=!t||!["primary","secondary","finish","visor","energy","skin","effect","emblem","pose"].includes(t),a;r&&(a=this.species==="elite"?Fd(this.char.rig,e,i,t):Pd(this.char.rig,e,i,t)),this.updateEmblem(e),(t==="effect"||!t)&&this.setEffect(e.effect),(t==="pose"||!t)&&this.pose(e.pose)}updateEmblem(e){let t=this.char.rig.chest,i=t.userData.emblem||[0,0,.2];this.emblemMesh||(this.emblemMesh=Gs(.075,.075,this.M.emblem),this.emblemTex=new bn(document.createElement("canvas")));let s=To({fg:e.emblemFg,bg:e.emblemBg,fgColor:Ai(e.emblemFgColor),bgColor:Ai(e.emblemBgColor)},128);this.M.emblem.map&&this.M.emblem.map.dispose();let r=new bn(s);r.colorSpace=xt,this.M.emblem.map=r,this.M.emblem.needsUpdate=!0,this.emblemMesh.visible=!(e.emblemFg==="none"&&e.emblemBg==="none"),t.add(this.emblemMesh),this.emblemMesh.position.set(i[0],i[1],i[2]+.004),this.emblemMesh.rotation.set(0,i[3]!==void 0?i[3]:-.15,0)}setEffect(e){if(this.effect&&(this.scene.remove(this.effect.obj),this.effect.dispose(),this.effect=null),!e||e==="none")return;let t=wo.find(s=>s.id===e),i=this.species==="elite"?2.3:2;this.effect=t&&t.fx?Dv(t.fx,i):Lv(e,i),this.scene.add(this.effect.obj)}focus(e){let t=Ro[this.species]||Ro.spartan,i=t[e]||t.full;this.camTarget={look:i[0],dist:i[1],h:i[2]},this.focusName=e,this.yawTarget=Zd[e]!==void 0?Zd[e]:e==="full"?null:this.species==="elite"&&e==="head"?1:.25,this.zoom=1}focusBone(){if(!this.char||!this.focusName||this.focusName==="full")return null;let e=this.char.rig;return{head:e.head,chest:e.chest,shoulderL:e.armL,shoulderR:e.armR,arms:e.elbowL,legs:e.pelvis}[this.focusName]||null}setPan(e){this.panX=e}drag(e){this.yawVel=e*.012,this.yaw+=e*.012,this.yawTarget=null}pinch(e){this.zoom=Math.max(.55,Math.min(1.5,this.zoom/e))}loop(e){if(requestAnimationFrame(this.loop),this.paused)return;let t=1e3/this.q.fps-2;if(e-this.lastFrame<t)return;this.lastFrame=e;let i=Math.min(this.clock.getDelta(),.05),s=this.clock.elapsedTime;if(this.yawTarget!==null){let d=this.yawTarget-this.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),this.yaw+=d*Math.min(1,i*5)}else this.yaw+=this.yawVel,this.yawVel*=.9;this.turn.rotation.y=this.yaw;let r=Math.min(1,i*4.5);for(let d of["look","dist","h"])this.camCur[d]+=(this.camTarget[d]-this.camCur[d])*r;let a=this.camCur.dist*this.zoom,o=this.focusBone(),l=this._want||(this._want=new I);o?(o.getWorldPosition(l),l.y+=this.focusName==="chest"?this.species==="elite"?0:.33:0,this.focusName==="legs"&&(l.y*=.55)):l.set(0,this.camCur.look,0),this._look||(this._look=l.clone()),this._look.lerp(l,r),this.camera.position.set(this._look.x,this._look.y+(this.camCur.h-this.camCur.look)+(a-this.camCur.dist)*.1,this._look.z+a),this.camera.lookAt(this._look);let c=window.innerWidth,h=window.innerHeight;if(this.panX?this.camera.setViewOffset(c,h,-this.panX,0,c,h):this.camera.clearViewOffset(),this.char){let d=this.char.rig,u=Math.sin(s*1.6);if(!d._base){d._base={};for(let y of["torso","head","armL","armR","pelvis","jaw"])d[y]&&(d._base[y]={rot:d[y].rotation.clone(),pos:d[y].position.clone()})}let f=d._base;d.torso.rotation.x=f.torso.rot.x+u*.015,d.head.rotation.y=f.head.rot.y+Math.sin(s*.45)*.1,d.head.rotation.x=f.head.rot.x+Math.sin(s*.33)*.04,d.armL&&(d.armL.rotation.z=f.armL.rot.z+u*.012,d.armR.rotation.z=f.armR.rot.z-u*.012),d.jaw&&(d.jaw.rotation.x=f.jaw.rot.x+Math.max(0,Math.sin(s*.7))*.08),d.pelvis.position.y=f.pelvis.pos.y+u*.005}this.prismatic&&(this.M.visor.color.setHSL(s*.08%1,.75,.6),this.M.visor.emissive.copy(this.M.visor.color).multiplyScalar(.28)),this.effect&&this.effect.tick(s,i),this.renderer.render(this.scene,this.camera)}snapshot(e=160){let t=new Xt(30,1,.05,40),i=(Ro[this.species]||Ro.spartan).full;t.position.set(0,i[2],i[1]*.9),t.lookAt(0,i[0],0);let s=this.turn.rotation.y;this.turn.rotation.y=.35;let r=new Ln(e,e,{colorSpace:xt}),a=this.renderer.getClearAlpha();this.renderer.setRenderTarget(r),this.renderer.setClearColor(662052,1),this.renderer.clear(),this.renderer.render(this.scene,t);let o=new Uint8Array(e*e*4);this.renderer.readRenderTargetPixels(r,0,0,e,e,o),this.renderer.setRenderTarget(null),this.renderer.setClearColor(0,a),r.dispose(),this.turn.rotation.y=s;let l=document.createElement("canvas");l.width=l.height=e;let c=l.getContext("2d"),h=c.createImageData(e,e);for(let d=0;d<e;d++)h.data.set(o.subarray((e-1-d)*e*4,(e-d)*e*4),d*e*4);return c.putImageData(h,0,0),l.toDataURL("image/jpeg",.8)}};function Jd(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new bn(n)}function Lv(n,e){let t=new vn,i=[],s=Jd();i.push(s);let r=(o,l)=>{let c=new Us({color:o,size:l,map:s,transparent:!0,depthWrite:!1,blending:ti,toneMapped:!1});return i.push(c),c},a=()=>{};if(n==="embers"||n==="motes"||n==="static"){let o=n==="static"?70:90,l=new Dt;i.push(l);let c=new Float32Array(o*3),h=new Float32Array(o*4);for(let f=0;f<o;f++)h[f*4]=Math.random(),h[f*4+1]=Math.random()*Math.PI*2,h[f*4+2]=.2+Math.random()*.45,h[f*4+3]=Math.random();l.setAttribute("position",new Lt(c,3));let d=n==="embers"?16742954:n==="motes"?13172602:9430783,u=new Ns(l,r(d,n==="static"?.05:.07));t.add(u),a=f=>{for(let y=0;y<o;y++){let _=h[y*4],g=h[y*4+1],m=h[y*4+2],b=h[y*4+3],v,T,P;if(n==="embers"){let A=(f*(.12+b*.15)+_)%1,R=m*(1-A*.4);v=Math.cos(g+A*2)*R,P=Math.sin(g+A*2)*R,T=A*e*1.25}else if(n==="motes"){let A=g+f*(.2+b*.4);v=Math.cos(A)*(m+.4),P=Math.sin(A)*(m+.4),T=.2+_*e+Math.sin(f*1.3+g*3)*.12}else{let A=Math.floor(f*12+_*30),R=(Math.sin(A*12.9898+y*78.233)*43758.5453%1+1)%1,z=R*Math.PI*2;v=Math.cos(z)*.28,P=Math.sin(z)*.22,T=.1+R*7.13%1*e*.95}c[y*3]=v,c[y*3+1]=T,c[y*3+2]=P}l.attributes.position.needsUpdate=!0,n==="static"&&(u.material.opacity=.5+Math.random()*.5)}}else if(n==="rings"){let o=[];for(let l=0;l<3;l++){let c=new kt({color:6742271,transparent:!0,opacity:.6,blending:ti,depthWrite:!1,toneMapped:!1,side:wt}),h=new Os(.55+l*.08,.008,4,64);i.push(c,h),o.push(c);let d=new st(h,c);d.rotation.x=Math.PI/2,t.add(d)}a=l=>{t.children.forEach((c,h)=>{let d=(l*.35+h/3)%1;c.position.y=d*e*1.05,c.material.opacity=Math.sin(d*Math.PI)*.75,c.rotation.z=l*(h%2?1:-1)})}}else if(n==="aura"){let o=document.createElement("canvas");o.width=32,o.height=128;let l=o.getContext("2d"),c=l.createLinearGradient(0,128,0,0);c.addColorStop(0,"rgba(120,220,255,0.9)"),c.addColorStop(.6,"rgba(80,160,255,0.25)"),c.addColorStop(1,"rgba(80,160,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,128);let h=new bn(o);i.push(h);let d=new kt({map:h,transparent:!0,blending:ti,depthWrite:!1,side:wt,toneMapped:!1}),u=new ri(.55,.7,e*1.2,32,1,!0);i.push(d,u);let f=new st(u,d);f.position.y=e*.6,t.add(f);let y=50,_=new Dt;i.push(_);let g=new Float32Array(y*3),m=Array.from({length:y},()=>[Math.random(),Math.random()*6.28]);_.setAttribute("position",new Lt(g,3)),t.add(new Ns(_,r(12578815,.05))),a=b=>{d.opacity=.55+Math.sin(b*3)*.25,f.scale.set(1+Math.sin(b*2)*.04,1,1+Math.sin(b*2)*.04),m.forEach(([v,T],P)=>{let A=(b*.35+v)%1;g[P*3]=Math.cos(T)*.55,g[P*3+1]=A*e*1.2,g[P*3+2]=Math.sin(T)*.55}),_.attributes.position.needsUpdate=!0}}return{obj:t,tick:a,dispose:()=>i.forEach(o=>o.dispose())}}function Dv([n,e,t,i,s],r){let a=new vn,o=Jd(),l=[o];if(n==="pulse"){let m=[];for(let b=0;b<t;b++){let v=new kt({color:e,transparent:!0,blending:ti,depthWrite:!1,toneMapped:!1,side:wt}),T=new ja(.95,1,64);l.push(v,T);let P=new st(T,v);P.rotation.x=-Math.PI/2,P.position.y=.01,a.add(P),m.push(P)}return{obj:a,dispose:()=>l.forEach(b=>b.dispose()),tick:b=>m.forEach((v,T)=>{let P=(b*s+T/t)%1;v.scale.setScalar(.2+P*1.6),v.material.opacity=(1-P)*.8})}}let c=new Dt;l.push(c);let h=new Float32Array(t*3);c.setAttribute("position",new Lt(h,3));let d=e==="rainbow";if(d){let m=new Float32Array(t*3),b=new it;for(let v=0;v<t;v++)b.setHSL(Math.random(),.9,.6),m.set([b.r,b.g,b.b],v*3);c.setAttribute("color",new Lt(m,3))}let u=new Us({color:d?16777215:e,vertexColors:d,size:i,map:o,transparent:!0,depthWrite:!1,blending:ti,toneMapped:!1});l.push(u);let f=new Ns(c,u);a.add(f);let y=Array.from({length:t},()=>[Math.random(),Math.random()*Math.PI*2,Math.random(),Math.random()]),_=null;if(n==="aura"){let m=document.createElement("canvas");m.width=32,m.height=128;let b=m.getContext("2d"),v=b.createLinearGradient(0,128,0,0);v.addColorStop(0,e),v.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=v,b.fillRect(0,0,32,128);let T=new bn(m),P=new kt({map:T,transparent:!0,opacity:.5,blending:ti,depthWrite:!1,side:wt,toneMapped:!1}),A=new ri(.6,.75,r*1.1,32,1,!0);l.push(T,P,A),_=new st(A,P),_.position.y=r*.55,a.add(_)}return{obj:a,tick:m=>{for(let b=0;b<t;b++){let[v,T,P,A]=y[b],R,z,M;switch(n){case"rise":{let E=(m*s*(.6+A)+v)%1,N=.15+P*.45;R=Math.cos(T+E)*N,M=Math.sin(T+E)*N,z=E*r*1.3;break}case"fall":{let E=1-(m*s*(.6+A)+v)%1,N=.2+P*.9;R=Math.cos(T)*N+Math.sin(m+b)*.05,M=Math.sin(T)*N,z=E*r*1.4;break}case"orbit":{let E=T+m*s*(.5+A),N=.5+P*.3;R=Math.cos(E)*N,M=Math.sin(E)*N,z=.1+v*r+Math.sin(m*1.3+T*3)*.1;break}case"helix":{let E=(m*s*.3+v)%1,N=E*Math.PI*6+b%2*Math.PI+m*s;R=Math.cos(N)*.55,M=Math.sin(N)*.55,z=E*r*1.2;break}case"swarm":{R=Math.sin(m*s*(.7+A)+T)*(.4+P*.5),M=Math.cos(m*s*(.6+P)+T*2)*(.4+A*.4),z=.2+v*r+Math.sin(m*s+b)*.15;break}case"vortex":{let E=(m*s*.25+v)%1,N=T+m*s*3,X=.2+E*.8;R=Math.cos(N)*X,M=Math.sin(N)*X,z=E*r*1.3;break}case"flicker":{let E=Math.floor(m*14+v*40),N=Math.abs(Math.sin(E*12.9898+b*78.233))%1;R=Math.cos(N*40)*.32,M=Math.sin(N*40)*.26,z=.1+N*7.13%1*r;break}case"crown":{let E=T+m*s;R=Math.cos(E)*.3,M=Math.sin(E)*.3,z=r+.05+Math.sin(E*3+m*2)*.03;break}case"aura":default:{let E=(m*.35+v)%1;R=Math.cos(T)*.6,M=Math.sin(T)*.6,z=E*r*1.1}}h[b*3]=R,h[b*3+1]=z,h[b*3+2]=M}c.attributes.position.needsUpdate=!0,n==="flicker"&&(u.opacity=.5+Math.random()*.5),_&&(_.material.opacity=.4+Math.sin(m*3)*.15)},dispose:()=>l.forEach(m=>m.dispose())}}var jd="armory.profile.v1",Uv=500,Co=300,Io=50,Lo=30,Qd={load(n){try{if(window.ArmoryNative)return window.ArmoryNative.load(n)}catch{}try{return localStorage.getItem(n)}catch{return null}},save(n,e){try{if(window.ArmoryNative){window.ArmoryNative.save(n,e);return}}catch{}try{localStorage.setItem(n,e)}catch{}}};function Nv(){return{credits:Uv,lifetime:0,owned:{},saves:[],savedHashes:[],settings:{sound:!0,music:!0,quality:"balanced"},last:{species:"spartan",spartan:null,elite:null}}}var Ne=(()=>{let n;try{n=JSON.parse(Qd.load(jd)||"null")}catch{n=null}let e=Nv();return!n||typeof n!="object"?e:{...e,...n,settings:{...e.settings,...n.settings||{}},last:{...e.last,...n.last||{}}}})(),Kd=null;function Ri(n=!1){clearTimeout(Kd);let e=()=>Qd.save(jd,JSON.stringify(Ne));n?e():Kd=setTimeout(e,250)}function Pi(n,e,t){return!t||!t.price?!0:(Ne.owned[Eo(n,e)]||[]).includes(t.id)}function En(n,e,t){let s=(e==="fg"?Ks:Vr).find(r=>r.id===t);return!s||!s.price?!0:(Ne.owned[`emblem.${e}`]||[]).includes(t)}function eu(n,e,t){return Ne.credits<t?!1:(Ne.credits-=t,(Ne.owned[n]=Ne.owned[n]||[]).push(e),Ri(!0),!0)}function Gc(n){return{...Yt[n].defaults}}function tu(n,e){let t=[];for(let i of Yt[n].slots)if(i.items){let s=$t(i.items,e[i.key]);Pi(n,i,s)||t.push(s.name)}return En(n,"fg",e.emblemFg)?En(n,"bg",e.emblemBg)||t.push("Emblem background"):t.push("Emblem"),t}function Wc(n,e){let t=0;for(let i of Yt[n].slots)i.items&&$t(i.items,e[i.key]).price>0&&t++;return t}function Xc(n,e){let t=Object.keys(e).filter(i=>i!=="pose").sort();return n+"|"+t.map(i=>`${i}=${e[i]}`).join(";")}function nu({species:n,cfg:e,name:t,thumb:i,overwriteId:s}){let r=Xc(n,e),a=0;Ne.savedHashes.includes(r)||(a=Co+Io*Wc(n,e),Ne.savedHashes.push(r),Ne.credits+=a,Ne.lifetime+=a);let o={id:s||"c"+Date.now().toString(36),name:t,species:n,config:{...e},created:Date.now(),thumb:i},l=s?Ne.saves.findIndex(c=>c.id===s):-1;return l>=0&&Ne.saves.splice(l,1),Ne.saves.unshift(o),Ri(!0),{reward:a,entry:o}}function iu(n){Ne.saves=Ne.saves.filter(e=>e.id!==n),Ri(!0)}var ft=null,Gr=null,Qs=null,qc=!0,Yc=!0,kv=null;function su(n){if(Yc=n.sound,qc=n.music,!ft){try{ft=new(window.AudioContext||window.webkitAudioContext)}catch{return}Gr=ft.createGain(),Gr.gain.value=.5,Gr.connect(ft.destination),Qs=ft.createGain(),Qs.gain.value=0,Qs.connect(Gr),Ov(),Zc(qc)}}function $c(){ft&&ft.state==="suspended"&&ft.resume()}function ru(){ft&&ft.state==="running"&&ft.suspend()}function Wn(n,e,{type:t="sine",vol:i=.18,at:s=0,slide:r=0,attack:a=.004}={}){if(!ft||!Yc)return;let o=ft.currentTime+s,l=ft.createOscillator(),c=ft.createGain();l.type=t,l.frequency.setValueAtTime(n,o),r&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n+r),o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+a),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(Gr),l.start(o),l.stop(o+e+.02)}var Pt={move(){Wn(1850,.045,{vol:.06,type:"triangle"})},select(){Wn(1200,.06,{vol:.12,type:"triangle"}),Wn(1800,.09,{vol:.1,type:"triangle",at:.05})},back(){Wn(900,.08,{vol:.1,type:"triangle",slide:-400})},error(){Wn(160,.18,{vol:.16,type:"square"}),Wn(120,.2,{vol:.12,type:"square",at:.09})},buy(){[880,1108,1318,1760].forEach((n,e)=>Wn(n,.25,{vol:.1,at:e*.07,type:"sine"}))},save(){[523,659,784,1046,1318].forEach((n,e)=>Wn(n,.35,{vol:.09,at:e*.08,type:"triangle"}))},start(){Wn(220,.9,{vol:.12,type:"sawtooth",slide:440,attack:.2}),Wn(1760,.4,{vol:.06,at:.5})}};function Ov(){let n=ft.createBiquadFilter();n.type="lowpass",n.frequency.value=700,n.Q.value=2,n.connect(Qs);let e=ft.createOscillator();e.frequency.value=.05;let t=ft.createGain();t.gain.value=380,e.connect(t),t.connect(n.frequency),e.start();let i=[],s=[[55,82.41,110,164.81],[49,73.42,98,146.83],[43.65,65.41,87.31,130.81],[51.91,77.78,103.83,155.56]];for(let u=0;u<4;u++)for(let f of[-6,5]){let y=ft.createOscillator();y.type=u===0?"triangle":"sawtooth",y.detune.value=f;let _=ft.createGain();_.gain.value=u===0?.12:.035,y.connect(_),_.connect(n),y.start(),i.push({o:y,v:u})}let r=0,a=()=>{let u=s[r%s.length];r++,i.forEach(({o:f,v:y})=>f.frequency.setTargetAtTime(u[y],ft.currentTime,2.5))};a();let o=setInterval(a,9e3),l=ft.createOscillator();l.type="sine",l.frequency.value=880;let c=ft.createGain();c.gain.value=0;let h=ft.createOscillator();h.frequency.value=.11;let d=ft.createGain();d.gain.value=.012,h.connect(d),d.connect(c.gain),l.connect(c),c.connect(Qs),l.start(),h.start(),kv={id:o}}function Zc(n){qc=n,ft&&Qs.gain.setTargetAtTime(n?.35:0,ft.currentTime,.6)}function au(n){Yc=n}var we=n=>document.getElementById(n),hu='<svg viewBox="0 0 10 10"><path d="M2 4.5V3a3 3 0 0 1 6 0v1.5h.6V10H1.4V4.5zM3.3 4.5h3.4V3a1.7 1.7 0 0 0-3.4 0z"/></svg>',Ii=n=>n.toLocaleString("en-US"),oi=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ct,lt=Ne.last.species||"spartan",He,Tn,Ci=null,cn=null,tn="fg",Fv=null;function Do(n){we("boot").querySelector(".boot-bar i").style.width=`${Math.round(n*100)}%`}async function Bv(){Do(.15),await new Promise(n=>setTimeout(n,60));try{await document.fonts.load("600 14px Rajdhani"),await document.fonts.load("700 14px Oxanium")}catch{}Do(.4),Ct=new Po(we("stage"),Ne.settings.quality),window.__stage=Ct,window.__SPECIES=Yt,window.__EXTRA={EMBLEM_FG:Ks,EMBLEM_BG:Vr},Do(.7),Oo(lt,Ne.last[lt]),Do(1),setTimeout(()=>{we("boot").style.opacity=0,setTimeout(()=>{we("boot").classList.add("hidden"),we("title").classList.remove("hidden")},450)},350),Ct.focus("full"),Ct.setPan(0)}we("title").addEventListener("click",()=>{su(Ne.settings),$c(),Pt.start(),we("title").classList.add("hidden"),we("ui").classList.remove("hidden"),Li(),Xn(),Bo(),setTimeout(()=>{we("dragHint").style.opacity=0},5e3)});function zv(n,e){let t=Gc(n),i={...t,...e||{}};for(let s of Object.keys(i))s in t||delete i[s];return i}function Oo(n,e,t=null){lt=n,He=zv(n,e);let i=Gc(n);for(let s of Yt[n].slots)s.items&&!Pi(n,s,$t(s.items,He[s.key]))&&(He[s.key]=i[s.key]);En(n,"fg",He.emblemFg)||(He.emblemFg=i.emblemFg),En(n,"bg",He.emblemBg)||(He.emblemBg=i.emblemBg),Tn={...He},Ci=t,Ct.setCharacter(n,He),jc()}function jc(){Ne.last.species=lt,Ne.last[lt]={...Tn},Ri()}function Uo(n,e,t){He[n]=e,Ct.update(He,t||n)}function Fo(){let n=!1;for(let e of Yt[lt].slots)e.items&&!Pi(lt,e,$t(e.items,He[e.key]))&&(He[e.key]=Tn[e.key],Ct.update(He,e.key),n=!0);En(lt,"fg",He.emblemFg)||(He.emblemFg=Tn.emblemFg,n=!0),En(lt,"bg",He.emblemBg)||(He.emblemBg=Tn.emblemBg,n=!0),n&&Ct.update(He,"emblem")}function er(){for(let n of Yt[lt].slots)n.items&&Pi(lt,n,$t(n.items,He[n.key]))&&(Tn[n.key]=He[n.key]);for(let n of["primary","secondary","emblemFgColor","emblemBgColor"])Tn[n]=He[n];En(lt,"fg",He.emblemFg)&&(Tn.emblemFg=He.emblemFg),En(lt,"bg",He.emblemBg)&&(Tn.emblemBg=He.emblemBg),jc()}function Li(){we("tabs").innerHTML=Object.entries(Yt).map(([e,t])=>`<button class="tab ${e===lt?"on":""}" data-sp="${e}">${t.label}</button>`).join(""),we("creditVal").textContent=Ii(Ne.credits);let n=Vc(Ne.lifetime);we("rankName").textContent=n.rank.name,we("rankBar").firstElementChild.style.width=`${Math.round(n.progress*100)}%`,we("crumb").textContent=cn?`ARMORY  \u203A  ${cn.label}`:`ARMORY  \u203A  ${Yt[lt].label}`}we("tabs").addEventListener("click",n=>{let e=n.target.closest(".tab");!e||e.dataset.sp===lt||(Pt.select(),Fo(),er(),nr(!0),Oo(e.dataset.sp,Ne.last[e.dataset.sp]),Ct.focus("full"),Li(),Xn())});function du(){let n=we("credits");n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")}function Hv(n){return n.type==="color"?(Ti.find(e=>e.id===He[n.key])||Ti[0]).name:n.type==="emblem"?$t(Ks,He.emblemFg).name:$t(n.items,He[n.key]).name}function Xn(){let n=Yt[lt].slots,e="";n.forEach((t,i)=>{i>0&&(t.key==="finish"||t.key==="primary")&&(e+='<div class="cat-sep"></div>'),e+=`<button class="row ${cn&&cn.key===t.key?"on":""}" data-slot="${t.key}"><span class="nm">${t.label}</span><span class="val">${oi(Hv(t))}</span></button>`}),we("cats").innerHTML=e}we("cats").addEventListener("click",n=>{let e=n.target.closest("[data-slot]");if(!e)return;let t=Yt[lt].slots.find(i=>i.key===e.dataset.slot);if(cn&&cn.key===t.key){nr();return}Pt.select(),Fo(),Vv(t)});function Vv(n){cn=n,Ct.focus(n.focus),we("items").classList.remove("hidden"),we("itemsTitle").textContent=n.label,Fv=null,n.type==="emblem"&&(tn="fg"),qr(),Xn(),Li(),Bo()}function nr(n){return cn?(n||Pt.back(),Fo(),cn=null,we("items").classList.add("hidden"),we("info").classList.add("hidden"),we("emblemTabs").classList.add("hidden"),Ct.focus("full"),Xn(),Li(),Bo(),!0):!1}function Bo(){let n=we("cats").getBoundingClientRect().right,e=cn?window.innerWidth-we("items").getBoundingClientRect().left:0;Ct.setPan(we("ui").classList.contains("hidden")?0:(n-e)/2)}window.addEventListener("resize",()=>setTimeout(Bo,50));function qr(){let n=cn,e=we("itemList");if(we("emblemTabs").classList.toggle("hidden",n.type!=="emblem"),n.type==="color"){e.innerHTML=fu(He[n.key]),we("info").classList.add("hidden");return}if(n.type==="emblem"){Yr();return}e.innerHTML=n.items.map(i=>uu(i,Pi(lt,n,i),He[n.key]===i.id,Tn[n.key]===i.id,n.type==="swatchItems"?i.hex:null)).join("");let t=$t(n.items,He[n.key]);mu(t,Pi(lt,n,t),Eo(lt,n)),pu()}function uu(n,e,t,i,s,r){let a=e?"":`<span class="lock">${hu}${Ii(n.price)}</span>`,o=s?`<span class="dot" style="background:${s}"></span>`:r||"";return`<button class="row ${t?"on":""} ${i?"eq":""}" data-id="${n.id}">${o}<span class="nm">${oi(n.name)}</span>${a}</button>`}function fu(n){let e=(Ti.find(t=>t.id===n)||Ti[0]).name;return`<div class="swname">${oi(e)}</div><div class="swatches">${Ti.map(t=>`<button class="sw ${t.id===n?"on":""}" data-color="${t.id}" style="background:${t.hex}"></button>`).join("")}</div>`}function pu(){let n=we("itemList").querySelector(".row.on");n&&n.scrollIntoView({block:"nearest"})}var Jc=null;function mu(n,e,t){Jc={item:n,key:t},we("info").classList.remove("hidden"),we("infoName").textContent=n.name.toUpperCase(),we("infoDesc").textContent=n.desc||"";let i=we("infoStatus"),s=we("buyBtn");e?(i.textContent="UNLOCKED",i.className="",s.classList.add("hidden")):(i.innerHTML=`${hu.replace("<svg",'<svg width="10" height="10" fill="currentColor"')} ${Ii(n.price)} CR`,i.className="locked",s.classList.remove("hidden"),s.textContent=Ne.credits>=n.price?"PURCHASE":"NEED CREDITS",s.className=Ne.credits>=n.price?"btn gold":"btn")}we("itemList").addEventListener("click",n=>{let e=cn;if(!e)return;let t=n.target.closest("[data-color]");if(t){Pt.move(),e.type==="color"?(Uo(e.key,t.dataset.color),er(),qr()):(Uo(tn==="fgc"?"emblemFgColor":"emblemBgColor",t.dataset.color,"emblem"),er(),Yr()),Xn();return}let i=n.target.closest("[data-id]");if(i){if(Pt.move(),e.type==="emblem"){Uo(tn==="fg"?"emblemFg":"emblemBg",i.dataset.id,"emblem"),En(lt,tn,i.dataset.id)&&er(),Yr(),Xn();return}Uo(e.key,i.dataset.id),Pi(lt,e,$t(e.items,i.dataset.id))&&er(),qr(),Xn()}});we("buyBtn").addEventListener("click",()=>{if(!Jc)return;let{item:n,key:e}=Jc;if(Ne.credits<n.price){Pt.error(),ts(`Need <b>${Ii(n.price-Ne.credits)} CR</b> more \u2014 save characters to earn credits`,"bad");return}eu(e,n.id,n.price),Pt.buy(),du(),ts(`Unlocked <b>${oi(n.name)}</b>`,"good"),er(),Li(),Xn(),cn.type==="emblem"?Yr():qr()});we("emblemTabs").innerHTML=[["fg","ICON"],["bg","SHAPE"],["fgc","ICON CLR"],["bgc","SHAPE CLR"]].map(([n,e])=>`<button data-et="${n}">${e}</button>`).join("");we("emblemTabs").addEventListener("click",n=>{let e=n.target.closest("[data-et]");e&&(Pt.move(),Fo(),tn=e.dataset.et,Yr())});function ou(n,e){return`<img class="ico" src="${To({fg:n,bg:e,fgColor:Ai(He.emblemFgColor),bgColor:Ai(He.emblemBgColor)},44).toDataURL()}">`}function Yr(){[...we("emblemTabs").children].forEach(s=>s.classList.toggle("on",s.dataset.et===tn));let n=we("itemList");if(tn==="fgc"||tn==="bgc"){n.innerHTML=fu(He[tn==="fgc"?"emblemFgColor":"emblemBgColor"]),we("info").classList.add("hidden");return}let e=tn==="fg"?Ks:Vr,t=tn==="fg"?"emblemFg":"emblemBg";n.innerHTML=e.map(s=>uu(s,En(lt,tn,s.id),He[t]===s.id,Tn[t]===s.id,null,tn==="fg"?ou(s.id,He.emblemBg):ou(He.emblemFg,s.id))).join("");let i=$t(e,He[t]);mu({...i,desc:tn==="fg"?"Emblem icon. Displayed on your chest plate.":"Emblem background shape."},En(lt,tn,i.id),`emblem.${tn}`),pu()}function lu(){let n=["IRON","GREY","SILENT","RED","COLD","IVORY","NIGHT","STORM","ASH","VOID","GOLDEN","BLUE"],e=lt==="elite"?["FANG","TALON","STALKER","BLADE","HUNTER","SHADE","SERPENT"]:["FALCON","VIPER","ANVIL","LANCE","HAMMER","RAVEN","TITAN","NOMAD"];return`${n[Math.random()*n.length|0]} ${e[Math.random()*e.length|0]}`}function Gv(){let n=tu(lt,He),e=Xc(lt,He),t=!Ne.savedHashes.includes(e),i=Co+Io*Wc(lt,He),s=Ci&&Ne.saves.find(r=>r.id===Ci);Pt.select(),zo(`
    <div class="mhead">SAVE ${Yt[lt].label}<span style="color:var(--dim);font-size:11px">${Ne.saves.length}/${Lo} SLOTS</span></div>
    <div class="mbody">
      <input id="saveName" class="field" maxlength="18" value="${oi(s?s.name:lu())}">
      ${n.length?`<div class="warn">Purchase required before saving: ${oi(n.join(", "))}</div>`:t?`<div class="reward">NEW LOADOUT REWARD &nbsp;<b>+${Ii(i)} CR</b><br><span style="font-size:11px">${Co} base + ${Io} per premium item equipped</span></div>`:'<div class="reward">This exact loadout has already earned its reward. Change something to earn more credits.</div>'}
    </div>
    <div class="mfoot">
      <button class="btn" data-act="close">CANCEL</button>
      ${s?'<button class="btn" data-act="overwrite" '+(n.length?"disabled":"")+">OVERWRITE</button>":""}
      <button class="btn primary" data-act="save" ${n.length?"disabled":""}>${s?"SAVE NEW":"SAVE"}</button>
    </div>`,r=>{if(r!=="save"&&r!=="overwrite")return;let a=(we("saveName").value||lu()).trim().toUpperCase().slice(0,18);if(r==="save"&&Ne.saves.length>=Lo)return Pt.error(),ts("All save slots are full \u2014 delete a loadout first","bad"),!1;let o=Ct.snapshot(150),{reward:l,entry:c}=nu({species:lt,cfg:He,name:a,thumb:o,overwriteId:r==="overwrite"?Ci:null});Ci=c.id,Tn={...He},jc(),Pt.save(),l?(du(),ts(`Loadout saved &nbsp;<b>+${Ii(l)} CR</b>`,"good")):ts("Loadout saved"),Li(),cn&&qr()}),setTimeout(()=>{let r=we("saveName");r&&r.select()},50)}function Kc(){Pt.select();let n=Ne.saves.map(e=>`
    <button class="card ${e.id===Ci?"cur":""}" data-load="${e.id}">
      <img src="${e.thumb||""}" alt="">
      <div class="cn">${oi(e.name)}</div>
      <div class="cs">${Yt[e.species].label} \xB7 ${new Date(e.created).toLocaleDateString()}</div>
      <span class="del" data-del="${e.id}">\u2715</span>
    </button>`).join("");zo(`
    <div class="mhead">LOADOUTS<span style="color:var(--dim);font-size:11px">${Ne.saves.length}/${Lo}</span></div>
    <div class="mbody">${n?`<div class="grid">${n}</div>`:'<div class="empty">No saved characters yet.<br>Customize your armor and press SAVE to earn credits.</div>'}</div>
    <div class="mfoot"><button class="btn" data-act="close">CLOSE</button></div>`,null,e=>{let t=e.target.closest("[data-del]");if(t){e.stopPropagation();let s=Ne.saves.find(r=>r.id===t.dataset.del);return yu(`Delete <b style="color:#fff">${oi(s.name)}</b>? Credits already earned are kept.`,"DELETE",()=>{iu(s.id),Ci===s.id&&(Ci=null),Pt.back(),Kc()},Kc),!0}let i=e.target.closest("[data-load]");if(i){let s=Ne.saves.find(r=>r.id===i.dataset.load);return Pt.select(),nr(!0),Oo(s.species,s.config,s.id),Ct.focus("full"),Li(),Xn(),Wr(),ts(`Loaded <b>${oi(s.name)}</b>`),!0}return!1})}function gu(){Pt.select();let n=Ne.settings,e=(i,s,r)=>`<div class="seg" data-seg="${i}">${s.map(([a,o])=>`<button data-v="${a}" class="${String(r)===String(a)?"on":""}">${o}</button>`).join("")}</div>`,t=Object.values(Ne.owned).reduce((i,s)=>i+s.length,0);zo(`
    <div class="mhead">OPTIONS</div>
    <div class="mbody">
      <div class="opt"><span>MUSIC</span>${e("music",[[!0,"ON"],[!1,"OFF"]],n.music)}</div>
      <div class="opt"><span>SOUND EFFECTS</span>${e("sound",[[!0,"ON"],[!1,"OFF"]],n.sound)}</div>
      <div class="opt"><span>GRAPHICS</span>${e("quality",[["low","LOW"],["balanced","MEDIUM"],["high","HIGH"]],n.quality)}</div>
      <div style="margin-top:10px">
        <div class="stat"><span>CREDITS EARNED (LIFETIME)</span><b>${Ii(Ne.lifetime)}</b></div>
        <div class="stat"><span>ITEMS UNLOCKED</span><b>${t}</b></div>
        <div class="stat"><span>SAVED LOADOUTS</span><b>${Ne.saves.length}</b></div>
        <div class="stat"><span>NEXT RANK</span><b>${(()=>{let i=Vc(Ne.lifetime);return i.next?`${i.next.name} @ ${Ii(i.next.at)}`:"MAX"})()}</b></div>
      </div>
    </div>
    <div class="mfoot"><button class="btn danger" data-act="reset">RESET PROGRESS</button><span style="flex:1"></span><button class="btn primary" data-act="close">DONE</button></div>`,i=>{if(i==="reset")return yu("Erase all credits, unlocks and saved characters? This cannot be undone.","ERASE",()=>{Ne.credits=500,Ne.lifetime=0,Ne.owned={},Ne.saves=[],Ne.savedHashes=[],Ne.last={species:"spartan",spartan:null,elite:null},Ri(!0),nr(!0),Oo("spartan",null),Li(),Xn(),ts("Progress reset")},gu),!1},i=>{let s=i.target.closest(".seg button");if(!s)return!1;let r=s.parentElement.dataset.seg,a=s.dataset.v;return(a==="true"||a==="false")&&(a=a==="true"),n[r]=a,Ri(!0),r==="music"&&Zc(a),r==="sound"&&au(a),r==="quality"&&Ct.setQuality(a),[...s.parentElement.children].forEach(o=>o.classList.toggle("on",o===s)),Pt.move(),!0})}var No=null,ko=null;function zo(n,e,t){we("mbox").innerHTML=n,we("modal").classList.remove("hidden"),No=e,ko=t}function Wr(){we("modal").classList.add("hidden"),we("mbox").innerHTML="",No=ko=null}function yu(n,e,t,i){zo(`<div class="mhead">CONFIRM</div><div class="mbody">${n}</div>
    <div class="mfoot"><button class="btn" data-act="no">CANCEL</button><button class="btn danger" data-act="yes">${e}</button></div>`,s=>{s==="yes"?t():i&&i()})}we("modal").addEventListener("click",n=>{if(n.target===we("modal")){Pt.back(),Wr();return}if(ko&&ko(n))return;let e=n.target.closest("[data-act]");if(!e||e.disabled)return;let t=e.dataset.act;if(t==="close"){Pt.back(),Wr();return}let i=No;!(i?i(t)===!1:!1)&&i===No&&Wr()});var cu;function ts(n,e=""){let t=we("toast");t.innerHTML=n,t.className=e,t.offsetWidth,clearTimeout(cu),cu=setTimeout(()=>t.classList.add("hidden"),2600)}we("hSave").addEventListener("click",Gv);we("hLoad").addEventListener("click",Kc);we("hSet").addEventListener("click",gu);we("hBack").addEventListener("click",()=>{nr()||Pt.back()});window.__armoryBack=()=>we("modal").classList.contains("hidden")?!!(!we("ui").classList.contains("hidden")&&nr()):(Pt.back(),Wr(),!0);window.__armoryPause=n=>{Ct&&(Ct.paused=n,n?(ru(),Ri(!0)):$c())};document.addEventListener("visibilitychange",()=>window.__armoryPause(document.hidden));var tr=new Map,Xr=0;we("stage").addEventListener("pointerdown",n=>{we("stage").setPointerCapture(n.pointerId),tr.set(n.pointerId,{x:n.clientX,y:n.clientY}),Xr=0});we("stage").addEventListener("pointermove",n=>{let e=tr.get(n.pointerId);if(!(!e||!Ct)){if(tr.size===1)Ct.drag(n.clientX-e.x);else if(tr.size===2){let[t,i]=[...tr.values()],s=t===e?i:t,r=Math.hypot(n.clientX-s.x,n.clientY-s.y);Xr&&Ct.pinch(r/Xr),Xr=r}e.x=n.clientX,e.y=n.clientY}});var _u=n=>{tr.delete(n.pointerId),Xr=0};we("stage").addEventListener("pointerup",_u);we("stage").addEventListener("pointercancel",_u);we("stage").addEventListener("wheel",n=>Ct&&Ct.pinch(n.deltaY<0?1.08:.93),{passive:!0});window.addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){if(n.key==="Enter"){let e=we("mbox").querySelector('[data-act="save"]');e&&e.click()}return}(n.key==="Escape"||n.key==="Backspace")&&window.__armoryBack()});Bv();})();
