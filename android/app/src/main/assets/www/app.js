(()=>{var jl="160";var qd=0,Nc=1,Yd=2;var u0=1,$d=2,Yn=3,fi=0,Jt=1,St=2;var hi=0,ps=1,Jn=2,Fc=3,Oc=4,Zd=5,Di=100,Jd=101,Kd=102,kc=103,Bc=104,jd=200,Qd=201,eu=202,tu=203,ll=204,cl=205,nu=206,iu=207,su=208,ru=209,au=210,ou=211,lu=212,cu=213,hu=214,du=0,uu=1,fu=2,da=3,pu=4,mu=5,gu=6,_u=7,f0=0,yu=1,xu=2,di=0,vu=1,bu=2,Mu=3,Ql=4,Su=5,wu=6;var p0=300,_s=301,ys=302,hl=303,dl=304,Wa=306,or=1e3,Rn=1001,ul=1002,sn=1003,zc=1004;var Ro=1005;var mn=1006,Eu=1007;var lr=1008;var ui=1009,Tu=1010,Au=1011,ec=1012,m0=1013,li=1014,ci=1015,cr=1016,g0=1017,_0=1018,Ni=1020,Ru=1021,Cn=1023,Cu=1024,Pu=1025,Fi=1026,xs=1027,Iu=1028,y0=1029,Lu=1030,x0=1031,v0=1033,Co=33776,Po=33777,Io=33778,Lo=33779,Hc=35840,Vc=35841,Gc=35842,Wc=35843,b0=36196,Xc=37492,qc=37496,Yc=37808,$c=37809,Zc=37810,Jc=37811,Kc=37812,jc=37813,Qc=37814,eh=37815,th=37816,nh=37817,ih=37818,sh=37819,rh=37820,ah=37821,Do=36492,oh=36494,lh=36495,Du=36283,ch=36284,hh=36285,dh=36286;var ua=2300,fa=2301,Uo=2302,uh=2400,fh=2401,ph=2402;var M0=3e3,Oi=3001,Uu=3200,Nu=3201,S0=0,Fu=1,gn="",xt="srgb",Kn="srgb-linear",tc="display-p3",Xa="display-p3-linear",pa="linear",_t="srgb",ma="rec709",ga="p3";var Yi=7680;var mh=519,Ou=512,ku=513,Bu=514,w0=515,zu=516,Hu=517,Vu=518,Gu=519,gh=35044;var _h="300 es",fl=1035,Zn=2e3,_a=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,er=Math.PI/180,hr=180/Math.PI;function Hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]).toLowerCase()}function Ht(n,e,t){return Math.max(e,Math.min(t,n))}function nc(n,e){return(n%e+e)%e}function Wu(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Xu(n,e,t){return n!==e?(t-n)/(e-n):0}function tr(n,e,t){return(1-t)*n+t*e}function qu(n,e,t,i){return tr(n,e,1-Math.exp(-t*i))}function Yu(n,e=1){return e-Math.abs(nc(n,e*2)-e)}function $u(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Zu(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ju(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ku(n,e){return n+Math.random()*(e-n)}function ju(n){return n*(.5-Math.random())}function Qu(n){n!==void 0&&(yh=n);let e=yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ef(n){return n*er}function tf(n){return n*hr}function pl(n){return(n&n-1)===0&&n!==0}function nf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ya(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function sf(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),f=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function tn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qa={DEG2RAD:er,RAD2DEG:hr,generateUUID:Hi,clamp:Ht,euclideanModulo:nc,mapLinear:Wu,inverseLerp:Xu,lerp:tr,damp:qu,pingpong:Yu,smoothstep:$u,smootherstep:Zu,randInt:Ju,randFloat:Ku,randFloatSpread:ju,seededRandom:Qu,degToRad:ef,radToDeg:tf,isPowerOfTwo:pl,ceilPowerOfTwo:nf,floorPowerOfTwo:ya,setQuaternionFromProperEuler:sf,normalize:tn,denormalize:cs},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qe=class n{constructor(e,t,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],y=s[0],m=s[3],p=s[6],b=s[1],x=s[4],T=s[7],C=s[2],A=s[5],R=s[8];return r[0]=a*y+o*b+l*C,r[3]=a*m+o*x+l*A,r[6]=a*p+o*T+l*R,r[1]=c*y+h*b+d*C,r[4]=c*m+h*x+d*A,r[7]=c*p+h*T+d*R,r[2]=u*y+f*b+g*C,r[5]=u*m+f*x+g*A,r[8]=u*p+f*T+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=t*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(No.makeScale(e,t)),this}rotate(e){return this.premultiply(No.makeRotation(-e)),this}translate(e,t){return this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},No=new Qe;function E0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rf(){let n=xa("canvas");return n.style.display="block",n}var xh={};function nr(n){n in xh||(xh[n]=!0,console.warn(n))}var vh=new Qe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bh=new Qe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Or={[Kn]:{transfer:pa,primaries:ma,toReference:n=>n,fromReference:n=>n},[xt]:{transfer:_t,primaries:ma,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Xa]:{transfer:pa,primaries:ga,toReference:n=>n.applyMatrix3(bh),fromReference:n=>n.applyMatrix3(vh)},[tc]:{transfer:_t,primaries:ga,toReference:n=>n.convertSRGBToLinear().applyMatrix3(bh),fromReference:n=>n.applyMatrix3(vh).convertLinearToSRGB()}},af=new Set([Kn,Xa]),ct={enabled:!0,_workingColorSpace:Kn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!af.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Or[e].toReference,s=Or[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Or[n].primaries},getTransfer:function(n){return n===gn?pa:Or[n].transfer}};function ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var $i,va=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=xa("canvas")),$i.width=e.width,$i.height=e.height;let i=$i.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=$i}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ms(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ms(t[i]/255)*255):t[i]=ms(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},of=0,ba=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Hi(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Oo(s[a].image)):r.push(Oo(s[a]))}else r=Oo(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Oo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?va.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lf=0,yn=class n extends pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Rn,s=Rn,r=mn,a=lr,o=Cn,l=ui,c=n.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Hi(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Oi?xt:gn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==p0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case Rn:e.x=e.x<0?0:1;break;case ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case Rn:e.y=e.y<0?0:1;break;case ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===xt?Oi:M0}set encoding(e){nr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===Oi?xt:gn}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=p0;yn.DEFAULT_ANISOTROPY=1;var vt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,T=(f+1)/2,C=(p+1)/2,A=(h+u)/4,R=(d+y)/4,B=(g+m)/4;return x>T&&x>C?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=A/i,r=R/i):T>C?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=A/s,r=B/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=B/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(u-h)/b,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ml=class extends pi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(nr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===Oi?xt:gn),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ba(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pn=class extends ml{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ma=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gl=class extends yn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Rn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d;return}if(o===1){e[t+0]=u,e[t+1]=f,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==u||c!==f||h!==g){let m=1-o,p=l*u+c*f+h*g+d*y,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let C=Math.sqrt(x),A=Math.atan2(C,p*b);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}let T=o*b;if(l=l*m+u*T,c=c*m+f*T,h=h*m+g*T,d=d*m+y*T,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*d+l*f-c*u,e[t+1]=l*g+h*u+c*d-o*f,e[t+2]=c*g+h*f+o*u-l*d,e[t+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-t)*h)/c,u=Math.sin(t*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ko.copy(this).projectOnVector(e),this.sub(ko)}reflect(e){return this.sub(ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ht(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new I,Mh=new Wt,jn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(En.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(En.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=En.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,En):En.fromBufferAttribute(r,a),En.applyMatrix4(e.matrixWorld),this.expandByPoint(En);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kr.copy(i.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,En),En.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),Br.subVectors(this.max,Zs),Zi.subVectors(e.a,Zs),Ji.subVectors(e.b,Zs),Ki.subVectors(e.c,Zs),ii.subVectors(Ji,Zi),si.subVectors(Ki,Ji),Ri.subVectors(Zi,Ki);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Ri.z,Ri.y,ii.z,0,-ii.x,si.z,0,-si.x,Ri.z,0,-Ri.x,-ii.y,ii.x,0,-si.y,si.x,0,-Ri.y,Ri.x,0];return!Bo(t,Zi,Ji,Ki,Br)||(t=[1,0,0,0,1,0,0,0,1],!Bo(t,Zi,Ji,Ki,Br))?!1:(zr.crossVectors(ii,si),t=[zr.x,zr.y,zr.z],Bo(t,Zi,Ji,Ki,Br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,En).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(En).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Vn=[new I,new I,new I,new I,new I,new I,new I,new I],En=new I,kr=new jn,Zi=new I,Ji=new I,Ki=new I,ii=new I,si=new I,Ri=new I,Zs=new I,Br=new I,zr=new I,Ci=new I;function Bo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ci.fromArray(n,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=e.dot(Ci),c=t.dot(Ci),h=i.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cf=new jn,Js=new I,zo=new I,vs=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):cf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Js,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(zo)),this.expandByPoint(Js.copy(e.center).sub(zo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Gn=new I,Ho=new I,Hr=new I,ri=new I,Vo=new I,Vr=new I,Go=new I,Sa=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ho.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),ri.copy(this.origin).sub(Ho);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=ri.dot(this.direction),l=-ri.dot(Hr),c=ri.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ho).addScaledVector(Hr,u),f}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);let i=Gn.dot(this.direction),s=Gn.dot(Gn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,i,s,r){Vo.subVectors(t,e),Vr.subVectors(i,e),Go.crossVectors(Vo,Vr);let a=this.direction.dot(Go),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ri.subVectors(this.origin,e);let l=o*this.direction.dot(Vr.crossVectors(ri,Vr));if(l<0)return null;let c=o*this.direction.dot(Vo.cross(ri));if(c<0||l+c>a)return null;let h=-o*ri.dot(Go);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class n{constructor(e,t,i,s,r,a,o,l,c,h,d,u,f,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,y,m)}set(e,t,i,s,r,a,o,l,c,h,d,u,f,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=f+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u+y*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*d,g=c*h,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*d,g=o*h,y=o*d;t[0]=l*h,t[4]=g*c-f,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=y-u*d,t[8]=g*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,f=a*c,g=o*l,y=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+y,t[5]=a*h,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*h,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hf,e,df)}lookAt(e,t,i){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ai.crossVectors(i,ln),ai.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ai.crossVectors(i,ln)),ai.normalize(),Gr.crossVectors(ln,ai),s[0]=ai.x,s[4]=Gr.x,s[8]=ln.x,s[1]=ai.y,s[5]=Gr.y,s[9]=ln.y,s[2]=ai.z,s[6]=Gr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],y=i[6],m=i[10],p=i[14],b=i[3],x=i[7],T=i[11],C=i[15],A=s[0],R=s[4],B=s[8],M=s[12],E=s[1],U=s[5],X=s[9],re=s[13],D=s[2],O=s[6],V=s[10],J=s[14],Z=s[3],q=s[7],ne=s[11],ie=s[15];return r[0]=a*A+o*E+l*D+c*Z,r[4]=a*R+o*U+l*O+c*q,r[8]=a*B+o*X+l*V+c*ne,r[12]=a*M+o*re+l*J+c*ie,r[1]=h*A+d*E+u*D+f*Z,r[5]=h*R+d*U+u*O+f*q,r[9]=h*B+d*X+u*V+f*ne,r[13]=h*M+d*re+u*J+f*ie,r[2]=g*A+y*E+m*D+p*Z,r[6]=g*R+y*U+m*O+p*q,r[10]=g*B+y*X+m*V+p*ne,r[14]=g*M+y*re+m*J+p*ie,r[3]=b*A+x*E+T*D+C*Z,r[7]=b*R+x*U+T*O+C*q,r[11]=b*B+x*X+T*V+C*ne,r[15]=b*M+x*re+T*J+C*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*f-i*l*f)+y*(+t*l*f-t*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+t*c*d-t*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-t*l*d+t*o*u+s*a*d-i*a*u+i*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=d*m*c-y*u*c+y*l*f-o*m*f-d*l*p+o*u*p,x=g*u*c-h*m*c-g*l*f+a*m*f+h*l*p-a*u*p,T=h*y*c-g*d*c+g*o*f-a*y*f-h*o*p+a*d*p,C=g*d*l-h*y*l-g*o*u+a*y*u+h*o*m-a*d*m,A=t*b+i*x+s*T+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=b*R,e[1]=(y*u*r-d*m*r-y*s*f+i*m*f+d*s*p-i*u*p)*R,e[2]=(o*m*r-y*l*r+y*s*c-i*m*c-o*s*p+i*l*p)*R,e[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*R,e[4]=x*R,e[5]=(h*m*r-g*u*r+g*s*f-t*m*f-h*s*p+t*u*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*u*r-h*l*r+h*s*c-t*u*c-a*s*f+t*l*f)*R,e[8]=T*R,e[9]=(g*d*r-h*y*r-g*i*f+t*y*f+h*i*p-t*d*p)*R,e[10]=(a*y*r-g*o*r+g*i*c-t*y*c-a*i*p+t*o*p)*R,e[11]=(h*o*r-a*d*r-h*i*c+t*d*c+a*i*f-t*o*f)*R,e[12]=C*R,e[13]=(h*y*s-g*d*s+g*i*u-t*y*u-h*i*m+t*d*m)*R,e[14]=(g*o*s-a*y*s-g*i*l+t*y*l+a*i*m-t*o*m)*R,e[15]=(a*d*s-h*o*s+h*i*l-t*d*l-a*i*u+t*o*u)*R,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,y=a*h,m=a*d,p=o*d,b=l*c,x=l*h,T=l*d,C=i.x,A=i.y,R=i.z;return s[0]=(1-(y+p))*C,s[1]=(f+T)*C,s[2]=(g-x)*C,s[3]=0,s[4]=(f-T)*A,s[5]=(1-(u+p))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+x)*R,s[9]=(m-b)*R,s[10]=(1-(u+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),a=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Tn.copy(this);let c=1/r,h=1/a,d=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,t.setFromRotationMatrix(Tn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Zn){let l=this.elements,c=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),u=(i+s)/(i-s),f,g;if(o===Zn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===_a)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Zn){let l=this.elements,c=1/(t-e),h=1/(i-s),d=1/(a-r),u=(t+e)*c,f=(i+s)*h,g,y;if(o===Zn)g=(a+r)*d,y=-2*d;else if(o===_a)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ji=new I,Tn=new bt,hf=new I(0,0,0),df=new I(1,1,1),ai=new I,Gr=new I,ln=new I,Sh=new bt,wh=new Wt,bs=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bs.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},uf=0,Eh=new I,Qi=new Wt,Wn=new bt,Wr=new I,Ks=new I,ff=new I,pf=new Wt,Th=new I(1,0,0),Ah=new I(0,1,0),Rh=new I(0,0,1),mf={type:"added"},gf={type:"removed"},Kt=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new I,t=new bs,i=new Wt,s=new I(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Qe}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(e,t){return Qi.setFromAxisAngle(e,t),this.quaternion.premultiply(Qi),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wr.copy(e):Wr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ks,Wr,this.up):Wn.lookAt(Wr,Ks,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Qi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(mf)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gf)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,e,ff),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,pf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Kt.DEFAULT_UP=new I(0,1,0);Kt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Kt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new I,Xn=new I,Wo=new I,qn=new I,es=new I,ts=new I,Ch=new I,Xo=new I,qo=new I,Yo=new I,Xr=!1,hs=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),An.subVectors(e,t),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){An.subVectors(s,t),Xn.subVectors(i,t),Wo.subVectors(e,t);let a=An.dot(An),o=An.dot(Xn),l=An.dot(Wo),c=Xn.dot(Xn),h=Xn.dot(Wo),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getUV(e,t,i,s,r,a,o,l){return Xr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xr=!0),this.getInterpolation(e,t,i,s,r,a,o,l)}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static isFrontFacing(e,t,i,s){return An.subVectors(i,t),Xn.subVectors(e,t),An.cross(Xn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),An.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Xr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Xr=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,i),ts.subVectors(r,i),Xo.subVectors(e,i);let l=es.dot(Xo),c=ts.dot(Xo);if(l<=0&&c<=0)return t.copy(i);qo.subVectors(e,s);let h=es.dot(qo),d=ts.dot(qo);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(es,a);Yo.subVectors(e,r);let f=es.dot(Yo),g=ts.dot(Yo);if(g>=0&&f<=g)return t.copy(r);let y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(ts,o);let m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Ch.subVectors(r,s),o=(d-h)/(d-h+(f-g)),t.copy(s).addScaledVector(Ch,o);let p=1/(m+y+u);return a=y*p,o=u*p,t.copy(i).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},T0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},qr={h:0,s:0,l:0};function $o(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=i,ct.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=ct.workingColorSpace){if(e=nc(e,1),t=Ht(t,0,1),i=Ht(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=$o(a,r,e+1/3),this.g=$o(a,r,e),this.b=$o(a,r,e-1/3)}return ct.toWorkingColorSpace(this,s),this}setStyle(e,t=xt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let i=T0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return ct.fromWorkingColorSpace(Zt.copy(this),e),Math.round(Ht(Zt.r*255,0,255))*65536+Math.round(Ht(Zt.g*255,0,255))*256+Math.round(Ht(Zt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.fromWorkingColorSpace(Zt.copy(this),t);let i=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.fromWorkingColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e=xt){ct.fromWorkingColorSpace(Zt.copy(this),e);let t=Zt.r,i=Zt.g,s=Zt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(qr);let i=tr(oi.h,qr.h,t),s=tr(oi.s,qr.s,t),r=tr(oi.l,qr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new tt;tt.NAMES=T0;var _f=0,mi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=ps,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=cl,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(i.blending=this.blending),this.side!==fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==cl&&(i.blendDst=this.blendDst),this.blendEquation!==Di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==da&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Nt=class extends mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=f0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ut=new I,Yr=new oe,It=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Yr.fromBufferAttribute(this,t),Yr.applyMatrix3(e),this.setXY(t,Yr.x,Yr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=cs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=tn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cs(t,this.array)),t}setX(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cs(t,this.array)),t}setY(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cs(t,this.array)),t}setW(e,t){return this.normalized&&(t=tn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=tn(t,this.array),i=tn(i,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gh&&(e.usage=this.usage),e}};var Ea=class extends It{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ta=class extends It{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends It{constructor(e,t,i){super(new Float32Array(e),t,i)}};var yf=0,pn=new bt,Zo=new Kt,ns=new I,cn=new jn,js=new jn,zt=new I,Lt=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(E0(e)?Ta:Ea)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Qe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return pn.makeRotationFromQuaternion(e),this.applyMatrix4(pn),this}rotateX(e){return pn.makeRotationX(e),this.applyMatrix4(pn),this}rotateY(e){return pn.makeRotationY(e),this.applyMatrix4(pn),this}rotateZ(e){return pn.makeRotationZ(e),this.applyMatrix4(pn),this}translate(e,t,i){return pn.makeTranslation(e,t,i),this.applyMatrix4(pn),this}scale(e,t,i){return pn.makeScale(e,t,i),this.applyMatrix4(pn),this}lookAt(e){return Zo.lookAt(e),Zo.updateMatrix(),this.applyMatrix4(Zo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ot(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(cn.min,js.min),cn.expandByPoint(zt),zt.addVectors(cn.max,js.max),cn.expandByPoint(zt)):(cn.expandByPoint(js.min),cn.expandByPoint(js.max))}cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)zt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(zt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)zt.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),zt.add(ns)),s=Math.max(s,i.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new It(new Float32Array(4*o),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let E=0;E<o;E++)c[E]=new I,h[E]=new I;let d=new I,u=new I,f=new I,g=new oe,y=new oe,m=new oe,p=new I,b=new I;function x(E,U,X){d.fromArray(s,E*3),u.fromArray(s,U*3),f.fromArray(s,X*3),g.fromArray(a,E*2),y.fromArray(a,U*2),m.fromArray(a,X*2),u.sub(d),f.sub(d),y.sub(g),m.sub(g);let re=1/(y.x*m.y-m.x*y.y);isFinite(re)&&(p.copy(u).multiplyScalar(m.y).addScaledVector(f,-y.y).multiplyScalar(re),b.copy(f).multiplyScalar(y.x).addScaledVector(u,-m.x).multiplyScalar(re),c[E].add(p),c[U].add(p),c[X].add(p),h[E].add(b),h[U].add(b),h[X].add(b))}let T=this.groups;T.length===0&&(T=[{start:0,count:i.length}]);for(let E=0,U=T.length;E<U;++E){let X=T[E],re=X.start,D=X.count;for(let O=re,V=re+D;O<V;O+=3)x(i[O+0],i[O+1],i[O+2])}let C=new I,A=new I,R=new I,B=new I;function M(E){R.fromArray(r,E*3),B.copy(R);let U=c[E];C.copy(U),C.sub(R.multiplyScalar(R.dot(U))).normalize(),A.crossVectors(B,U);let re=A.dot(h[E])<0?-1:1;l[E*4]=C.x,l[E*4+1]=C.y,l[E*4+2]=C.z,l[E*4+3]=re}for(let E=0,U=T.length;E<U;++E){let X=T[E],re=X.start,D=X.count;for(let O=re,V=re+D;O<V;O+=3)M(i[O+0]),M(i[O+1]),M(i[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new It(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(e)for(let u=0,f=e.count;u<f;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new It(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=e(u,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ph=new bt,Pi=new Sa,$r=new vs,Ih=new I,is=new I,ss=new I,rs=new I,Jo=new I,Zr=new I,Jr=new oe,Kr=new oe,jr=new oe,Lh=new I,Dh=new I,Uh=new I,Qr=new I,ea=new I,nt=class extends Kt{constructor(e=new Lt,t=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Zr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(Jo.fromBufferAttribute(d,e),a?Zr.addScaledVector(Jo,h):Zr.addScaledVector(Jo.sub(t),h))}t.add(Zr)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$r.copy(i.boundingSphere),$r.applyMatrix4(r),Pi.copy(e.ray).recast(e.near),!($r.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere($r,Ih)===null||Pi.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Ph.copy(r).invert(),Pi.copy(e.ray).applyMatrix4(Ph),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Pi)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=b,C=x;T<C;T+=3){let A=o.getX(T),R=o.getX(T+1),B=o.getX(T+2);s=ta(this,p,e,i,c,h,d,A,R,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=o.getX(m),x=o.getX(m+1),T=o.getX(m+2);s=ta(this,a,e,i,c,h,d,b,x,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],p=a[m.materialIndex],b=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=b,C=x;T<C;T+=3){let A=T,R=T+1,B=T+2;s=ta(this,p,e,i,c,h,d,A,R,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=g,p=y;m<p;m+=3){let b=m,x=m+1,T=m+2;s=ta(this,a,e,i,c,h,d,b,x,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function xf(n,e,t,i,s,r,a,o){let l;if(e.side===Jt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===fi,o),l===null)return null;ea.copy(o),ea.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ea);return c<t.near||c>t.far?null:{distance:c,point:ea.clone(),object:n}}function ta(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,is),n.getVertexPosition(l,ss),n.getVertexPosition(c,rs);let h=xf(n,e,t,i,is,ss,rs,Qr);if(h){s&&(Jr.fromBufferAttribute(s,o),Kr.fromBufferAttribute(s,l),jr.fromBufferAttribute(s,c),h.uv=hs.getInterpolation(Qr,is,ss,rs,Jr,Kr,jr,new oe)),r&&(Jr.fromBufferAttribute(r,o),Kr.fromBufferAttribute(r,l),jr.fromBufferAttribute(r,c),h.uv1=hs.getInterpolation(Qr,is,ss,rs,Jr,Kr,jr,new oe),h.uv2=h.uv1),a&&(Lh.fromBufferAttribute(a,o),Dh.fromBufferAttribute(a,l),Uh.fromBufferAttribute(a,c),h.normal=hs.getInterpolation(Qr,is,ss,rs,Lh,Dh,Uh,new I),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};hs.getNormal(is,ss,rs,d.normal),h.face=d}return h}var In=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(d,2));function g(y,m,p,b,x,T,C,A,R,B,M){let E=T/R,U=C/B,X=T/2,re=C/2,D=A/2,O=R+1,V=B+1,J=0,Z=0,q=new I;for(let ne=0;ne<V;ne++){let ie=ne*U-re;for(let pe=0;pe<O;pe++){let G=pe*E-X;q[y]=G*b,q[m]=ie*x,q[p]=D,c.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[p]=A>0?1:-1,h.push(q.x,q.y,q.z),d.push(pe/R),d.push(1-ne/B),J+=1}}for(let ne=0;ne<B;ne++)for(let ie=0;ie<R;ie++){let pe=u+ie+O*ne,G=u+ie+O*(ne+1),Q=u+(ie+1)+O*(ne+1),me=u+(ie+1)+O*ne;l.push(pe,G,me),l.push(G,Q,me),Z+=6}o.addGroup(f,Z,M),f+=Z,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function nn(n){let e={};for(let t=0;t<n.length;t++){let i=Ms(n[t]);for(let s in i)e[s]=i[s]}return e}function vf(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function A0(n){return n.getRenderTarget()===null?n.outputColorSpace:ct.workingColorSpace}var bf={clone:Ms,merge:nn},Mf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=vf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Aa=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Zn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gt=class extends Aa{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(er*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,os=1,_l=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gt(as,os,e,t);s.layers=this.layers,this.add(s);let r=new Gt(as,os,e,t);r.layers=this.layers,this.add(r);let a=new Gt(as,os,e,t);a.layers=this.layers,this.add(a);let o=new Gt(as,os,e,t);o.layers=this.layers,this.add(o);let l=new Gt(as,os,e,t);l.layers=this.layers,this.add(l);let c=new Gt(as,os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Zn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ra=class extends yn{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:_s,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yl=class extends Pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(nr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===Oi?xt:gn),this.texture=new Ra(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Jt,blending:hi});r.uniforms.tEquirect.value=t;let a=new nt(s,r),o=t.minFilter;return t.minFilter===lr&&(t.minFilter=mn),new _l(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Ko=new I,wf=new I,Ef=new Qe,$n=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Ko.subVectors(i,t).cross(wf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ko),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ef.getNormalMatrix(e),s=this.coplanarPoint(Ko).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new vs,na=new I,dr=class{constructor(e=new $n,t=new $n,i=new $n,s=new $n,r=new $n,a=new $n){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Zn){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],y=s[10],m=s[11],p=s[12],b=s[13],x=s[14],T=s[15];if(i[0].setComponents(l-r,u-c,m-f,T-p).normalize(),i[1].setComponents(l+r,u+c,m+f,T+p).normalize(),i[2].setComponents(l+a,u+h,m+g,T+b).normalize(),i[3].setComponents(l-a,u-h,m-g,T-b).normalize(),i[4].setComponents(l-o,u-d,m-y,T-x).normalize(),t===Zn)i[5].setComponents(l+o,u+d,m+y,T+x).normalize();else if(t===_a)i[5].setComponents(o,d,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(na.x=s.normal.x>0?e.max.x:e.min.x,na.y=s.normal.y>0?e.max.y:e.min.y,na.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(na)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function R0(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Tf(n,e){let t=e.isWebGL2,i=new WeakMap;function s(c,h){let d=c.array,u=c.usage,f=d.byteLength,g=n.createBuffer();n.bindBuffer(h,g),n.bufferData(h,d,u),c.onUploadCallback();let y;if(d instanceof Float32Array)y=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)y=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)y=n.SHORT;else if(d instanceof Uint32Array)y=n.UNSIGNED_INT;else if(d instanceof Int32Array)y=n.INT;else if(d instanceof Int8Array)y=n.BYTE;else if(d instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:y,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,g=h.updateRanges;if(n.bindBuffer(d,c),f.count===-1&&g.length===0&&n.bufferSubData(d,0,u),g.length!==0){for(let y=0,m=g.length;y<m;y++){let p=g[y];t?n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var gi=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,f=[],g=[],y=[],m=[];for(let p=0;p<h;p++){let b=p*u-a;for(let x=0;x<c;x++){let T=x*d-r;g.push(T,-b,0),y.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){let x=b+c*p,T=b+c*(p+1),C=b+1+c*(p+1),A=b+1+c*p;f.push(x,T,A),f.push(T,C,A)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Af=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rf=`#ifdef USE_ALPHAHASH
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
#endif`,Cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,If=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Lf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Df=`#ifdef USE_AOMAP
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
#endif`,Uf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Of=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Hf=`#ifdef USE_BUMPMAP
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$f=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Jf=`#define PI 3.141592653589793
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
} // validated`,Kf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,Qf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`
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
}`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,up=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,mp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_p=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xp=`uniform bool receiveShadow;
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
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ep=`PhysicalMaterial material;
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
#endif`,Tp=`struct PhysicalMaterial {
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
}`,Ap=`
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Dp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Np=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hp=`#ifdef USE_MORPHNORMALS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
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
#endif`,Gp=`#ifdef USE_MORPHTARGETS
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
#endif`,Wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zp=`#ifdef USE_NORMALMAP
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
#endif`,Jp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dm=`float getShadowMask() {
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
}`,um=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fm=`#ifdef USE_SKINNING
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
#endif`,pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vm=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Am=`uniform sampler2D t2D;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
}`,Um=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,km=`uniform float scale;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,zm=`#include <common>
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#define LAMBERT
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
}`,Gm=`#define LAMBERT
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
}`,Wm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Ym=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define STANDARD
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
}`,Km=`#define STANDARD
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
}`,jm=`#define TOON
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
}`,Qm=`#define TOON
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
}`,eg=`uniform float size;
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
}`,tg=`uniform vec3 diffuse;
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
}`,ng=`#include <common>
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
}`,ig=`uniform vec3 color;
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
}`,sg=`uniform float rotation;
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
}`,rg=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Af,alphahash_pars_fragment:Rf,alphamap_fragment:Cf,alphamap_pars_fragment:Pf,alphatest_fragment:If,alphatest_pars_fragment:Lf,aomap_fragment:Df,aomap_pars_fragment:Uf,batching_pars_vertex:Nf,batching_vertex:Ff,begin_vertex:Of,beginnormal_vertex:kf,bsdfs:Bf,iridescence_fragment:zf,bumpmap_pars_fragment:Hf,clipping_planes_fragment:Vf,clipping_planes_pars_fragment:Gf,clipping_planes_pars_vertex:Wf,clipping_planes_vertex:Xf,color_fragment:qf,color_pars_fragment:Yf,color_pars_vertex:$f,color_vertex:Zf,common:Jf,cube_uv_reflection_fragment:Kf,defaultnormal_vertex:jf,displacementmap_pars_vertex:Qf,displacementmap_vertex:ep,emissivemap_fragment:tp,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:ap,envmap_pars_fragment:op,envmap_pars_vertex:lp,envmap_physical_pars_fragment:vp,envmap_vertex:cp,fog_vertex:hp,fog_pars_vertex:dp,fog_fragment:up,fog_pars_fragment:fp,gradientmap_pars_fragment:pp,lightmap_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:_p,lights_lambert_pars_fragment:yp,lights_pars_begin:xp,lights_toon_fragment:bp,lights_toon_pars_fragment:Mp,lights_phong_fragment:Sp,lights_phong_pars_fragment:wp,lights_physical_fragment:Ep,lights_physical_pars_fragment:Tp,lights_fragment_begin:Ap,lights_fragment_maps:Rp,lights_fragment_end:Cp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Lp,logdepthbuf_vertex:Dp,map_fragment:Up,map_pars_fragment:Np,map_particle_fragment:Fp,map_particle_pars_fragment:Op,metalnessmap_fragment:kp,metalnessmap_pars_fragment:Bp,morphcolor_vertex:zp,morphnormal_vertex:Hp,morphtarget_pars_vertex:Vp,morphtarget_vertex:Gp,normal_fragment_begin:Wp,normal_fragment_maps:Xp,normal_pars_fragment:qp,normal_pars_vertex:Yp,normal_vertex:$p,normalmap_pars_fragment:Zp,clearcoat_normal_fragment_begin:Jp,clearcoat_normal_fragment_maps:Kp,clearcoat_pars_fragment:jp,iridescence_pars_fragment:Qp,opaque_fragment:em,packing:tm,premultiplied_alpha_fragment:nm,project_vertex:im,dithering_fragment:sm,dithering_pars_fragment:rm,roughnessmap_fragment:am,roughnessmap_pars_fragment:om,shadowmap_pars_fragment:lm,shadowmap_pars_vertex:cm,shadowmap_vertex:hm,shadowmask_pars_fragment:dm,skinbase_vertex:um,skinning_pars_vertex:fm,skinning_vertex:pm,skinnormal_vertex:mm,specularmap_fragment:gm,specularmap_pars_fragment:_m,tonemapping_fragment:ym,tonemapping_pars_fragment:xm,transmission_fragment:vm,transmission_pars_fragment:bm,uv_pars_fragment:Mm,uv_pars_vertex:Sm,uv_vertex:wm,worldpos_vertex:Em,background_vert:Tm,background_frag:Am,backgroundCube_vert:Rm,backgroundCube_frag:Cm,cube_vert:Pm,cube_frag:Im,depth_vert:Lm,depth_frag:Dm,distanceRGBA_vert:Um,distanceRGBA_frag:Nm,equirect_vert:Fm,equirect_frag:Om,linedashed_vert:km,linedashed_frag:Bm,meshbasic_vert:zm,meshbasic_frag:Hm,meshlambert_vert:Vm,meshlambert_frag:Gm,meshmatcap_vert:Wm,meshmatcap_frag:Xm,meshnormal_vert:qm,meshnormal_frag:Ym,meshphong_vert:$m,meshphong_frag:Zm,meshphysical_vert:Jm,meshphysical_frag:Km,meshtoon_vert:jm,meshtoon_frag:Qm,points_vert:eg,points_frag:tg,shadow_vert:ng,shadow_frag:ig,sprite_vert:sg,sprite_frag:rg},he={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},kn={basic:{uniforms:nn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:nn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new tt(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:nn([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:nn([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:nn([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new tt(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:nn([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:nn([he.points,he.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:nn([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:nn([he.common,he.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:nn([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:nn([he.sprite,he.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:nn([he.common,he.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:nn([he.lights,he.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};kn.physical={uniforms:nn([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var ia={r:0,b:0,g:0};function ag(n,e,t,i,s,r,a){let o=new tt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function g(m,p){let b=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?y(o,l):x&&x.isColor&&(y(x,1),b=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Wa)?(h===void 0&&(h=new nt(new In(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ms(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=ct.getTransfer(x.colorSpace)!==_t,(d!==x||u!==x.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new nt(new gi(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ms(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ct.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function y(m,p){m.getRGB(ia,A0(n)),i.buffers.color.setClear(ia.r,ia.g,ia.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,y(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,y(o,l)},render:g}}function og(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function d(D,O,V,J,Z){let q=!1;if(a){let ne=y(J,V,O);c!==ne&&(c=ne,f(c.object)),q=p(D,J,V,Z),q&&b(D,J,V,Z)}else{let ne=O.wireframe===!0;(c.geometry!==J.id||c.program!==V.id||c.wireframe!==ne)&&(c.geometry=J.id,c.program=V.id,c.wireframe=ne,q=!0)}Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(q||h)&&(h=!1,B(D,O,V,J),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(D){return i.isWebGL2?n.bindVertexArray(D):r.bindVertexArrayOES(D)}function g(D){return i.isWebGL2?n.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function y(D,O,V){let J=V.wireframe===!0,Z=o[D.id];Z===void 0&&(Z={},o[D.id]=Z);let q=Z[O.id];q===void 0&&(q={},Z[O.id]=q);let ne=q[J];return ne===void 0&&(ne=m(u()),q[J]=ne),ne}function m(D){let O=[],V=[],J=[];for(let Z=0;Z<s;Z++)O[Z]=0,V[Z]=0,J[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:V,attributeDivisors:J,object:D,attributes:{},index:null}}function p(D,O,V,J){let Z=c.attributes,q=O.attributes,ne=0,ie=V.getAttributes();for(let pe in ie)if(ie[pe].location>=0){let Q=Z[pe],me=q[pe];if(me===void 0&&(pe==="instanceMatrix"&&D.instanceMatrix&&(me=D.instanceMatrix),pe==="instanceColor"&&D.instanceColor&&(me=D.instanceColor)),Q===void 0||Q.attribute!==me||me&&Q.data!==me.data)return!0;ne++}return c.attributesNum!==ne||c.index!==J}function b(D,O,V,J){let Z={},q=O.attributes,ne=0,ie=V.getAttributes();for(let pe in ie)if(ie[pe].location>=0){let Q=q[pe];Q===void 0&&(pe==="instanceMatrix"&&D.instanceMatrix&&(Q=D.instanceMatrix),pe==="instanceColor"&&D.instanceColor&&(Q=D.instanceColor));let me={};me.attribute=Q,Q&&Q.data&&(me.data=Q.data),Z[pe]=me,ne++}c.attributes=Z,c.attributesNum=ne,c.index=J}function x(){let D=c.newAttributes;for(let O=0,V=D.length;O<V;O++)D[O]=0}function T(D){C(D,0)}function C(D,O){let V=c.newAttributes,J=c.enabledAttributes,Z=c.attributeDivisors;V[D]=1,J[D]===0&&(n.enableVertexAttribArray(D),J[D]=1),Z[D]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,O),Z[D]=O)}function A(){let D=c.newAttributes,O=c.enabledAttributes;for(let V=0,J=O.length;V<J;V++)O[V]!==D[V]&&(n.disableVertexAttribArray(V),O[V]=0)}function R(D,O,V,J,Z,q,ne){ne===!0?n.vertexAttribIPointer(D,O,V,Z,q):n.vertexAttribPointer(D,O,V,J,Z,q)}function B(D,O,V,J){if(i.isWebGL2===!1&&(D.isInstancedMesh||J.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let Z=J.attributes,q=V.getAttributes(),ne=O.defaultAttributeValues;for(let ie in q){let pe=q[ie];if(pe.location>=0){let G=Z[ie];if(G===void 0&&(ie==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),ie==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),G!==void 0){let Q=G.normalized,me=G.itemSize,Te=t.get(G);if(Te===void 0)continue;let be=Te.buffer,Oe=Te.type,Ge=Te.bytesPerElement,Ae=i.isWebGL2===!0&&(Oe===n.INT||Oe===n.UNSIGNED_INT||G.gpuType===m0);if(G.isInterleavedBufferAttribute){let He=G.data,P=He.stride,le=G.offset;if(He.isInstancedInterleavedBuffer){for(let $=0;$<pe.locationSize;$++)C(pe.location+$,He.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=He.meshPerAttribute*He.count)}else for(let $=0;$<pe.locationSize;$++)T(pe.location+$);n.bindBuffer(n.ARRAY_BUFFER,be);for(let $=0;$<pe.locationSize;$++)R(pe.location+$,me/pe.locationSize,Oe,Q,P*Ge,(le+me/pe.locationSize*$)*Ge,Ae)}else{if(G.isInstancedBufferAttribute){for(let He=0;He<pe.locationSize;He++)C(pe.location+He,G.meshPerAttribute);D.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let He=0;He<pe.locationSize;He++)T(pe.location+He);n.bindBuffer(n.ARRAY_BUFFER,be);for(let He=0;He<pe.locationSize;He++)R(pe.location+He,me/pe.locationSize,Oe,Q,me*Ge,me/pe.locationSize*He*Ge,Ae)}}else if(ne!==void 0){let Q=ne[ie];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(pe.location,Q);break;case 3:n.vertexAttrib3fv(pe.location,Q);break;case 4:n.vertexAttrib4fv(pe.location,Q);break;default:n.vertexAttrib1fv(pe.location,Q)}}}}A()}function M(){X();for(let D in o){let O=o[D];for(let V in O){let J=O[V];for(let Z in J)g(J[Z].object),delete J[Z];delete O[V]}delete o[D]}}function E(D){if(o[D.id]===void 0)return;let O=o[D.id];for(let V in O){let J=O[V];for(let Z in J)g(J[Z].object),delete J[Z];delete O[V]}delete o[D.id]}function U(D){for(let O in o){let V=o[O];if(V[D.id]===void 0)continue;let J=V[D.id];for(let Z in J)g(J[Z].object),delete J[Z];delete V[D.id]}}function X(){re(),h=!0,c!==l&&(c=l,f(c.object))}function re(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:X,resetDefaultState:re,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:U,initAttributes:x,enableAttribute:T,disableUnusedAttributes:A}}function lg(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),t.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,g;if(s)f=n,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,d,u),t.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let g=0;for(let y=0;y<u;y++)g+=d[y];t.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function cg(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),y=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=u>0,T=a||e.has("OES_texture_float"),C=x&&T,A=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:g,maxAttributes:y,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:b,vertexTextures:x,floatFragmentTextures:T,floatVertexTextures:C,maxSamples:A}}function hg(n){let e=this,t=null,i=0,s=!1,r=!1,a=new $n,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let b=r?0:i,x=b*4,T=p.clippingState||null;l.value=T,T=h(g,u,x,f);for(let C=0;C!==x;++C)T[C]=t[C];p.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=f+y*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,T=f;x!==y;++x,T+=4)a.copy(d[x]).applyMatrix4(b,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function dg(n){let e=new WeakMap;function t(a,o){return o===hl?a.mapping=_s:o===dl&&(a.mapping=ys),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===hl||o===dl)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new yl(l.height/2);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ca=class extends Aa{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ds=4,Nh=[.125,.215,.35,.446,.526,.582],Ui=20,jo=new Ca,Fh=new tt,Qo=null,el=0,tl=0,Li=(1+Math.sqrt(5))/2,ls=1/Li,Oh=[new I(1,1,1),new I(-1,1,1),new I(1,1,-1),new I(-1,1,-1),new I(0,Li,ls),new I(0,Li,-ls),new I(ls,0,Li),new I(-ls,0,Li),new I(Li,ls,0),new I(-Li,ls,0)],Ss=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Qo=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qo,el,tl),e.scissorTest=!1,sa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_s||e.mapping===ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qo=this._renderer.getRenderTarget(),el=this._renderer.getActiveCubeFace(),tl=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:cr,format:Cn,colorSpace:Kn,depthBuffer:!1},s=kh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kh(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ug(r)),this._blurMaterial=fg(r,e,t)}return s}_compileMaterial(e){let t=new nt(this._lodPlanes[0],e);this._renderer.compile(t,jo)}_sceneToCubeUV(e,t,i,s){let o=new Gt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Fh),h.toneMapping=di,h.autoClear=!1;let f=new Nt({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new nt(new In,f),y=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,y=!0):(f.color.copy(Fh),y=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):b===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let x=this._cubeSize;sa(s,b*x,p>2?x:0,x,x),h.setRenderTarget(s),y&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===_s||e.mapping===ys;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=zh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new nt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;sa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,jo)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Oh[(s-1)%Oh.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new nt(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ui-1),y=r/g,m=isFinite(r)?1+Math.floor(h*y):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);let p=[],b=0;for(let R=0;R<Ui;++R){let B=R/y,M=Math.exp(-B*B/2);p.push(M),R===0?b+=M:R<m&&(b+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:x}=this;u.dTheta.value=g,u.mipInt.value=x-i;let T=this._sizeLods[s],C=3*T*(s>x-ds?s-x+ds:0),A=4*(this._cubeSize-T);sa(t,C,A,3*T,2*T),l.setRenderTarget(t),l.render(d,jo)}};function ug(n){let e=[],t=[],i=[],s=n,r=n-ds+1+Nh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>n-ds?l=Nh[a-n+ds-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*f),x=new Float32Array(m*g*f),T=new Float32Array(p*g*f);for(let A=0;A<f;A++){let R=A%3*2/3-1,B=A>2?0:-1,M=[R,B,0,R+2/3,B,0,R+2/3,B+1,0,R,B,0,R+2/3,B+1,0,R,B+1,0];b.set(M,y*g*A),x.set(u,m*g*A);let E=[A,A,A,A,A,A];T.set(E,p*g*A)}let C=new Lt;C.setAttribute("position",new It(b,y)),C.setAttribute("uv",new It(x,m)),C.setAttribute("faceIndex",new It(T,p)),e.push(C),s>ds&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function kh(n,e,t){let i=new Pn(n,e,t);return i.texture.mapping=Wa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function sa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function fg(n,e,t){let i=new Float32Array(Ui),s=new I(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ic(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Bh(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function zh(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ic(){return`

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
	`}function pg(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===hl||l===dl,h=l===_s||l===ys;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=e.get(o);return t===null&&(t=new Ss(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),e.set(o,d),d.texture}else{if(e.has(o))return e.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){t===null&&(t=new Ss(n));let u=c?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function mg(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gg(n,e,t,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let m=0,p=y.length;m<p;m++)e.remove(y[m])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(e.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,t.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let g in f){let y=f[g];for(let m=0,p=y.length;m<p;m++)e.update(y[m],n.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,g=d.attributes.position,y=0;if(f!==null){let b=f.array;y=f.version;for(let x=0,T=b.length;x<T;x+=3){let C=b[x+0],A=b[x+1],R=b[x+2];u.push(C,A,A,R,R,C)}}else if(g!==void 0){let b=g.array;y=g.version;for(let x=0,T=b.length/3-1;x<T;x+=3){let C=x+0,A=x+1,R=x+2;u.push(C,A,A,R,R,C)}}else return;let m=new(E0(u)?Ta:Ea)(u,1);m.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function _g(n,e,t,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,g){n.drawElements(r,g,o,f*l),t.update(g,r,1)}function d(f,g,y){if(y===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*l,y),t.update(g,r,y)}function u(f,g,y){if(y===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<y;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,y);let p=0;for(let b=0;b<y;b++)p+=g[b];t.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function yg(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function xg(n,e){return n[0]-e[0]}function vg(n,e){return Math.abs(e[1])-Math.abs(n[1])}function bg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new vt,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,y=r.get(h);if(y===void 0||y.count!==g){let D=function(){X.dispose(),r.delete(h),h.removeEventListener("dispose",D)};y!==void 0&&y.texture.dispose();let b=h.morphAttributes.position!==void 0,x=h.morphAttributes.normal!==void 0,T=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],A=h.morphAttributes.normal||[],R=h.morphAttributes.color||[],B=0;b===!0&&(B=1),x===!0&&(B=2),T===!0&&(B=3);let M=h.attributes.position.count*B,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let U=new Float32Array(M*E*4*g),X=new Ma(U,M,E,g);X.type=ci,X.needsUpdate=!0;let re=B*4;for(let O=0;O<g;O++){let V=C[O],J=A[O],Z=R[O],q=M*E*4*O;for(let ne=0;ne<V.count;ne++){let ie=ne*re;b===!0&&(a.fromBufferAttribute(V,ne),U[q+ie+0]=a.x,U[q+ie+1]=a.y,U[q+ie+2]=a.z,U[q+ie+3]=0),x===!0&&(a.fromBufferAttribute(J,ne),U[q+ie+4]=a.x,U[q+ie+5]=a.y,U[q+ie+6]=a.z,U[q+ie+7]=0),T===!0&&(a.fromBufferAttribute(Z,ne),U[q+ie+8]=a.x,U[q+ie+9]=a.y,U[q+ie+10]=a.z,U[q+ie+11]=Z.itemSize===4?a.w:1)}}y={count:g,texture:X,size:new oe(M,E)},r.set(h,y),h.addEventListener("dispose",D)}let m=0;for(let b=0;b<u.length;b++)m+=u[b];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",u),d.getUniforms().setValue(n,"morphTargetsTexture",y.texture,t),d.getUniforms().setValue(n,"morphTargetsTextureSize",y.size)}else{let f=u===void 0?0:u.length,g=i[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];i[h.id]=g}for(let x=0;x<f;x++){let T=g[x];T[0]=x,T[1]=u[x]}g.sort(vg);for(let x=0;x<8;x++)x<f&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(xg);let y=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let T=o[x],C=T[0],A=T[1];C!==Number.MAX_SAFE_INTEGER&&A?(y&&h.getAttribute("morphTarget"+x)!==y[C]&&h.setAttribute("morphTarget"+x,y[C]),m&&h.getAttribute("morphNormal"+x)!==m[C]&&h.setAttribute("morphNormal"+x,m[C]),s[x]=A,p+=A):(y&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let b=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",b),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Mg(n,e,t,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=e.get(l,h);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Pa=class extends yn{constructor(e,t,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:Fi,h!==Fi&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Fi&&(i=li),i===void 0&&h===xs&&(i=Ni),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},C0=new yn,P0=new Pa(1,1);P0.compareFunction=w0;var I0=new Ma,L0=new gl,D0=new Ra,Hh=[],Vh=[],Gh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function Ls(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Hh[s];if(r===void 0&&(r=new Float32Array(s),Hh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ya(n,e){let t=Vh[e];t===void 0&&(t=new Int32Array(e),Vh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Sg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function wg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function Eg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function Tg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function Ag(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Xh.set(i),n.uniformMatrix2fv(this.addr,!1,Xh),Ot(t,i)}}function Rg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Wh.set(i),n.uniformMatrix3fv(this.addr,!1,Wh),Ot(t,i)}}function Cg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,i))return;Gh.set(i),n.uniformMatrix4fv(this.addr,!1,Gh),Ot(t,i)}}function Pg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function Lg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function Dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function Ug(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ng(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function Fg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function Og(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function kg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?P0:C0;t.setTexture2D(e||r,s)}function Bg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||L0,s)}function zg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||D0,s)}function Hg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||I0,s)}function Vg(n){switch(n){case 5126:return Sg;case 35664:return wg;case 35665:return Eg;case 35666:return Tg;case 35674:return Ag;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Lg;case 35669:case 35673:return Dg;case 5125:return Ug;case 36294:return Ng;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Hg}}function Gg(n,e){n.uniform1fv(this.addr,e)}function Wg(n,e){let t=Ls(e,this.size,2);n.uniform2fv(this.addr,t)}function Xg(n,e){let t=Ls(e,this.size,3);n.uniform3fv(this.addr,t)}function qg(n,e){let t=Ls(e,this.size,4);n.uniform4fv(this.addr,t)}function Yg(n,e){let t=Ls(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $g(n,e){let t=Ls(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Zg(n,e){let t=Ls(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Jg(n,e){n.uniform1iv(this.addr,e)}function Kg(n,e){n.uniform2iv(this.addr,e)}function jg(n,e){n.uniform3iv(this.addr,e)}function Qg(n,e){n.uniform4iv(this.addr,e)}function e1(n,e){n.uniform1uiv(this.addr,e)}function t1(n,e){n.uniform2uiv(this.addr,e)}function n1(n,e){n.uniform3uiv(this.addr,e)}function i1(n,e){n.uniform4uiv(this.addr,e)}function s1(n,e,t){let i=this.cache,s=e.length,r=Ya(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||C0,r[a])}function r1(n,e,t){let i=this.cache,s=e.length,r=Ya(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||L0,r[a])}function a1(n,e,t){let i=this.cache,s=e.length,r=Ya(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||D0,r[a])}function o1(n,e,t){let i=this.cache,s=e.length,r=Ya(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||I0,r[a])}function l1(n){switch(n){case 5126:return Gg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return Yg;case 35675:return $g;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return e1;case 36294:return t1;case 36295:return n1;case 36296:return i1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return r1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return o1}}var xl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Vg(t.type)}},vl=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=l1(t.type)}},bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},nl=/(\w+)(\])?(\[|\.)?/g;function qh(n,e){n.seq.push(e),n.map[e.id]=e}function c1(n,e,t){let i=n.name,s=i.length;for(nl.lastIndex=0;;){let r=nl.exec(i),a=nl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){qh(t,c===void 0?new xl(o,n,e):new vl(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new bl(o),qh(t,d)),t=d}}}var gs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);c1(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Yh(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var h1=37297,d1=0;function u1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function f1(n){let e=ct.getPrimaries(ct.workingColorSpace),t=ct.getPrimaries(n),i;switch(e===t?i="":e===ga&&t===ma?i="LinearDisplayP3ToLinearSRGB":e===ma&&t===ga&&(i="LinearSRGBToLinearDisplayP3"),n){case Kn:case Xa:return[i,"LinearTransferOETF"];case xt:case tc:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function $h(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+u1(n.getShaderSource(e),a)}else return s}function p1(n,e){let t=f1(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function m1(n,e){let t;switch(e){case vu:t="Linear";break;case bu:t="Reinhard";break;case Mu:t="OptimizedCineon";break;case Ql:t="ACESFilmic";break;case wu:t="AgX";break;case Su:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function g1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(us).join(`
`)}function _1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(us).join(`
`)}function y1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function x1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function us(n){return n!==""}function Zh(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var v1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(n){return n.replace(v1,M1)}var b1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function M1(n,e){let t=$e[e];if(t===void 0){let i=b1.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ml(t)}var S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(n){return n.replace(S1,w1)}function w1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function E1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===u0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$d?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(e="SHADOWMAP_TYPE_VSM"),e}function T1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _s:case ys:e="ENVMAP_TYPE_CUBE";break;case Wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function A1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ys:e="ENVMAP_MODE_REFRACTION";break}return e}function R1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case f0:e="ENVMAP_BLENDING_MULTIPLY";break;case yu:e="ENVMAP_BLENDING_MIX";break;case xu:e="ENVMAP_BLENDING_ADD";break}return e}function C1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function P1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=E1(t),c=T1(t),h=A1(t),d=R1(t),u=C1(t),f=t.isWebGL2?"":g1(t),g=_1(t),y=y1(r),m=s.createProgram(),p,b,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(us).join(`
`),p.length>0&&(p+=`
`),b=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(us).join(`
`),b.length>0&&(b+=`
`)):(p=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),b=[f,jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==di?"#define TONE_MAPPING":"",t.toneMapping!==di?$e.tonemapping_pars_fragment:"",t.toneMapping!==di?m1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,p1("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(us).join(`
`)),a=Ml(a),a=Zh(a,t),a=Jh(a,t),o=Ml(o),o=Zh(o,t),o=Jh(o,t),a=Kh(a),o=Kh(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let T=x+p+a,C=x+b+o,A=Yh(s,s.VERTEX_SHADER,T),R=Yh(s,s.FRAGMENT_SHADER,C);s.attachShader(m,A),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function B(X){if(n.debug.checkShaderErrors){let re=s.getProgramInfoLog(m).trim(),D=s.getShaderInfoLog(A).trim(),O=s.getShaderInfoLog(R).trim(),V=!0,J=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,A,R);else{let Z=$h(s,A,"vertex"),q=$h(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+re+`
`+Z+`
`+q)}else re!==""?console.warn("THREE.WebGLProgram: Program Info Log:",re):(D===""||O==="")&&(J=!1);J&&(X.diagnostics={runnable:V,programLog:re,vertexShader:{log:D,prefix:p},fragmentShader:{log:O,prefix:b}})}s.deleteShader(A),s.deleteShader(R),M=new gs(s,m),E=x1(s,m)}let M;this.getUniforms=function(){return M===void 0&&B(this),M};let E;this.getAttributes=function(){return E===void 0&&B(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,h1)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=A,this.fragmentShader=R,this}var I1=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wl(e),t.set(e,i)),i}},wl=class{constructor(e){this.id=I1++,this.code=e,this.usedTimes=0}};function L1(n,e,t,i,s,r,a){let o=new wa,l=new Sl,c=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,u=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return M===0?"uv":`uv${M}`}function m(M,E,U,X,re){let D=X.fog,O=re.geometry,V=M.isMeshStandardMaterial?X.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||V),Z=J&&J.mapping===Wa?J.image.height:null,q=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let ne=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ie=ne!==void 0?ne.length:0,pe=0;O.morphAttributes.position!==void 0&&(pe=1),O.morphAttributes.normal!==void 0&&(pe=2),O.morphAttributes.color!==void 0&&(pe=3);let G,Q,me,Te;if(q){let Qt=kn[q];G=Qt.vertexShader,Q=Qt.fragmentShader}else G=M.vertexShader,Q=M.fragmentShader,l.update(M),me=l.getVertexShaderID(M),Te=l.getFragmentShaderID(M);let be=n.getRenderTarget(),Oe=re.isInstancedMesh===!0,Ge=re.isBatchedMesh===!0,Ae=!!M.map,He=!!M.matcap,P=!!J,le=!!M.aoMap,$=!!M.lightMap,ae=!!M.bumpMap,Y=!!M.normalMap,Ce=!!M.displacementMap,ge=!!M.emissiveMap,S=!!M.metalnessMap,v=!!M.roughnessMap,F=M.anisotropy>0,se=M.clearcoat>0,ee=M.iridescence>0,K=M.sheen>0,Ee=M.transmission>0,de=F&&!!M.anisotropyMap,Me=se&&!!M.clearcoatMap,Le=se&&!!M.clearcoatNormalMap,Xe=se&&!!M.clearcoatRoughnessMap,te=ee&&!!M.iridescenceMap,rt=ee&&!!M.iridescenceThicknessMap,et=K&&!!M.sheenColorMap,Ve=K&&!!M.sheenRoughnessMap,Ie=!!M.specularMap,we=!!M.specularColorMap,Ye=!!M.specularIntensityMap,lt=Ee&&!!M.transmissionMap,Et=Ee&&!!M.thicknessMap,Ke=!!M.gradientMap,ce=!!M.alphaMap,L=M.alphaTest>0,ue=!!M.alphaHash,fe=!!M.extensions,ke=!!O.attributes.uv1,De=!!O.attributes.uv2,ut=!!O.attributes.uv3,ft=di;return M.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ft=n.toneMapping),{isWebGL2:h,shaderID:q,shaderType:M.type,shaderName:M.name,vertexShader:G,fragmentShader:Q,defines:M.defines,customVertexShaderID:me,customFragmentShaderID:Te,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Ge,instancing:Oe,instancingColor:Oe&&re.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Kn,map:Ae,matcap:He,envMap:P,envMapMode:P&&J.mapping,envMapCubeUVHeight:Z,aoMap:le,lightMap:$,bumpMap:ae,normalMap:Y,displacementMap:u&&Ce,emissiveMap:ge,normalMapObjectSpace:Y&&M.normalMapType===Fu,normalMapTangentSpace:Y&&M.normalMapType===S0,metalnessMap:S,roughnessMap:v,anisotropy:F,anisotropyMap:de,clearcoat:se,clearcoatMap:Me,clearcoatNormalMap:Le,clearcoatRoughnessMap:Xe,iridescence:ee,iridescenceMap:te,iridescenceThicknessMap:rt,sheen:K,sheenColorMap:et,sheenRoughnessMap:Ve,specularMap:Ie,specularColorMap:we,specularIntensityMap:Ye,transmission:Ee,transmissionMap:lt,thicknessMap:Et,gradientMap:Ke,opaque:M.transparent===!1&&M.blending===ps,alphaMap:ce,alphaTest:L,alphaHash:ue,combine:M.combine,mapUv:Ae&&y(M.map.channel),aoMapUv:le&&y(M.aoMap.channel),lightMapUv:$&&y(M.lightMap.channel),bumpMapUv:ae&&y(M.bumpMap.channel),normalMapUv:Y&&y(M.normalMap.channel),displacementMapUv:Ce&&y(M.displacementMap.channel),emissiveMapUv:ge&&y(M.emissiveMap.channel),metalnessMapUv:S&&y(M.metalnessMap.channel),roughnessMapUv:v&&y(M.roughnessMap.channel),anisotropyMapUv:de&&y(M.anisotropyMap.channel),clearcoatMapUv:Me&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Le&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xe&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:et&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:Ve&&y(M.sheenRoughnessMap.channel),specularMapUv:Ie&&y(M.specularMap.channel),specularColorMapUv:we&&y(M.specularColorMap.channel),specularIntensityMapUv:Ye&&y(M.specularIntensityMap.channel),transmissionMapUv:lt&&y(M.transmissionMap.channel),thicknessMapUv:Et&&y(M.thicknessMap.channel),alphaMapUv:ce&&y(M.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(Y||F),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:ke,vertexUv2s:De,vertexUv3s:ut,pointsUvs:re.isPoints===!0&&!!O.attributes.uv&&(Ae||ce),fog:!!D,useFog:M.fog===!0,fogExp2:D&&D.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:re.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:pe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ae&&M.map.isVideoTexture===!0&&ct.getTransfer(M.map.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===St,flipSided:M.side===Jt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:fe&&M.extensions.derivatives===!0,extensionFragDepth:fe&&M.extensions.fragDepth===!0,extensionDrawBuffers:fe&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:fe&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:fe&&M.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()}}function p(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let U in M.defines)E.push(U),E.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(b(E,M),x(E,M),E.push(n.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function b(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function x(M,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.useLegacyLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),M.push(o.mask)}function T(M){let E=g[M.type],U;if(E){let X=kn[E];U=bf.clone(X.uniforms)}else U=M.uniforms;return U}function C(M,E){let U;for(let X=0,re=c.length;X<re;X++){let D=c[X];if(D.cacheKey===E){U=D,++U.usedTimes;break}}return U===void 0&&(U=new P1(n,E,M,r),c.push(U)),U}function A(M){if(--M.usedTimes===0){let E=c.indexOf(M);c[E]=c[c.length-1],c.pop(),M.destroy()}}function R(M){l.remove(M)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:T,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:B}}function D1(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function U1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Qh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function e0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d,u,f,g,y,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function o(d,u,f,g,y,m){let p=a(d,u,f,g,y,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(d,u,f,g,y,m){let p=a(d,u,f,g,y,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(d,u){t.length>1&&t.sort(d||U1),i.length>1&&i.sort(u||Qh),s.length>1&&s.sort(u||Qh)}function h(){for(let d=e,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function N1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new e0,n.set(i,[a])):s>=r.length?(a=new e0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function F1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new tt};break;case"SpotLight":t={position:new I,direction:new I,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function O1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var k1=0;function B1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function z1(n,e){let t=new F1,i=O1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new I);let r=new I,a=new bt,o=new bt;function l(h,d){let u=0,f=0,g=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let y=0,m=0,p=0,b=0,x=0,T=0,C=0,A=0,R=0,B=0,M=0;h.sort(B1);let E=d===!0?Math.PI:1;for(let X=0,re=h.length;X<re;X++){let D=h[X],O=D.color,V=D.intensity,J=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=O.r*V*E,f+=O.g*V*E,g+=O.b*V*E;else if(D.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(D.sh.coefficients[q],V);M++}else if(D.isDirectionalLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity*E),D.castShadow){let ne=D.shadow,ie=i.get(D);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.directionalShadow[y]=ie,s.directionalShadowMap[y]=Z,s.directionalShadowMatrix[y]=D.shadow.matrix,T++}s.directional[y]=q,y++}else if(D.isSpotLight){let q=t.get(D);q.position.setFromMatrixPosition(D.matrixWorld),q.color.copy(O).multiplyScalar(V*E),q.distance=J,q.coneCos=Math.cos(D.angle),q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),q.decay=D.decay,s.spot[p]=q;let ne=D.shadow;if(D.map&&(s.spotLightMap[R]=D.map,R++,ne.updateMatrices(D),D.castShadow&&B++),s.spotLightMatrix[p]=ne.matrix,D.castShadow){let ie=i.get(D);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,s.spotShadow[p]=ie,s.spotShadowMap[p]=Z,A++}p++}else if(D.isRectAreaLight){let q=t.get(D);q.color.copy(O).multiplyScalar(V),q.halfWidth.set(D.width*.5,0,0),q.halfHeight.set(0,D.height*.5,0),s.rectArea[b]=q,b++}else if(D.isPointLight){let q=t.get(D);if(q.color.copy(D.color).multiplyScalar(D.intensity*E),q.distance=D.distance,q.decay=D.decay,D.castShadow){let ne=D.shadow,ie=i.get(D);ie.shadowBias=ne.bias,ie.shadowNormalBias=ne.normalBias,ie.shadowRadius=ne.radius,ie.shadowMapSize=ne.mapSize,ie.shadowCameraNear=ne.camera.near,ie.shadowCameraFar=ne.camera.far,s.pointShadow[m]=ie,s.pointShadowMap[m]=Z,s.pointShadowMatrix[m]=D.shadow.matrix,C++}s.point[m]=q,m++}else if(D.isHemisphereLight){let q=t.get(D);q.skyColor.copy(D.color).multiplyScalar(V*E),q.groundColor.copy(D.groundColor).multiplyScalar(V*E),s.hemi[x]=q,x++}}b>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=he.LTC_FLOAT_1,s.rectAreaLTC2=he.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=he.LTC_HALF_1,s.rectAreaLTC2=he.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=g;let U=s.hash;(U.directionalLength!==y||U.pointLength!==m||U.spotLength!==p||U.rectAreaLength!==b||U.hemiLength!==x||U.numDirectionalShadows!==T||U.numPointShadows!==C||U.numSpotShadows!==A||U.numSpotMaps!==R||U.numLightProbes!==M)&&(s.directional.length=y,s.spot.length=p,s.rectArea.length=b,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=T,s.directionalShadowMap.length=T,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=T,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=A+R-B,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=M,U.directionalLength=y,U.pointLength=m,U.spotLength=p,U.rectAreaLength=b,U.hemiLength=x,U.numDirectionalShadows=T,U.numPointShadows=C,U.numSpotShadows=A,U.numSpotMaps=R,U.numLightProbes=M,s.version=k1++)}function c(h,d){let u=0,f=0,g=0,y=0,m=0,p=d.matrixWorldInverse;for(let b=0,x=h.length;b<x;b++){let T=h[b];if(T.isDirectionalLight){let C=s.directional[u];C.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),u++}else if(T.isSpotLight){let C=s.spot[g];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),C.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let C=s.rectArea[y];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),o.identity(),a.copy(T.matrixWorld),a.premultiply(p),o.extractRotation(a),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),y++}else if(T.isPointLight){let C=s.point[f];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(p),f++}else if(T.isHemisphereLight){let C=s.hemi[m];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function t0(n,e){let t=new z1(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function l(d){t.setup(i,d)}function c(d){t.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function H1(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),l;return o===void 0?(l=new t0(n,e),t.set(r,[l])):a>=o.length?(l=new t0(n,e),o.push(l)):l=o[a],l}function s(){t=new WeakMap}return{get:i,dispose:s}}var El=class extends mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G1=`uniform sampler2D shadow_pass;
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
}`;function W1(n,e,t){let i=new dr,s=new oe,r=new oe,a=new vt,o=new El({depthPacking:Nu}),l=new Tl,c={},h=t.maxTextureSize,d={[fi]:Jt,[Jt]:fi,[St]:St},u=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:V1,fragmentShader:G1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Lt;g.setAttribute("position",new It(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new nt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=u0;let p=this.type;this.render=function(A,R,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=n.getRenderTarget(),E=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),X=n.state;X.setBlending(hi),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let re=p!==Yn&&this.type===Yn,D=p===Yn&&this.type!==Yn;for(let O=0,V=A.length;O<V;O++){let J=A[O],Z=J.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let q=Z.getFrameExtents();if(s.multiply(q),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,Z.mapSize.y=r.y)),Z.map===null||re===!0||D===!0){let ie=this.type!==Yn?{minFilter:sn,magFilter:sn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Pn(s.x,s.y,ie),Z.map.texture.name=J.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();let ne=Z.getViewportCount();for(let ie=0;ie<ne;ie++){let pe=Z.getViewport(ie);a.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),X.viewport(a),Z.updateMatrices(J,ie),i=Z.getFrustum(),T(R,B,Z.camera,J,this.type)}Z.isPointLightShadow!==!0&&this.type===Yn&&b(Z,B),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,E,U)};function b(A,R){let B=e.update(y);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pn(s.x,s.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,B,u,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,B,f,y,null)}function x(A,R,B,M){let E=null,U=B.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)E=U;else if(E=B.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let X=E.uuid,re=R.uuid,D=c[X];D===void 0&&(D={},c[X]=D);let O=D[re];O===void 0&&(O=E.clone(),D[re]=O,R.addEventListener("dispose",C)),E=O}if(E.visible=R.visible,E.wireframe=R.wireframe,M===Yn?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:d[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,B.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let X=n.properties.get(E);X.light=B}return E}function T(A,R,B,M,E){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===Yn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld);let re=e.update(A),D=A.material;if(Array.isArray(D)){let O=re.groups;for(let V=0,J=O.length;V<J;V++){let Z=O[V],q=D[Z.materialIndex];if(q&&q.visible){let ne=x(A,q,M,E);A.onBeforeShadow(n,A,R,B,re,ne,Z),n.renderBufferDirect(B,null,re,ne,A,Z),A.onAfterShadow(n,A,R,B,re,ne,Z)}}}else if(D.visible){let O=x(A,D,M,E);A.onBeforeShadow(n,A,R,B,re,O,null),n.renderBufferDirect(B,null,re,O,A,null),A.onAfterShadow(n,A,R,B,re,O,null)}}let X=A.children;for(let re=0,D=X.length;re<D;re++)T(X[re],R,B,M,E)}function C(A){A.target.removeEventListener("dispose",C);for(let B in c){let M=c[B],E=A.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}function X1(n,e,t){let i=t.isWebGL2;function s(){let L=!1,ue=new vt,fe=null,ke=new vt(0,0,0,0);return{setMask:function(De){fe!==De&&!L&&(n.colorMask(De,De,De,De),fe=De)},setLocked:function(De){L=De},setClear:function(De,ut,ft,kt,Qt){Qt===!0&&(De*=kt,ut*=kt,ft*=kt),ue.set(De,ut,ft,kt),ke.equals(ue)===!1&&(n.clearColor(De,ut,ft,kt),ke.copy(ue))},reset:function(){L=!1,fe=null,ke.set(-1,0,0,0)}}}function r(){let L=!1,ue=null,fe=null,ke=null;return{setTest:function(De){De?Ge(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(De){ue!==De&&!L&&(n.depthMask(De),ue=De)},setFunc:function(De){if(fe!==De){switch(De){case du:n.depthFunc(n.NEVER);break;case uu:n.depthFunc(n.ALWAYS);break;case fu:n.depthFunc(n.LESS);break;case da:n.depthFunc(n.LEQUAL);break;case pu:n.depthFunc(n.EQUAL);break;case mu:n.depthFunc(n.GEQUAL);break;case gu:n.depthFunc(n.GREATER);break;case _u:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=De}},setLocked:function(De){L=De},setClear:function(De){ke!==De&&(n.clearDepth(De),ke=De)},reset:function(){L=!1,ue=null,fe=null,ke=null}}}function a(){let L=!1,ue=null,fe=null,ke=null,De=null,ut=null,ft=null,kt=null,Qt=null;return{setTest:function(pt){L||(pt?Ge(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(pt){ue!==pt&&!L&&(n.stencilMask(pt),ue=pt)},setFunc:function(pt,en,On){(fe!==pt||ke!==en||De!==On)&&(n.stencilFunc(pt,en,On),fe=pt,ke=en,De=On)},setOp:function(pt,en,On){(ut!==pt||ft!==en||kt!==On)&&(n.stencilOp(pt,en,On),ut=pt,ft=en,kt=On)},setLocked:function(pt){L=pt},setClear:function(pt){Qt!==pt&&(n.clearStencil(pt),Qt=pt)},reset:function(){L=!1,ue=null,fe=null,ke=null,De=null,ut=null,ft=null,kt=null,Qt=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,u={},f={},g=new WeakMap,y=[],m=null,p=!1,b=null,x=null,T=null,C=null,A=null,R=null,B=null,M=new tt(0,0,0),E=0,U=!1,X=null,re=null,D=null,O=null,V=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,q=0,ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(ne)[1]),Z=q>=1):ne.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),Z=q>=2);let ie=null,pe={},G=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),me=new vt().fromArray(G),Te=new vt().fromArray(Q);function be(L,ue,fe,ke){let De=new Uint8Array(4),ut=n.createTexture();n.bindTexture(L,ut),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<fe;ft++)i&&(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)?n.texImage3D(ue,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(ue+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return ut}let Oe={};Oe[n.TEXTURE_2D]=be(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=be(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Oe[n.TEXTURE_2D_ARRAY]=be(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=be(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ge(n.DEPTH_TEST),l.setFunc(da),ge(!1),S(Nc),Ge(n.CULL_FACE),Y(hi);function Ge(L){u[L]!==!0&&(n.enable(L),u[L]=!0)}function Ae(L){u[L]!==!1&&(n.disable(L),u[L]=!1)}function He(L,ue){return f[L]!==ue?(n.bindFramebuffer(L,ue),f[L]=ue,i&&(L===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=ue),L===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=ue)),!0):!1}function P(L,ue){let fe=y,ke=!1;if(L)if(fe=g.get(ue),fe===void 0&&(fe=[],g.set(ue,fe)),L.isWebGLMultipleRenderTargets){let De=L.texture;if(fe.length!==De.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,ft=De.length;ut<ft;ut++)fe[ut]=n.COLOR_ATTACHMENT0+ut;fe.length=De.length,ke=!0}}else fe[0]!==n.COLOR_ATTACHMENT0&&(fe[0]=n.COLOR_ATTACHMENT0,ke=!0);else fe[0]!==n.BACK&&(fe[0]=n.BACK,ke=!0);ke&&(t.isWebGL2?n.drawBuffers(fe):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(fe))}function le(L){return m!==L?(n.useProgram(L),m=L,!0):!1}let $={[Di]:n.FUNC_ADD,[Jd]:n.FUNC_SUBTRACT,[Kd]:n.FUNC_REVERSE_SUBTRACT};if(i)$[kc]=n.MIN,$[Bc]=n.MAX;else{let L=e.get("EXT_blend_minmax");L!==null&&($[kc]=L.MIN_EXT,$[Bc]=L.MAX_EXT)}let ae={[jd]:n.ZERO,[Qd]:n.ONE,[eu]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[au]:n.SRC_ALPHA_SATURATE,[su]:n.DST_COLOR,[nu]:n.DST_ALPHA,[tu]:n.ONE_MINUS_SRC_COLOR,[cl]:n.ONE_MINUS_SRC_ALPHA,[ru]:n.ONE_MINUS_DST_COLOR,[iu]:n.ONE_MINUS_DST_ALPHA,[ou]:n.CONSTANT_COLOR,[lu]:n.ONE_MINUS_CONSTANT_COLOR,[cu]:n.CONSTANT_ALPHA,[hu]:n.ONE_MINUS_CONSTANT_ALPHA};function Y(L,ue,fe,ke,De,ut,ft,kt,Qt,pt){if(L===hi){p===!0&&(Ae(n.BLEND),p=!1);return}if(p===!1&&(Ge(n.BLEND),p=!0),L!==Zd){if(L!==b||pt!==U){if((x!==Di||A!==Di)&&(n.blendEquation(n.FUNC_ADD),x=Di,A=Di),pt)switch(L){case ps:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.ONE,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ps:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Jn:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Fc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Oc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}T=null,C=null,R=null,B=null,M.set(0,0,0),E=0,b=L,U=pt}return}De=De||ue,ut=ut||fe,ft=ft||ke,(ue!==x||De!==A)&&(n.blendEquationSeparate($[ue],$[De]),x=ue,A=De),(fe!==T||ke!==C||ut!==R||ft!==B)&&(n.blendFuncSeparate(ae[fe],ae[ke],ae[ut],ae[ft]),T=fe,C=ke,R=ut,B=ft),(kt.equals(M)===!1||Qt!==E)&&(n.blendColor(kt.r,kt.g,kt.b,Qt),M.copy(kt),E=Qt),b=L,U=!1}function Ce(L,ue){L.side===St?Ae(n.CULL_FACE):Ge(n.CULL_FACE);let fe=L.side===Jt;ue&&(fe=!fe),ge(fe),L.blending===ps&&L.transparent===!1?Y(hi):Y(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),l.setFunc(L.depthFunc),l.setTest(L.depthTest),l.setMask(L.depthWrite),o.setMask(L.colorWrite);let ke=L.stencilWrite;c.setTest(ke),ke&&(c.setMask(L.stencilWriteMask),c.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),c.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),F(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Ge(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function ge(L){X!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),X=L)}function S(L){L!==qd?(Ge(n.CULL_FACE),L!==re&&(L===Nc?n.cullFace(n.BACK):L===Yd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),re=L}function v(L){L!==D&&(Z&&n.lineWidth(L),D=L)}function F(L,ue,fe){L?(Ge(n.POLYGON_OFFSET_FILL),(O!==ue||V!==fe)&&(n.polygonOffset(ue,fe),O=ue,V=fe)):Ae(n.POLYGON_OFFSET_FILL)}function se(L){L?Ge(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function ee(L){L===void 0&&(L=n.TEXTURE0+J-1),ie!==L&&(n.activeTexture(L),ie=L)}function K(L,ue,fe){fe===void 0&&(ie===null?fe=n.TEXTURE0+J-1:fe=ie);let ke=pe[fe];ke===void 0&&(ke={type:void 0,texture:void 0},pe[fe]=ke),(ke.type!==L||ke.texture!==ue)&&(ie!==fe&&(n.activeTexture(fe),ie=fe),n.bindTexture(L,ue||Oe[L]),ke.type=L,ke.texture=ue)}function Ee(){let L=pe[ie];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Xe(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ve(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ie(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ye(L){me.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),me.copy(L))}function lt(L){Te.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),Te.copy(L))}function Et(L,ue){let fe=d.get(ue);fe===void 0&&(fe=new WeakMap,d.set(ue,fe));let ke=fe.get(L);ke===void 0&&(ke=n.getUniformBlockIndex(ue,L.name),fe.set(L,ke))}function Ke(L,ue){let ke=d.get(ue).get(L);h.get(ue)!==ke&&(n.uniformBlockBinding(ue,ke,L.__bindingPointIndex),h.set(ue,ke))}function ce(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ie=null,pe={},f={},g=new WeakMap,y=[],m=null,p=!1,b=null,x=null,T=null,C=null,A=null,R=null,B=null,M=new tt(0,0,0),E=0,U=!1,X=null,re=null,D=null,O=null,V=null,me.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:Ge,disable:Ae,bindFramebuffer:He,drawBuffers:P,useProgram:le,setBlending:Y,setMaterial:Ce,setFlipSided:ge,setCullFace:S,setLineWidth:v,setPolygonOffset:F,setScissorTest:se,activeTexture:ee,bindTexture:K,unbindTexture:Ee,compressedTexImage2D:de,compressedTexImage3D:Me,texImage2D:Ie,texImage3D:we,updateUBOMapping:Et,uniformBlockBinding:Ke,texStorage2D:et,texStorage3D:Ve,texSubImage2D:Le,texSubImage3D:Xe,compressedTexSubImage2D:te,compressedTexSubImage3D:rt,scissor:Ye,viewport:lt,reset:ce}}function q1(n,e,t,i,s,r,a){let o=s.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,v){return f?new OffscreenCanvas(S,v):xa("canvas")}function y(S,v,F,se){let ee=1;if((S.width>se||S.height>se)&&(ee=se/Math.max(S.width,S.height)),ee<1||v===!0)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap){let K=v?ya:Math.floor,Ee=K(ee*S.width),de=K(ee*S.height);d===void 0&&(d=g(Ee,de));let Me=F?g(Ee,de):d;return Me.width=Ee,Me.height=de,Me.getContext("2d").drawImage(S,0,0,Ee,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+Ee+"x"+de+")."),Me}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),S;return S}function m(S){return pl(S.width)&&pl(S.height)}function p(S){return o?!1:S.wrapS!==Rn||S.wrapT!==Rn||S.minFilter!==sn&&S.minFilter!==mn}function b(S,v){return S.generateMipmaps&&v&&S.minFilter!==sn&&S.minFilter!==mn}function x(S){n.generateMipmap(S)}function T(S,v,F,se,ee=!1){if(o===!1)return v;if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let K=v;if(v===n.RED&&(F===n.FLOAT&&(K=n.R32F),F===n.HALF_FLOAT&&(K=n.R16F),F===n.UNSIGNED_BYTE&&(K=n.R8)),v===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(K=n.R8UI),F===n.UNSIGNED_SHORT&&(K=n.R16UI),F===n.UNSIGNED_INT&&(K=n.R32UI),F===n.BYTE&&(K=n.R8I),F===n.SHORT&&(K=n.R16I),F===n.INT&&(K=n.R32I)),v===n.RG&&(F===n.FLOAT&&(K=n.RG32F),F===n.HALF_FLOAT&&(K=n.RG16F),F===n.UNSIGNED_BYTE&&(K=n.RG8)),v===n.RGBA){let Ee=ee?pa:ct.getTransfer(se);F===n.FLOAT&&(K=n.RGBA32F),F===n.HALF_FLOAT&&(K=n.RGBA16F),F===n.UNSIGNED_BYTE&&(K=Ee===_t?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function C(S,v,F){return b(S,F)===!0||S.isFramebufferTexture&&S.minFilter!==sn&&S.minFilter!==mn?Math.log2(Math.max(v.width,v.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?v.mipmaps.length:1}function A(S){return S===sn||S===zc||S===Ro?n.NEAREST:n.LINEAR}function R(S){let v=S.target;v.removeEventListener("dispose",R),M(v),v.isVideoTexture&&h.delete(v)}function B(S){let v=S.target;v.removeEventListener("dispose",B),U(v)}function M(S){let v=i.get(S);if(v.__webglInit===void 0)return;let F=S.source,se=u.get(F);if(se){let ee=se[v.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&E(S),Object.keys(se).length===0&&u.delete(F)}i.remove(S)}function E(S){let v=i.get(S);n.deleteTexture(v.__webglTexture);let F=S.source,se=u.get(F);delete se[v.__cacheKey],a.memory.textures--}function U(S){let v=S.texture,F=i.get(S),se=i.get(v);if(se.__webglTexture!==void 0&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(F.__webglFramebuffer[ee]))for(let K=0;K<F.__webglFramebuffer[ee].length;K++)n.deleteFramebuffer(F.__webglFramebuffer[ee][K]);else n.deleteFramebuffer(F.__webglFramebuffer[ee]);F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer[ee])}else{if(Array.isArray(F.__webglFramebuffer))for(let ee=0;ee<F.__webglFramebuffer.length;ee++)n.deleteFramebuffer(F.__webglFramebuffer[ee]);else n.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&n.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let ee=0;ee<F.__webglColorRenderbuffer.length;ee++)F.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(F.__webglColorRenderbuffer[ee]);F.__webglDepthRenderbuffer&&n.deleteRenderbuffer(F.__webglDepthRenderbuffer)}if(S.isWebGLMultipleRenderTargets)for(let ee=0,K=v.length;ee<K;ee++){let Ee=i.get(v[ee]);Ee.__webglTexture&&(n.deleteTexture(Ee.__webglTexture),a.memory.textures--),i.remove(v[ee])}i.remove(v),i.remove(S)}let X=0;function re(){X=0}function D(){let S=X;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),X+=1,S}function O(S){let v=[];return v.push(S.wrapS),v.push(S.wrapT),v.push(S.wrapR||0),v.push(S.magFilter),v.push(S.minFilter),v.push(S.anisotropy),v.push(S.internalFormat),v.push(S.format),v.push(S.type),v.push(S.generateMipmaps),v.push(S.premultiplyAlpha),v.push(S.flipY),v.push(S.unpackAlignment),v.push(S.colorSpace),v.join()}function V(S,v){let F=i.get(S);if(S.isVideoTexture&&Ce(S),S.isRenderTargetTexture===!1&&S.version>0&&F.__version!==S.version){let se=S.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{me(F,S,v);return}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+v)}function J(S,v){let F=i.get(S);if(S.version>0&&F.__version!==S.version){me(F,S,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+v)}function Z(S,v){let F=i.get(S);if(S.version>0&&F.__version!==S.version){me(F,S,v);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+v)}function q(S,v){let F=i.get(S);if(S.version>0&&F.__version!==S.version){Te(F,S,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+v)}let ne={[or]:n.REPEAT,[Rn]:n.CLAMP_TO_EDGE,[ul]:n.MIRRORED_REPEAT},ie={[sn]:n.NEAREST,[zc]:n.NEAREST_MIPMAP_NEAREST,[Ro]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Eu]:n.LINEAR_MIPMAP_NEAREST,[lr]:n.LINEAR_MIPMAP_LINEAR},pe={[Ou]:n.NEVER,[Gu]:n.ALWAYS,[ku]:n.LESS,[w0]:n.LEQUAL,[Bu]:n.EQUAL,[Vu]:n.GEQUAL,[zu]:n.GREATER,[Hu]:n.NOTEQUAL};function G(S,v,F){if(F?(n.texParameteri(S,n.TEXTURE_WRAP_S,ne[v.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,ne[v.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,ne[v.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,ie[v.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,ie[v.minFilter])):(n.texParameteri(S,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(S,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(v.wrapS!==Rn||v.wrapT!==Rn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(S,n.TEXTURE_MAG_FILTER,A(v.magFilter)),n.texParameteri(S,n.TEXTURE_MIN_FILTER,A(v.minFilter)),v.minFilter!==sn&&v.minFilter!==mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,pe[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===sn||v.minFilter!==Ro&&v.minFilter!==lr||v.type===ci&&e.has("OES_texture_float_linear")===!1||o===!1&&v.type===cr&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||i.get(v).__currentAnisotropy)&&(n.texParameterf(S,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy)}}function Q(S,v){let F=!1;S.__webglInit===void 0&&(S.__webglInit=!0,v.addEventListener("dispose",R));let se=v.source,ee=u.get(se);ee===void 0&&(ee={},u.set(se,ee));let K=O(v);if(K!==S.__cacheKey){ee[K]===void 0&&(ee[K]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),ee[K].usedTimes++;let Ee=ee[S.__cacheKey];Ee!==void 0&&(ee[S.__cacheKey].usedTimes--,Ee.usedTimes===0&&E(v)),S.__cacheKey=K,S.__webglTexture=ee[K].texture}return F}function me(S,v,F){let se=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(se=n.TEXTURE_3D);let ee=Q(S,v),K=v.source;t.bindTexture(se,S.__webglTexture,n.TEXTURE0+F);let Ee=i.get(K);if(K.version!==Ee.__version||ee===!0){t.activeTexture(n.TEXTURE0+F);let de=ct.getPrimaries(ct.workingColorSpace),Me=v.colorSpace===gn?null:ct.getPrimaries(v.colorSpace),Le=v.colorSpace===gn||de===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let Xe=p(v)&&m(v.image)===!1,te=y(v.image,Xe,!1,s.maxTextureSize);te=ge(v,te);let rt=m(te)||o,et=r.convert(v.format,v.colorSpace),Ve=r.convert(v.type),Ie=T(v.internalFormat,et,Ve,v.colorSpace,v.isVideoTexture);G(se,v,rt);let we,Ye=v.mipmaps,lt=o&&v.isVideoTexture!==!0&&Ie!==b0,Et=Ee.__version===void 0||ee===!0,Ke=C(v,te,rt);if(v.isDepthTexture)Ie=n.DEPTH_COMPONENT,o?v.type===ci?Ie=n.DEPTH_COMPONENT32F:v.type===li?Ie=n.DEPTH_COMPONENT24:v.type===Ni?Ie=n.DEPTH24_STENCIL8:Ie=n.DEPTH_COMPONENT16:v.type===ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Fi&&Ie===n.DEPTH_COMPONENT&&v.type!==ec&&v.type!==li&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=li,Ve=r.convert(v.type)),v.format===xs&&Ie===n.DEPTH_COMPONENT&&(Ie=n.DEPTH_STENCIL,v.type!==Ni&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Ni,Ve=r.convert(v.type))),Et&&(lt?t.texStorage2D(n.TEXTURE_2D,1,Ie,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Ie,te.width,te.height,0,et,Ve,null));else if(v.isDataTexture)if(Ye.length>0&&rt){lt&&Et&&t.texStorage2D(n.TEXTURE_2D,Ke,Ie,Ye[0].width,Ye[0].height);for(let ce=0,L=Ye.length;ce<L;ce++)we=Ye[ce],lt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,we.width,we.height,et,Ve,we.data):t.texImage2D(n.TEXTURE_2D,ce,Ie,we.width,we.height,0,et,Ve,we.data);v.generateMipmaps=!1}else lt?(Et&&t.texStorage2D(n.TEXTURE_2D,Ke,Ie,te.width,te.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,et,Ve,te.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,te.width,te.height,0,et,Ve,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){lt&&Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Ie,Ye[0].width,Ye[0].height,te.depth);for(let ce=0,L=Ye.length;ce<L;ce++)we=Ye[ce],v.format!==Cn?et!==null?lt?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,we.width,we.height,te.depth,et,we.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ie,we.width,we.height,te.depth,0,we.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,we.width,we.height,te.depth,et,Ve,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ie,we.width,we.height,te.depth,0,et,Ve,we.data)}else{lt&&Et&&t.texStorage2D(n.TEXTURE_2D,Ke,Ie,Ye[0].width,Ye[0].height);for(let ce=0,L=Ye.length;ce<L;ce++)we=Ye[ce],v.format!==Cn?et!==null?lt?t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,we.width,we.height,et,we.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ie,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,we.width,we.height,et,Ve,we.data):t.texImage2D(n.TEXTURE_2D,ce,Ie,we.width,we.height,0,et,Ve,we.data)}else if(v.isDataArrayTexture)lt?(Et&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ke,Ie,te.width,te.height,te.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,et,Ve,te.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,te.width,te.height,te.depth,0,et,Ve,te.data);else if(v.isData3DTexture)lt?(Et&&t.texStorage3D(n.TEXTURE_3D,Ke,Ie,te.width,te.height,te.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,et,Ve,te.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,te.width,te.height,te.depth,0,et,Ve,te.data);else if(v.isFramebufferTexture){if(Et)if(lt)t.texStorage2D(n.TEXTURE_2D,Ke,Ie,te.width,te.height);else{let ce=te.width,L=te.height;for(let ue=0;ue<Ke;ue++)t.texImage2D(n.TEXTURE_2D,ue,Ie,ce,L,0,et,Ve,null),ce>>=1,L>>=1}}else if(Ye.length>0&&rt){lt&&Et&&t.texStorage2D(n.TEXTURE_2D,Ke,Ie,Ye[0].width,Ye[0].height);for(let ce=0,L=Ye.length;ce<L;ce++)we=Ye[ce],lt?t.texSubImage2D(n.TEXTURE_2D,ce,0,0,et,Ve,we):t.texImage2D(n.TEXTURE_2D,ce,Ie,et,Ve,we);v.generateMipmaps=!1}else lt?(Et&&t.texStorage2D(n.TEXTURE_2D,Ke,Ie,te.width,te.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,et,Ve,te)):t.texImage2D(n.TEXTURE_2D,0,Ie,et,Ve,te);b(v,rt)&&x(se),Ee.__version=K.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function Te(S,v,F){if(v.image.length!==6)return;let se=Q(S,v),ee=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+F);let K=i.get(ee);if(ee.version!==K.__version||se===!0){t.activeTexture(n.TEXTURE0+F);let Ee=ct.getPrimaries(ct.workingColorSpace),de=v.colorSpace===gn?null:ct.getPrimaries(v.colorSpace),Me=v.colorSpace===gn||Ee===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let Le=v.isCompressedTexture||v.image[0].isCompressedTexture,Xe=v.image[0]&&v.image[0].isDataTexture,te=[];for(let ce=0;ce<6;ce++)!Le&&!Xe?te[ce]=y(v.image[ce],!1,!0,s.maxCubemapSize):te[ce]=Xe?v.image[ce].image:v.image[ce],te[ce]=ge(v,te[ce]);let rt=te[0],et=m(rt)||o,Ve=r.convert(v.format,v.colorSpace),Ie=r.convert(v.type),we=T(v.internalFormat,Ve,Ie,v.colorSpace),Ye=o&&v.isVideoTexture!==!0,lt=K.__version===void 0||se===!0,Et=C(v,rt,et);G(n.TEXTURE_CUBE_MAP,v,et);let Ke;if(Le){Ye&&lt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,we,rt.width,rt.height);for(let ce=0;ce<6;ce++){Ke=te[ce].mipmaps;for(let L=0;L<Ke.length;L++){let ue=Ke[L];v.format!==Cn?Ve!==null?Ye?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,L,0,0,ue.width,ue.height,Ve,ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,L,we,ue.width,ue.height,0,ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,L,0,0,ue.width,ue.height,Ve,Ie,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,L,we,ue.width,ue.height,0,Ve,Ie,ue.data)}}}else{Ke=v.mipmaps,Ye&&lt&&(Ke.length>0&&Et++,t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,we,te[0].width,te[0].height));for(let ce=0;ce<6;ce++)if(Xe){Ye?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,te[ce].width,te[ce].height,Ve,Ie,te[ce].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,we,te[ce].width,te[ce].height,0,Ve,Ie,te[ce].data);for(let L=0;L<Ke.length;L++){let fe=Ke[L].image[ce].image;Ye?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,L+1,0,0,fe.width,fe.height,Ve,Ie,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,L+1,we,fe.width,fe.height,0,Ve,Ie,fe.data)}}else{Ye?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Ve,Ie,te[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,we,Ve,Ie,te[ce]);for(let L=0;L<Ke.length;L++){let ue=Ke[L];Ye?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,L+1,0,0,Ve,Ie,ue.image[ce]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,L+1,we,Ve,Ie,ue.image[ce])}}}b(v,et)&&x(n.TEXTURE_CUBE_MAP),K.__version=ee.version,v.onUpdate&&v.onUpdate(v)}S.__version=v.version}function be(S,v,F,se,ee,K){let Ee=r.convert(F.format,F.colorSpace),de=r.convert(F.type),Me=T(F.internalFormat,Ee,de,F.colorSpace);if(!i.get(v).__hasExternalTextures){let Xe=Math.max(1,v.width>>K),te=Math.max(1,v.height>>K);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,K,Me,Xe,te,v.depth,0,Ee,de,null):t.texImage2D(ee,K,Me,Xe,te,0,Ee,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,S),Y(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,i.get(F).__webglTexture,0,ae(v)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,i.get(F).__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Oe(S,v,F){if(n.bindRenderbuffer(n.RENDERBUFFER,S),v.depthBuffer&&!v.stencilBuffer){let se=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(F||Y(v)){let ee=v.depthTexture;ee&&ee.isDepthTexture&&(ee.type===ci?se=n.DEPTH_COMPONENT32F:ee.type===li&&(se=n.DEPTH_COMPONENT24));let K=ae(v);Y(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K,se,v.width,v.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,K,se,v.width,v.height)}else n.renderbufferStorage(n.RENDERBUFFER,se,v.width,v.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,S)}else if(v.depthBuffer&&v.stencilBuffer){let se=ae(v);F&&Y(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,v.width,v.height):Y(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,S)}else{let se=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let ee=0;ee<se.length;ee++){let K=se[ee],Ee=r.convert(K.format,K.colorSpace),de=r.convert(K.type),Me=T(K.internalFormat,Ee,de,K.colorSpace),Le=ae(v);F&&Y(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,Me,v.width,v.height):Y(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,Me,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,Me,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(S,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,S),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);let se=i.get(v.depthTexture).__webglTexture,ee=ae(v);if(v.depthTexture.format===Fi)Y(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(v.depthTexture.format===xs)Y(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Ae(S){let v=i.get(S),F=S.isWebGLCubeRenderTarget===!0;if(S.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ge(v.__webglFramebuffer,S)}else if(F){v.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[se]),v.__webglDepthbuffer[se]=n.createRenderbuffer(),Oe(v.__webglDepthbuffer[se],S,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),Oe(v.__webglDepthbuffer,S,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(S,v,F){let se=i.get(S);v!==void 0&&be(se.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Ae(S)}function P(S){let v=S.texture,F=i.get(S),se=i.get(v);S.addEventListener("dispose",B),S.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=v.version,a.memory.textures++);let ee=S.isWebGLCubeRenderTarget===!0,K=S.isWebGLMultipleRenderTargets===!0,Ee=m(S)||o;if(ee){F.__webglFramebuffer=[];for(let de=0;de<6;de++)if(o&&v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[de]=[];for(let Me=0;Me<v.mipmaps.length;Me++)F.__webglFramebuffer[de][Me]=n.createFramebuffer()}else F.__webglFramebuffer[de]=n.createFramebuffer()}else{if(o&&v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let de=0;de<v.mipmaps.length;de++)F.__webglFramebuffer[de]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(K)if(s.drawBuffers){let de=S.texture;for(let Me=0,Le=de.length;Me<Le;Me++){let Xe=i.get(de[Me]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&S.samples>0&&Y(S)===!1){let de=K?v:[v];F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let Me=0;Me<de.length;Me++){let Le=de[Me];F.__webglColorRenderbuffer[Me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[Me]);let Xe=r.convert(Le.format,Le.colorSpace),te=r.convert(Le.type),rt=T(Le.internalFormat,Xe,te,Le.colorSpace,S.isXRRenderTarget===!0),et=ae(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,et,rt,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,F.__webglColorRenderbuffer[Me])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Oe(F.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ee){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),G(n.TEXTURE_CUBE_MAP,v,Ee);for(let de=0;de<6;de++)if(o&&v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)be(F.__webglFramebuffer[de][Me],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Me);else be(F.__webglFramebuffer[de],S,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);b(v,Ee)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(K){let de=S.texture;for(let Me=0,Le=de.length;Me<Le;Me++){let Xe=de[Me],te=i.get(Xe);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),G(n.TEXTURE_2D,Xe,Ee),be(F.__webglFramebuffer,S,Xe,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,0),b(Xe,Ee)&&x(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(o?de=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(de,se.__webglTexture),G(de,v,Ee),o&&v.mipmaps&&v.mipmaps.length>0)for(let Me=0;Me<v.mipmaps.length;Me++)be(F.__webglFramebuffer[Me],S,v,n.COLOR_ATTACHMENT0,de,Me);else be(F.__webglFramebuffer,S,v,n.COLOR_ATTACHMENT0,de,0);b(v,Ee)&&x(de),t.unbindTexture()}S.depthBuffer&&Ae(S)}function le(S){let v=m(S)||o,F=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let se=0,ee=F.length;se<ee;se++){let K=F[se];if(b(K,v)){let Ee=S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,de=i.get(K).__webglTexture;t.bindTexture(Ee,de),x(Ee),t.unbindTexture()}}}function $(S){if(o&&S.samples>0&&Y(S)===!1){let v=S.isWebGLMultipleRenderTargets?S.texture:[S.texture],F=S.width,se=S.height,ee=n.COLOR_BUFFER_BIT,K=[],Ee=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(S),Me=S.isWebGLMultipleRenderTargets===!0;if(Me)for(let Le=0;Le<v.length;Le++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Le=0;Le<v.length;Le++){K.push(n.COLOR_ATTACHMENT0+Le),S.depthBuffer&&K.push(Ee);let Xe=de.__ignoreDepthValues!==void 0?de.__ignoreDepthValues:!1;if(Xe===!1&&(S.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Me&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[Le]),Xe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ee]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ee])),Me){let te=i.get(v[Le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,F,se,0,0,F,se,ee,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Me)for(let Le=0;Le<v.length;Le++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,de.__webglColorRenderbuffer[Le]);let Xe=i.get(v[Le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,Xe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}}function ae(S){return Math.min(s.maxSamples,S.samples)}function Y(S){let v=i.get(S);return o&&S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ce(S){let v=a.render.frame;h.get(S)!==v&&(h.set(S,v),S.update())}function ge(S,v){let F=S.colorSpace,se=S.format,ee=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||S.format===fl||F!==Kn&&F!==gn&&(ct.getTransfer(F)===_t?o===!1?e.has("EXT_sRGB")===!0&&se===Cn?(S.format=fl,S.minFilter=mn,S.generateMipmaps=!1):v=va.sRGBToLinear(v):(se!==Cn||ee!==ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}this.allocateTextureUnit=D,this.resetTextureUnits=re,this.setTexture2D=V,this.setTexture2DArray=J,this.setTexture3D=Z,this.setTextureCube=q,this.rebindTextures=He,this.setupRenderTarget=P,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Y}function Y1(n,e,t){let i=t.isWebGL2;function s(r,a=gn){let o,l=ct.getTransfer(a);if(r===ui)return n.UNSIGNED_BYTE;if(r===g0)return n.UNSIGNED_SHORT_4_4_4_4;if(r===_0)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Tu)return n.BYTE;if(r===Au)return n.SHORT;if(r===ec)return n.UNSIGNED_SHORT;if(r===m0)return n.INT;if(r===li)return n.UNSIGNED_INT;if(r===ci)return n.FLOAT;if(r===cr)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Ru)return n.ALPHA;if(r===Cn)return n.RGBA;if(r===Cu)return n.LUMINANCE;if(r===Pu)return n.LUMINANCE_ALPHA;if(r===Fi)return n.DEPTH_COMPONENT;if(r===xs)return n.DEPTH_STENCIL;if(r===fl)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Iu)return n.RED;if(r===y0)return n.RED_INTEGER;if(r===Lu)return n.RG;if(r===x0)return n.RG_INTEGER;if(r===v0)return n.RGBA_INTEGER;if(r===Co||r===Po||r===Io||r===Lo)if(l===_t)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Co)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Co)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Po)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Io)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Lo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Hc||r===Vc||r===Gc||r===Wc)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Hc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Vc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Gc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Wc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===b0)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Xc||r===qc)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Xc)return l===_t?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===qc)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Yc||r===$c||r===Zc||r===Jc||r===Kc||r===jc||r===Qc||r===eh||r===th||r===nh||r===ih||r===sh||r===rh||r===ah)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Yc)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$c)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Zc)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Jc)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Kc)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===jc)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Qc)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===eh)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===th)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===nh)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===ih)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===sh)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===rh)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===ah)return l===_t?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Do||r===oh||r===lh)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Do)return l===_t?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===oh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===lh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Du||r===ch||r===hh||r===dh)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Do)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ch)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===hh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===dh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ni?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Al=class extends Gt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},_n=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},$1={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new _n;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rl=class extends pi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,y=t.getContextAttributes(),m=null,p=null,b=[],x=[],T=new oe,C=null,A=new Gt;A.layers.enable(1),A.viewport=new vt;let R=new Gt;R.layers.enable(2),R.viewport=new vt;let B=[A,R],M=new Al;M.layers.enable(1),M.layers.enable(2);let E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Q=b[G];return Q===void 0&&(Q=new ir,b[G]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(G){let Q=b[G];return Q===void 0&&(Q=new ir,b[G]=Q),Q.getGripSpace()},this.getHand=function(G){let Q=b[G];return Q===void 0&&(Q=new ir,b[G]=Q),Q.getHandSpace()};function X(G){let Q=x.indexOf(G.inputSource);if(Q===-1)return;let me=b[Q];me!==void 0&&(me.update(G.inputSource,G.frame,c||a),me.dispatchEvent({type:G.type,data:G.inputSource}))}function re(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",D);for(let G=0;G<b.length;G++){let Q=x[G];Q!==null&&(x[G]=null,b[G].disconnect(Q))}E=null,U=null,e.setRenderTarget(m),f=null,u=null,d=null,s=null,p=null,pe.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",re),s.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(T),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let Q={antialias:s.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Pn(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let Q=null,me=null,Te=null;y.depth&&(Te=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=y.stencil?xs:Fi,me=y.stencil?Ni:li);let be={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};d=new XRWebGLBinding(s,t),u=d.createProjectionLayer(be),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),p=new Pn(u.textureWidth,u.textureHeight,{format:Cn,type:ui,depthTexture:new Pa(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let Oe=e.properties.get(p);Oe.__ignoreDepthValues=u.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),pe.setContext(s),pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function D(G){for(let Q=0;Q<G.removed.length;Q++){let me=G.removed[Q],Te=x.indexOf(me);Te>=0&&(x[Te]=null,b[Te].disconnect(me))}for(let Q=0;Q<G.added.length;Q++){let me=G.added[Q],Te=x.indexOf(me);if(Te===-1){for(let Oe=0;Oe<b.length;Oe++)if(Oe>=x.length){x.push(me),Te=Oe;break}else if(x[Oe]===null){x[Oe]=me,Te=Oe;break}if(Te===-1)break}let be=b[Te];be&&be.connect(me)}}let O=new I,V=new I;function J(G,Q,me){O.setFromMatrixPosition(Q.matrixWorld),V.setFromMatrixPosition(me.matrixWorld);let Te=O.distanceTo(V),be=Q.projectionMatrix.elements,Oe=me.projectionMatrix.elements,Ge=be[14]/(be[10]-1),Ae=be[14]/(be[10]+1),He=(be[9]+1)/be[5],P=(be[9]-1)/be[5],le=(be[8]-1)/be[0],$=(Oe[8]+1)/Oe[0],ae=Ge*le,Y=Ge*$,Ce=Te/(-le+$),ge=Ce*-le;Q.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(ge),G.translateZ(Ce),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert();let S=Ge+Ce,v=Ae+Ce,F=ae-ge,se=Y+(Te-ge),ee=He*Ae/v*S,K=P*Ae/v*S;G.projectionMatrix.makePerspective(F,se,ee,K,S,v),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}function Z(G,Q){Q===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Q.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;M.near=R.near=A.near=G.near,M.far=R.far=A.far=G.far,(E!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),E=M.near,U=M.far);let Q=G.parent,me=M.cameras;Z(M,Q);for(let Te=0;Te<me.length;Te++)Z(me[Te],Q);me.length===2?J(M,A,R):M.projectionMatrix.copy(A.projectionMatrix),q(G,M,Q)};function q(G,Q,me){me===null?G.matrix.copy(Q.matrixWorld):(G.matrix.copy(me.matrixWorld),G.matrix.invert(),G.matrix.multiply(Q.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Q.projectionMatrix),G.projectionMatrixInverse.copy(Q.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=hr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)};let ne=null;function ie(G,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let me=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let Te=!1;me.length!==M.cameras.length&&(M.cameras.length=0,Te=!0);for(let be=0;be<me.length;be++){let Oe=me[be],Ge=null;if(f!==null)Ge=f.getViewport(Oe);else{let He=d.getViewSubImage(u,Oe);Ge=He.viewport,be===0&&(e.setRenderTargetTextures(p,He.colorTexture,u.ignoreDepthValues?void 0:He.depthStencilTexture),e.setRenderTarget(p))}let Ae=B[be];Ae===void 0&&(Ae=new Gt,Ae.layers.enable(be),Ae.viewport=new vt,B[be]=Ae),Ae.matrix.fromArray(Oe.transform.matrix),Ae.matrix.decompose(Ae.position,Ae.quaternion,Ae.scale),Ae.projectionMatrix.fromArray(Oe.projectionMatrix),Ae.projectionMatrixInverse.copy(Ae.projectionMatrix).invert(),Ae.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),be===0&&(M.matrix.copy(Ae.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Te===!0&&M.cameras.push(Ae)}}for(let me=0;me<b.length;me++){let Te=x[me],be=b[me];Te!==null&&be!==void 0&&be.update(Te,Q,c||a)}ne&&ne(G,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),g=null}let pe=new R0;pe.setAnimationLoop(ie),this.setAnimationLoop=function(G){ne=G},this.dispose=function(){}}};function Z1(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,A0(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p).envMap;if(b&&(m.envMap.value=b,m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function J1(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,x){let T=x.program;i.uniformBlockBinding(b,T)}function c(b,x){let T=s[b.id];T===void 0&&(g(b),T=h(b),s[b.id]=T,b.addEventListener("dispose",m));let C=x.program;i.updateUBOMapping(b,C);let A=e.render.frame;r[b.id]!==A&&(u(b),r[b.id]=A)}function h(b){let x=d();b.__bindingPointIndex=x;let T=n.createBuffer(),C=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,T),T}function d(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let x=s[b.id],T=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,R=T.length;A<R;A++){let B=Array.isArray(T[A])?T[A]:[T[A]];for(let M=0,E=B.length;M<E;M++){let U=B[M];if(f(U,A,M,C)===!0){let X=U.__offset,re=Array.isArray(U.value)?U.value:[U.value],D=0;for(let O=0;O<re.length;O++){let V=re[O],J=y(V);typeof V=="number"||typeof V=="boolean"?(U.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,X+D,U.__data)):V.isMatrix3?(U.__data[0]=V.elements[0],U.__data[1]=V.elements[1],U.__data[2]=V.elements[2],U.__data[3]=0,U.__data[4]=V.elements[3],U.__data[5]=V.elements[4],U.__data[6]=V.elements[5],U.__data[7]=0,U.__data[8]=V.elements[6],U.__data[9]=V.elements[7],U.__data[10]=V.elements[8],U.__data[11]=0):(V.toArray(U.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,x,T,C){let A=b.value,R=x+"_"+T;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{let B=C[R];if(typeof A=="number"||typeof A=="boolean"){if(B!==A)return C[R]=A,!0}else if(B.equals(A)===!1)return B.copy(A),!0}return!1}function g(b){let x=b.uniforms,T=0,C=16;for(let R=0,B=x.length;R<B;R++){let M=Array.isArray(x[R])?x[R]:[x[R]];for(let E=0,U=M.length;E<U;E++){let X=M[E],re=Array.isArray(X.value)?X.value:[X.value];for(let D=0,O=re.length;D<O;D++){let V=re[D],J=y(V),Z=T%C;Z!==0&&C-Z<J.boundary&&(T+=C-Z),X.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=T,T+=J.storage}}}let A=T%C;return A>0&&(T+=C-A),b.__size=T,b.__cache={},this}function y(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let T=a.indexOf(x.__bindingPointIndex);a.splice(T,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ur=class{constructor(e={}){let{canvas:t=rf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=e;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let f=new Uint32Array(4),g=new Int32Array(4),y=null,m=null,p=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this._useLegacyLights=!1,this.toneMapping=di,this.toneMappingExposure=1;let x=this,T=!1,C=0,A=0,R=null,B=-1,M=null,E=new vt,U=new vt,X=null,re=new tt(0),D=0,O=t.width,V=t.height,J=1,Z=null,q=null,ne=new vt(0,0,O,V),ie=new vt(0,0,O,V),pe=!1,G=new dr,Q=!1,me=!1,Te=null,be=new bt,Oe=new oe,Ge=new I,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function He(){return R===null?J:1}let P=i;function le(w,N){for(let z=0;z<w.length;z++){let H=w[z],k=t.getContext(H,N);if(k!==null)return k}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jl}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",L,!1),t.addEventListener("webglcontextcreationerror",ue,!1),P===null){let N=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&N.shift(),P=le(N,w),P===null)throw le(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let $,ae,Y,Ce,ge,S,v,F,se,ee,K,Ee,de,Me,Le,Xe,te,rt,et,Ve,Ie,we,Ye,lt;function Et(){$=new mg(P),ae=new cg(P,$,e),$.init(ae),we=new Y1(P,$,ae),Y=new X1(P,$,ae),Ce=new yg(P),ge=new D1,S=new q1(P,$,Y,ge,ae,we,Ce),v=new dg(x),F=new pg(x),se=new Tf(P,ae),Ye=new og(P,$,se,ae),ee=new gg(P,se,Ce,Ye),K=new Mg(P,ee,se,Ce),et=new bg(P,ae,S),Xe=new hg(ge),Ee=new L1(x,v,F,$,ae,Ye,Xe),de=new Z1(x,ge),Me=new N1,Le=new H1($,ae),rt=new ag(x,v,F,Y,K,u,l),te=new W1(x,K,ae),lt=new J1(P,Ce,ae,Y),Ve=new lg(P,$,Ce,ae),Ie=new _g(P,$,Ce,ae),Ce.programs=Ee.programs,x.capabilities=ae,x.extensions=$,x.properties=ge,x.renderLists=Me,x.shadowMap=te,x.state=Y,x.info=Ce}Et();let Ke=new Rl(x,P);this.xr=Ke,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let w=$.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=$.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(w){w!==void 0&&(J=w,this.setSize(O,V,!1))},this.getSize=function(w){return w.set(O,V)},this.setSize=function(w,N,z=!0){if(Ke.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=w,V=N,t.width=Math.floor(w*J),t.height=Math.floor(N*J),z===!0&&(t.style.width=w+"px",t.style.height=N+"px"),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(O*J,V*J).floor()},this.setDrawingBufferSize=function(w,N,z){O=w,V=N,J=z,t.width=Math.floor(w*z),t.height=Math.floor(N*z),this.setViewport(0,0,w,N)},this.getCurrentViewport=function(w){return w.copy(E)},this.getViewport=function(w){return w.copy(ne)},this.setViewport=function(w,N,z,H){w.isVector4?ne.set(w.x,w.y,w.z,w.w):ne.set(w,N,z,H),Y.viewport(E.copy(ne).multiplyScalar(J).floor())},this.getScissor=function(w){return w.copy(ie)},this.setScissor=function(w,N,z,H){w.isVector4?ie.set(w.x,w.y,w.z,w.w):ie.set(w,N,z,H),Y.scissor(U.copy(ie).multiplyScalar(J).floor())},this.getScissorTest=function(){return pe},this.setScissorTest=function(w){Y.setScissorTest(pe=w)},this.setOpaqueSort=function(w){Z=w},this.setTransparentSort=function(w){q=w},this.getClearColor=function(w){return w.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor.apply(rt,arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha.apply(rt,arguments)},this.clear=function(w=!0,N=!0,z=!0){let H=0;if(w){let k=!1;if(R!==null){let ye=R.texture.format;k=ye===v0||ye===x0||ye===y0}if(k){let ye=R.texture.type,Re=ye===ui||ye===li||ye===ec||ye===Ni||ye===g0||ye===_0,Ne=rt.getClearColor(),Be=rt.getClearAlpha(),Ze=Ne.r,We=Ne.g,qe=Ne.b;Re?(f[0]=Ze,f[1]=We,f[2]=qe,f[3]=Be,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=Ze,g[1]=We,g[2]=qe,g[3]=Be,P.clearBufferiv(P.COLOR,0,g))}else H|=P.COLOR_BUFFER_BIT}N&&(H|=P.DEPTH_BUFFER_BIT),z&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",L,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Me.dispose(),Le.dispose(),ge.dispose(),v.dispose(),F.dispose(),K.dispose(),Ye.dispose(),lt.dispose(),Ee.dispose(),Ke.dispose(),Ke.removeEventListener("sessionstart",Qt),Ke.removeEventListener("sessionend",pt),Te&&(Te.dispose(),Te=null),en.stop()};function ce(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function L(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let w=Ce.autoReset,N=te.enabled,z=te.autoUpdate,H=te.needsUpdate,k=te.type;Et(),Ce.autoReset=w,te.enabled=N,te.autoUpdate=z,te.needsUpdate=H,te.type=k}function ue(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function fe(w){let N=w.target;N.removeEventListener("dispose",fe),ke(N)}function ke(w){De(w),ge.remove(w)}function De(w){let N=ge.get(w).programs;N!==void 0&&(N.forEach(function(z){Ee.releaseProgram(z)}),w.isShaderMaterial&&Ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,z,H,k,ye){N===null&&(N=Ae);let Re=k.isMesh&&k.matrixWorld.determinant()<0,Ne=Vd(w,N,z,H,k);Y.setMaterial(H,Re);let Be=z.index,Ze=1;if(H.wireframe===!0){if(Be=ee.getWireframeAttribute(z),Be===void 0)return;Ze=2}let We=z.drawRange,qe=z.attributes.position,Pt=We.start*Ze,on=(We.start+We.count)*Ze;ye!==null&&(Pt=Math.max(Pt,ye.start*Ze),on=Math.min(on,(ye.start+ye.count)*Ze)),Be!==null?(Pt=Math.max(Pt,0),on=Math.min(on,Be.count)):qe!=null&&(Pt=Math.max(Pt,0),on=Math.min(on,qe.count));let Bt=on-Pt;if(Bt<0||Bt===1/0)return;Ye.setup(k,H,Ne,z,Be);let Hn,Mt=Ve;if(Be!==null&&(Hn=se.get(Be),Mt=Ie,Mt.setIndex(Hn)),k.isMesh)H.wireframe===!0?(Y.setLineWidth(H.wireframeLinewidth*He()),Mt.setMode(P.LINES)):Mt.setMode(P.TRIANGLES);else if(k.isLine){let je=H.linewidth;je===void 0&&(je=1),Y.setLineWidth(je*He()),k.isLineSegments?Mt.setMode(P.LINES):k.isLineLoop?Mt.setMode(P.LINE_LOOP):Mt.setMode(P.LINE_STRIP)}else k.isPoints?Mt.setMode(P.POINTS):k.isSprite&&Mt.setMode(P.TRIANGLES);if(k.isBatchedMesh)Mt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)Mt.renderInstances(Pt,Bt,k.count);else if(z.isInstancedBufferGeometry){let je=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,wo=Math.min(z.instanceCount,je);Mt.renderInstances(Pt,Bt,wo)}else Mt.render(Pt,Bt)};function ut(w,N,z){w.transparent===!0&&w.side===St&&w.forceSinglePass===!1?(w.side=Jt,w.needsUpdate=!0,Fr(w,N,z),w.side=fi,w.needsUpdate=!0,Fr(w,N,z),w.side=St):Fr(w,N,z)}this.compile=function(w,N,z=null){z===null&&(z=w),m=Le.get(z),m.init(),b.push(m),z.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),w!==z&&w.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(m.pushLight(k),k.castShadow&&m.pushShadow(k))}),m.setupLights(x._useLegacyLights);let H=new Set;return w.traverse(function(k){let ye=k.material;if(ye)if(Array.isArray(ye))for(let Re=0;Re<ye.length;Re++){let Ne=ye[Re];ut(Ne,z,k),H.add(Ne)}else ut(ye,z,k),H.add(ye)}),b.pop(),m=null,H},this.compileAsync=function(w,N,z=null){let H=this.compile(w,N,z);return new Promise(k=>{function ye(){if(H.forEach(function(Re){ge.get(Re).currentProgram.isReady()&&H.delete(Re)}),H.size===0){k(w);return}setTimeout(ye,10)}$.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let ft=null;function kt(w){ft&&ft(w)}function Qt(){en.stop()}function pt(){en.start()}let en=new R0;en.setAnimationLoop(kt),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(w){ft=w,Ke.setAnimationLoop(w),w===null?en.stop():en.start()},Ke.addEventListener("sessionstart",Qt),Ke.addEventListener("sessionend",pt),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Ke.enabled===!0&&Ke.isPresenting===!0&&(Ke.cameraAutoUpdate===!0&&Ke.updateCamera(N),N=Ke.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,N,R),m=Le.get(w,b.length),m.init(),b.push(m),be.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),G.setFromProjectionMatrix(be),me=this.localClippingEnabled,Q=Xe.init(this.clippingPlanes,me),y=Me.get(w,p.length),y.init(),p.push(y),On(w,N,0,x.sortObjects),y.finish(),x.sortObjects===!0&&y.sort(Z,q),this.info.render.frame++,Q===!0&&Xe.beginShadows();let z=m.state.shadowsArray;if(te.render(z,w,N),Q===!0&&Xe.endShadows(),this.info.autoReset===!0&&this.info.reset(),rt.render(y,w),m.setupLights(x._useLegacyLights),N.isArrayCamera){let H=N.cameras;for(let k=0,ye=H.length;k<ye;k++){let Re=H[k];Cc(y,w,Re,Re.viewport)}}else Cc(y,w,N);R!==null&&(S.updateMultisampleRenderTarget(R),S.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,N),Ye.resetDefaultState(),B=-1,M=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function On(w,N,z,H){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)z=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||G.intersectsSprite(w)){H&&Ge.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);let Re=K.update(w),Ne=w.material;Ne.visible&&y.push(w,Re,Ne,z,Ge.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||G.intersectsObject(w))){let Re=K.update(w),Ne=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ge.copy(w.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ge.copy(Re.boundingSphere.center)),Ge.applyMatrix4(w.matrixWorld).applyMatrix4(be)),Array.isArray(Ne)){let Be=Re.groups;for(let Ze=0,We=Be.length;Ze<We;Ze++){let qe=Be[Ze],Pt=Ne[qe.materialIndex];Pt&&Pt.visible&&y.push(w,Re,Pt,z,Ge.z,qe)}}else Ne.visible&&y.push(w,Re,Ne,z,Ge.z,null)}}let ye=w.children;for(let Re=0,Ne=ye.length;Re<Ne;Re++)On(ye[Re],N,z,H)}function Cc(w,N,z,H){let k=w.opaque,ye=w.transmissive,Re=w.transparent;m.setupLightsView(z),Q===!0&&Xe.setGlobalState(x.clippingPlanes,z),ye.length>0&&Hd(k,ye,N,z),H&&Y.viewport(E.copy(H)),k.length>0&&Nr(k,N,z),ye.length>0&&Nr(ye,N,z),Re.length>0&&Nr(Re,N,z),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function Hd(w,N,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;let ye=ae.isWebGL2;Te===null&&(Te=new Pn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")?cr:ui,minFilter:lr,samples:ye?4:0})),x.getDrawingBufferSize(Oe),ye?Te.setSize(Oe.x,Oe.y):Te.setSize(ya(Oe.x),ya(Oe.y));let Re=x.getRenderTarget();x.setRenderTarget(Te),x.getClearColor(re),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear();let Ne=x.toneMapping;x.toneMapping=di,Nr(w,z,H),S.updateMultisampleRenderTarget(Te),S.updateRenderTargetMipmap(Te);let Be=!1;for(let Ze=0,We=N.length;Ze<We;Ze++){let qe=N[Ze],Pt=qe.object,on=qe.geometry,Bt=qe.material,Hn=qe.group;if(Bt.side===St&&Pt.layers.test(H.layers)){let Mt=Bt.side;Bt.side=Jt,Bt.needsUpdate=!0,Pc(Pt,z,H,on,Bt,Hn),Bt.side=Mt,Bt.needsUpdate=!0,Be=!0}}Be===!0&&(S.updateMultisampleRenderTarget(Te),S.updateRenderTargetMipmap(Te)),x.setRenderTarget(Re),x.setClearColor(re,D),x.toneMapping=Ne}function Nr(w,N,z){let H=N.isScene===!0?N.overrideMaterial:null;for(let k=0,ye=w.length;k<ye;k++){let Re=w[k],Ne=Re.object,Be=Re.geometry,Ze=H===null?Re.material:H,We=Re.group;Ne.layers.test(z.layers)&&Pc(Ne,N,z,Be,Ze,We)}}function Pc(w,N,z,H,k,ye){w.onBeforeRender(x,N,z,H,k,ye),w.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),k.onBeforeRender(x,N,z,H,w,ye),k.transparent===!0&&k.side===St&&k.forceSinglePass===!1?(k.side=Jt,k.needsUpdate=!0,x.renderBufferDirect(z,N,H,k,w,ye),k.side=fi,k.needsUpdate=!0,x.renderBufferDirect(z,N,H,k,w,ye),k.side=St):x.renderBufferDirect(z,N,H,k,w,ye),w.onAfterRender(x,N,z,H,k,ye)}function Fr(w,N,z){N.isScene!==!0&&(N=Ae);let H=ge.get(w),k=m.state.lights,ye=m.state.shadowsArray,Re=k.state.version,Ne=Ee.getParameters(w,k.state,ye,N,z),Be=Ee.getProgramCacheKey(Ne),Ze=H.programs;H.environment=w.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(w.isMeshStandardMaterial?F:v).get(w.envMap||H.environment),Ze===void 0&&(w.addEventListener("dispose",fe),Ze=new Map,H.programs=Ze);let We=Ze.get(Be);if(We!==void 0){if(H.currentProgram===We&&H.lightsStateVersion===Re)return Lc(w,Ne),We}else Ne.uniforms=Ee.getUniforms(w),w.onBuild(z,Ne,x),w.onBeforeCompile(Ne,x),We=Ee.acquireProgram(Ne,Be),Ze.set(Be,We),H.uniforms=Ne.uniforms;let qe=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qe.clippingPlanes=Xe.uniform),Lc(w,Ne),H.needsLights=Wd(w),H.lightsStateVersion=Re,H.needsLights&&(qe.ambientLightColor.value=k.state.ambient,qe.lightProbe.value=k.state.probe,qe.directionalLights.value=k.state.directional,qe.directionalLightShadows.value=k.state.directionalShadow,qe.spotLights.value=k.state.spot,qe.spotLightShadows.value=k.state.spotShadow,qe.rectAreaLights.value=k.state.rectArea,qe.ltc_1.value=k.state.rectAreaLTC1,qe.ltc_2.value=k.state.rectAreaLTC2,qe.pointLights.value=k.state.point,qe.pointLightShadows.value=k.state.pointShadow,qe.hemisphereLights.value=k.state.hemi,qe.directionalShadowMap.value=k.state.directionalShadowMap,qe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,qe.spotShadowMap.value=k.state.spotShadowMap,qe.spotLightMatrix.value=k.state.spotLightMatrix,qe.spotLightMap.value=k.state.spotLightMap,qe.pointShadowMap.value=k.state.pointShadowMap,qe.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=We,H.uniformsList=null,We}function Ic(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=gs.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Lc(w,N){let z=ge.get(w);z.outputColorSpace=N.outputColorSpace,z.batching=N.batching,z.instancing=N.instancing,z.instancingColor=N.instancingColor,z.skinning=N.skinning,z.morphTargets=N.morphTargets,z.morphNormals=N.morphNormals,z.morphColors=N.morphColors,z.morphTargetsCount=N.morphTargetsCount,z.numClippingPlanes=N.numClippingPlanes,z.numIntersection=N.numClipIntersection,z.vertexAlphas=N.vertexAlphas,z.vertexTangents=N.vertexTangents,z.toneMapping=N.toneMapping}function Vd(w,N,z,H,k){N.isScene!==!0&&(N=Ae),S.resetTextureUnits();let ye=N.fog,Re=H.isMeshStandardMaterial?N.environment:null,Ne=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Kn,Be=(H.isMeshStandardMaterial?F:v).get(H.envMap||Re),Ze=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,We=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),qe=!!z.morphAttributes.position,Pt=!!z.morphAttributes.normal,on=!!z.morphAttributes.color,Bt=di;H.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Bt=x.toneMapping);let Hn=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Mt=Hn!==void 0?Hn.length:0,je=ge.get(H),wo=m.state.lights;if(Q===!0&&(me===!0||w!==M)){let fn=w===M&&H.id===B;Xe.setState(H,w,fn)}let Tt=!1;H.version===je.__version?(je.needsLights&&je.lightsStateVersion!==wo.state.version||je.outputColorSpace!==Ne||k.isBatchedMesh&&je.batching===!1||!k.isBatchedMesh&&je.batching===!0||k.isInstancedMesh&&je.instancing===!1||!k.isInstancedMesh&&je.instancing===!0||k.isSkinnedMesh&&je.skinning===!1||!k.isSkinnedMesh&&je.skinning===!0||k.isInstancedMesh&&je.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&je.instancingColor===!1&&k.instanceColor!==null||je.envMap!==Be||H.fog===!0&&je.fog!==ye||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Xe.numPlanes||je.numIntersection!==Xe.numIntersection)||je.vertexAlphas!==Ze||je.vertexTangents!==We||je.morphTargets!==qe||je.morphNormals!==Pt||je.morphColors!==on||je.toneMapping!==Bt||ae.isWebGL2===!0&&je.morphTargetsCount!==Mt)&&(Tt=!0):(Tt=!0,je.__version=H.version);let Ti=je.currentProgram;Tt===!0&&(Ti=Fr(H,N,k));let Dc=!1,$s=!1,Eo=!1,Yt=Ti.getUniforms(),Ai=je.uniforms;if(Y.useProgram(Ti.program)&&(Dc=!0,$s=!0,Eo=!0),H.id!==B&&(B=H.id,$s=!0),Dc||M!==w){Yt.setValue(P,"projectionMatrix",w.projectionMatrix),Yt.setValue(P,"viewMatrix",w.matrixWorldInverse);let fn=Yt.map.cameraPosition;fn!==void 0&&fn.setValue(P,Ge.setFromMatrixPosition(w.matrixWorld)),ae.logarithmicDepthBuffer&&Yt.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Yt.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),M!==w&&(M=w,$s=!0,Eo=!0)}if(k.isSkinnedMesh){Yt.setOptional(P,k,"bindMatrix"),Yt.setOptional(P,k,"bindMatrixInverse");let fn=k.skeleton;fn&&(ae.floatVertexTextures?(fn.boneTexture===null&&fn.computeBoneTexture(),Yt.setValue(P,"boneTexture",fn.boneTexture,S)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(Yt.setOptional(P,k,"batchingTexture"),Yt.setValue(P,"batchingTexture",k._matricesTexture,S));let To=z.morphAttributes;if((To.position!==void 0||To.normal!==void 0||To.color!==void 0&&ae.isWebGL2===!0)&&et.update(k,z,Ti),($s||je.receiveShadow!==k.receiveShadow)&&(je.receiveShadow=k.receiveShadow,Yt.setValue(P,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Ai.envMap.value=Be,Ai.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),$s&&(Yt.setValue(P,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&Gd(Ai,Eo),ye&&H.fog===!0&&de.refreshFogUniforms(Ai,ye),de.refreshMaterialUniforms(Ai,H,J,V,Te),gs.upload(P,Ic(je),Ai,S)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(gs.upload(P,Ic(je),Ai,S),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Yt.setValue(P,"center",k.center),Yt.setValue(P,"modelViewMatrix",k.modelViewMatrix),Yt.setValue(P,"normalMatrix",k.normalMatrix),Yt.setValue(P,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let fn=H.uniformsGroups;for(let Ao=0,Xd=fn.length;Ao<Xd;Ao++)if(ae.isWebGL2){let Uc=fn[Ao];lt.update(Uc,Ti),lt.bind(Uc,Ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ti}function Gd(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function Wd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,N,z){ge.get(w.texture).__webglTexture=N,ge.get(w.depthTexture).__webglTexture=z;let H=ge.get(w);H.__hasExternalTextures=!0,H.__hasExternalTextures&&(H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,N){let z=ge.get(w);z.__webglFramebuffer=N,z.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,z=0){R=w,C=N,A=z;let H=!0,k=null,ye=!1,Re=!1;if(w){let Be=ge.get(w);Be.__useDefaultFramebuffer!==void 0?(Y.bindFramebuffer(P.FRAMEBUFFER,null),H=!1):Be.__webglFramebuffer===void 0?S.setupRenderTarget(w):Be.__hasExternalTextures&&S.rebindTextures(w,ge.get(w.texture).__webglTexture,ge.get(w.depthTexture).__webglTexture);let Ze=w.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Re=!0);let We=ge.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(We[N])?k=We[N][z]:k=We[N],ye=!0):ae.isWebGL2&&w.samples>0&&S.useMultisampledRTT(w)===!1?k=ge.get(w).__webglMultisampledFramebuffer:Array.isArray(We)?k=We[z]:k=We,E.copy(w.viewport),U.copy(w.scissor),X=w.scissorTest}else E.copy(ne).multiplyScalar(J).floor(),U.copy(ie).multiplyScalar(J).floor(),X=pe;if(Y.bindFramebuffer(P.FRAMEBUFFER,k)&&ae.drawBuffers&&H&&Y.drawBuffers(w,k),Y.viewport(E),Y.scissor(U),Y.setScissorTest(X),ye){let Be=ge.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,Be.__webglTexture,z)}else if(Re){let Be=ge.get(w.texture),Ze=N||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Be.__webglTexture,z||0,Ze)}B=-1},this.readRenderTargetPixels=function(w,N,z,H,k,ye,Re){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ge.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Re!==void 0&&(Ne=Ne[Re]),Ne){Y.bindFramebuffer(P.FRAMEBUFFER,Ne);try{let Be=w.texture,Ze=Be.format,We=Be.type;if(Ze!==Cn&&we.convert(Ze)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let qe=We===cr&&($.has("EXT_color_buffer_half_float")||ae.isWebGL2&&$.has("EXT_color_buffer_float"));if(We!==ui&&we.convert(We)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(We===ci&&(ae.isWebGL2||$.has("OES_texture_float")||$.has("WEBGL_color_buffer_float")))&&!qe){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-H&&z>=0&&z<=w.height-k&&P.readPixels(N,z,H,k,we.convert(Ze),we.convert(We),ye)}finally{let Be=R!==null?ge.get(R).__webglFramebuffer:null;Y.bindFramebuffer(P.FRAMEBUFFER,Be)}}},this.copyFramebufferToTexture=function(w,N,z=0){let H=Math.pow(2,-z),k=Math.floor(N.image.width*H),ye=Math.floor(N.image.height*H);S.setTexture2D(N,0),P.copyTexSubImage2D(P.TEXTURE_2D,z,0,0,w.x,w.y,k,ye),Y.unbindTexture()},this.copyTextureToTexture=function(w,N,z,H=0){let k=N.image.width,ye=N.image.height,Re=we.convert(z.format),Ne=we.convert(z.type);S.setTexture2D(z,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment),N.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,H,w.x,w.y,k,ye,Re,Ne,N.image.data):N.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,H,w.x,w.y,N.mipmaps[0].width,N.mipmaps[0].height,Re,N.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,H,w.x,w.y,Re,Ne,N.image),H===0&&z.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Y.unbindTexture()},this.copyTextureToTexture3D=function(w,N,z,H,k=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ye=w.max.x-w.min.x+1,Re=w.max.y-w.min.y+1,Ne=w.max.z-w.min.z+1,Be=we.convert(H.format),Ze=we.convert(H.type),We;if(H.isData3DTexture)S.setTexture3D(H,0),We=P.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)S.setTexture2DArray(H,0),We=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);let qe=P.getParameter(P.UNPACK_ROW_LENGTH),Pt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),on=P.getParameter(P.UNPACK_SKIP_PIXELS),Bt=P.getParameter(P.UNPACK_SKIP_ROWS),Hn=P.getParameter(P.UNPACK_SKIP_IMAGES),Mt=z.isCompressedTexture?z.mipmaps[k]:z.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Mt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Mt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,w.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,w.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,w.min.z),z.isDataTexture||z.isData3DTexture?P.texSubImage3D(We,k,N.x,N.y,N.z,ye,Re,Ne,Be,Ze,Mt.data):z.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(We,k,N.x,N.y,N.z,ye,Re,Ne,Be,Mt.data)):P.texSubImage3D(We,k,N.x,N.y,N.z,ye,Re,Ne,Be,Ze,Mt),P.pixelStorei(P.UNPACK_ROW_LENGTH,qe),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,on),P.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Hn),k===0&&H.generateMipmaps&&P.generateMipmap(We),Y.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?S.setTextureCube(w,0):w.isData3DTexture?S.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?S.setTexture2DArray(w,0):S.setTexture2D(w,0),Y.unbindTexture()},this.resetState=function(){C=0,A=0,R=null,Y.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===tc?"display-p3":"srgb",t.unpackColorSpace=ct.workingColorSpace===Xa?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===xt?Oi:M0}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===Oi?xt:Kn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Cl=class extends ur{};Cl.prototype.isWebGL1Renderer=!0;var ws=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}};var Es=class extends mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},n0=new bt,Pl=new Sa,ra=new vs,aa=new I,Ts=class extends Kt{constructor(e=new Lt,t=new Es){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ra.copy(i.boundingSphere),ra.applyMatrix4(s),ra.radius+=r,e.ray.intersectsSphere(ra)===!1)return;n0.copy(s).invert(),Pl.copy(e.ray).applyMatrix4(n0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){let m=c.getX(g);aa.fromBufferAttribute(d,m),i0(aa,m,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)aa.fromBufferAttribute(d,g),i0(aa,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function i0(n,e,t,i,s,r,a){let o=Pl.distanceSqToPoint(n);if(o<t){let l=new I;Pl.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,object:a})}}var xn=class extends yn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new oe:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,s=[],r=[],a=[],o=new I,l=new bt;for(let f=0;f<=e;f++){let g=f/e;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Ht(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Ht(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},fr=class extends vn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t){let i=t||new oe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Il=class extends fr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var oa=new I,il=new sc,sl=new sc,rl=new sc,Ll=class extends vn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new I){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(oa.subVectors(s[0],s[1]).add(s[0]),c=oa);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(oa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=oa),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),il.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,y,m),sl.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,y,m),rl.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,y,m)}else this.curveType==="catmullrom"&&(il.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),sl.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),rl.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(il.calc(l),sl.calc(l),rl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function s0(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function K1(n,e){let t=1-n;return t*t*e}function j1(n,e){return 2*(1-n)*n*e}function Q1(n,e){return n*n*e}function sr(n,e,t,i){return K1(n,e)+j1(n,t)+Q1(n,i)}function e_(n,e){let t=1-n;return t*t*t*e}function t_(n,e){let t=1-n;return 3*t*t*n*e}function n_(n,e){return 3*(1-n)*n*n*e}function i_(n,e){return n*n*n*e}function rr(n,e,t,i,s){return e_(n,e)+t_(n,t)+n_(n,i)+i_(n,s)}var Ia=class extends vn{constructor(e=new oe,t=new oe,i=new oe,s=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(e,s.x,r.x,a.x,o.x),rr(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends vn{constructor(e=new I,t=new I,i=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(rr(e,s.x,r.x,a.x,o.x),rr(e,s.y,r.y,a.y,o.y),rr(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends vn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends vn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends vn{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(e,s.x,r.x,a.x),sr(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends vn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(sr(e,s.x,r.x,a.x),sr(e,s.y,r.y,a.y),sr(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(s0(o,l.x,c.x,h.x,d.x),s0(o,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new oe().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Ll,CubicBezierCurve:Ia,CubicBezierCurve3:Dl,EllipseCurve:fr,LineCurve:La,LineCurve3:Ul,QuadraticBezierCurve:Da,QuadraticBezierCurve3:Nl,SplineCurve:Ua}),Ol=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Fl[s.type]().fromJSON(s))}return this}},pr=class extends Ol{constructor(e){super(),this.type="Path",this.currentPoint=new oe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new La(this.currentPoint.clone(),new oe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new Da(this.currentPoint.clone(),new oe(e,t),new oe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Ia(this.currentPoint.clone(),new oe(e,t),new oe(i,s),new oe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ua(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new fr(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},As=class n extends Lt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ht(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,d=new I,u=new oe,f=new I,g=new I,y=new I,m=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(g)}for(let b=0;b<=t;b++){let x=i+b*h*s,T=Math.sin(x),C=Math.cos(x);for(let A=0;A<=e.length-1;A++){d.x=e[A].x*T,d.y=e[A].y,d.z=e[A].x*C,a.push(d.x,d.y,d.z),u.x=b/t,u.y=A/(e.length-1),o.push(u.x,u.y);let R=l[3*A+0]*T,B=l[3*A+1],M=l[3*A+0]*C;c.push(R,B,M)}}for(let b=0;b<t;b++)for(let x=0;x<e.length-1;x++){let T=x+b*e.length,C=T,A=T+e.length,R=T+e.length+1,B=T+1;r.push(C,A,B),r.push(R,B,A)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Na=class n extends As{constructor(e=1,t=1,i=4,s=8){let r=new pr;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new n(e.radius,e.length,e.capSegments,e.radialSegments)}},Fa=class n extends Lt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new I,h=new oe;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let f=i+d/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ei=class n extends Lt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,y=[],m=i/2,p=0;b(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(f,2));function b(){let T=new I,C=new I,A=0,R=(t-e)/i;for(let B=0;B<=r;B++){let M=[],E=B/r,U=E*(t-e)+e;for(let X=0;X<=s;X++){let re=X/s,D=re*l+o,O=Math.sin(D),V=Math.cos(D);C.x=U*O,C.y=-E*i+m,C.z=U*V,d.push(C.x,C.y,C.z),T.set(O,R,V).normalize(),u.push(T.x,T.y,T.z),f.push(re,1-E),M.push(g++)}y.push(M)}for(let B=0;B<s;B++)for(let M=0;M<r;M++){let E=y[M][B],U=y[M+1][B],X=y[M+1][B+1],re=y[M][B+1];h.push(E,U,re),h.push(U,X,re),A+=6}c.addGroup(p,A,0),p+=A}function x(T){let C=g,A=new oe,R=new I,B=0,M=T===!0?e:t,E=T===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,m*E,0),u.push(0,E,0),f.push(.5,.5),g++;let U=g;for(let X=0;X<=s;X++){let D=X/s*l+o,O=Math.cos(D),V=Math.sin(D);R.x=M*V,R.y=m*E,R.z=M*O,d.push(R.x,R.y,R.z),u.push(0,E,0),A.x=O*.5+.5,A.y=V*.5*E+.5,f.push(A.x,A.y),g++}for(let X=0;X<s;X++){let re=C+X,D=U+X;T===!0?h.push(D,D+1,re):h.push(D+1,D,re),B+=3}c.addGroup(p,B,T===!0?1:2),p+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Oa=class n extends ei{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mr=class extends pr{constructor(e){super(e),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new pr().fromJSON(s))}return this}},s_={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=U0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,d,u,f;if(i&&(r=c_(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)d=n[g],u=n[g+1],d<o&&(o=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return gr(r,a,t,o,l,f,0),a}};function U0(n,e,t,i,s){let r,a;if(s===v_(n,e,t,i)>0)for(r=e;r<t;r+=i)a=r0(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=r0(r,n[r],n[r+1],a);return a&&$a(a,a.next)&&(yr(a),a=a.next),a}function ki(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&($a(t,t.next)||wt(t.prev,t,t.next)===0)){if(yr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function gr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&p_(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?a_(n,i,s,r):r_(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),yr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=o_(ki(n),e,t),gr(n,e,t,i,s,r,2)):a===2&&l_(n,e,t,i,s,r):gr(ki(n),e,t,i,s,r,1);break}}}function r_(n){let e=n.prev,t=n,i=n.next;if(wt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,d=o<l?o<c?o:c:l<c?l:c,u=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c,g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&fs(s,o,r,l,a,c,g.x,g.y)&&wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function a_(n,e,t,i){let s=n.prev,r=n,a=n.next;if(wt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,y=o>l?o>c?o:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=kl(f,g,e,t,i),b=kl(y,m,e,t,i),x=n.prevZ,T=n.nextZ;for(;x&&x.z>=p&&T&&T.z<=b;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&fs(o,h,l,d,c,u,x.x,x.y)&&wt(x.prev,x,x.next)>=0||(x=x.prevZ,T.x>=f&&T.x<=y&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&fs(o,h,l,d,c,u,T.x,T.y)&&wt(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=y&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&fs(o,h,l,d,c,u,x.x,x.y)&&wt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;T&&T.z<=b;){if(T.x>=f&&T.x<=y&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&fs(o,h,l,d,c,u,T.x,T.y)&&wt(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function o_(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!$a(s,r)&&N0(s,i,i.next,r)&&_r(s,r)&&_r(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),yr(i),yr(i.next),i=n=r),i=i.next}while(i!==n);return ki(i)}function l_(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&__(a,o)){let l=F0(a,o);a=ki(a,a.next),l=ki(l,l.next),gr(a,e,t,i,s,r,0),gr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function c_(n,e,t,i){let s=[],r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=U0(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(g_(c));for(s.sort(h_),r=0;r<s.length;r++)t=d_(s[r],t);return t}function h_(n,e){return n.x-e.x}function d_(n,e){let t=u_(n,e);if(!t)return e;let i=F0(t,n);return ki(i,i.next),ki(t,t.next)}function u_(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let u=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=r&&u>i&&(i=u,s=t.x<t.next.x?t:t.next,u===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,l=s.x,c=s.y,h=1/0,d;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&fs(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(d=Math.abs(a-t.y)/(r-t.x),_r(t,n)&&(d<h||d===h&&(t.x>s.x||t.x===s.x&&f_(s,t)))&&(s=t,h=d)),t=t.next;while(t!==o);return s}function f_(n,e){return wt(n.prev,n,e.prev)<0&&wt(e.next,n,n.next)<0}function p_(n,e,t,i){let s=n;do s.z===0&&(s.z=kl(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,m_(s)}function m_(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function kl(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function g_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function fs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function __(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!y_(n,e)&&(_r(n,e)&&_r(e,n)&&x_(n,e)&&(wt(n.prev,n,e.prev)||wt(n,e.prev,e))||$a(n,e)&&wt(n.prev,n,n.next)>0&&wt(e.prev,e,e.next)>0)}function wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function $a(n,e){return n.x===e.x&&n.y===e.y}function N0(n,e,t,i){let s=ca(wt(n,e,t)),r=ca(wt(n,e,i)),a=ca(wt(t,i,n)),o=ca(wt(t,i,e));return!!(s!==r&&a!==o||s===0&&la(n,t,e)||r===0&&la(n,i,e)||a===0&&la(t,n,i)||o===0&&la(t,e,i))}function la(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ca(n){return n>0?1:n<0?-1:0}function y_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&N0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function _r(n,e){return wt(n.prev,n,n.next)<0?wt(n,e,n.next)>=0&&wt(n,n.prev,e)>=0:wt(n,e,n.prev)<0||wt(n,n.next,e)<0}function x_(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function F0(n,e){let t=new Bl(n.i,n.x,n.y),i=new Bl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function r0(n,e,t,i){let s=new Bl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function yr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Bl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function v_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ar=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];a0(e),o0(i,e);let a=e.length;t.forEach(a0);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,o0(i,t[l]);let o=s_.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function a0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function o0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var ka=class n extends Lt{constructor(e=new mr([new oe(.5,.5),new oe(-.5,.5),new oe(-.5,-.5),new oe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:b_,x,T=!1,C,A,R,B;p&&(x=p.getSpacedPoints(h),T=!0,u=!1,C=p.computeFrenetFrames(h,!1),A=new I,R=new I,B=new I),u||(m=0,f=0,g=0,y=0);let M=o.extractPoints(c),E=M.shape,U=M.holes;if(!ar.isClockWise(E)){E=E.reverse();for(let P=0,le=U.length;P<le;P++){let $=U[P];ar.isClockWise($)&&(U[P]=$.reverse())}}let re=ar.triangulateShape(E,U),D=E;for(let P=0,le=U.length;P<le;P++){let $=U[P];E=E.concat($)}function O(P,le,$){return le||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(le,$)}let V=E.length,J=re.length;function Z(P,le,$){let ae,Y,Ce,ge=P.x-le.x,S=P.y-le.y,v=$.x-P.x,F=$.y-P.y,se=ge*ge+S*S,ee=ge*F-S*v;if(Math.abs(ee)>Number.EPSILON){let K=Math.sqrt(se),Ee=Math.sqrt(v*v+F*F),de=le.x-S/K,Me=le.y+ge/K,Le=$.x-F/Ee,Xe=$.y+v/Ee,te=((Le-de)*F-(Xe-Me)*v)/(ge*F-S*v);ae=de+ge*te-P.x,Y=Me+S*te-P.y;let rt=ae*ae+Y*Y;if(rt<=2)return new oe(ae,Y);Ce=Math.sqrt(rt/2)}else{let K=!1;ge>Number.EPSILON?v>Number.EPSILON&&(K=!0):ge<-Number.EPSILON?v<-Number.EPSILON&&(K=!0):Math.sign(S)===Math.sign(F)&&(K=!0),K?(ae=-S,Y=ge,Ce=Math.sqrt(se)):(ae=ge,Y=S,Ce=Math.sqrt(se/2))}return new oe(ae/Ce,Y/Ce)}let q=[];for(let P=0,le=D.length,$=le-1,ae=P+1;P<le;P++,$++,ae++)$===le&&($=0),ae===le&&(ae=0),q[P]=Z(D[P],D[$],D[ae]);let ne=[],ie,pe=q.concat();for(let P=0,le=U.length;P<le;P++){let $=U[P];ie=[];for(let ae=0,Y=$.length,Ce=Y-1,ge=ae+1;ae<Y;ae++,Ce++,ge++)Ce===Y&&(Ce=0),ge===Y&&(ge=0),ie[ae]=Z($[ae],$[Ce],$[ge]);ne.push(ie),pe=pe.concat(ie)}for(let P=0;P<m;P++){let le=P/m,$=f*Math.cos(le*Math.PI/2),ae=g*Math.sin(le*Math.PI/2)+y;for(let Y=0,Ce=D.length;Y<Ce;Y++){let ge=O(D[Y],q[Y],ae);be(ge.x,ge.y,-$)}for(let Y=0,Ce=U.length;Y<Ce;Y++){let ge=U[Y];ie=ne[Y];for(let S=0,v=ge.length;S<v;S++){let F=O(ge[S],ie[S],ae);be(F.x,F.y,-$)}}}let G=g+y;for(let P=0;P<V;P++){let le=u?O(E[P],pe[P],G):E[P];T?(R.copy(C.normals[0]).multiplyScalar(le.x),A.copy(C.binormals[0]).multiplyScalar(le.y),B.copy(x[0]).add(R).add(A),be(B.x,B.y,B.z)):be(le.x,le.y,0)}for(let P=1;P<=h;P++)for(let le=0;le<V;le++){let $=u?O(E[le],pe[le],G):E[le];T?(R.copy(C.normals[P]).multiplyScalar($.x),A.copy(C.binormals[P]).multiplyScalar($.y),B.copy(x[P]).add(R).add(A),be(B.x,B.y,B.z)):be($.x,$.y,d/h*P)}for(let P=m-1;P>=0;P--){let le=P/m,$=f*Math.cos(le*Math.PI/2),ae=g*Math.sin(le*Math.PI/2)+y;for(let Y=0,Ce=D.length;Y<Ce;Y++){let ge=O(D[Y],q[Y],ae);be(ge.x,ge.y,d+$)}for(let Y=0,Ce=U.length;Y<Ce;Y++){let ge=U[Y];ie=ne[Y];for(let S=0,v=ge.length;S<v;S++){let F=O(ge[S],ie[S],ae);T?be(F.x,F.y+x[h-1].y,x[h-1].x+$):be(F.x,F.y,d+$)}}}Q(),me();function Q(){let P=s.length/3;if(u){let le=0,$=V*le;for(let ae=0;ae<J;ae++){let Y=re[ae];Oe(Y[2]+$,Y[1]+$,Y[0]+$)}le=h+m*2,$=V*le;for(let ae=0;ae<J;ae++){let Y=re[ae];Oe(Y[0]+$,Y[1]+$,Y[2]+$)}}else{for(let le=0;le<J;le++){let $=re[le];Oe($[2],$[1],$[0])}for(let le=0;le<J;le++){let $=re[le];Oe($[0]+V*h,$[1]+V*h,$[2]+V*h)}}i.addGroup(P,s.length/3-P,0)}function me(){let P=s.length/3,le=0;Te(D,le),le+=D.length;for(let $=0,ae=U.length;$<ae;$++){let Y=U[$];Te(Y,le),le+=Y.length}i.addGroup(P,s.length/3-P,1)}function Te(P,le){let $=P.length;for(;--$>=0;){let ae=$,Y=$-1;Y<0&&(Y=P.length-1);for(let Ce=0,ge=h+m*2;Ce<ge;Ce++){let S=V*Ce,v=V*(Ce+1),F=le+ae+S,se=le+Y+S,ee=le+Y+v,K=le+ae+v;Ge(F,se,ee,K)}}}function be(P,le,$){l.push(P),l.push(le),l.push($)}function Oe(P,le,$){Ae(P),Ae(le),Ae($);let ae=s.length/3,Y=b.generateTopUV(i,s,ae-3,ae-2,ae-1);He(Y[0]),He(Y[1]),He(Y[2])}function Ge(P,le,$,ae){Ae(P),Ae(le),Ae(ae),Ae(le),Ae($),Ae(ae);let Y=s.length/3,Ce=b.generateSideWallUV(i,s,Y-6,Y-3,Y-2,Y-1);He(Ce[0]),He(Ce[1]),He(Ce[3]),He(Ce[1]),He(Ce[2]),He(Ce[3])}function Ae(P){s.push(l[P*3+0]),s.push(l[P*3+1]),s.push(l[P*3+2])}function He(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return M_(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fl[s.type]().fromJSON(s)),new n(i,e.options)}},b_={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new oe(r,a),new oe(o,l),new oe(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],g=e[s*3+2],y=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new oe(a,1-l),new oe(c,1-d),new oe(u,1-g),new oe(y,1-p)]:[new oe(o,1-l),new oe(h,1-d),new oe(f,1-g),new oe(m,1-p)]}};function M_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ba=class n extends Lt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=e,u=(t-e)/s,f=new I,g=new oe;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let m=y*(i+1);for(let p=0;p<i;p++){let b=p+m,x=b,T=b+i+1,C=b+i+2,A=b+1;o.push(x,T,A),o.push(T,C,A)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var za=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,f=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let b=[],x=p/i,T=0;p===0&&a===0?T=.5/t:p===i&&l===Math.PI&&(T=-.5/t);for(let C=0;C<=t;C++){let A=C/t;d.x=-e*Math.cos(s+A*r)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(s+A*r)*Math.sin(a+x*o),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),m.push(A+T,1-x),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){let x=h[p][b+1],T=h[p][b],C=h[p+1][b],A=h[p+1][b+1];(p!==0||a>0)&&f.push(x,T,A),(p!==i-1||l<Math.PI)&&f.push(T,C,A)}this.setIndex(f),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Rs=class n extends Lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new I,d=new I,u=new I;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){let y=g/s*r,m=f/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),o.push(d.x,d.y,d.z),h.x=e*Math.cos(y),h.y=e*Math.sin(y),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){let y=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;a.push(y,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Dt=class extends mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=S0,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ha(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function S_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case fh:r=e,o=2*t-i;break;case ph:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fh:a=e,l=2*i-t;break;case ph:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(i-t)/(s-t),y=g*g,m=y*g,p=-u*m+2*u*y-u*g,b=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,x=(-1-f)*m+(1.5+f)*y+.5*g,T=f*m-f*y;for(let C=0;C!==o;++C)r[C]=p*a[h+C]+b*a[c+C]+x*a[l+C]+T*a[d+C];return r}},Hl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Vl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ha(t,this.TimeBufferType),this.values=ha(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ha(e.times,Array),values:ha(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ua:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case Uo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ua;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&S_(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Uo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[f+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)t[u+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=fa;var Bi=class extends Ln{};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=ua;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends Ln{};Gl.prototype.ValueTypeName="color";var Wl=class extends Ln{};Wl.prototype.ValueTypeName="number";var Xl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Wt.slerpFlat(r,0,a,c-o,a,c,l);return r}},xr=class extends Ln{InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.DefaultInterpolation=fa;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Ln{};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=ua;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Ln{};ql.prototype.ValueTypeName="vector";var Yl=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},w_=new Yl,$l=class{constructor(e){this.manager=e!==void 0?e:w_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends Kt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new tt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ha=class extends vr{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new tt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},al=new bt,l0=new I,c0=new I,Va=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;l0.setFromMatrixPosition(e.matrixWorld),t.position.copy(l0),c0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(c0),t.updateMatrixWorld(),al.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(al),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var h0=new bt,Qs=new I,ol=new I,Zl=class extends Va{constructor(){super(new Gt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Qs.setFromMatrixPosition(e.matrixWorld),i.position.copy(Qs),ol.copy(i.position),ol.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(ol),i.updateMatrixWorld(),s.makeTranslation(-Qs.x,-Qs.y,-Qs.z),h0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(h0)}},Ps=class extends vr{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Zl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Jl=class extends Va{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Is=class extends vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Jl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ga=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=d0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=d0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function d0(){return(typeof performance>"u"?Date:performance).now()}var rc="\\[\\]\\.:\\/",E_=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",T_="[^"+rc.replace("\\.","")+"]",A_=/((?:WC+[\/:])*)/.source.replace("WC",ac),R_=/(WCOD+)?/.source.replace("WCOD",T_),C_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),P_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),I_=new RegExp("^"+A_+R_+C_+P_+"$"),L_=["material","materials","bones","map"],Kl=class{constructor(e,t,i){let s=i||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},yt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(E_,"")}static parseTrackName(e){let t=I_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);L_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Kl;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ex=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);var Za=class extends ws{constructor(e=null){super();let t=new In;t.deleteAttribute("uv");let i=new Dt({side:Jt}),s=new Dt,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let a=new Ps(16777215,r,28,2);a.position.set(.418,16.199,.3),this.add(a);let o=new nt(t,i);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new nt(t,s);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new nt(t,s);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let h=new nt(t,s);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let d=new nt(t,s);d.position.set(-2.017,.018,6.124),d.rotation.set(0,.333,0),d.scale.set(2.002,4.566,2.064),this.add(d);let u=new nt(t,s);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let f=new nt(t,s);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new nt(t,Ds(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let y=new nt(t,Ds(50));y.position.set(-16.109,18.021,-8.207),y.scale.set(.1,2.425,2.751),this.add(y);let m=new nt(t,Ds(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new nt(t,Ds(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let b=new nt(t,Ds(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,.1),this.add(b);let x=new nt(t,Ds(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ds(n){let e=new Nt;return e.color.setScalar(n),e}var br=new I;function bn(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;br.copy(e),br[i]=0,br.normalize();let c=.5*a/(a+o),h=1-br.angleTo(n)/l;return Math.sign(br[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Ja=class extends In{constructor(e=1,t=1,i=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,i/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(e,t,i).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,g=new I,y=.5/s;for(let m=0,p=0;m<h.length;m+=3,p+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*y,l.y-=Math.sign(l.y)*y,l.z-=Math.sign(l.z)*y,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:g.set(1,0,0),u[p+0]=bn(g,l,"z","y",r,i),u[p+1]=1-bn(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),u[p+0]=1-bn(g,l,"z","y",r,i),u[p+1]=1-bn(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),u[p+0]=1-bn(g,l,"x","z",r,e),u[p+1]=bn(g,l,"z","x",r,i);break;case 3:g.set(0,-1,0),u[p+0]=1-bn(g,l,"x","z",r,e),u[p+1]=1-bn(g,l,"z","x",r,i);break;case 4:g.set(0,0,1),u[p+0]=1-bn(g,l,"x","y",r,e),u[p+1]=1-bn(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),u[p+0]=bn(g,l,"x","y",r,e),u[p+1]=1-bn(g,l,"y","x",r,t);break}}};function k0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Lt,c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(e){let f;if(t)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=O0(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][u]);let g=O0(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function O0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.array.length}let a=new e(r),o=0;for(let c=0;c<n.length;++c)a.set(n[c].array,o),o+=n[c].array.length;let l=new It(a,t,i);return s!==void 0&&(l.gpuType=s),l}var B0=new Map;function Dn(n,e){let t=B0.get(n);return t||(t=e(),B0.set(n,t)),t}function Un(n,e){let t=new nt(n,e);return t.castShadow=!1,t.receiveShadow=!1,t}function H0(n,e=0,t=0,i=0,s=0,r=0,a=0,o){return n.position.set(e,t,i),n.rotation.set(s,r,a),o!==void 0&&(Array.isArray(o)?n.scale.set(o[0],o[1],o[2]):n.scale.setScalar(o)),n}function Pe(n,e=0,t=0,i=0,s=0,r=0,a=0){let o=new _n;return H0(o,e,t,i,s,r,a),n&&n.add(o),o}function W(n,e,t,i,s){return i=Math.min(i,n/2-.001,e/2-.001,t/2-.001),Un(Dn(`rb${n},${e},${t},${i}`,()=>new Ja(n,e,t,2,i)),s)}function ti(n,e,t,i){return Un(Dn(`b${n},${e},${t}`,()=>new In(n,e,t)),i)}function hn(n,e,t){return Un(Dn(`c${n},${e}`,()=>new Na(n,e,4,12)),t)}function Fe(n,e,t=20,i=14,s=0,r=Math.PI*2,a=0,o=Math.PI){return Un(Dn(`s${n},${t},${i},${s},${r},${a},${o}`,()=>new za(n,t,i,s,r,a,o)),e)}function xe(n,e,t,i,s=16,r=!1,a=0,o=Math.PI*2){return Un(Dn(`y${n},${e},${t},${s},${r},${a},${o}`,()=>new ei(n,e,t,s,1,r,a,o)),i)}function it(n,e,t,i=10){return Un(Dn(`k${n},${e},${i}`,()=>new Oa(n,e,i)),t)}function st(n,e,t,i=Math.PI*2,s=8,r=24){return Un(Dn(`t${n},${e},${i}`,()=>new Rs(n,e,s,r,i)),t)}function _e(n,e,t,i=.008,s=!1){let r=`e${n.join("|")},${e},${i},${s}`;return Un(Dn(r,()=>{let a=new mr;if(s){a.moveTo(n[0][0],n[0][1]);for(let l=1;l<n.length;l+=2){let c=n[l],h=n[l+1]||n[0];a.quadraticCurveTo(c[0],c[1],h[0],h[1])}}else n.forEach(([l,c],h)=>h?a.lineTo(l,c):a.moveTo(l,c));a.closePath();let o=new ka(a,{depth:Math.max(.001,e-i*2),bevelEnabled:i>0,bevelThickness:i,bevelSize:i,bevelSegments:1,curveSegments:8});return o.translate(0,0,-(e-i*2)/2),o.computeVertexNormals(),o}),t)}function Us(n,e,t){return Un(Dn(`p${n},${e}`,()=>new gi(n,e)),t)}function _(n,e,t,i,s,r,a,o,l){return H0(e,t,i,s,r,a,o,l),n.add(e),e}function ht(n,e,t=18,i=0,s=Math.PI*2){let r=`L${n.join("|")},${t},${i},${s}`;return Un(Dn(r,()=>{let a=n.slice();return a[0][0]>0&&a.unshift([0,a[0][1]]),a[a.length-1][0]>0&&a.push([0,a[a.length-1][1]]),new As(a.map(([o,l])=>new oe(o,l)),t,i,s)}),e)}function ve(n,e,t,i,s,r=20){let a=`S${n.join("|")},${e},${t},${i},${r}`;return Un(Dn(a,()=>{let o=n.length,[l,c]=n[0],[h,d]=n[o-1],u=[[Math.max(0,l-e),c],[l-e*.25,c],[l,c+e*.6]];for(let g=1;g<o-1;g++)u.push(n[g]);u.push([h,d-e*.6],[Math.max(0,h-e*.25),d],[Math.max(0,h-e),d-(h<e*2?e:0)]);for(let g=o-2;g>=1;g--)u.push([Math.max(0,n[g][0]-e),n[g][1]-(n[g][0]<e*2?e*.7:0)]);u.push(u[0].slice());let f=new As(u.map(([g,y])=>new oe(g,y)),Math.max(3,Math.round(r*i/(Math.PI*2))+2),t,i);return f.computeVertexNormals(),f}),s)}function Vt(n,e,t,i=.006){for(let[s,r,a,o=Math.PI/2,l=0,c=0]of t)_(n,xe(i,i,.006,e,6),s,r,a,o,l,c)}function Ns(n){for(;n.children.length;){let e=n.children[0];e.geometry&&e.geometry.userData.baked&&e.geometry.dispose(),n.remove(e)}}var z0=new bt,lc=new bt;function _i(n,e=!0){n.updateMatrixWorld(!0),z0.copy(n.matrixWorld).invert();let t=new Map,i=[],s=r=>{for(let a of r.children)if(a.isMesh&&!a.userData.keep){i.push(a),lc.multiplyMatrices(z0,a.matrixWorld);let o=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();for(let l of Object.keys(o.attributes))["position","normal","uv"].includes(l)||o.deleteAttribute(l);if(o.attributes.uv||o.setAttribute("uv",new It(new Float32Array(o.attributes.position.count*2),2)),o.clearGroups(),o.applyMatrix4(lc),lc.determinant()<0)for(let l of["position","normal","uv"]){let c=o.attributes[l],h=c.itemSize,d=c.array;for(let u=0;u<c.count;u+=3)for(let f=0;f<h;f++){let g=d[(u+1)*h+f];d[(u+1)*h+f]=d[(u+2)*h+f],d[(u+2)*h+f]=g}}t.has(a.material)||t.set(a.material,[]),t.get(a.material).push(o)}else e&&a.isGroup&&!a.userData.keep&&(s(a),i.push(a))};s(n);for(let r of i)r.parent&&r.parent.remove(r);for(let[r,a]of t){let o=k0(a,!1);if(a.forEach(c=>c.dispose()),!o)continue;o.userData.baked=!0;let l=new nt(o,r);n.add(l)}return n}function Fs(n,e,t=1){let i=document.createElement("canvas");i.width=i.height=n,e(i.getContext("2d"),n);let s=new xn(i);return s.wrapS=s.wrapT=or,s.repeat.set(t,t),s.anisotropy=2,s}function D_(){return Fs(128,(n,e)=>{n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let t=0;t<e;t+=8)n.fillStyle="#b0b0b0",n.fillRect(0,t,e,3),n.fillStyle="#505050",n.fillRect(0,t+4,e,2);for(let t=0;t<400;t++)n.fillStyle=`rgba(${Math.random()>.5?255:0},0,0,0.06)`,n.fillRect(Math.random()*e,Math.random()*e,2,2)},6)}function U_(){return Fs(128,(n,e)=>{n.fillStyle="#707070",n.fillRect(0,0,e,e);for(let t=0;t<e+8;t+=8)for(let i=0;i<e+8;i+=8){let s=t/8%2?4:0,r=n.createRadialGradient(i+s,t,0,i+s,t,6);r.addColorStop(0,"#c8c8c8"),r.addColorStop(1,"#404040"),n.fillStyle=r,n.beginPath(),n.arc(i+s,t,5,0,Math.PI*2),n.fill()}},4)}function N_(){return Fs(256,(n,e)=>{n.fillStyle="#7a7a7a",n.fillRect(0,0,e,e);for(let t=0;t<900;t++){let i=90+Math.random()*120|0;n.fillStyle=`rgba(${i},${i},${i},0.35)`;let s=Math.random()*10+1;n.fillRect(Math.random()*e,Math.random()*e,s,Math.random()*2+.5)}},2)}function F_(){return Fs(64,(n,e)=>{for(let t=0;t<e;t+=8)for(let i=0;i<e;i+=8){let r=(i+t)/8%2?n.createLinearGradient(i,t,i+8,t):n.createLinearGradient(i,t,i,t+8);r.addColorStop(0,"#9a9a9a"),r.addColorStop(.5,"#ffffff"),r.addColorStop(1,"#8a8a8a"),n.fillStyle=r,n.fillRect(i,t,8,8)}},10)}function V0(){let n=N_(),e=F_(),t={primary:new Dt({color:6187854,side:St,metalness:.35,roughness:.55,roughnessMap:n}),secondary:new Dt({color:6187854,side:St,metalness:.35,roughness:.55,roughnessMap:n}),suit:new Dt({color:2369322,side:St,metalness:.1,roughness:.85,bumpMap:D_(),bumpScale:.6}),metal:new Dt({color:6120040,side:St,metalness:.85,roughness:.32}),dark:new Dt({color:1382170,side:St,metalness:.3,roughness:.6}),visor:new Dt({color:14722106,side:St,metalness:1,roughness:.06,envMapIntensity:2.2,emissive:0}),glow:new Nt({color:5228799,toneMapped:!1}),padGlow:new Nt({color:6284287,toneMapped:!1,transparent:!0,opacity:.85}),skin:new Dt({color:4934214,side:St,metalness:.05,roughness:.75,bumpMap:U_(),bumpScale:.8}),eye:new Nt({color:16757575,toneMapped:!1}),mouth:new Dt({color:2757654,roughness:.5}),mouth2:new Dt({color:9054778,roughness:.35}),tooth:new Dt({color:13616814,roughness:.4}),emblem:new Dt({transparent:!0,metalness:.2,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4}),accentWhite:new Dt({color:15000796,roughness:.5}),accentBlue:new Nt({color:5622015,toneMapped:!1}),blade:new Dt({color:12568268,metalness:1,roughness:.15})};return t._carbon=e,t._wear=n,t}var cc={};function G0(n){let e=n;return()=>(e=e*16807%2147483647,e/2147483647)}var Je=n=>`rgb(${n},${n},${n})`,O_={brushed(n,e,t){n.fillStyle=Je(225),n.fillRect(0,0,e,e);for(let i=0;i<500;i++)n.fillStyle=Je(180+t()*75|0),n.fillRect(0,t()*e,e,1)},tiles(n,e){n.fillStyle=Je(245),n.fillRect(0,0,e,e),n.fillStyle=Je(120);for(let t=0;t<e;t+=32)n.fillRect(t,0,2,e),n.fillRect(0,t,e,2)},scratches(n,e,t){n.fillStyle=Je(220),n.fillRect(0,0,e,e);for(let i=0;i<160;i++){n.strokeStyle=t()>.5?Je(255):Je(110),n.lineWidth=t()*1.5+.5,n.beginPath();let s=t()*e,r=t()*e;n.moveTo(s,r),n.lineTo(s+(t()-.5)*60,r+(t()-.5)*60),n.stroke()}for(let i=0;i<20;i++)n.fillStyle="rgba(40,30,20,0.35)",n.beginPath(),n.arc(t()*e,t()*e,t()*14+3,0,7),n.fill()},rust(n,e,t){n.fillStyle=Je(210),n.fillRect(0,0,e,e);for(let i=0;i<90;i++){let s=["rgba(140,70,30,0.5)","rgba(90,45,20,0.5)","rgba(170,95,45,0.4)"][i%3];n.fillStyle=s,n.beginPath(),n.arc(t()*e,t()*e,t()*22+4,0,7),n.fill()}},camo(n,e,t){hc(n,e,t,[Je(255),Je(170),Je(95),Je(60)],26)},camo2(n,e,t){hc(n,e,t,["rgb(255,250,235)","rgb(225,205,170)","rgb(190,165,125)"],30)},arctic(n,e,t){hc(n,e,t,[Je(255),Je(225),Je(175)],22)},urban(n,e,t){n.fillStyle=Je(230),n.fillRect(0,0,e,e);for(let i=0;i<70;i++)n.fillStyle=[Je(150),Je(90),Je(255)][i%3],n.fillRect(t()*e,t()*e,t()*50+10,t()*30+8)},digital(n,e,t){let i=[Je(255),Je(185),Je(120),Je(70)];for(let s=0;s<e;s+=8)for(let r=0;r<e;r+=8)n.fillStyle=i[Math.min(3,Math.sin(r*.05)+Math.cos(s*.07)+t()*1.6+2|0)],n.fillRect(r,s,8,8)},tiger(n,e,t){n.fillStyle=Je(240),n.fillRect(0,0,e,e),n.fillStyle=Je(55);for(let i=0;i<18;i++){let s=t()*e;n.beginPath(),n.moveTo(0,s);for(let r=0;r<=e;r+=16)n.lineTo(r,s+Math.sin(r*.05+i)*10+(t()-.5)*6);for(let r=e;r>=0;r-=16)n.lineTo(r,s+6+Math.sin(r*.05+i)*6);n.fill()}},hex(n,e){n.fillStyle=Je(235),n.fillRect(0,0,e,e),n.strokeStyle=Je(110),n.lineWidth=2;let t=14;for(let i=0;i<e+t;i+=t*1.5)for(let s=0;s<e+t;s+=t*1.732){let r=s+(i/(t*1.5)%2?t*.866:0);n.beginPath();for(let a=0;a<6;a++){let o=Math.PI/6+a*Math.PI/3;n.lineTo(r+Math.cos(o)*t,i+Math.sin(o)*t)}n.closePath(),n.stroke()}},hazard(n,e){n.fillStyle=Je(255),n.fillRect(0,0,e,e),n.fillStyle=Je(40);for(let t=-e;t<e*2;t+=48)n.beginPath(),n.moveTo(t,0),n.lineTo(t+24,0),n.lineTo(t+24-e,e),n.lineTo(t-e,e),n.fill()},circuit(n,e,t){n.fillStyle=Je(150),n.fillRect(0,0,e,e),n.strokeStyle=Je(255),n.fillStyle=Je(255),n.lineWidth=2;for(let i=0;i<40;i++){let s=(t()*16|0)*16,r=(t()*16|0)*16;n.beginPath(),n.moveTo(s,r);for(let a=0;a<4;a++)t()>.5?s+=(t()>.5?1:-1)*32:r+=(t()>.5?1:-1)*32,n.lineTo(s,r);n.stroke(),n.beginPath(),n.arc(s,r,3,0,7),n.fill()}},scales(n,e){n.fillStyle=Je(120),n.fillRect(0,0,e,e);for(let t=-16;t<e+16;t+=14)for(let i=-16;i<e+16;i+=20){let s=i+(t/14%2?10:0),r=n.createRadialGradient(s,t-4,2,s,t,14);r.addColorStop(0,Je(255)),r.addColorStop(1,Je(140)),n.fillStyle=r,n.beginPath(),n.arc(s,t,12,0,Math.PI),n.fill()}},damascus(n,e){let t=n.createImageData(e,e);for(let i=0;i<e;i++)for(let s=0;s<e;s++){let a=170+Math.sin((s+Math.sin(i*.06)*30+Math.sin(s*.03)*20)*.25)*80,o=(i*e+s)*4;t.data[o]=t.data[o+1]=t.data[o+2]=a,t.data[o+3]=255}n.putImageData(t,0,0)},hammered(n,e,t){n.fillStyle=Je(210),n.fillRect(0,0,e,e);for(let i=0;i<160;i++){let s=t()*e,r=t()*e,a=t()*10+6,o=n.createRadialGradient(s-a*.3,r-a*.3,1,s,r,a);o.addColorStop(0,Je(255)),o.addColorStop(1,"rgba(120,120,120,0)"),n.fillStyle=o,n.beginPath(),n.arc(s,r,a,0,7),n.fill()}},cracks(n,e,t){n.fillStyle=Je(90),n.fillRect(0,0,e,e),n.strokeStyle=Je(30),n.lineWidth=2;for(let i=0;i<30;i++){let s=t()*e,r=t()*e;n.beginPath(),n.moveTo(s,r);for(let a=0;a<6;a++)s+=(t()-.5)*40,r+=(t()-.5)*40,n.lineTo(s,r);n.stroke()}}};function hc(n,e,t,i,s){n.fillStyle=i[0],n.fillRect(0,0,e,e);for(let r=1;r<i.length;r++)for(let a=0;a<26;a++){n.fillStyle=i[r];let o=t()*e,l=t()*e;for(let c=0;c<4;c++)n.beginPath(),n.ellipse(o+(t()-.5)*s,l+(t()-.5)*s,t()*s+6,t()*s*.6+5,t()*3,0,7),n.fill()}}function k_(n){if(cc[n])return cc[n];let e=Fs(256,(t,i)=>O_[n](t,i,G0(n.length*7919+13)),2);return e.colorSpace=xt,cc[n]=e}var Ka;function B_(){return Ka||(Ka=Fs(256,(n,e)=>{let t=G0(99);n.fillStyle="#000",n.fillRect(0,0,e,e),n.strokeStyle="#fff",n.lineWidth=2;for(let i=0;i<30;i++){let s=t()*e,r=t()*e;n.beginPath(),n.moveTo(s,r);for(let a=0;a<6;a++)s+=(t()-.5)*40,r+=(t()-.5)*40,n.lineTo(s,r);n.stroke()}},2),Ka)}function W0(n,e){for(let t of["primary","secondary"]){let i=n[t];i.metalness=e.metal,i.roughness=e.rough,i.map=e.carbon?n._carbon:e.pattern?k_(e.pattern):null,i.roughnessMap=e.rough<.3||e.pattern?null:n._wear,i.envMapIntensity=e.id==="chrome"?1.6:1,e.pattern==="cracks"?(i.emissive.set(16734746),i.emissiveMap=B_(),i.emissiveIntensity=1.4):(i.emissive.set(0),i.emissiveMap=null),i.needsUpdate=!0}}var j=Math.PI/180,Qa=1.32,eo=.86,ks=[[.125,-.09],[.13,-.02],[.118,.08],[.122,.16],[.138,.26],[.15,.34],[.148,.4],[.13,.45],[.09,.49],[.055,.51]],Bs=[[.055,-.44],[.062,-.39],[.074,-.28],[.084,-.15],[.088,-.06],[.08,0],[.06,.03]],X0=[[.038,-.43],[.042,-.37],[.058,-.24],[.066,-.14],[.06,-.05],[.052,0]],z_=[[.044,-.29],[.05,-.23],[.058,-.13],[.062,-.06],[.062,0]],H_=[[.034,-.26],[.038,-.22],[.05,-.12],[.052,-.05],[.046,0]];function V_(n,e){if(e<=n[0][1])return n[0][0];for(let t=0;t<n.length-1;t++){let[i,s]=n[t],[r,a]=n[t+1];if(e>=s&&e<=a)return i+(r-i)*((e-s)/(a-s||1))}return n[n.length-1][0]}function At(n,e,t,i,s=5){let r=[];for(let a=0;a<=s;a++){let o=e+(t-e)*a/s;r.push([V_(n,o)+i,o])}return r}function q0(n){let e=Pe(null),t={root:e,fingers:{},thumbs:{}},i=t.pelvis=Pe(e,0,1,0),s=[1.25,1,.92];_(i,ht([[.1,-.12],[.135,-.06],[.14,0],[.13,.07]],n.suit,22),0,0,0,0,0,0,s),_(i,ve([[.143,0],[.146,.055]],.018,0,Math.PI*2,n.secondary,30),0,0,0,0,0,0,s),_(i,W(.07,.045,.02,.008,n.metal),0,.028,.133),_(i,W(.04,.02,.01,.004,n.dark),0,.028,.145),_(i,ve([[.06,-.13],[.11,-.085],[.14,-.025],[.146,0]],.016,-28*j,56*j,n.primary,24),0,0,.004,0,0,0,[1.25,1,.95]),_(i,ve([[.12,-.12],[.142,-.05],[.146,0]],.016,125*j,110*j,n.primary,24),0,0,0,0,0,0,[1.25,1,.95]);for(let c of[1,-1])_(i,ve([[.158,-.15],[.162,-.07],[.156,-.005]],.014,(c>0?62:-118)*j,56*j,n.secondary,24),0,0,0,0,0,0,s),Vt(i,n.metal,[[c*.2,-.03,0,0,0,Math.PI/2]]);for(let c of[1,-1]){let h=c>0?"L":"R",d=Pe(i,c*.095,-.05,0,-.02,0,c*.025);_(d,ht(Bs,n.suit),0,0,0,0,0,0,[1,1,1.05]),_(d,ve([[.07,-.38],[.089,-.27],[.1,-.15],[.103,-.06]],.017,-80*j,150*j,n.primary),0,0,0,0,0,0,[1,1,1.08]),_(d,ve([[.08,-.3],[.095,-.18],[.098,-.08]],.013,(c>0?55:-125)*j,70*j,n.secondary),0,0,0),_(d,ve(At(Bs,-.3,-.29,.016,1),.006,-70*j,140*j,n.dark),0,0,0,0,0,0,[1,1,1.08]);let u=Pe(d,0,-.43,0,.05);_(u,Fe(.055,n.suit,14,10),0,0,0),_(u,ht(X0,n.suit),0,0,0),_(u,ve([[.054,-.38],[.065,-.3],[.079,-.2],[.083,-.12],[.075,-.05]],.017,-112*j,220*j,n.primary),0,0,0),_(u,ve([[.064,-.26],[.072,-.16],[.066,-.08]],.012,140*j,80*j,n.secondary),0,0,0),_(u,W(.012,.16,.012,.004,n.secondary),0,-.2,.08,.05),t["knee"+h]=Pe(u);let f=Pe(u,0,-.43,0,-.03);t["hipJ"+h]=d,t["kneeJ"+h]=u,t["ankleJ"+h]=f,_(f,st(.044,.012,n.dark,Math.PI*2,6,18),0,.01,0,Math.PI/2),_(f,_e([[-.065,.05],[-.07,-.02],[-.06,-.068],[.16,-.068],[.19,-.05],[.185,-.025],[.11,0],[.06,.03],[.05,.075],[-.055,.085]],.1,n.primary,.012),0,0,0,0,-Math.PI/2,0),_(f,W(.108,.024,.275,.008,n.dark),0,-.074,.06),_(f,W(.098,.03,.075,.012,n.secondary),0,-.045,.145,.22),_(f,W(.104,.014,.1,.005,n.dark),0,-.02,.07,.35);for(let g of[1,-1])_(f,xe(.02,.02,.012,n.metal,10),g*.055,0,-.005,0,0,Math.PI/2);t["hip"+h]=d,c<0&&(t.utility=Pe(d))}let r=t.torso=Pe(i,0,.06,0);_(r,ht(ks,n.suit,26),0,0,0,0,0,0,[Qa,1,eo]),t.chest=Pe(r);let a=t.neck=Pe(r,0,.47,.005);_(a,ht([[.058,0],[.054,.08],[.05,.14]],n.suit,14)),_(a,st(.056,.01,n.dark,Math.PI*2,6,18),0,.03,0,Math.PI/2);let o=t.head=Pe(a,0,.18,.012);_(o,Fe(.1,n.suit,14,10),0,-.01,0),t.helmet=Pe(o);for(let c of[1,-1]){let h=c>0?"L":"R",d=Pe(r,c*.215,.44,-.01,0,0,c*.1);_(d,Fe(.074,n.suit,16,12),0,0,0,0,0,0,[1,.95,1.05]),t["shoulder"+h]=Pe(d,0,0,0,0,0,c*-.02),c<0&&(t["shoulder"+h].scale.x=-1),_(d,ht(z_,n.suit),0,0,0),_(d,ve([[.056,-.24],[.066,-.15],[.072,-.08],[.071,-.04]],.015,c*90*j-95*j,190*j,n.primary),0,0,0);let u=Pe(d,0,-.29,0,-.22,0,c*-.04);_(u,Fe(.046,n.suit,12,10),0,0,0),_(u,Fe(.042,n.secondary,12,8,0,Math.PI*2,0,Math.PI/2),0,.005,-.03,-Math.PI/2,0,0,[1,.7,1.15]),_(u,ht(H_,n.suit),0,0,0),t["wrist"+h]=Pe(u),c<0&&(t["wrist"+h].scale.x=-1);let f=Pe(u,0,-.262,.005,.06);Object.assign(t,{["_h"+h]:G_(f,n,c,!0)}),t.fingers[h]=t["_h"+h].fingers,t.thumbs[h]=t["_h"+h].thumb,t["hand"+h]=f,t["elbow"+h]=u,t["arm"+h]=d}let l=[];return e.traverse(c=>{c.isGroup&&l.push(c)}),l.forEach(c=>_i(c,!1)),{root:e,rig:t}}function G_(n,e,t,i=!1){_(n,W(.032,.085,.082,.013,e.dark),0,-.04,0),_(n,W(.012,.058,.068,.005,e.primary),t*.018,-.035,0);let s=[];for(let a=0;a<4;a++){let o=.03-a*.02,l=Pe(n,t*.002,-.082,o,0,0,-t*(i?1.45:.25+a*.05));_(l,hn(.0095,.024,e.dark),0,-.02,0),_(l,W(.008,.018,.014,.003,e.primary),t*.009,-.02,0);let c=Pe(l,0,-.042,0,0,0,-t*(i?1.5:.6));_(c,hn(.0085,.02,e.dark),0,-.017,0),s.push({f:l,f2:c})}let r=Pe(n,-t*.006,-.03,.042,i?.9:.55,0,-t*(i?.9:.35));return _(r,hn(.011,.026,e.dark),0,-.024,0),{fingers:s,thumb:r}}var Nn=[[.085,-.13],[.115,-.09],[.128,-.03],[.133,.03],[.127,.09],[.105,.145],[.065,.175],[0,.186]],yi=1.12,dn=(n,e,t=yi,i=1)=>_(n,e,0,0,-.005,0,0,0,[i,1,t]);function Gi(n,e,t=2.1,i=1.27,s=.55,r=.012,a=[1.04,1,1.2],o=-.004){_(n,Fe(.128,e.visor,28,10,Math.PI/2-t/2,t,i,s),0,r,o,0,0,0,a)}function Y0(n,e,t){for(let i of[1,-1])_(n,_e([[0,.045],[.07,.03],[.065,-.06],[0,-.075]],.02,t,.006),i*.105,-.05,.07,0,i*.95,0)}var $0=[[.098,-.142],[.125,-.105],[.138,-.065],[.141,-.035]];function ja(n,e,t=-.01){for(let i of[1,-1])_(n,xe(.04,.046,.03,e.secondary,18),i*.13,t,-.01,0,0,Math.PI/2),_(n,xe(.025,.025,.036,e.dark,14),i*.132,t,-.01,0,0,Math.PI/2)}var Z0={vanguard(n,e){dn(n,ht(Nn,e.primary,28)),Gi(n,e),dn(n,ve(At(Nn,.07,.11,.008),.014,-72*j,144*j,e.primary,30)),dn(n,ve($0,.02,-60*j,120*j,e.primary,24),1.14),Y0(n,e,e.primary);for(let t=0;t<3;t++)_(n,W(.05-t*.008,.006,.012,.002,e.dark),0,-.078-t*.015,.149-t*.004,-.4);_(n,W(.012,.075,.012,.004,e.secondary),0,-.088,.152,-.45),ja(n,e),_(n,ve([[.112,-.155],[.124,-.1],[.13,-.05]],.014,120*j,120*j,e.primary),0,0,-.005,0,0,0,[1,1,yi]),dn(n,ve(At(Nn,.1,.178,.004),.008,-7*j,14*j,e.secondary,8))},rook(n,e){_(n,ht([[.092,-.135],[.125,-.08],[.137,0],[.132,.09],[.102,.152],[0,.182]],e.primary,8,Math.PI/8),0,0,-.005,0,0,0,[1,1,1.12]),_(n,W(.175,.055,.02,.008,e.dark),0,.022,.135),_(n,W(.155,.026,.02,.008,e.visor),0,.024,.142),_(n,_e([[-.1,0],[.1,0],[.07,-.1],[0,-.12],[-.07,-.1]],.04,e.primary,.008),0,-.02,.122,.12);for(let i=0;i<3;i++)_(n,W(.004,.045,.01,.002,e.dark),(i-1)*.022,-.075,.145,.12);_(n,W(.03,.022,.3,.008,e.secondary),0,.172,-.025,.12);for(let i of[1,-1]){for(let s=0;s<3;s++)_(n,W(.01,.006,.05,.002,e.dark),i*.137,-.04-s*.016,.03);_(n,xe(.03,.03,.02,e.secondary,8),i*.138,.01,-.03,0,0,Math.PI/2)}_(n,xe(.005,.004,.24,e.metal,6),.15,.14,-.09,-.3)},nomad(n,e){dn(n,ht(Nn,e.primary,28),1.1),dn(n,ve(At(Nn,-.07,.07,.006),.012,-56*j,112*j,e.dark,24),1.1);for(let t of[1,-1])_(n,xe(.033,.038,.035,e.secondary,20),t*.047,.018,.148,Math.PI/2),_(n,xe(.026,.026,.012,e.visor,20),t*.047,.018,.167,Math.PI/2),_(n,st(.034,.004,e.metal,Math.PI*2,4,20),t*.047,.018,.166);dn(n,ve([[.095,-.145],[.12,-.11],[.132,-.075],[.134,-.06]],.018,-45*j,90*j,e.primary),1.12);for(let t=0;t<4;t++)_(n,W(.006,.03,.01,.002,e.dark),(t-1.5)*.014,-.098,.142,-.35);_(n,_e([[0,0],[.24,0],[.22,.035],[.02,.05]],.022,e.secondary,.006),0,.165,.09,.12,Math.PI/2),_(n,W(.035,.045,.11,.012,e.metal),-.145,.03,.04),_(n,xe(.011,.011,.04,e.visor,10),-.145,.03,.1,Math.PI/2),ja(n,e,-.03)},kestrel(n,e){let t=[[.08,-.13],[.112,-.09],[.126,-.03],[.13,.03],[.122,.09],[.1,.14],[.06,.17],[0,.178]];_(n,ht(t,e.primary,28),0,0,-.02,0,0,0,[.98,1,1.22]),Gi(n,e,1.7,1.33,.42,.012,[1,1,1.3],-.02),_(n,ve(At(t,.048,.07,.016),.012,-66*j,132*j,e.secondary,28),0,0,-.02,0,0,0,[.98,1,1.22]),_(n,_e([[-.085,.04],[.085,.04],[.045,-.06],[0,-.1],[-.045,-.06]],.07,e.primary,.01),0,-.06,.115,-.15),_(n,W(.05,.008,.01,.003,e.dark),0,-.07,.152,-.2);for(let i of[1,-1])_(n,_e([[0,0],[.15,.05],[.19,.035],[.06,-.025]],.014,e.secondary,.004),i*.11,.075,-.13,0,Math.PI/2-i*.22,0),_(n,xe(.03,.034,.024,e.dark,14),i*.125,-.02,-.02,0,0,Math.PI/2)},bulwark(n,e){let t=[[.1,-.142],[.135,-.1],[.146,-.02],[.146,.06],[.132,.13],[.09,.17],[0,.182]];_(n,ht(t,e.primary,10,Math.PI/10),0,0,-.005,0,0,0,[1.05,1,1.1]),_(n,W(.2,.12,.05,.02,e.secondary),0,.01,.135),_(n,W(.13,.036,.02,.008,e.dark),0,.03,.158),_(n,W(.11,.022,.016,.006,e.visor),0,.03,.165),_(n,W(.17,.08,.06,.02,e.primary),0,-.09,.12,.25);for(let i of[1,-1])_(n,xe(.026,.03,.06,e.metal,14),i*.05,-.1,.158,Math.PI/2+.25),_(n,xe(.018,.018,.064,e.dark,10),i*.05,-.1,.16,Math.PI/2+.25),_(n,W(.03,.17,.2,.01,e.secondary),i*.152,-.01,-.01);_(n,ve(At(t,.11,.18,.012),.016,0,Math.PI*2,e.secondary,10),0,0,-.005,0,Math.PI/10,0,[1.05,1,1.1]),Vt(n,e.metal,[[-.08,.06,.162],[.08,.06,.162],[-.08,-.04,.162],[.08,-.04,.162]],.007)},harrier(n,e){dn(n,ht(Nn,e.primary,28)),Gi(n,e,2.3,1.3,.5),dn(n,ve(At(Nn,.065,.11,.014),.02,-70*j,140*j,e.secondary,30)),_(n,_e([[0,0],[.24,0],[.31,.085],[.08,.05]],.016,e.secondary,.005),0,.165,.12,0,Math.PI/2);for(let t of[1,-1])_(n,_e([[0,.05],[.085,.035],[.075,-.07],[0,-.055]],.022,e.primary,.006),t*.095,-.06,.09,0,t*.62,0);_(n,_e([[-.07,.02],[.07,.02],[.025,-.075],[-.025,-.075]],.06,e.primary,.01),0,-.07,.122,.15),_(n,W(.03,.006,.012,.002,e.dark),0,-.1,.152,.15),ja(n,e)}};function un(n,e,t,i,s,r,a=1){return _(n,ve(t,i,s,r,e,30),0,0,0,0,0,0,[Qa*a,1,eo*a])}function Vi(n,e,t=1,i={}){let s=[[.146,.19],[.165,.27],[.177,.33],[.175,.39],[.158,.44],[.128,.478]];un(n,e.primary,s,.024,-95*j,190*j,t),un(n,e.dark,[[.167,.272],[.168,.278]],.004,-70*j,140*j,t),_(n,W(.012,.2,.014,.005,e.secondary),0,.34,.155*t,.05),un(n,e.primary,[[.14,.18],[.155,.27],[.165,.35],[.16,.42],[.14,.46]],.022,95*j,170*j,t);for(let r=0;r<3;r++){let a=.04+r*.052;un(n,e.secondary,At(ks,a,a+.044,.012,2),.012,-58*j,116*j)}for(let r of[1,-1])un(n,e.secondary,At(ks,.11,.24,.01,3),.012,(r>0?62:-118)*j,56*j);_(n,st(.068,.018,e.secondary,Math.PI*2,8,24),0,.472,0,Math.PI/2,0,0,[1.3,1.05,1]),W_(n,e,t,i.pack||"std"),n.userData.emblem=[-.085,.365,.144*t,-.36]}function W_(n,e,t,i){let s=-.172*t;if(i==="none"){_(n,W(.2,.2,.04,.015,e.secondary),0,.32,s+.01);return}if(i==="tank"){for(let r of[-.065,.065])_(n,xe(.048,.048,.3,e.metal,16),r,.3,s-.04),_(n,Fe(.048,e.metal,14,8,0,Math.PI*2,0,Math.PI/2),r,.45,s-.04),_(n,xe(.05,.05,.02,e.dark,16),r,.22,s-.04);_(n,xe(.008,.008,.16,e.dark,6),0,.47,s-.03,0,0,Math.PI/2);return}if(i==="jet"){_(n,W(.26,.24,.09,.03,e.secondary),0,.33,s-.01);for(let r of[-.09,.09])_(n,xe(.035,.045,.16,e.metal,14),r,.2,s-.06),_(n,xe(.03,.03,.012,e.accentBlue,14),r,.118,s-.06),_(n,W(.012,.12,.07,.004,e.primary),r*1.55,.3,s-.04);return}if(i==="cells"){_(n,W(.26,.26,.05,.015,e.dark),0,.32,s);for(let r of[-.08,0,.08])_(n,W(.06,.22,.05,.012,e.secondary),r,.32,s-.04),_(n,W(.012,.16,.006,.003,e.accentBlue),r,.32,s-.067);return}_(n,W(.24,.25,.075,.025,e.primary),0,.32,s),_(n,W(.2,.06,.02,.008,e.secondary),0,.42,s-.038);for(let r=0;r<3;r++)_(n,W(.15,.01,.014,.004,e.dark),0,.33-r*.025,s-.039);for(let r of[1,-1])_(n,xe(.024,.028,.05,e.metal,12),r*.075,.18,s-.003),_(n,xe(.018,.018,.012,e.dark,12),r*.075,.154,s-.003);if(Vt(n,e.metal,[[-.1,.4,s-.038],[.1,.4,s-.038],[-.1,.22,s-.038],[.1,.22,s-.038]],.006),i==="radio")_(n,W(.14,.16,.06,.015,e.secondary),.04,.3,s-.07),_(n,xe(.004,.003,.6,e.metal,5),.09,.66,s-.08,-.12),_(n,Fe(.01,e.accentBlue,8,6),.09,.96,s-.115);else if(i==="roll"){_(n,xe(.05,.05,.3,e.dark,16),0,.47,s-.03,0,0,Math.PI/2);for(let r of[-.08,.08])_(n,st(.052,.006,e.metal,Math.PI*2,4,16),r,.47,s-.03,0,Math.PI/2,0)}else i==="drone"&&(_(n,xe(.08,.08,.025,e.secondary,20),0,.42,s-.06,Math.PI/2-.4),_(n,xe(.03,.03,.03,e.accentBlue,14),0,.42,s-.07,Math.PI/2-.4))}var J0={standard(n,e){Vi(n,e)},assault(n,e){Vi(n,e),un(n,e.dark,At(ks,.175,.2,.024,2),.01,-80*j,160*j);for(let[t,i]of[[-.1,-.5],[0,0],[.1,.5]])_(n,W(.075,.075,.045,.014,e.secondary),t,.15,.135-Math.abs(t)*.25,0,i),_(n,W(.078,.02,.05,.006,e.dark),t,.185,.137-Math.abs(t)*.25,0,i)},vest(n,e){Vi(n,e);for(let t=0;t<4;t++){let i=.4-t*.05;un(n,e.secondary,[[.168-t*.003,i-.036],[.172,i]],.012,-70*j,140*j)}n.userData.emblem=[-.08,.455,.115,-.36]},breacher(n,e){Vi(n,e);let t=_(n,Pe(null),0,.3,0,0,0,0,[Qa,1,eo]),i=_(t,Pe(null),0,0,0,0,0,.7);_(i,st(.19,.016,e.dark,Math.PI*2,6,40),0,0,0,Math.PI/2);for(let s=-3;s<=3;s++){let r=s*.22;_(i,xe(.015,.015,.05,e.metal,8),Math.sin(r)*.2,0,Math.cos(r)*.2),_(i,xe(.016,.016,.012,e.secondary,8),Math.sin(r)*.2,.028,Math.cos(r)*.2)}for(let s of[.06,.13])_(n,xe(.032,.032,.13,e.secondary,14),s,.3,-.225)},comms(n,e){Vi(n,e),_(n,W(.28,.3,.12,.03,e.secondary),0,.3,-.23),_(n,W(.22,.04,.02,.008,e.dark),0,.36,-.295);for(let t=0;t<4;t++)_(n,W(.004,.08,.014,.002,e.dark),-.06+t*.04,.25,-.293);_(n,xe(.022,.028,.06,e.metal,10),.1,.48,-.23),_(n,xe(.004,.003,.7,e.metal,5),.1,.83,-.25,-.1),_(n,Fe(.011,e.accentBlue,8,6),.1,1.18,-.285),_(n,Fe(.008,e.accentBlue,8,6),-.1,.42,-.292)},heavy(n,e){Vi(n,e,1.08),_(n,ve([[.085,.44],[.098,.5],[.104,.54]],.018,0,Math.PI*2,e.secondary,26),0,0,0,0,0,0,[1.3,1,1.05]);for(let t of[1,-1])un(n,e.secondary,[[.172,.3],[.18,.35],[.178,.41]],.02,(t>0?8:-88)*j,80*j,1.08);un(n,e.primary,At(ks,.05,.2,.03,3),.02,-55*j,110*j),n.userData.emblem=[-.09,.37,.158,-.36]}},X_=[[.1,-.075],[.108,-.03],[.1,.02],[.078,.058],[.045,.08],[0,.088]];function Fn(n,e,t=e.primary,i=.035,s=.04,r=-.32,a=1.12,o=220,l=26){_(n,ve(X_,.016,(90-o/2)*j,o*j,t,l),i,s,0,0,0,r,[a,a,a*1.15]),_(n,ve([[.104*a,-.082*a],[.11*a,-.06*a]],.01,(90-o/2)*j,o*j,e.secondary,26),i,s,0,0,0,r,[1,1,1.15])}var dc={standard(n,e){Fn(n,e),Vt(n,e.metal,[[.09,.07,.06,0,0,-.32+Math.PI/2],[.09,.07,-.06,0,0,-.32+Math.PI/2]],.006)},layered(n,e){Fn(n,e,e.primary,.035,.04,-.32,1.12),Fn(n,e,e.secondary,.07,-.025,-.55,1.04,200),Fn(n,e,e.primary,.095,-.085,-.75,.94,180)},blade(n,e){Fn(n,e),_(n,_e([[-.11,0],[.11,0],[.05,.085],[-.09,.05]],.018,e.secondary,.005),.055,.115,0,0,Math.PI/2,-.32)},bruiser(n,e){Fn(n,e,e.primary,.045,.045,-.3,1.32),_(n,W(.03,.12,.2,.012,e.secondary),.15,-.01,0,0,0,-.3),_(n,W(.05,.03,.22,.01,e.primary),.12,.1,0,0,0,-.65)},guardian(n,e){Fn(n,e,e.primary,.035,.04,-.32,1.18),_(n,ve([[.075,0],[.08,.06],[.078,.12]],.016,215*j,110*j,e.secondary),.02,.03,0,0,0,-.1),_(n,W(.03,.2,.05,.008,e.dark),.115,-.08,0,0,0,-.32),_(n,W(.035,.03,.06,.008,e.metal),.12,-.05,0,0,0,-.32)}},uc=[[.047,-.25],[.052,-.22],[.065,-.12],[.067,-.06],[.062,-.035]];function Mr(n,e){_(n,ve(uc,.014,-60*j,300*j,e.primary,24)),_(n,ve(At(uc,-.155,-.145,.004,1),.006,-40*j,260*j,e.dark,24)),_(n,st(.042,.009,e.dark,Math.PI*2,6,18),0,-.24,0,Math.PI/2)}var K0={standard(n,e){Mr(n,e)},tactical(n,e){Mr(n,e),_(n,W(.014,.08,.06,.006,e.dark),.062,-.12,0),_(n,Us(.066,.048,e.padGlow),.07,-.12,0,0,Math.PI/2,Math.PI/2)},cuffed(n,e){Mr(n,e),_(n,ve([[.05,-.255],[.068,-.21],[.071,-.18]],.012,0,Math.PI*2,e.secondary,24))},blade(n,e){Mr(n,e),_(n,W(.03,.14,.04,.01,e.metal),.064,-.13,0),_(n,_e([[0,0],[.016,0],[.006,-.3]],.006,e.blade,.002),.072,-.18,.008,0,Math.PI/2)}},j0={pouch(n,e){_(n,ve(At(Bs,-.2,-.185,.008,1),.006,0,Math.PI*2,e.dark)),_(n,W(.05,.09,.1,.016,e.secondary),-.112,-.14,0),_(n,W(.054,.03,.104,.008,e.dark),-.114,-.1,0)},holster(n,e){_(n,ve(At(Bs,-.26,-.245,.008,1),.006,0,Math.PI*2,e.dark)),_(n,W(.045,.19,.1,.014,e.dark),-.118,-.17,0),_(n,W(.04,.1,.045,.01,e.metal),-.118,-.04,-.025,-.25),_(n,W(.04,.035,.11,.01,e.metal),-.118,-.075,.025)},knife(n,e){_(n,W(.032,.21,.045,.012,e.dark),-.105,-.2,.075,.12,0,.2),_(n,xe(.015,.015,.08,e.metal,8),-.093,-.06,.06,.12,0,.2)},canister(n,e){for(let t of[-.035,.04])_(n,xe(.028,.028,.12,e.secondary,12),-.12,-.13,t),_(n,xe(.02,.02,.02,e.accentBlue,10),-.12,-.06,t)},medkit(n,e){_(n,W(.06,.11,.12,.02,e.accentWhite),-.115,-.14,.01),_(n,ti(.004,.05,.016,e.accentBlue),-.146,-.14,.01),_(n,ti(.004,.016,.05,e.accentBlue),-.146,-.14,.01)}};function Sr(n,e,t=.048){_(n,Fe(t,e.secondary,16,8,0,Math.PI*2,0,Math.PI/2),0,-.005,.038,Math.PI/2,0,0,[1.05,.6,1.2])}var Q0={standard(n,e){Sr(n,e)},guard(n,e){Sr(n,e,.056),_(n,ve([[.064,-.13],[.07,-.06],[.064,0]],.014,-55*j,110*j,e.secondary))},greaves(n,e){Sr(n,e,.052),_(n,ve([[.058,-.36],[.08,-.2],[.084,-.12],[.076,-.04]],.014,-95*j,190*j,e.secondary)),_(n,W(.01,.2,.012,.004,e.dark),0,-.21,.085)},armored(n,e){Sr(n,e,.062),_(n,ve([[.06,-.36],[.083,-.2],[.088,-.12],[.08,-.04]],.016,-100*j,200*j,e.primary)),_(n,ve([[.07,.03],[.085,.1],[.09,.15]],.016,-70*j,140*j,e.secondary)),Vt(n,e.metal,[[.03,-.1,.083],[-.03,-.1,.083]],.006)}},q_=[400,500,600,700,800,900,1e3,1100,1200,1400,1600,1800,2e3,2200,2500,2800,3200,3600,4e3,5e3];function Y_(n){let e=n.sx||1,t=n.sy||1,i=n.sz||yi;return{sx:e,sy:t,sz:i,fz:n.dome==="box"?.152:.133*i-.005}}var fc={wrap:(n,e,t,i)=>Gi(n,e,2.1,1.27,.55,.012,[1.04*i.sx,i.sy,1.2*i.sz/yi]),wide:(n,e,t,i)=>Gi(n,e,2.6,1.22,.62,.012,[1.04*i.sx,i.sy,1.2*i.sz/yi]),narrow:(n,e,t,i)=>Gi(n,e,1.5,1.34,.3,.012,[1.04*i.sx,i.sy,1.2*i.sz/yi]),band:(n,e,t,i)=>Gi(n,e,4.4,1.34,.3,.012,[1.04*i.sx,i.sy,1.2*i.sz/yi]),slit:(n,e,t,i)=>{_(n,W(.18,.05,.02,.008,e.dark),0,.022,i.fz-.004),_(n,W(.155,.024,.02,.008,e.visor),0,.024,i.fz+.002)},twin:(n,e,t,i)=>{for(let s of[1,-1])_(n,xe(.033,.038,.035,e.secondary,20),s*.047,.018,i.fz+.005,Math.PI/2),_(n,xe(.026,.026,.012,e.visor,20),s*.047,.018,i.fz+.024,Math.PI/2)},tee:(n,e,t,i)=>{fc.slit(n,e,t,i),_(n,W(.05,.1,.016,.006,e.dark),0,-.025,i.fz-.004),_(n,W(.03,.085,.02,.008,e.visor),0,-.025,i.fz+.002)},cross:(n,e,t,i)=>{fc.slit(n,e,t,i),_(n,W(.026,.15,.02,.008,e.visor),0,.02,i.fz+.003)},mono:(n,e,t,i)=>{_(n,xe(.046,.052,.03,e.secondary,22),0,.02,i.fz+.004,Math.PI/2),_(n,xe(.037,.037,.012,e.visor,22),0,.02,i.fz+.02,Math.PI/2),_(n,st(.047,.005,e.metal,Math.PI*2,4,22),0,.02,i.fz+.02)},tri:(n,e,t,i)=>{for(let[s,r]of[[0,.05],[.042,0],[-.042,0]])_(n,xe(.024,.028,.03,e.secondary,16),s,r,i.fz+.004,Math.PI/2),_(n,xe(.018,.018,.012,e.visor,16),s,r,i.fz+.02,Math.PI/2)}},pc={none(){},guard:(n,e)=>dn(n,ve($0,.02,-60*j,120*j,e.primary,24),1.14),beak:(n,e,t,i)=>_(n,_e([[-.085,.04],[.085,.04],[.045,-.06],[0,-.1],[-.045,-.06]],.07,e.primary,.01),0,-.06,i.fz-.03,-.15),breather:(n,e,t,i)=>{_(n,W(.17,.08,.06,.02,e.primary),0,-.09,i.fz-.025,.25);for(let s of[1,-1])_(n,xe(.026,.03,.06,e.metal,14),s*.05,-.1,i.fz+.013,Math.PI/2+.25),_(n,xe(.018,.018,.064,e.dark,10),s*.05,-.1,i.fz+.015,Math.PI/2+.25)},flat:(n,e,t,i)=>_(n,_e([[-.1,0],[.1,0],[.07,-.1],[0,-.12],[-.07,-.1]],.04,e.primary,.008),0,-.02,i.fz-.02,.12),mask:(n,e,t,i)=>{pc.guard(n,e);for(let s=0;s<5;s++)_(n,W(.006,.032,.01,.002,e.dark),(s-2)*.013,-.095,i.fz+.003,-.35)},snout:(n,e,t,i)=>{pc.guard(n,e),_(n,xe(.03,.036,.06,e.metal,14),0,-.088,i.fz+.02,Math.PI/2+.3),_(n,xe(.022,.022,.012,e.dark,12),0,-.098,i.fz+.05,Math.PI/2+.3)}},$_={crest:(n,e,t,i)=>_(n,_e([[0,0],[.24,0],[.31,.085],[.08,.05]],.016,e.secondary,.005),0,.165*i.sy,.12,0,Math.PI/2),plume:(n,e,t,i)=>_(n,_e([[0,0],[.3,0],[.36,.2],[.12,.1]],.012,e.secondary,.004),0,.16*i.sy,.08,0,Math.PI/2),mohawk:(n,e,t,i)=>_(n,W(.03,.024,.28,.008,e.secondary),0,.178*i.sy,-.02,.12),fins:(n,e)=>{for(let t of[1,-1])_(n,_e([[0,0],[.15,.05],[.19,.035],[.06,-.025]],.014,e.secondary,.004),t*.11,.075,-.13,0,Math.PI/2-t*.22,0)},wings:(n,e)=>{for(let t of[1,-1])_(n,_e([[0,0],[.13,.05],[.17,.13],[.04,.03]],.012,e.secondary,.004),t*.125,.04,0,0,Math.PI/2,t*.2)},antenna:(n,e)=>{_(n,xe(.005,.004,.24,e.metal,6),.15,.14,-.09,-.3),_(n,xe(.02,.02,.03,e.dark,10),.145,.03,-.07,0,0,Math.PI/2)},ears:(n,e)=>ja(n,e),horns:(n,e)=>{for(let t of[1,-1])_(n,it(.022,.12,e.secondary,10),t*.1,.13,.02,-.5,0,-t*.55)},brow:(n,e)=>dn(n,ve(At(Nn,.065,.11,.014),.02,-70*j,140*j,e.secondary,30)),cheeks:(n,e)=>Y0(n,e,e.secondary),lamp:(n,e)=>{_(n,W(.03,.03,.06,.008,e.metal),.135,.05,.04),_(n,Fe(.013,e.accentBlue,10,8),.135,.05,.072)},range:(n,e)=>{_(n,W(.035,.045,.11,.012,e.metal),-.145,.03,.04),_(n,xe(.011,.011,.04,e.visor,10),-.145,.03,.1,Math.PI/2)},neck:(n,e)=>_(n,ve([[.112,-.155],[.124,-.1],[.13,-.05]],.014,120*j,120*j,e.secondary),0,0,-.005,0,0,0,[1,1,yi]),vents:(n,e)=>{for(let t of[1,-1])for(let i=0;i<3;i++)_(n,W(.01,.006,.05,.002,e.dark),t*.135,-.04-i*.016,.02)},spikes:(n,e,t,i)=>{for(let s of[-.07,-.01,.05])_(n,it(.014,.07,e.secondary,6),0,.17*i.sy+.02,s,.25)},sidepods:(n,e)=>{for(let t of[1,-1])_(n,W(.03,.17,.2,.01,e.secondary),t*.152,-.01,-.01)},topplate:(n,e)=>dn(n,ve(At(Nn,.11,.18,.012),.016,0,Math.PI*2,e.secondary,24)),stripe:(n,e)=>dn(n,ve(At(Nn,.1,.178,.004),.008,-7*j,14*j,e.secondary,8))};function Z_(n){return(e,t)=>{let i=Y_(n);n.dome==="box"?_(e,W(.28*i.sx,.3*i.sy,.3,.075,t.primary),0,.02,-.005):_(e,ht(Nn,t.primary,n.facets||28,n.facets?Math.PI/n.facets:0),0,0,-.005,0,0,0,[i.sx,i.sy,i.sz]),fc[n.visor||"wrap"](e,t,n,i),pc[n.jaw||"guard"](e,t,n,i);for(let s of n.add||[])$_[s](e,t,n,i)}}var J_=[["paladin","Paladin","Ceremonial guard helm with a raised crest.",{visor:"wrap",jaw:"guard",add:["brow","ears","crest"]}],["lancer","Lancer","Elongated interceptor helm with a pointed faceplate.",{sz:1.24,visor:"narrow",jaw:"beak",add:["fins","stripe"]}],["corsair","Corsair","Boarding helm with a slit visor and filtered mask.",{visor:"slit",jaw:"mask",add:["mohawk","vents"]}],["ranger","Ranger","Long-patrol helm with rangefinder and lamp.",{sx:1.03,visor:"wide",jaw:"guard",add:["range","ears","lamp"]}],["reaper","Reaper","Hexagonal assault helm with a T-visor and spikes.",{facets:6,visor:"tee",jaw:"flat",add:["spikes","neck"]}],["hoplite","Hoplite","Line-infantry helm with a tall plume and cheek guards.",{visor:"tee",jaw:"guard",add:["plume","cheeks"]}],["centurion","Centurion","Officer helm with brow ridge and side plating.",{visor:"wide",jaw:"mask",add:["plume","brow","sidepods"]}],["gladius","Gladius","Octagonal duelist helm with a mohawk ridge.",{facets:8,visor:"slit",jaw:"beak",add:["mohawk","cheeks"]}],["basilisk","Basilisk","Long helm with a single optic and spined crown.",{sz:1.22,visor:"mono",jaw:"snout",add:["spikes","fins"]}],["cyclops","Cyclops","Boxy siege helm with one huge optic.",{dome:"box",visor:"mono",jaw:"breather",add:["topplate","lamp"]}],["trident","Trident","Tri-optic sensor helm with horn-mounted relays.",{visor:"tri",jaw:"guard",add:["antenna","horns"]}],["valkyrie","Valkyrie","Winged honor-guard helm.",{visor:"narrow",jaw:"beak",add:["wings","stripe","ears"]}],["ironclad","Ironclad","Armored-box helm for heavy breaching teams.",{dome:"box",visor:"slit",jaw:"breather",add:["sidepods","topplate","vents"]}],["outrider","Outrider","Twin-lens recon helm with comms mast.",{visor:"twin",jaw:"mask",add:["antenna","neck"]}],["vigil","Vigil","Panoramic-band watch helm.",{facets:8,visor:"band",jaw:"flat",add:["lamp","brow"]}],["frostbite","Frostbite","Cold-world helm with a sealed rebreather.",{sy:1.05,visor:"wide",jaw:"snout",add:["ears","vents","neck"]}],["sabre","Sabre","Sleek strike helm with a swept crest.",{sz:1.2,visor:"wrap",jaw:"beak",add:["crest","cheeks"]}],["kodiak","Kodiak","Broad, heavy helm for big frames.",{sx:1.1,sy:.96,visor:"slit",jaw:"breather",add:["ears","topplate"]}],["marauder","Marauder","Horned raider helm with a vented mask.",{facets:6,visor:"wrap",jaw:"mask",add:["horns","spikes"]}],["templar","Templar","Cross-visor crusader helm.",{dome:"box",visor:"cross",jaw:"flat",add:["stripe","cheeks","brow"]}]],mc={pouches2:(n,e)=>mc._pouches(n,e,2),pouches3:(n,e)=>mc._pouches(n,e,3),_pouches(n,e,t){for(let i=0;i<t;i++){let s=(i-(t-1)/2)*.1;_(n,W(.075,.075,.045,.014,e.secondary),s,.15,.135-Math.abs(s)*.25,0,s*5),_(n,W(.078,.02,.05,.006,e.dark),s,.185,.137-Math.abs(s)*.25,0,s*5)}},slats3:(n,e)=>{for(let t=0;t<3;t++){let i=.4-t*.05;un(n,e.secondary,[[.172-t*.003,i-.036],[.176,i]],.012,-70*j,140*j)}},slats4:(n,e)=>{for(let t=0;t<4;t++){let i=.42-t*.05;un(n,e.secondary,[[.172-t*.003,i-.036],[.176,i]],.012,-70*j,140*j)}},band:(n,e)=>{let t=_(n,Pe(null),0,.3,0,0,0,0,[Qa,1,eo]),i=_(t,Pe(null),0,0,0,0,0,.7);_(i,st(.195,.016,e.dark,Math.PI*2,6,40),0,0,0,Math.PI/2);for(let s=-3;s<=3;s++){let r=s*.22;_(i,xe(.015,.015,.05,e.metal,8),Math.sin(r)*.205,0,Math.cos(r)*.205)}},gorget:(n,e)=>_(n,ve([[.085,.44],[.098,.5],[.104,.54]],.018,0,Math.PI*2,e.secondary,26),0,0,0,0,0,0,[1.3,1,1.05]),pecs:(n,e)=>{for(let t of[1,-1])un(n,e.secondary,[[.18,.3],[.188,.35],[.186,.41]],.02,(t>0?8:-88)*j,80*j)},straps:(n,e)=>{for(let t of[1,-1])un(n,e.dark,At(ks,.12,.47,.034,6),.008,(t*28-6)*j,12*j)},lights:(n,e)=>{for(let t of[1,-1])_(n,W(.012,.05,.01,.004,e.accentBlue),t*.2,.33,.06,0,t*.9,0)},grenades:(n,e)=>{for(let t=0;t<3;t++)_(n,Fe(.022,e.metal,10,8),.075+t*.008,.38-t*.06,.15-t*.004)},holo:(n,e)=>{_(n,W(.06,.045,.012,.005,e.dark),.09,.4,.15,0,.35,0),_(n,Us(.05,.035,e.padGlow),.093,.4,.158,0,.35,0)},plate:(n,e)=>_(n,_e([[-.05,.05],[.05,.05],[.06,-.03],[0,-.08],[-.06,-.03]],.02,e.secondary,.006),0,.3,.158,.05),sidebags:(n,e)=>{for(let t of[1,-1])_(n,W(.05,.08,.09,.015,e.secondary),t*.18,.12,.02,0,0,0)},knife:(n,e)=>{_(n,W(.03,.17,.02,.008,e.dark),.11,.32,.15,0,.35,.35),_(n,xe(.012,.012,.07,e.metal,8),.14,.43,.14,0,.35,.35)},med:(n,e)=>{_(n,W(.06,.05,.03,.01,e.accentWhite),.1,.43,.13,0,.35,0),_(n,ti(.034,.01,.004,e.accentBlue),.103,.43,.147,0,.35,0),_(n,ti(.01,.034,.004,e.accentBlue),.103,.43,.147,0,.35,0)}};function K_(n){return(e,t)=>{Vi(e,t,n.k||1,{pack:n.pack});for(let i of n.add||[])mc[i](e,t)}}var j_=[["ranger","Ranger","Long-range kit with bedroll and webbing.",{pack:"roll",add:["straps","pouches2"]}],["grenadier","Grenadier","Chest-slung grenades and ammo pouches.",{add:["straps","grenades","pouches3"]}],["sapper","Sapper","Twin pressurized tanks and a charge bandolier.",{pack:"tank",add:["band","sidebags"]}],["pilot","Pilot","Low-profile flight vest with status lights.",{pack:"none",add:["gorget","lights","holo"]}],["medic","Field Medic","Medical webbing and side kits.",{add:["straps","med","sidebags"]}],["recon","Recon","Long-range radio pack and chest knife.",{pack:"radio",add:["straps","knife"]}],["siege","Siege","Reinforced plate with raised gorget.",{k:1.1,add:["pecs","gorget","plate"]}],["para","Paratrooper","Jump-jet harness for orbital drops.",{pack:"jet",add:["straps"]}],["demo","Demolitions","Power-cell rack and breaching charges.",{pack:"cells",add:["band","pouches3"]}],["marksman","Marksman","Light vest with chest knife and mag pouches.",{add:["knife","pouches2","lights"]}],["tanker","Tanker","Crew armor with side bags and sternum plate.",{k:1.06,add:["plate","sidebags","gorget"]}],["engineer","Engineer","Pressure tanks and a holo-display.",{pack:"tank",add:["holo","pouches2","sidebags"]}],["commando","Commando","Bedroll, bandolier, blade, grenades.",{pack:"roll",add:["band","knife","grenades"]}],["rampart","Rampart","Slatted heavy plate built to soak fire.",{k:1.12,add:["pecs","slats3","gorget"]}],["tactician","Tactician","Command radio, holo-display, plate insignia.",{pack:"radio",add:["holo","lights","plate"]}],["specops","Spec Ops","Stripped-down webbing for quiet work.",{pack:"none",add:["straps","knife","pouches3"]}],["gunner","Heavy Gunner","Power cells and a full ammo bandolier.",{k:1.08,pack:"cells",add:["band","pecs","sidebags"]}],["infiltrator","Infiltrator","Minimal plate with signal lights.",{pack:"none",add:["lights","plate"]}],["jumpmaster","Jumpmaster","Jump-jets, gorget and drop display.",{pack:"jet",add:["gorget","holo","lights"]}],["fortress","Fortress","Maximum plating and a support drone.",{k:1.1,pack:"drone",add:["pecs","slats4","gorget","sidebags"]}]],Q_={layers:(n,e)=>{Fn(n,e,e.secondary,.07,-.025,-.55,1.04,200),Fn(n,e,e.primary,.095,-.085,-.75,.94,180)},layer1:(n,e)=>Fn(n,e,e.secondary,.07,-.03,-.6,1,200),fin:(n,e)=>_(n,_e([[-.11,0],[.11,0],[.05,.085],[-.09,.05]],.018,e.secondary,.005),.055,.115,0,0,Math.PI/2,-.32),spikes:(n,e)=>{for(let t of[-.06,0,.06])_(n,it(.016,.08,e.secondary,6),.08,.13,t,0,0,-.5)},block:(n,e)=>{_(n,W(.03,.12,.2,.012,e.secondary),.15,-.01,0,0,0,-.3),_(n,W(.05,.03,.22,.01,e.primary),.12,.1,0,0,0,-.65)},ring:(n,e)=>_(n,ve([[.075,0],[.08,.06],[.078,.12]],.016,215*j,110*j,e.secondary),.02,.03,0,0,0,-.1),strap:(n,e)=>{_(n,W(.03,.2,.05,.008,e.dark),.115,-.08,0,0,0,-.32),_(n,W(.035,.03,.06,.008,e.metal),.12,-.05,0,0,0,-.32)},lamp:(n,e)=>{_(n,W(.04,.035,.05,.01,e.metal),.1,.06,.1,0,0,-.3),_(n,Fe(.014,e.accentBlue,10,8),.1,.06,.128)},shield:(n,e)=>_(n,_e([[-.1,.07],[.1,.07],[.09,-.12],[0,-.17],[-.09,-.12]],.016,e.secondary,.005),.16,-.05,0,0,Math.PI/2,.3),studs:(n,e)=>Vt(n,e.metal,[[.1,.07,.08,0,0,-.35+Math.PI/2],[.1,.07,-.08,0,0,-.35+Math.PI/2],[.12,.03,0,0,0,-.35+Math.PI/2]],.007),canister:(n,e)=>{_(n,xe(.022,.022,.1,e.metal,12),.04,.12,-.06,Math.PI/2),_(n,xe(.016,.016,.012,e.accentBlue,10),.04,.12,-0)},antenna:(n,e)=>_(n,xe(.004,.003,.3,e.metal,5),.06,.25,-.05,-.15,0,-.2),trim:(n,e)=>_(n,st(.118,.008,e.secondary,Math.PI*1.2,5,22),.035,.035,0,Math.PI/2,-.32,0,[1,1.15,1])};function ey(n){return(e,t)=>{Fn(e,t,n.alt?t.secondary:t.primary,.035,.04,n.rz||-.32,n.sc||1.12,n.arc||220,n.seg||26);for(let i of n.add||[])Q_[i](e,t)}}var ty=[["aegis","Aegis","Pauldron with an outer deflector plate.",{add:["shield","studs"]}],["rampart","Rampart","Heavy stacked plates and a riot shield.",{sc:1.2,add:["layers","shield"]}],["spur","Spur","Studded pad with three short spikes.",{add:["spikes","studs"]}],["hawk","Hawk","Faceted pad with a tall fin.",{seg:6,add:["fin"]}],["mantle","Mantle","Wide-coverage pad with collar ring.",{sc:1.2,arc:260,add:["ring","trim"]}],["carapace","Carapace","Layered shell plating.",{add:["layer1","trim","studs"]}],["spike","Impaler","Spiked fin for close-quarters fighting.",{seg:8,add:["spikes","fin"]}],["commsmount","Comms Mount","Pad with mast antenna and signal lamp.",{add:["antenna","lamp"]}],["halberd","Halberd","Angular pad with strap and blade fin.",{seg:6,sc:1.18,add:["fin","strap"]}],["ironside","Ironside","Blocky impact armor.",{sc:1.25,add:["block","studs"]}],["warder","Warder","Collar guard with outer shield.",{add:["ring","shield"]}],["ridge","Ridge","Ridged trim and a coolant canister.",{alt:!0,add:["trim","canister"]}],["cleaver","Cleaver","Wide flat pad with heavy fin.",{sc:1.22,rz:-.45,add:["fin","block"]}],["mortar","Mortar","Pad-mounted canister and layering.",{add:["canister","layer1"]}],["pathlight","Pathlight","Scout pad with search lamp.",{sc:1,add:["lamp","strap"]}],["titan","Titan","Massive tiered pauldron.",{sc:1.3,add:["layers","block","studs"]}],["crusader","Crusader","Shield-faced pad with collar ring.",{seg:8,add:["shield","ring","trim"]}],["brigand","Brigand","Spiked raider pad with strap.",{alt:!0,add:["spikes","strap"]}],["sentry","Watchman","Antenna, lamp and studs for perimeter duty.",{add:["antenna","lamp","studs"]}],["monolith","Monolith","Slab-sided faceted pauldron.",{seg:4,sc:1.25,add:["block","trim"]}]],ed={screen:(n,e)=>{_(n,W(.014,.08,.06,.006,e.dark),.066,-.12,0),_(n,Us(.066,.048,e.padGlow),.074,-.12,0,0,Math.PI/2,Math.PI/2)},blade:(n,e)=>{_(n,W(.03,.14,.04,.01,e.metal),.068,-.13,0),_(n,_e([[0,0],[.016,0],[.006,-.3]],.006,e.blade,.002),.076,-.18,.008,0,Math.PI/2)},twinblade:(n,e)=>{ed.blade(n,e),_(n,_e([[0,0],[.014,0],[.005,-.26]],.006,e.blade,.002),.076,-.17,-.016,0,Math.PI/2)},cuff:(n,e)=>_(n,ve([[.054,-.255],[.072,-.21],[.075,-.18]],.012,0,Math.PI*2,e.secondary,24)),spikes:(n,e)=>{for(let t of[-.06,-.12,-.18])_(n,it(.012,.05,e.secondary,6),.075,t,0,0,0,-Math.PI/2)},ridges:(n,e)=>{for(let t of[-.08,-.12,-.16])_(n,ve(At(uc,t-.006,t+.006,.004,1),.006,-40*j,260*j,e.dark,24))},launcher:(n,e)=>{_(n,xe(.016,.016,.16,e.metal,10),.06,-.12,.045),_(n,xe(.011,.011,.01,e.accentBlue,10),.06,-.205,.045)},disc:(n,e)=>{_(n,xe(.045,.045,.006,e.accentBlue,24),.074,-.13,0,0,0,Math.PI/2),_(n,st(.046,.006,e.metal,Math.PI*2,4,24),.075,-.13,0,0,Math.PI/2,0)},cable:(n,e)=>_(n,st(.05,.006,e.dark,Math.PI*1.1,4,18),.03,-.12,-.04,0,Math.PI/2,0),studs:(n,e)=>Vt(n,e.metal,[[.067,-.06,.02,0,0,Math.PI/2],[.067,-.06,-.02,0,0,Math.PI/2],[.067,-.18,.02,0,0,Math.PI/2],[.067,-.18,-.02,0,0,Math.PI/2]],.006),lamp:(n,e)=>{_(n,W(.02,.03,.04,.006,e.metal),0,-.2,.062),_(n,Fe(.01,e.accentBlue,8,6),0,-.215,.075)},plate:(n,e)=>_(n,_e([[-.03,.06],[.03,.06],[.035,-.08],[0,-.1],[-.035,-.08]],.014,e.secondary,.004),.072,-.12,0,0,Math.PI/2,0),claws:(n,e)=>{for(let t of[-.025,0,.025])_(n,_e([[0,0],[.01,0],[.004,-.09]],.005,e.blade,.002),.045,-.24,t,0,Math.PI/2)},rings:(n,e)=>{for(let t of[-.05,-.2])_(n,ve([[.07,t-.012],[.071,t+.012]],.01,0,Math.PI*2,e.secondary,24))}};function ny(n){return(e,t)=>{Mr(e,t);for(let i of n.add||[])ed[i](e,t)}}var iy=[["brawler","Brawler","Studded knuckle-duster gauntlet.",{add:["studs","rings"]}],["datalink","Datalink","Wrist computer with data cable.",{add:["screen","cable"]}],["grapple","Grapple","Forearm grapple launcher.",{add:["launcher","ridges"]}],["spiked","Spiked","Spiked outer plating.",{add:["spikes","cuff"]}],["siegebreaker","Siegebreaker","Armored plate and reinforced cuff.",{add:["plate","cuff","studs"]}],["arc","Arc Emitter","Projected energy buckler.",{add:["disc","ridges"]}],["fieldkit","Field Kit","Display, lamp and cable for field repairs.",{add:["screen","lamp","cable"]}],["ironfist","Ironfist","Heavy rings and studs.",{add:["rings","studs","plate"]}],["claw","Talon Claw","Three short punch blades.",{add:["claws","ridges"]}],["bracer","Bracer","Classic ridged bracer.",{add:["ridges","cuff"]}],["launcher","Launcher","Wrist launcher with targeting display.",{add:["launcher","screen"]}],["shield","Shield Emitter","Buckler emitter with studded housing.",{add:["disc","studs","cuff"]}],["engineer","Engineer","Tool lamp, cable and outer plate.",{add:["lamp","cable","plate"]}],["riot","Riot","Outer plate, rings and spikes.",{add:["plate","rings","spikes"]}],["fencer","Fencer","Single deployed blade with a ridged guard.",{add:["blade","ridges"]}],["scoutband","Scout Band","Compact display and lamp.",{add:["screen","lamp"]}],["heavycuff","Heavy Cuff","Oversized armored cuff with rings.",{add:["cuff","rings","studs"]}],["twinblade","Twin Blade","Paired forearm blades.",{add:["twinblade","cuff"]}],["commander","Commander","Command display and buckler emitter.",{add:["screen","disc"]}],["phalanx","Phalanx","Spiked plate with launcher.",{add:["plate","spikes","launcher"]}]],sy={strap:(n,e)=>_(n,ve(At(Bs,-.2,-.185,.008,1),.006,0,Math.PI*2,e.dark)),strap2:(n,e)=>_(n,ve(At(Bs,-.32,-.305,.008,1),.006,0,Math.PI*2,e.dark)),pouch:(n,e)=>{_(n,W(.05,.09,.1,.016,e.secondary),-.112,-.14,0),_(n,W(.054,.03,.104,.008,e.dark),-.114,-.1,0)},pouchFront:(n,e)=>{_(n,W(.08,.08,.04,.014,e.secondary),-.02,-.18,.1),_(n,W(.084,.024,.044,.006,e.dark),-.02,-.145,.1)},holster:(n,e)=>{_(n,W(.045,.19,.1,.014,e.dark),-.118,-.17,0),_(n,W(.04,.1,.045,.01,e.metal),-.118,-.04,-.025,-.25)},knife:(n,e)=>{_(n,W(.032,.21,.045,.012,e.dark),-.1,-.2,.075,.12,0,.2),_(n,xe(.015,.015,.08,e.metal,8),-.088,-.06,.06,.12,0,.2)},canisters:(n,e)=>{for(let t of[-.035,.04])_(n,xe(.028,.028,.12,e.secondary,12),-.12,-.13,t),_(n,xe(.02,.02,.02,e.accentBlue,10),-.12,-.06,t)},medkit:(n,e)=>{_(n,W(.06,.11,.12,.02,e.accentWhite),-.115,-.14,.01),_(n,ti(.004,.05,.016,e.accentBlue),-.146,-.14,.01),_(n,ti(.004,.016,.05,e.accentBlue),-.146,-.14,.01)},grenades:(n,e)=>{for(let t=0;t<3;t++)_(n,Fe(.022,e.metal,10,8),-.06+t*.045,-.19,.095-Math.abs(t-1)*.01)},radio:(n,e)=>{_(n,W(.045,.12,.07,.012,e.dark),-.115,-.13,-.04),_(n,xe(.004,.004,.18,e.metal,5),-.115,0,-.06)},mags:(n,e)=>{for(let t=0;t<3;t++)_(n,W(.03,.09,.05,.008,e.metal),-.05+t*.035,-.15,.1)},tool:(n,e)=>{_(n,W(.02,.18,.025,.006,e.metal),-.11,-.16,-.06,.1),_(n,st(.022,.008,e.metal,Math.PI*1.4,4,12),-.11,-.06,-.07,0,Math.PI/2,0)},hatchet:(n,e)=>{_(n,xe(.011,.011,.24,e.dark,8),-.11,-.17,-.07,.15),_(n,_e([[0,0],[.07,.02],[.07,-.05],[0,-.03]],.008,e.blade,.002),-.11,-.04,-.09,.15,-Math.PI/2,0)},flares:(n,e)=>{for(let t=0;t<3;t++)_(n,xe(.011,.011,.11,e.secondary,8),-.11,-.15,-.03+t*.03),_(n,xe(.011,.011,.015,e.accentBlue,8),-.11,-.09,-.03+t*.03)},drone:(n,e)=>{_(n,xe(.05,.05,.02,e.secondary,18),-.12,-.15,0,0,0,Math.PI/2),_(n,xe(.018,.018,.024,e.accentBlue,12),-.122,-.15,0,0,0,Math.PI/2)},case:(n,e)=>_(n,W(.11,.14,.035,.01,e.secondary),0,-.17,-.1),beacon:(n,e)=>{_(n,xe(.022,.022,.08,e.metal,12),-.115,-.12,.04),_(n,Fe(.02,e.accentBlue,10,8),-.115,-.07,.04)}};function ry(n){return(e,t)=>{for(let i of n.add)sy[i](e,t)}}var ay=[["grenadier","Grenade Rig","Three fragmentation grenades on a thigh strap.",["strap","grenades"]],["radioman","Radio","Thigh-mounted field radio.",["strap","radio"]],["magazines","Mag Carrier","Three spare magazines up front.",["strap","mags"]],["mechanic","Mechanic","Wrench and tool pouch.",["strap","tool","pouch"]],["woodsman","Hatchet","Survival hatchet and pouch.",["strap","hatchet","pouchFront"]],["signal","Signal Flares","Three emergency flares.",["strap","flares"]],["dronebay","Drone Dock","Folded recon drone.",["strap","drone"]],["courier","Courier","Rear document case and front pouch.",["strap","case","pouchFront"]],["beacon","Beacon","Rescue beacon and pouch.",["strap","beacon","pouch"]],["gunslinger","Gunslinger","Holster with spare magazines.",["strap","holster","mags"]],["survivor","Survivalist","Knife, hatchet and flares.",["strap","strap2","knife","hatchet"]],["breacher","Breacher","Grenades, canisters and a tool.",["strap","strap2","grenades","canisters"]],["corpsman","Corpsman","Medkit and flares.",["strap","medkit","flares"]],["operator","Operator","Knife, mags and radio.",["strap","strap2","knife","mags","radio"]],["scavenger","Scavenger","Tool, case and pouch.",["strap","tool","case","pouchFront"]],["pathfinder","Pathfinder","Beacon, flares and front pouch.",["strap","beacon","pouchFront"]],["sapper","Sapper","Canisters and a demolition case.",["strap","canisters","case"]],["duelist","Quickdraw","Low-slung holster with a blade.",["strap2","holster","knife"]],["technician","Technician","Drone, radio and tool.",["strap","strap2","drone","tool"]],["loaded","Fully Loaded","Everything that fits.",["strap","strap2","pouch","mags","grenades","case"]]],oy={plate:(n,e)=>_(n,ve([[.064,-.13],[.07,-.06],[.064,0]],.014,-55*j,110*j,e.secondary)),greave:(n,e)=>_(n,ve([[.058,-.36],[.08,-.2],[.084,-.12],[.076,-.04]],.014,-95*j,190*j,e.secondary)),thigh:(n,e)=>_(n,ve([[.07,.03],[.085,.1],[.09,.15]],.016,-70*j,140*j,e.secondary)),spike:(n,e)=>_(n,it(.016,.07,e.secondary,6),0,0,.09,Math.PI/2),sides:(n,e)=>{for(let t of[1,-1])_(n,Fe(.035,e.secondary,12,6,0,Math.PI*2,0,Math.PI/2),t*.058,0,0,0,0,-t*Math.PI/2,[1,.5,1])},ridges:(n,e)=>{for(let t of[-.16,-.22,-.28])_(n,ve(At(X0,t-.005,t+.005,.02,1),.006,-80*j,160*j,e.dark))},lamp:(n,e)=>{_(n,W(.03,.02,.02,.006,e.metal),0,-.1,.085),_(n,W(.022,.008,.006,.002,e.accentBlue),0,-.1,.096)},studs:(n,e)=>Vt(n,e.metal,[[.03,-.1,.083],[-.03,-.1,.083],[.03,-.25,.088],[-.03,-.25,.088]],.006),cap2:(n,e)=>_(n,Fe(.04,e.primary,14,6,0,Math.PI*2,0,Math.PI/2),0,-.045,.05,Math.PI/2+.3,0,0,[1,.5,1.1]),fin:(n,e)=>_(n,_e([[0,0],[.08,0],[.03,.05]],.012,e.secondary,.004),0,.02,.07,0,-Math.PI/2,0)};function ly(n){return(e,t)=>{Sr(e,t,n.r||.05);for(let i of n.add||[])oy[i](e,t)}}var cy=[["spiked","Spiked","Knee cap with a forward spike.",{r:.052,add:["spike"]}],["skirmisher","Skirmisher","Cap with side guards.",{add:["sides"]}],["ridged","Ridged","Ridged shin plating.",{add:["plate","ridges"]}],["patrol","Patrol","Shin lamp for night marches.",{add:["plate","lamp"]}],["bolted","Bolted","Riveted greaves.",{add:["greave","studs"]}],["layered","Layered","Double-plated knee.",{r:.056,add:["cap2","plate"]}],["raider","Raider","Spiked greaves.",{add:["greave","spike"]}],["thighguard","Thigh Guard","Covers the lower thigh too.",{add:["thigh","sides"]}],["finned","Finned","Knee fin and shin plate.",{add:["fin","plate"]}],["sentinel","Bastion","Full side and front guards.",{r:.06,add:["sides","greave","thigh"]}],["scoutk","Scout","Light cap with lamp.",{r:.044,add:["lamp"]}],["crusher","Crusher","Huge cap and studded greaves.",{r:.066,add:["greave","studs","cap2"]}],["striker","Striker","Spiked, finned and ridged.",{add:["spike","fin","ridges"]}],["grenadierk","Trench","Ridged greave with side guards.",{add:["greave","ridges","sides"]}],["nightops","Night Ops","Thigh plate and lamp.",{add:["thigh","lamp","plate"]}],["juggernaut","Juggernaut","Every plate available.",{r:.066,add:["greave","thigh","sides","studs"]}],["ranger","Ranger","Layered cap and ridges.",{add:["cap2","ridges"]}],["knight","Knight","Fin, sides and full greave.",{r:.058,add:["fin","sides","greave"]}],["bruiser","Bruiser","Spike, studs and thigh guard.",{r:.06,add:["spike","studs","thigh"]}],["vanguardk","Forward","Layered cap, lamp and greave.",{add:["cap2","lamp","greave"]}]];function Os(n,e,t,i=0){return e.map(([s,r,a,o],l)=>(n[s]=t(o),{id:s,name:r,desc:a,price:q_[l]+i}))}var Wi={helmet:Os(Z0,J_,Z_,200),chest:Os(J0,j_,K_),shoulder:Os(dc,ty,ey),wrist:Os(K0,iy,ny),utility:Os(j0,ay.map(([n,e,t,i])=>[n,e,t,{add:i}]),ry),knees:Os(Q0,cy,ly)};function td(n,e,t,i){let s=!i,r=(a,o,l)=>{if(!(!s&&i!==a))for(let c of[].concat(o))Ns(c),(l[e[a]]||Object.values(l)[0])(c,t),_i(c,!0)};return r("helmet",n.helmet,Z0),r("chest",n.chest,J0),r("shoulderL",n.shoulderL,dc),r("shoulderR",n.shoulderR,dc),r("wrist",[n.wristL,n.wristR],K0),r("utility",n.utility,j0),r("knees",[n.kneeL,n.kneeR],Q0),n.chest.userData.emblem}var mt=Math.PI/180,hy=[[.13,-.06],[.125,.06],[.14,.18],[.17,.3],[.18,.4],[.17,.48],[.13,.54],[.07,.58]];function nd(n){let e=Pe(null),t={root:e,fingers:{}},i=t.pelvis=Pe(e,0,1.16,0),s=[1.3,1,.92];_(i,ht([[.11,-.1],[.145,-.04],[.15,.02],[.14,.08]],n.suit,22),0,0,0,0,0,0,s),_(i,ve([[.152,.02],[.156,.075]],.02,0,Math.PI*2,n.secondary,30),0,0,0,0,0,0,s),_(i,ve([[.159,.04],[.16,.05]],.006,0,Math.PI*2,n.glow,30),0,0,0,0,0,0,s),_(i,Fe(.03,n.glow,12,8),0,.048,.148),_(i,st(.036,.008,n.metal,Math.PI*2,6,18),0,.048,.146),_(i,ve([[.1,-.32],[.13,-.18],[.15,-.06],[.155,0]],.014,-24*mt,48*mt,n.primary,20),0,0,.01,0,0,0,[1.3,1,.98]),_(i,ve([[.096,-.3],[.098,-.18],[.1,-.06]],.004,-5*mt,10*mt,n.glow,6),0,0,.03,0,0,0,[1.3,1,1.3]),_(i,ve([[.11,-.3],[.14,-.15],[.155,0]],.014,150*mt,60*mt,n.primary,20),0,0,-.01,0,0,0,[1.3,1,.98]);for(let c of[1,-1])_(i,ve([[.16,-.16],[.168,-.07],[.162,0]],.014,(c>0?60:-120)*mt,60*mt,n.secondary,20),0,0,0,0,0,0,s),Vt(i,n.metal,[[c*.205,-.03,0,0,0,Math.PI/2]],.008);for(let c of[1,-1]){let h=c>0?"L":"R",d=Pe(i,c*.13,-.04,0);_(d,ht([[.06,-.47],[.075,-.4],[.1,-.26],[.115,-.12],[.11,-.02],[.085,.04]],n.suit),0,0,0,0,0,0,[1,1,1.15]);let u=Pe(d,0,-.46,0);_(u,Fe(.075,n.suit),0,0,0),_(u,ht([[.042,-.43],[.05,-.34],[.07,-.2],[.072,-.1],[.062,0]],n.suit),0,0,0);let f=Pe(u,0,-.42,0);_(f,Fe(.058,n.skin,14,10),0,0,0),_(f,ht([[.046,-.3],[.05,-.22],[.06,-.1],[.055,0]],n.skin),0,0,0,0,0,0,[1.1,1,1]),_(f,it(.02,.09,n.tooth,6),0,-.02,-.05,-2.3,0,0);let g=Pe(f,0,-.3,0);dy(g,n,c),t["thigh"+h]=Pe(d),t["shin"+h]=Pe(u),c<0&&(t["thigh"+h].scale.x=-1,t["shin"+h].scale.x=-1),t["hipJ"+h]=d,t["kneeJ"+h]=u,t["ankleJ"+h]=f,t["foot"+h]=g}let r=t.torso=Pe(i,0,.08,0);_(r,ht(hy,n.suit,26),0,0,0,0,0,0,[1.45,1,.95]),t.chest=Pe(r,0,.36,0),t.chest.scale.setScalar(1.15);let a=t.neck=Pe(r,0,.55,.03);_(a,ht([[.095,-.02],[.08,.08],[.07,.16],[.068,.24]],n.skin,16),0,0,0,0,0,0,[1,1,1.15]);for(let c=0;c<4;c++)_(a,it(.014,.05,n.skin,5),0,.03+c*.06,-.07,-1.9,0,0);let o=t.head=Pe(a,0,.25,.02);o.scale.setScalar(1.3),fy(o,n,t),t.helmet=Pe(o);for(let c of[1,-1]){let h=c>0?"L":"R",d=Pe(r,c*.35,.49,0);_(d,Fe(.1,n.suit),0,0,0),(t["shoulder"+h]=Pe(d)).scale.set(c<0?-1.2:1.2,1.2,1.2),_(d,ht([[.06,-.37],[.072,-.3],[.092,-.18],[.1,-.08],[.095,0]],n.suit),0,0,0);let f=Pe(d,0,-.37,0);_(f,Fe(.068,n.suit),0,0,0),_(f,ht([[.05,-.33],[.056,-.28],[.076,-.15],[.078,-.06],[.066,0]],n.suit),0,0,0),(t["wrist"+h]=Pe(f,0,-.16,0)).scale.set(c<0?-1.12:1.12,1.05,1.12);let y=Pe(f,0,-.35,0);t.fingers[h]=uy(y,n,c),t["arm"+h]=d,t["elbow"+h]=f,t["hand"+h]=y}let l=[];return e.traverse(c=>{c.isGroup&&l.push(c)}),l.forEach(c=>_i(c,!1)),{root:e,rig:t}}function dy(n,e,t){_(n,Fe(.075,e.skin,18,12),0,-.01,.03,0,0,0,[1.35,.55,1.35]),_(n,W(.1,.03,.08,.012,e.secondary),0,.028,.03,.15);for(let i=-1;i<=1;i++){let s=Pe(n,i*.045,-.012,.07,0,-i*.32,0),r=i===0?1.15:.95;_(s,hn(.028,.085*r,e.skin),0,0,.055*r,Math.PI/2,0,0),_(s,W(.04,.014,.05*r,.006,e.secondary),0,.026,.045*r);let a=Pe(s,0,0,.12*r,.15,0,0);_(a,hn(.024,.06*r,e.skin),0,0,.035*r,Math.PI/2,0,0),_(a,it(.02,.085,e.tooth,8),0,-.012,.095*r,Math.PI/2+.55,0,0)}_(n,hn(.02,.05,e.skin),t*.07,0,-.04,-Math.PI/2+.3,0,-t*.5),_(n,it(.016,.07,e.tooth,6),t*.085,-.02,-.08,-Math.PI/2-.4,0,0)}function uy(n,e,t){_(n,Fe(.055,e.skin,14,10),0,-.03,0,0,0,0,[.75,1.2,1]),_(n,W(.03,.06,.07,.01,e.secondary),t*.035,-.025,0);let i=[];for(let r=0;r<3;r++){let a=(r-1)*.032,o=Pe(n,0,-.085,a,(r-1)*.25,0,-t*.3),l={f:o};_(o,hn(.015,.05,e.skin),0,-.035,0);let c=Pe(o,0,-.07,0,0,0,-t*.45);l.f2=c,i.push(l),_(c,hn(.013,.035,e.skin),0,-.025,0),_(c,it(.012,.055,e.tooth,6),0,-.07,0,Math.PI,0,t*.3)}let s=Pe(n,-t*.02,-.04,.05,.9,0,-t*.4);return _(s,hn(.016,.045,e.skin),0,-.03,0),_(s,it(.012,.045,e.tooth,6),0,-.075,0,Math.PI,0,0),i}function fy(n,e,t){_(n,Fe(.115,e.skin,22,16),0,.02,-.03,0,0,0,[.9,.75,1.1]),_(n,ht([[.095,0],[.09,.07],[.078,.15],[.062,.23],[.045,.29],[.022,.325],[0,.33]],e.skin,20),0,0,.02,Math.PI/2,0,0,[1,1,.48]);for(let r of[1,-1]){_(n,_e([[0,0],[.1,-.004],[.13,-.03],[.02,-.028]],.03,e.skin,.008),r*.058,.055,.01,0,-Math.PI/2,r*.35),_(n,Fe(.027,e.eye,14,10),r*.083,.03,.085,0,0,0,[.8,1,1.15]),_(n,ti(.005,.036,.012,e.mouth),r*.104,.03,.093,0,r*1.2,0),_(n,Fe(.006,e.mouth,6,5),r*.018,.026,.32,0,0,0,[1,.6,1.4]);for(let a=0;a<6;a++)_(n,Fe(.015,e.skin,8,6),r*(.075-a*.009),-.02,.05+a*.048,0,0,0,[.8,.6,1.3]);_(n,_e([[0,0],[.1,.06],[.16,0],[.14,-.08],[.04,-.07]],.01,e.skin,.003),r*.08,-.02,-.05,0,r*-1.2,0);for(let a=0;a<3;a++)_(n,it(.008,.06,e.tooth,5),r*(.15+a*.01),.02-a*.04,-.1-a*.012,0,0,-r*(1.2+a*.3))}for(let r=0;r<4;r++)_(n,it(.016-r*.002,.07-r*.008,e.skin,6),0,.09-r*.02,-.06-r*.05,-1.9,0,0);for(let r=0;r<5;r++)for(let a of[1,-1])_(n,it(.006,.02,e.tooth,4),a*(.06-r*.008),-.035,.06+r*.04,Math.PI);for(let r of[1,-1])_(n,it(.009,.055,e.tooth,6),r*.026,-.05,.28,Math.PI-.15);_(n,ht([[.06,0],[.055,.1],[.04,.2],[.015,.27]],e.mouth,14),0,-.032,.03,Math.PI/2,0,0,[1,1,.15]);let i=t.jaw=Pe(n,0,-.04,-.02,.26);_(i,ht([[.075,0],[.072,.08],[.06,.17],[.044,.25],[.02,.3]],e.skin,18),0,-.012,.02,Math.PI/2,0,0,[1,1,.35]),_(i,ht([[.058,0],[.054,.1],[.04,.2],[.015,.27]],e.mouth,14),0,.01,.03,Math.PI/2,0,0,[1,1,.15]);for(let r=0;r<5;r++)for(let a of[1,-1])_(i,it(.006,.02,e.tooth,4),a*(.05-r*.007),.024,.06+r*.04);let s=Pe(i,0,.018,.08,-.15);_(s,hn(.006,.14,e.mouth2),0,0,.08,Math.PI/2,0,0);for(let r of[1,-1])_(s,hn(.0035,.035,e.mouth2),r*.007,0,.17,Math.PI/2,r*.3,0)}function zs(n,e,t=1,i=1,s=1){_(n,Fe(.14,e.primary,22,12,0,Math.PI*2,0,Math.PI*.55),0,.03,-.05,0,0,0,[.88*t,.8*i,1.35*s]),_(n,_e([[-.065,0],[.065,0],[.05,.03],[0,.045],[-.05,.03]],.13,e.secondary,.008),0,.062,.1,.12);for(let r of[1,-1])_(n,_e([[0,.02],[.17,.03],[.2,-.02],[.02,-.05]],.02,e.primary),r*.1,0,-.06,0,r*Math.PI/2,0)}var id={stalker(n,e){zs(n,e),_(n,_e([[0,0],[.28,0],[.33,.05],[.05,.05]],.02,e.secondary),0,.11,.1,0,Math.PI/2)},prowler(n,e){zs(n,e);for(let t of[1,-1])_(n,_e([[0,0],[.22,.06],[.26,.12],[.03,.05]],.018,e.secondary),t*.11,.05,.04,0,t>0?Math.PI/2+.25:Math.PI/2-.25,0),_(n,W(.015,.02,.2,.005,e.glow),t*.05,.1,0,.1);_(n,W(.04,.03,.28,.01,e.secondary),0,.14,-.04,.1)},crested(n,e){zs(n,e),_(n,_e([[0,0],[.3,0],[.42,.22],[.3,.2],[.08,.06]],.025,e.secondary),0,.1,.1,0,Math.PI/2),_(n,_e([[0,0],[.26,0],[.36,.17],[.08,.04]],.012,e.glow,.003),0,.125,.07,0,Math.PI/2)},tempest(n,e){zs(n,e,1.05,1.05,1.05);for(let t of[1,-1]){let i=_(n,Pe(null),t*.08,.1,-.08,-.9,0,t*-.35);_(i,it(.035,.26,e.secondary,10),0,.12,0),_(i,st(.036,.008,e.glow,Math.PI*2,4,14),0,.02,0,Math.PI/2),_(n,W(.012,.012,.16,.004,e.glow),t*.04,.065,.14,.25,t*.15)}},warlord(n,e){zs(n,e,1.08,1.1,1.05),_(n,_e([[0,0],[.12,0],[.1,.44],[.04,.36]],.03,e.secondary),0,.08,0,-.25,Math.PI/2);for(let t of[1,-1])_(n,_e([[0,0],[.1,0],[.1,.32],[.04,.26]],.022,e.secondary),t*.07,.07,-.03,-.35,Math.PI/2,t*.3),_(n,_e([[0,0],[.08,0],[.06,.24]],.015,e.glow,.003),t*.05,.1,-.02,-.3,Math.PI/2,t*.15);_(n,W(.17,.04,.05,.015,e.secondary),0,.07,.17,.3)}};function Er(n,e,t=1){_(n,Fe(.25,e.primary,26,16,0,Math.PI*2,0,Math.PI*.62),0,-.02,0,0,0,0,[1.05*t,.85*t,.78*t]),_(n,Fe(.22,e.secondary,22,10,Math.PI*.25,Math.PI*.5,Math.PI*.35,Math.PI*.3),0,-.02,.03,0,0,0,[1.08*t,.95,.84*t]);for(let i of[1,-1])_(n,st(.2*t,.005,e.glow,.9,4,18),0,-.02,.012,0,0,i>0?.25:Math.PI-1.15,[1.05,.75,1]),_(n,_e([[0,0],[.09,.03],[.1,-.02],[.01,-.04]],.03,e.secondary,.008),i*.12,.1,.12,.3,i>0?-.5:Math.PI+.5,0);for(let i=0;i<3;i++){let s=-.24+i*.043;_(n,ve([[.121+i*.006,s],[.125+i*.006,s+.034]],.012,-72*mt,144*mt,i%2?e.primary:e.secondary,24),0,0,0,0,0,0,[1.45,1,.95])}_(n,W(.016,.12,.012,.005,e.glow),0,-.2,.128,.1),_(n,st(.085,.022,e.secondary,Math.PI*2,8,24),0,.15,.02,Math.PI/2-.3,0,0,[1.25,1.1,1]),_(n,Fe(.24,e.primary,22,12,Math.PI*.62,Math.PI*.76,.25,Math.PI*.5),0,-.04,-.02,0,0,0,[1.05*t,.9*t,.85*t]);for(let i=0;i<3;i++)_(n,_e([[0,0],[.09,0],[.03,.06]],.02,e.secondary,.006),0,.08-i*.09,-.22*t+i*.01,-.4,Math.PI/2);_(n,W(.014,.25,.014,.005,e.glow),0,-.02,-.215*t,-.15),Vt(n,e.metal,[[-.17,.05,.13,Math.PI/2,0,0],[.17,.05,.13,Math.PI/2,0,0]],.009),n.userData.emblem=[-.11,.04,.2*t,-.4]}var sd={skirmish(n,e){Er(n,e)},raider(n,e){Er(n,e),_(n,W(.03,.24,.02,.008,e.glow),0,-.04,.205,-.25);for(let t of[1,-1])_(n,W(.12,.03,.03,.01,e.secondary),t*.1,-.14,.15,0,t*.4)},champion(n,e){Er(n,e,1.06),_(n,Fe(.045,e.glow,14,10),0,.02,.21),_(n,st(.06,.014,e.secondary,Math.PI*2,8,20),0,.02,.205);for(let t of[1,-1])_(n,_e([[0,0],[.14,.04],[.16,-.04],[.02,-.06]],.03,e.secondary),t*.06,-.1,.17,0,t>0?0:Math.PI,0);n.userData.emblem=[-.13,.1,.205]},overseer(n,e){Er(n,e,1.05),_(n,xe(.15,.2,.14,e.secondary,18,!0),0,.2,-.03,-.35);for(let t=0;t<3;t++)_(n,_e([[0,0],[.12,0],[.04,.18-t*.03]],.02,e.secondary),0,.12-t*.12,-.24-t*.01,-.3,Math.PI/2);_(n,W(.02,.2,.02,.006,e.glow),0,0,-.235)}},no={swept(n,e){_(n,Fe(.15,e.primary,22,10,0,Math.PI*2,0,Math.PI/2),.04,0,0,0,0,-.35,[1,.75,1.3]),_(n,Fe(.12,e.secondary,18,8,0,Math.PI*2,0,Math.PI/2),.06,.035,0,0,0,-.35,[1,.6,1.25]),_(n,st(.148,.011,e.secondary,Math.PI*2,5,28),.04,0,0,Math.PI/2,-.35,0,[1,1.3,1]),_(n,st(.152,.004,e.glow,Math.PI,4,20),.042,.004,0,Math.PI/2,-.35,0,[1,1.3,1]),Vt(n,e.metal,[[.1,.07,.08,0,0,-.35+Math.PI/2],[.1,.07,-.08,0,0,-.35+Math.PI/2]],.008)},flared(n,e){_(n,Fe(.17,e.primary,22,10,0,Math.PI*2,0,Math.PI/2),.07,0,0,0,0,-.6,[1.1,.6,1.3]),_(n,_e([[0,0],[.18,.06],[.2,-0],[.04,-.04]],.2,e.secondary),.08,.02,0,0,0,.1),_(n,st(.175,.005,e.glow,Math.PI,4,20),.07,0,0,Math.PI/2,-.6,0,[1.1,1.3,1])},spined(n,e){no.swept(n,e);for(let t=0;t<3;t++)_(n,it(.022,.16,e.secondary,6),.06+t*.03,.08-t*.03,-.08+t*.05,-.8,0,-.6)},crescent(n,e){_(n,_e([[0,.12],[.2,.1],[.24,-.06],[.14,.02],[.02,0],[-.02,.06]],.3,e.primary),0,0,0,0,0,-.1),_(n,_e([[.02,.1],[.2,.085],[.22,-.02],[.16,.04],[.03,.03]],.31,e.glow,0),0,.006,0,0,0,-.1)}},py=[[.06,-.3],[.072,-.22],[.082,-.12],[.082,-.04],[.075,0]];function to(n,e){_(n,ve(py,.016,-55*mt,290*mt,e.primary,24),0,.12,0);for(let t of[.1,-.06])_(n,ve([[.085,t-.015],[.088,t+.01]],.012,0,Math.PI*2,e.secondary,24));_(n,_e([[0,0],[.16,0],[.13,.03],[.02,.03]],.02,e.secondary,.006),.075,.08,0,0,Math.PI/2,-Math.PI/2)}var rd={banded(n,e){to(n,e)},spurred(n,e){to(n,e),_(n,it(.025,.18,e.secondary,6),0,.1,-.09,-.5),_(n,it(.018,.12,e.secondary,6),.03,0,-.085,-.6)},gilded(n,e){to(n,e);for(let t of[.06,-.02,-.1])_(n,st(.083,.005,e.glow,Math.PI*2,4,24),0,t,0,Math.PI/2)}},my=[[.085,-.4],[.11,-.28],[.122,-.14],[.118,-.05]],gy=[[.058,-.36],[.076,-.22],[.08,-.12],[.072,-.04]],Tr={strider(n,e,t){_(n,ve(my,.018,-70*mt,140*mt,t.primary),0,0,0,0,0,0,[1,1,1.18]),_(n,ve([[.1,-.33],[.118,-.2],[.12,-.1]],.014,60*mt,60*mt,t.secondary),0,0,0),_(e,ve(gy,.016,110*mt,140*mt,t.primary),0,0,0),_(e,W(.012,.18,.012,.004,t.glow),0,-.2,-.085)},raptor(n,e,t){Tr.strider(n,e,t),_(e,_e([[0,0],[.12,.02],[.18,-.06],[.04,-.05]],.1,t.secondary),0,.02,0,0,Math.PI/2,-.2),Vt(n,t.metal,[[0,-.2,.14],[0,-.3,.12]],.008)},bladed(n,e,t){_(n,ve([[.09,-.42],[.118,-.28],[.13,-.14],[.126,-.04]],.02,-80*mt,160*mt,t.primary),0,0,0,0,0,0,[1,1,1.18]),_(n,ve([[.11,-.35],[.126,-.2],[.128,-.1]],.016,55*mt,70*mt,t.secondary),0,0,0),_(e,ve([[.062,-.38],[.082,-.22],[.086,-.12],[.078,-.03]],.018,100*mt,160*mt,t.primary),0,0,0),_(e,_e([[0,0],[.04,0],[.02,-.28]],.02,t.blade,.003),0,-.04,-.12),_(e,W(.014,.24,.014,.005,t.glow),0,-.2,-.092)}},_y=[400,500,600,700,800,900,1e3,1100,1200,1400,1600,1800,2e3,2200,2500,2800,3200,3600,4e3,5e3],yy={lowcrest:(n,e)=>_(n,_e([[0,0],[.28,0],[.33,.05],[.05,.05]],.02,e.secondary),0,.11,.1,0,Math.PI/2),tallcrest:(n,e)=>_(n,_e([[0,0],[.3,0],[.42,.22],[.3,.2],[.08,.06]],.025,e.secondary),0,.1,.1,0,Math.PI/2),glowcrest:(n,e)=>_(n,_e([[0,0],[.26,0],[.36,.17],[.08,.04]],.012,e.glow,.003),0,.125,.07,0,Math.PI/2),fan:(n,e)=>{for(let t of[-.5,0,.5])_(n,_e([[0,0],[.22,0],[.3,.12],[.06,.05]],.014,e.secondary,.004),t*.12,.11,.02,0,Math.PI/2,t)},double:(n,e)=>{for(let t of[1,-1])_(n,_e([[0,0],[.3,0],[.34,.06],[.05,.05]],.016,e.secondary,.004),t*.045,.1,.1,0,Math.PI/2,t*.2)},backswept:(n,e)=>_(n,_e([[0,0],[.42,.03],[.48,.08],[.05,.045]],.016,e.secondary,.004),0,.115,.1,0,Math.PI/2),horns:(n,e)=>{for(let t of[1,-1]){let i=_(n,Pe(null),t*.08,.1,-.08,-.9,0,t*-.35);_(i,it(.035,.26,e.secondary,10),0,.12,0),_(i,st(.036,.008,e.glow,Math.PI*2,4,14),0,.02,0,Math.PI/2)}},ram:(n,e)=>{for(let t of[1,-1])_(n,st(.065,.018,e.secondary,Math.PI*1.35,6,18),t*.115,.05,-.08,0,Math.PI/2,.4)},spikes:(n,e)=>{for(let t=0;t<4;t++)_(n,it(.016,.08-t*.008,e.secondary,6),0,.13-t*.015,-.03-t*.055,-1.2)},sidefins:(n,e)=>{for(let t of[1,-1])_(n,_e([[0,0],[.22,.06],[.26,.12],[.03,.05]],.018,e.secondary),t*.11,.05,.04,0,t>0?Math.PI/2+.25:Math.PI/2-.25,0)},glow:(n,e)=>{for(let t of[1,-1])_(n,W(.012,.012,.18,.004,e.glow),t*.05,.1,0,.1)},crown:(n,e)=>{_(n,_e([[0,0],[.12,0],[.1,.44],[.04,.36]],.03,e.secondary),0,.08,0,-.25,Math.PI/2);for(let t of[1,-1])_(n,_e([[0,0],[.1,0],[.1,.32],[.04,.26]],.022,e.secondary),t*.07,.07,-.03,-.35,Math.PI/2,t*.3)},snout:(n,e)=>{_(n,W(.085,.016,.2,.006,e.secondary),0,.035,.19,.12),_(n,W(.01,.006,.17,.002,e.glow),0,.045,.19,.12)},cheek:(n,e)=>{for(let t of[1,-1])_(n,_e([[0,.03],[.1,.02],[.08,-.04],[0,-.03]],.014,e.secondary,.004),t*.085,-.01,0,0,Math.PI/2,0)},gem:(n,e)=>{_(n,Fe(.022,e.glow,12,10),0,.105,.11),_(n,st(.024,.006,e.secondary,Math.PI*2,4,16),0,.105,.11)},hood:(n,e)=>{for(let t of[1,-1])_(n,_e([[0,0],[.12,.07],[.18,0],[.15,-.09],[.04,-.07]],.012,e.primary,.004),t*.09,-0,-.06,0,t*-1.2,0)},tusks:(n,e)=>{for(let t of[1,-1])_(n,it(.014,.09,e.tooth,8),t*.09,-.05,.08,Math.PI/2+.6,0,t*.2)},antlers:(n,e)=>{for(let t of[1,-1]){let i=_(n,Pe(null),t*.06,.12,-.06,-.5,0,-t*.5);_(i,it(.016,.22,e.secondary,6),0,.11,0),_(i,it(.01,.1,e.secondary,6),0,.12,0,.8,0,0),_(i,it(.01,.08,e.secondary,6),0,.06,0,-.8,0,0)}}};function xy(n){return(e,t)=>{zs(e,t,n.s||1,n.s||1,n.s||1);for(let i of n.add)yy[i](e,t)}}var vy=[["asp","Asp","Low hunting helm with a snout guard.",{add:["lowcrest","snout"]}],["cobra","Cobra","Hooded helm that flares like a striking serpent.",{add:["hood","glow","lowcrest"]}],["mamba","Mamba","Sleek backswept speed helm.",{add:["backswept","glow"]}],["krait","Krait","Banded twin-crest helm.",{add:["double","cheek"]}],["taipan","Taipan","Fanned crest of three blades.",{add:["fan","snout"]}],["adder","Adder","Ram-horned brawler helm.",{add:["ram","spikes"]}],["boomslang","Boomslang","Arboreal hunter with side fins and gem.",{add:["sidefins","gem"]}],["viper","Viper","Tusked ambush helm.",{add:["tusks","lowcrest","cheek"]}],["sidewinder","Sidewinder","Desert helm with spined crown.",{add:["spikes","sidefins"]}],["rattler","Rattler","Hood plates and rattling spines.",{add:["hood","spikes","snout"]}],["hydra","Hydra","Many-horned clan helm.",{s:1.05,add:["horns","fan"]}],["wyrm","Wyrm","Antlered elder helm.",{add:["antlers","gem"]}],["drake","Drake","Tall glowing crest with cheek guards.",{add:["tallcrest","glowcrest","cheek"]}],["gorgon","Gorgon","Hood, tusks and burning gem.",{add:["hood","tusks","gem"]}],["leviathan","Leviathan","Massive ram horns and crown.",{s:1.08,add:["ram","crown"]}],["naga","Naga","Temple helm with gem and twin crests.",{add:["double","gem","glow"]}],["coil","Coil","Spiral-horned stalker.",{add:["ram","backswept"]}],["ferdelance","Fer-de-Lance","Lance-crested champion helm.",{add:["backswept","tallcrest","snout"]}],["copperhead","Copperhead","Antlers, tusks and cheek armor.",{add:["antlers","tusks","cheek"]}],["python","Python","Supreme crown with glowing channels.",{s:1.1,add:["crown","glow","hood","gem"]}]],by={line:(n,e)=>_(n,W(.03,.24,.02,.008,e.glow),0,-.04,.205,-.25),core:(n,e)=>{_(n,Fe(.045,e.glow,14,10),0,.02,.21),_(n,st(.06,.014,e.secondary,Math.PI*2,8,20),0,.02,.205)},collar:(n,e)=>_(n,xe(.15,.2,.14,e.secondary,18,!0),0,.2,-.03,-.35),spines:(n,e)=>{for(let t=0;t<3;t++)_(n,_e([[0,0],[.12,0],[.04,.18-t*.03]],.02,e.secondary),0,.12-t*.12,-.24-t*.01,-.3,Math.PI/2)},wings:(n,e)=>{for(let t of[1,-1])_(n,_e([[0,0],[.14,.04],[.16,-.04],[.02,-.06]],.03,e.secondary),t*.06,-.1,.17,0,t>0?0:Math.PI,0)},spikes:(n,e)=>{for(let t of[1,-1])for(let i=0;i<2;i++)_(n,it(.016,.07,e.secondary,6),t*(.1+i*.05),.08-i*.04,.19-i*.02,Math.PI/2-.3)},gem:(n,e)=>{_(n,Fe(.03,e.glow,12,8),0,.12,.19),_(n,st(.034,.008,e.metal,Math.PI*2,4,16),0,.12,.188)},ribs:(n,e)=>{for(let t=0;t<3;t++)_(n,st(.15+t*.01,.004,e.glow,1.2,4,16),0,-.1-t*.04,0,Math.PI/2,0,Math.PI/2-.6,[1.4,1,1])},layer:(n,e)=>_(n,Fe(.23,e.secondary,22,8,Math.PI*.3,Math.PI*.4,Math.PI*.3,Math.PI*.18),0,0,.05,0,0,0,[1.12,.9,.86]),sash:(n,e)=>_(n,st(.22,.016,e.dark,Math.PI*2,6,32),0,-.02,0,Math.PI/2,.55,0,[1.05,.85,1]),trophies:(n,e)=>{for(let t=0;t<5;t++)_(n,it(.01,.05,e.tooth,5),-.12+t*.06,-.06-Math.abs(t-2)*.02,.205-Math.abs(t-2)*.012,Math.PI)},studs:(n,e)=>Vt(n,e.metal,[[-.08,.1,.2,Math.PI/2],[.08,.1,.2,Math.PI/2],[-.14,0,.18,Math.PI/2],[.14,0,.18,Math.PI/2]],.009)};function My(n){return(e,t)=>{Er(e,t,n.s||1);for(let i of n.add)by[i](e,t)}}var Sy=[["warband","Warband","Clan sash and trophy teeth.",{add:["sash","trophies"]}],["huntersmail","Hunter's Mail","Ribbed glow and core.",{add:["ribs","core"]}],["fangbearer","Fangbearer","Necklace of trophies over spiked plates.",{add:["trophies","spikes"]}],["ironscale","Ironscale","Layered plates and studs.",{add:["layer","studs"]}],["sunforged","Sunforged","Radiant gem with wing plates.",{add:["gem","wings"]}],["bloodsworn","Bloodsworn","Spiked chest and glowing seam.",{add:["spikes","line"]}],["ascendant","Ascendant","High collar and gem.",{s:1.05,add:["collar","gem"]}],["duskmail","Duskmail","Dark sash over ribbed glow.",{add:["sash","ribs"]}],["stormguard","Stormguard","Spinal fins and core.",{add:["spines","core","line"]}],["spinebreaker","Spinebreaker","Spikes, spines and studs.",{add:["spikes","spines","studs"]}],["templeguard","Templeguard","Collar, layered plate and gem.",{s:1.05,add:["collar","layer","gem"]}],["venomcoat","Venomcoat","Ribbed glow and wing plates.",{add:["ribs","wings","line"]}],["ridgeback","Ridgeback","Spinal ridge and layered front.",{add:["spines","layer"]}],["starborn","Starborn","Gem, core and studs.",{add:["gem","core","studs"]}],["oathkeeper","Oathkeeper","Sash, collar and trophies.",{s:1.04,add:["sash","collar","trophies"]}],["riftwalker","Riftwalker","Glowing ribs and spines.",{add:["ribs","spines","gem"]}],["ashen","Ashen","Layered plating with wing guards.",{add:["layer","wings","studs"]}],["crownguard","Crownguard","Collar, spines and core.",{s:1.06,add:["collar","spines","core"]}],["deepscale","Deepscale","Heavy layers and trophies.",{s:1.08,add:["layer","trophies","line"]}],["highborn","Highborn","Every honor of the clan.",{s:1.08,add:["collar","spines","gem","wings","ribs"]}]],wy={spikes:(n,e)=>{for(let t=0;t<3;t++)_(n,it(.022,.16,e.secondary,6),.06+t*.03,.08-t*.03,-.08+t*.05,-.8,0,-.6)},layer:(n,e)=>_(n,Fe(.12,e.secondary,18,8,0,Math.PI*2,0,Math.PI/2),.1,-.06,0,0,0,-.7,[1,.6,1.2]),fin:(n,e)=>_(n,_e([[-.12,0],[.12,0],[.04,.1],[-.1,.06]],.018,e.secondary,.005),.05,.1,0,0,Math.PI/2,-.35),horn:(n,e)=>_(n,it(.03,.2,e.secondary,8),.1,.12,-.02,-.3,0,-.9),gem:(n,e)=>_(n,Fe(.02,e.glow,10,8),.1,.09,.1),glowtrim:(n,e)=>_(n,st(.152,.004,e.glow,Math.PI,4,20),.042,.004,0,Math.PI/2,-.35,0,[1,1.3,1]),studs:(n,e)=>Vt(n,e.metal,[[.1,.07,.08,0,0,-.35+Math.PI/2],[.1,.07,-.08,0,0,-.35+Math.PI/2],[.13,.02,0,0,0,-.35+Math.PI/2]],.008),blade:(n,e)=>_(n,_e([[0,0],[.22,.02],[.05,.05]],.012,e.blade,.003),.12,0,.05,0,Math.PI,-.2)};function Ey(n){return(e,t)=>{no[n.base](e,t);for(let i of n.add)wy[i](e,t)}}var Ty=[["thorned","Thorned","Swept plates with a horn.",{base:"swept",add:["horn"]}],["tiered","Tiered","Double-layered guard.",{base:"swept",add:["layer","studs"]}],["finback","Finback","Flared plate with a fin.",{base:"flared",add:["fin"]}],["jeweled","Jeweled","Set with a glowing gem.",{base:"swept",add:["gem","studs"]}],["razor","Razor","Crescent with an edge blade.",{base:"crescent",add:["blade"]}],["bristle","Bristle","Flared with spikes.",{base:"flared",add:["spikes"]}],["sentinelguard","Warden Plate","Layered with fin and trim.",{base:"swept",add:["layer","fin"]}],["horned","Horned","Crescent with horn.",{base:"crescent",add:["horn","gem"]}],["storm","Stormcaller","Flared, glowing trim and gem.",{base:"flared",add:["gem","studs"]}],["ironhide","Ironhide","Studded layered plates.",{base:"spined",add:["layer"]}],["wingblade","Wingblade","Fin and edge blade.",{base:"swept",add:["fin","blade"]}],["crowned","Crowned","Spikes and gem.",{base:"swept",add:["spikes","gem"]}],["moonblade","Moonblade","Crescent with layering and studs.",{base:"crescent",add:["layer","studs"]}],["ravager","Ravager","Horn and spikes.",{base:"flared",add:["horn","spikes"]}],["bastion","Bulwark Plate","Heavy layering with horn.",{base:"flared",add:["layer","horn"]}],["eclipse","Eclipse","Crescent with fin and spikes.",{base:"crescent",add:["fin","spikes"]}],["seraph","Seraph","Swept, glowing, finned.",{base:"swept",add:["glowtrim","fin","gem"]}],["dreadspike","Dreadspike","Spined with horn and blade.",{base:"spined",add:["horn","blade"]}],["overlord","Overlord","Flared, layered, horned.",{base:"flared",add:["layer","horn","studs"]}],["apex","Apex","The most decorated pauldron.",{base:"crescent",add:["horn","gem","fin","layer"]}]],Ay={spur:(n,e)=>_(n,it(.025,.18,e.secondary,6),0,.1,-.09,-.5),rings:(n,e)=>{for(let t of[.06,-.02,-.1])_(n,st(.083,.005,e.glow,Math.PI*2,4,24),0,t,0,Math.PI/2)},blade:(n,e)=>_(n,_e([[0,0],[.025,0],[.01,-.36]],.008,e.blade,.002),.085,.08,0,0,Math.PI/2),shield:(n,e)=>{_(n,xe(.07,.07,.006,e.glow,24),.09,-.02,0,0,0,Math.PI/2),_(n,st(.07,.008,e.secondary,Math.PI*2,4,24),.092,-.02,0,0,Math.PI/2,0)},spikes:(n,e)=>{for(let t of[.08,0,-.08])_(n,it(.014,.06,e.secondary,6),.088,t,0,0,0,-Math.PI/2)},fin:(n,e)=>_(n,_e([[0,0],[.2,0],[.16,.05],[.02,.04]],.016,e.secondary,.005),.08,.1,0,0,Math.PI/2,-Math.PI/2),gem:(n,e)=>_(n,Fe(.018,e.glow,10,8),.088,.02,0),studs:(n,e)=>Vt(n,e.metal,[[.088,.05,.03,0,0,Math.PI/2],[.088,.05,-.03,0,0,Math.PI/2],[.088,-.08,.03,0,0,Math.PI/2],[.088,-.08,-.03,0,0,Math.PI/2]],.007)};function Ry(n){return(e,t)=>{to(e,t);for(let i of n.add)Ay[i](e,t)}}var Cy=[["razorback","Razorback","Long forearm blade.",["blade"]],["aegisband","Aegis Band","Energy buckler.",["shield"]],["thornguard","Thornguard","Row of spikes.",["spikes"]],["finned","Finned","Swept forearm fin.",["fin"]],["jeweled","Jeweled","Gem-set and studded.",["gem","studs"]],["spurblade","Spurblade","Spur and blade.",["spur","blade"]],["radiant","Radiant","Glow rings and gem.",["rings","gem"]],["bulwark","Bulwark","Buckler and studs.",["shield","studs"]],["ripper","Ripper","Spikes and spur.",["spikes","spur"]],["storm","Storm","Rings and fin.",["rings","fin"]],["executioner","Executioner","Blade with glowing rings.",["blade","rings"]],["warden","Keeper","Fin and buckler.",["fin","shield"]],["impaler","Impaler","Blade and spikes.",["blade","spikes"]],["sunband","Sunband","Gem, rings and studs.",["gem","rings","studs"]],["hookclaw","Hookclaw","Spur, fin and studs.",["spur","fin","studs"]],["phalanx","Phalanx","Buckler and spikes.",["shield","spikes"]],["nightblade","Nightblade","Blade, spur and gem.",["blade","spur","gem"]],["tempestband","Tempest Band","Fin, rings and buckler.",["fin","rings","shield"]],["bonecrusher","Bonecrusher","Studs, spikes and spur.",["studs","spikes","spur"]],["paragon","Paragon","Every enhancement.",["blade","shield","rings","gem"]]],Py={hook:(n,e,t)=>_(e,_e([[0,0],[.12,.02],[.18,-.06],[.04,-.05]],.1,t.secondary),0,.02,0,0,Math.PI/2,-.2),blade:(n,e,t)=>_(e,_e([[0,0],[.04,0],[.02,-.28]],.02,t.blade,.003),0,-.04,-.12),glow:(n,e,t)=>{_(e,W(.014,.24,.014,.005,t.glow),0,-.2,-.092),_(n,W(.014,.2,.014,.005,t.glow),0,-.22,.15,.08)},spikes:(n,e,t)=>{for(let i of[-.12,-.22,-.32])_(n,it(.016,.07,t.secondary,6),.12,i,.02,0,0,-Math.PI/2)},cap:(n,e,t)=>_(e,Fe(.07,t.secondary,16,8,0,Math.PI*2,0,Math.PI/2),0,0,0,Math.PI/2,0,0,[1.1,.6,1.1]),fins:(n,e,t)=>_(n,_e([[0,0],[.2,0],[.16,.06],[.02,.05]],.016,t.secondary,.005),.12,-.1,0,0,0,-Math.PI/2),studs:(n,e,t)=>Vt(n,t.metal,[[0,-.2,.145],[0,-.3,.125],[.05,-.12,.14]],.008),layer:(n,e,t)=>_(n,ve([[.1,-.2],[.13,-.1],[.13,-.04]],.016,-60*mt,120*mt,t.secondary),0,0,0,0,0,0,[1,1,1.22])};function Iy(n){return(e,t,i)=>{Tr[n.base](e,t,i);for(let s of n.add)Py[s](e,t,i)}}var Ly=[["spurred","Spurred","Knee caps and spikes.",{base:"strider",add:["cap","spikes"]}],["glowstride","Glowstride","Glowing energy seams.",{base:"strider",add:["glow"]}],["hooked","Hooked","Hooked knee guards and studs.",{base:"strider",add:["hook","studs"]}],["finned","Finned","Thigh fins.",{base:"strider",add:["fins"]}],["layered","Layered","Double thigh plates.",{base:"strider",add:["layer","cap"]}],["reaver","Reaver","Blades and hooks.",{base:"strider",add:["blade","hook"]}],["thornleg","Thornleg","Spikes and glow.",{base:"strider",add:["spikes","glow"]}],["ironstride","Ironstride","Studded layers.",{base:"bladed",add:["studs","layer"]}],["skyrunner","Skyrunner","Fins and glow.",{base:"strider",add:["fins","glow"]}],["executor","Executor","Bladed with knee caps.",{base:"bladed",add:["cap"]}],["ravager","Ravager","Bladed with spikes.",{base:"bladed",add:["spikes","hook"]}],["moonstride","Moonstride","Layered with glow.",{base:"strider",add:["layer","glow"]}],["carapace","Carapace","Caps, layers and studs.",{base:"strider",add:["cap","layer","studs"]}],["wraithleg","Shadestride","Fins and blades.",{base:"strider",add:["fins","blade"]}],["warstride","Warstride","Bladed with fins.",{base:"bladed",add:["fins","studs"]}],["venomleg","Venomstride","Spikes, hooks and glow.",{base:"strider",add:["spikes","hook","glow"]}],["colossus","Colossus","Bladed with layers and caps.",{base:"bladed",add:["layer","cap"]}],["nightstride","Nightstride","Glowing blades.",{base:"bladed",add:["glow","hook"]}],["tyrant","Tyrant","Fins, spikes and caps.",{base:"bladed",add:["fins","spikes","cap"]}],["sovereign","Sovereign","Every plate and blade.",{base:"bladed",add:["layer","cap","fins","studs","hook"]}]];function wr(n,e,t){return e.map(([i,s,r,a],o)=>(n[i]=t(a),{id:i,name:s,desc:r,price:_y[o]}))}var Hs={helmet:wr(id,vy,xy),harness:wr(sd,Sy,My),shoulder:wr(no,Ty,Ey),wrist:wr(rd,Cy.map(([n,e,t,i])=>[n,e,t,{add:i}]),Ry),legs:wr(Tr,Ly,Iy)};function ad(n,e,t,i){let s=!i,r=(a,o,l)=>{if(!(!s&&i!==a))for(let c of o)Ns(c),(l[e[a]]||Object.values(l)[0])(c,t),_i(c,!0)};if(r("helmet",[n.helmet],id),r("harness",[n.chest],sd),r("shoulder",[n.shoulderL,n.shoulderR],no),r("wrist",[n.wristL,n.wristR],rd),s||i==="legs")for(let a of["L","R"])Ns(n["thigh"+a]),Ns(n["shin"+a]),(Tr[e.legs]||Tr.strider)(n["thigh"+a],n["shin"+a],t),_i(n["thigh"+a],!0),_i(n["shin"+a],!0);return n.chest.userData.emblem}var Ar=new Wt,od=new Wt,_c=new Wt,cd=new bs,hd=new I(0,-1,0);function Dy(n,e,t){let i=n.root.localToWorld(new I(...t));return e.parent.worldToLocal(i)}function Uy(n,e,t){let i=n.root.getWorldQuaternion(new Wt),s=e.parent.getWorldQuaternion(new Wt).invert();return new I(...t).normalize().applyQuaternion(i).applyQuaternion(s)}function gc(n,e,t,i,s,r,a,o){e.parent.updateMatrixWorld(!0);let l=Dy(n,e,r),c=Uy(n,e,a),h=e.position.clone(),d=l.clone().sub(h),u=qa.clamp(d.length(),Math.abs(i-s)+.01,(i+s)*.995),f=d.normalize(),g=qa.clamp((i*i+u*u-s*s)/(2*i*u),-1,1),y=Math.sqrt(1-g*g),m=c.clone().sub(f.clone().multiplyScalar(c.dot(f)));m.lengthSq()<1e-6&&m.set(0,0,o),m.normalize();let p=h.clone().add(f.clone().multiplyScalar(i*g)).add(m.multiplyScalar(i*y)),b=h.clone().add(f.clone().multiplyScalar(u)),x=p.clone().sub(h).normalize();Ar.setFromUnitVectors(hd,x);let T=new I(0,0,o).applyQuaternion(Ar),C=b.clone().sub(p),A=C.clone().sub(x.clone().multiplyScalar(C.dot(x))).normalize(),R=Math.atan2(T.clone().cross(A).dot(x),T.dot(A));od.setFromAxisAngle(x,R),e.quaternion.copy(od.multiply(Ar));let B=C.normalize(),M=Math.acos(qa.clamp(x.dot(B),-1,1));t.rotation.set(o>0?-M:M,0,0),e.updateMatrixWorld(!0)}function ld(n,e,t,i,s){e.parent.updateMatrixWorld(!0);let r=n.root.getWorldQuaternion(new Wt),a=e.parent.getWorldQuaternion(new Wt).invert();_c.setFromEuler(cd.set(t,i,s)),e.quaternion.copy(a.multiply(r).multiply(_c))}function Ny(n,e,t){let i=e==="L"?1:-1,s=n.fingers[e],r={fist:[1.45,1.5],relaxed:[.3,.6],open:[.05,.08],point:[1.45,1.5]}[t]||[.3,.6];s.forEach(({f:o,f2:l},c)=>{let h=r;t==="point"&&c===0&&(h=[.02,.02]),o.rotation.z=-i*h[0],l.rotation.z=-i*h[1]});let a=n.thumbs[e];t==="fist"||t==="point"?a.rotation.set(.9,0,-i*.9):t==="open"?a.rotation.set(.3,0,-i*.15):a.rotation.set(.55,0,-i*.35)}function Fy(n,e,t){let i=e==="L"?1:-1,s={spread:[.3,.45],curl:[1.3,1.4],relaxed:[.6,.7]}[t]||[.3,.45];n.fingers[e].forEach(({f:r,f2:a},o)=>{r.rotation.set((o-1)*(t==="spread"?.35:.15),0,-i*s[0]),a.rotation.z=-i*s[1]})}var Oy={arm:[.29,.262],leg:[.43,.43],rest:{L:[0,0,.1],R:[0,0,-.1]}},ky={arm:[.37,.35],leg:[.46,.42],meta:.3,rest:{L:[-.15,0,.2],R:[-.15,0,-.2]}};function dd(n,e,t){let i=e==="elite",s=i?ky:Oy,r={...i?zy:By,...t};n.pelvis.position.y=r.py,n.pelvis.rotation.set(...r.pelvis),n.torso.rotation.set(...r.torso),n.neck.rotation.set(...r.neck),n.head.rotation.set(...r.head),n.jaw&&(n.jaw.rotation.x=r.jaw),n.root.updateMatrixWorld(!0);for(let a of["L","R"]){let o=a==="L"?1:-1,l=r["foot"+a],c=l[3]||0,h=l[4]||0,d=n["hipJ"+a],u=n["kneeJ"+a],f=n["ankleJ"+a],g=r["kneePole"+a]||[o*.15,0,1];if(!i)gc(n,d,u,s.leg[0],s.leg[1],l.slice(0,3),g,-1),ld(n,f,h,c,0);else{let m=Math.sqrt(s.meta*s.meta-.016900000000000002),p=[l[0]-Math.sin(c)*.13,l[1]+m,l[2]-Math.cos(c)*.13];gc(n,d,u,s.leg[0],s.leg[1],p,g,-1),u.updateMatrixWorld(!0);let b=f.getWorldPosition(new I),T=n.root.localToWorld(new I(l[0],l[1],l[2])).sub(b).normalize(),C=u.getWorldQuaternion(new Wt).invert();Ar.setFromUnitVectors(hd,T),f.quaternion.copy(C.multiply(Ar)),ld(n,n["foot"+a],h,c,0)}}for(let a of["L","R"]){let o=a==="L"?1:-1,l=n["arm"+a],c=n["elbow"+a],h=r["elbowPole"+a]||[o*.45,-.1,-1];gc(n,l,c,s.arm[0],s.arm[1],r["hand"+a],h,1);let d=r["handRot"+a]||(i?[.2,0,0]:[.06,0,0]);n["hand"+a].rotation.set(d[0],d[1]*o,d[2]*o);let u=_c.setFromEuler(cd.set(...s.rest[a])),f=l.quaternion.clone().invert().multiply(u),g=n["shoulder"+a];g.quaternion.identity().slerp(f,.6),i&&g.rotateZ(-o*.1),(i?Fy:Ny)(n,a,r["grip"+a]||(i?"spread":"relaxed"))}n._base=null}var By={py:.97,pelvis:[0,0,0],torso:[0,0,0],neck:[0,0,0],head:[0,0,0],footL:[.12,.09,.03,.12],footR:[-.12,.09,0,-.12],handL:[.28,.88,.04],handR:[-.28,.88,.04]},io=[{id:"combat",name:"Combat Stance",desc:"Planted feet, lead fist up, ready for anything.",py:.9,pelvis:[.02,.32,-.03],torso:[.1,-.42,.05],head:[.08,.05,.03],footL:[.16,.09,.3,.3],footR:[-.2,.09,-.26,-.3],handL:[.1,1.34,.36],gripL:"fist",elbowPoleL:[1,-.6,-.4],handRotL:[.2,0,-.3],handR:[-.3,.98,.08],gripR:"fist"},{id:"attention",name:"Attention",desc:"Heels together, arms locked, eyes front.",py:.975,footL:[.08,.09,.02,.25],footR:[-.08,.09,.02,-.25],handL:[.255,.9,0],handR:[-.255,.9,0],gripL:"fist",gripR:"fist"},{id:"salute",name:"Salute",desc:"Formal salute to a commanding officer.",py:.975,torso:[-.03,0,0],head:[-.05,0,0],footL:[.08,.09,.02,.25],footR:[-.08,.09,.02,-.25],handL:[.255,.9,0],gripL:"fist",handR:[-.1,1.74,.16],gripR:"open",elbowPoleR:[-1,-.1,.2],handRotR:[0,-1.2,-.3]},{id:"ease",name:"At Ease",desc:"Feet apart, hands clasped behind the back.",py:.95,head:[-.04,0,0],footL:[.2,.09,0,.2],footR:[-.2,.09,0,-.2],handL:[.05,.98,-.2],handR:[-.05,.99,-.21],elbowPoleL:[1,0,-.1],elbowPoleR:[-1,0,-.1],gripL:"relaxed",gripR:"fist"},{id:"relaxed",name:"Relaxed",desc:"Weight on one leg, loose and confident.",py:.95,pelvis:[0,.15,.06],torso:[0,-.1,-.08],head:[.05,.25,.05],footL:[.15,.09,.12,.45],footR:[-.09,.09,-.04,-.15],handL:[.29,.9,.1],handR:[-.24,.92,.06]},{id:"crossed",name:"Arms Crossed",desc:"Unimpressed. Waiting on you.",py:.96,torso:[-.04,0,0],head:[.05,-.1,0],footL:[.16,.09,.03,.2],footR:[-.16,.09,0,-.2],handL:[-.17,1.27,.16],handR:[.17,1.31,.2],gripL:"open",gripR:"fist",elbowPoleL:[1,-1,.3],elbowPoleR:[-1,-1,.5],handRotL:[0,0,1.2],handRotR:[0,0,1.2]},{id:"hips",name:"Hands on Hips",desc:"The classic hero stance.",py:.95,torso:[-.05,0,0],head:[-.08,0,0],footL:[.2,.09,.02,.25],footR:[-.2,.09,.02,-.25],handL:[.21,1.06,.03],handR:[-.21,1.06,.03],gripL:"fist",gripR:"fist",elbowPoleL:[1,0,-.2],elbowPoleR:[-1,0,-.2]},{id:"victory",name:"Victory",desc:"Fist to the sky. Mission accomplished.",py:.94,torso:[-.1,.1,.06],head:[-.3,.1,0],footL:[.2,.09,.06,.3],footR:[-.18,.09,-.04,-.3],handR:[-.22,2.08,.06],gripR:"fist",elbowPoleR:[-1,0,.2],handL:[.33,.98,.12],gripL:"fist"},{id:"flex",name:"Flex",desc:"Double biceps. Peak augmentation.",py:.93,torso:[-.05,0,0],head:[-.05,0,0],footL:[.24,.09,0,.3],footR:[-.24,.09,0,-.3],handL:[.34,1.72,.08],handR:[-.34,1.72,.08],gripL:"fist",gripR:"fist",elbowPoleL:[1,-1,-.1],elbowPoleR:[-1,-1,-.1]},{id:"point",name:"Point",desc:"Target spotted. Move out.",py:.94,pelvis:[0,-.15,0],torso:[.02,-.15,0],head:[.02,-.25,0],footL:[.18,.09,.1,.1],footR:[-.16,.09,-.08,-.4],handR:[-.66,1.56,.3],gripR:"point",elbowPoleR:[-.3,-1,0],handL:[.21,1.06,.03],gripL:"fist",elbowPoleL:[1,0,-.2]},{id:"wave",name:"Wave",desc:"A friendly greeting from the front line.",py:.96,pelvis:[0,.1,.04],head:[0,.15,-.08],footL:[.14,.09,.05,.3],footR:[-.12,.09,-.02,-.2],handR:[-.42,1.78,.16],gripR:"open",elbowPoleR:[-1,-.6,0],handRotR:[0,-1.4,.1],handL:[.28,.9,.06]},{id:"think",name:"Deep Thought",desc:"Calculating the odds.",py:.95,torso:[.06,0,0],head:[.2,0,.12],footL:[.14,.09,.04,.25],footR:[-.14,.09,0,-.25],handL:[-.02,1.16,.2],gripL:"open",elbowPoleL:[1,-.5,-.2],handRotL:[0,0,1.3],handR:[-.03,1.6,.21],gripR:"fist",elbowPoleR:[-.6,-1,.2]},{id:"crouch",name:"Crouch Ready",desc:"Low and coiled, waiting to spring.",py:.66,pelvis:[.15,.1,0],torso:[.3,-.1,0],head:[-.35,0,0],footL:[.24,.09,.18,.35],footR:[-.24,.09,-.12,-.35],kneePoleL:[.6,0,1],kneePoleR:[-.6,0,1],handL:[.2,1.06,.42],handR:[-.14,1,.35],gripL:"fist",gripR:"fist"},{id:"kneel",name:"Hero Kneel",desc:"One knee down, fist planted. Just landed.",py:.55,pelvis:[.1,.1,0],torso:[.38,-.1,0],head:[-.4,0,0],footL:[.17,.09,.34,.15],footR:[-.15,.13,-.44,-.1,.7],kneePoleR:[0,-1,.6],handR:[-.24,.11,.3],gripR:"fist",elbowPoleR:[-1,0,-.3],handL:[.2,.62,.46],gripL:"relaxed"},{id:"sprint",name:"Sprint",desc:"Full speed, mid-stride.",py:.92,pelvis:[.12,0,0],torso:[.28,.12,0],head:[-.3,-.05,0],footL:[.1,.42,.32,0,-.3],footR:[-.1,.12,-.42,0,.6],kneePoleL:[0,-.3,1],handR:[-.16,1.32,.38],gripR:"fist",elbowPoleR:[-.4,-1,0],handL:[.24,1,-.34],gripL:"fist",elbowPoleL:[.4,0,-1]},{id:"lunge",name:"Lunge Strike",desc:"All weight behind one punch.",py:.72,pelvis:[.1,-.25,0],torso:[.15,.15,0],head:[-.15,.1,0],footL:[.16,.09,.5,.1],footR:[-.2,.09,-.46,-.6],handL:[.05,1.3,.85],gripL:"fist",handR:[-.22,1.08,-.06],gripR:"fist",elbowPoleR:[-.5,0,-1]},{id:"aim",name:"Marksman",desc:"Shouldering an invisible rifle.",py:.93,pelvis:[0,-.35,0],torso:[.08,.25,0],head:[.12,.1,.2],footL:[.14,.09,.2,-.1],footR:[-.16,.09,-.14,-.7],handR:[-.1,1.42,.22],gripR:"fist",elbowPoleR:[-1,-.3,-.2],handL:[.04,1.36,.55],gripL:"relaxed",elbowPoleL:[.5,-1,0]},{id:"guard",name:"Guard Up",desc:"Forearms raised, braced for impact.",py:.88,torso:[.12,0,0],head:[.15,0,0],footL:[.18,.09,.14,.2],footR:[-.18,.09,-.12,-.3],handL:[.1,1.62,.34],handR:[-.1,1.55,.3],gripL:"fist",gripR:"fist",elbowPoleL:[.6,-1,.3],elbowPoleR:[-.6,-1,.3],handRotL:[0,0,-.4],handRotR:[0,0,-.4]},{id:"look",name:"Scout",desc:"Shielding the visor, scanning the horizon.",py:.94,pelvis:[0,.2,0],torso:[.05,-.25,0],head:[-.05,-.2,0],footL:[.2,.09,.12,.4],footR:[-.12,.09,-.08,-.1],handR:[-.05,1.82,.22],gripR:"open",elbowPoleR:[-1,-.3,.3],handRotR:[.3,-1.4,0],handL:[.21,1.06,.03],gripL:"fist",elbowPoleL:[1,0,-.2]},{id:"stretch",name:"Stretch",desc:"Loosening up before deployment.",py:.95,torso:[-.06,0,.12],head:[-.1,0,.1],footL:[.22,.09,0,.3],footR:[-.22,.09,0,-.3],handL:[-.02,2.08,.02],handR:[.02,2.08,-.02],gripL:"open",gripR:"open",elbowPoleL:[1,0,0],elbowPoleR:[-1,0,0]}],zy={py:1.12,pelvis:[0,0,0],torso:[.2,0,0],neck:[.45,0,0],head:[-.65,0,0],jaw:.08,footL:[.17,.05,.05,.15],footR:[-.17,.05,.05,-.15],handL:[.45,1.05,.15],handR:[-.45,1.05,.15]},so=[{id:"crouch",name:"Battle Crouch",desc:"Deep predatory stance, claws spread wide.",py:1,pelvis:[.05,-.12,.03],torso:[.42,.12,-.03],neck:[.15,-.05,0],head:[-.5,.05,.08],jaw:.26,footL:[.24,.05,-.28,.4],footR:[-.2,.05,.32,-.15],handL:[.8,1.25,.35],handR:[-.72,1.32,.48]},{id:"tall",name:"Stand Tall",desc:"Upright and proud. A warrior of rank.",py:1.14,torso:[.12,0,0],neck:[.45,0,0],head:[-.58,0,0],jaw:.02,handL:[.44,1,.12],handR:[-.44,1,.12],gripL:"relaxed",gripR:"relaxed"},{id:"roar",name:"Roar",desc:"Arms flung up, jaws wide. A challenge to all.",py:1.08,torso:[-.12,0,0],neck:[.05,0,0],head:[-.15,0,0],jaw:.55,footL:[.24,.05,.02,.35],footR:[-.24,.05,.02,-.35],handL:[.78,2.15,.12],handR:[-.78,2.15,.12],elbowPoleL:[1,-1,-.5],elbowPoleR:[-1,-1,-.5]},{id:"stalk",name:"Stalk",desc:"Creeping low toward the prey.",py:.9,pelvis:[.15,.1,0],torso:[.6,-.05,0],neck:[0,0,0],head:[-.5,.15,0],jaw:.12,footL:[.16,.05,.36,.1],footR:[-.17,.05,-.3,-.2],handL:[.32,.85,.78],handR:[-.42,.95,-.05],gripL:"spread",gripR:"relaxed"},{id:"crossed",name:"Arms Crossed",desc:"Contempt for lesser warriors.",py:1.13,torso:[.1,0,0],neck:[.4,0,0],head:[-.48,-.15,0],jaw:0,handL:[-.2,1.55,.36],handR:[.2,1.6,.4],gripL:"curl",gripR:"curl",elbowPoleL:[1,-1,.2],elbowPoleR:[-1,-1,.4]},{id:"pounce",name:"Pounce",desc:"Lunging forward, claws first.",py:.88,pelvis:[.3,0,0],torso:[.45,0,0],neck:[0,0,0],head:[-.4,0,0],jaw:.42,footL:[.26,.05,-.05,.3],footR:[-.22,.05,-.32,-.3],handL:[.3,1.25,.95],handR:[-.28,1.15,.9],elbowPoleL:[1,-.5,0],elbowPoleR:[-1,-.5,0]},{id:"kneel",name:"Kneel",desc:"One knee down, fist planted in the dirt.",py:.68,pelvis:[.1,.1,0],torso:[.35,-.1,0],neck:[.2,0,0],head:[-.6,0,0],jaw:0,footL:[.2,.05,.42,.15],footR:[-.18,.05,-.5,-.1],kneePoleR:[0,-1,.8],handR:[-.38,.14,.45],gripR:"curl",handL:[.3,.8,.55],gripL:"relaxed"},{id:"claws",name:"Claws Raised",desc:"Talons up at eye level, ready to rend.",py:1,torso:[.3,0,0],neck:[.25,0,0],head:[-.5,0,0],jaw:.35,footL:[.26,.05,.12,.35],footR:[-.24,.05,-.15,-.35],handL:[.42,1.88,.55],handR:[-.42,1.88,.55],elbowPoleL:[1,-1,0],elbowPoleR:[-1,-1,0],handRotL:[-.4,0,0],handRotR:[-.4,0,0]},{id:"howl",name:"Victory Howl",desc:"One fist high. Glory to the clan.",py:1.1,torso:[-.08,.1,.05],neck:[.05,0,0],head:[-.05,.1,0],jaw:.55,footL:[.22,.05,.05,.3],footR:[-.2,.05,-.02,-.3],handR:[-.32,2.5,.12],gripR:"curl",elbowPoleR:[-1,0,0],handL:[.48,1.05,.15],gripL:"relaxed"},{id:"charge",name:"Charge",desc:"Sprinting into battle, arms swept back.",py:1.02,pelvis:[.2,0,0],torso:[.6,0,0],neck:[0,0,0],head:[-.6,0,0],jaw:.3,footL:[.14,.38,.42,0,-.4],footR:[-.14,.05,-.45,0,.3],handL:[.45,1.25,-.5],handR:[-.45,1.25,-.5],elbowPoleL:[1,-.3,.3],elbowPoleR:[-1,-.3,.3]},{id:"guard",name:"Guard",desc:"Forearm raised to block, claw ready to strike.",py:1,pelvis:[0,.25,0],torso:[.35,-.2,0],neck:[.2,0,0],head:[-.5,-.05,0],jaw:.15,footL:[.2,.05,.25,.35],footR:[-.22,.05,-.2,-.2],handL:[.05,1.92,.55],elbowPoleL:[1,-1,.3],gripL:"curl",handRotL:[0,0,-.6],handR:[-.45,1.15,.45]},{id:"lurk",name:"Lurk",desc:"Hunched and still. Something is watching.",py:1,torso:[.7,0,0],neck:[-.1,0,0],head:[-.5,.25,.1],jaw:.05,footL:[.2,.05,0,.25],footR:[-.2,.05,-.05,-.25],handL:[.28,.78,.5],handR:[-.3,.8,.48],gripL:"relaxed",gripR:"relaxed"},{id:"taunt",name:"Taunt",desc:"Beckoning the enemy closer.",py:1.1,pelvis:[0,-.2,0],torso:[.15,.2,.05],neck:[.35,0,0],head:[-.45,.3,.2],jaw:.2,footL:[.2,.05,.1,.3],footR:[-.16,.05,-.08,-.3],handR:[-.28,1.42,.7],gripR:"relaxed",handRotR:[-1.2,0,0],elbowPoleR:[-1,-1,0],handL:[.42,1.22,.02],gripL:"curl",elbowPoleL:[1,0,-.3]},{id:"duel",name:"Duelist",desc:"Side-on stance, one claw forward.",py:1.02,pelvis:[0,.75,0],torso:[.25,-.5,0],neck:[.3,0,0],head:[-.55,-.2,0],jaw:.12,footL:[.08,.05,.38,.6],footR:[-.1,.05,-.3,.9],handL:[.25,1.55,.7],handR:[-.4,1.75,-.25],elbowPoleR:[-1,-.5,-.5]},{id:"scan",name:"Scent the Air",desc:"Head raised, tasting the wind.",py:1.12,torso:[.1,0,0],neck:[.2,.2,0],head:[-.45,.3,0],jaw:.18,handL:[.4,1.12,.3],handR:[-.46,1,.1],gripL:"relaxed",gripR:"relaxed"}];var xi=[{id:"steel",name:"Steel",hex:"#5b6066"},{id:"silver",name:"Silver",hex:"#a7adb3"},{id:"white",name:"Ivory",hex:"#d9d6cc"},{id:"olive",name:"Drab",hex:"#5e6b4e"},{id:"sage",name:"Sage",hex:"#7f8f6a"},{id:"forest",name:"Forest",hex:"#2f4a33"},{id:"red",name:"Red",hex:"#a3282a"},{id:"crimson",name:"Crimson",hex:"#6e1418"},{id:"coral",name:"Coral",hex:"#d0644f"},{id:"orange",name:"Orange",hex:"#d0741e"},{id:"gold",name:"Gold",hex:"#c79a2e"},{id:"yellow",name:"Yellow",hex:"#d8c13a"},{id:"tan",name:"Tan",hex:"#a68b62"},{id:"brown",name:"Brown",hex:"#5c4230"},{id:"teal",name:"Teal",hex:"#2d7f7a"},{id:"cyan",name:"Cyan",hex:"#3ba8c4"},{id:"blue",name:"Blue",hex:"#2c55a8"},{id:"cobalt",name:"Cobalt",hex:"#24357a"},{id:"navy",name:"Navy",hex:"#18213f"},{id:"violet",name:"Violet",hex:"#5a3a92"},{id:"orchid",name:"Orchid",hex:"#9a5aa8"},{id:"pink",name:"Rose",hex:"#c76b8e"},{id:"charcoal",name:"Charcoal",hex:"#2b2d30"},{id:"black",name:"Onyx",hex:"#141517"},{id:"gunmetal",name:"Gunmetal",hex:"#3d4249"},{id:"slate",name:"Slate",hex:"#4f5d6b"},{id:"sand",name:"Sand",hex:"#c9b48a"},{id:"khaki",name:"Khaki",hex:"#8f8660"},{id:"moss",name:"Moss",hex:"#4e5c2b"},{id:"lime",name:"Lime",hex:"#8cbf3a"},{id:"emerald",name:"Emerald",hex:"#1f8a55"},{id:"mint",name:"Mint",hex:"#7ccfae"},{id:"ice",name:"Ice",hex:"#a9d4e6"},{id:"sky",name:"Sky",hex:"#5f9ed8"},{id:"indigo",name:"Indigo",hex:"#33307a"},{id:"plum",name:"Plum",hex:"#5a2849"},{id:"magenta",name:"Magenta",hex:"#b32f86"},{id:"salmon",name:"Salmon",hex:"#e08a74"},{id:"rust",name:"Rust",hex:"#8c3d1e"},{id:"bronze",name:"Bronze",hex:"#8c6a34"},{id:"copper",name:"Copper",hex:"#b06a3b"},{id:"burgundy",name:"Burgundy",hex:"#4c1222"},{id:"bone",name:"Bone",hex:"#e8e1cf"},{id:"snow",name:"Snow",hex:"#f2f4f5"}],ro=[{id:"standard",name:"Standard",price:0,desc:"Field-issue matte coating.",metal:.35,rough:.55},{id:"polished",name:"Polished",price:800,desc:"Hand-buffed plating with a mirror sheen.",metal:.75,rough:.22},{id:"weathered",name:"Weathered",price:600,desc:"Scuffed, sun-baked plates from a long campaign.",metal:.2,rough:.85},{id:"chrome",name:"Chrome",price:3500,desc:"Ceremonial full-reflective alloy.",metal:1,rough:.08},{id:"carbon",name:"Carbon",price:2200,desc:"Woven composite shell. Light and dark.",metal:.1,rough:.4,carbon:!0},{id:"satin",name:"Satin",price:400,desc:"Soft low-gloss sheen.",metal:.45,rough:.38},{id:"gunmetal",name:"Gunmetal",price:500,desc:"Dark, oiled metal plating.",metal:.9,rough:.3,pattern:"brushed"},{id:"brushed",name:"Brushed",price:600,desc:"Fine directional machining marks.",metal:.8,rough:.32,pattern:"brushed"},{id:"ceramic",name:"Ceramic",price:700,desc:"Glossy fired ceramic tiles.",metal:0,rough:.18,pattern:"tiles"},{id:"pearl",name:"Pearl",price:900,desc:"Lustrous nacre coating.",metal:.55,rough:.12},{id:"scarred",name:"Battle-Scarred",price:1e3,desc:"Gouged and burned from a hundred fights.",metal:.4,rough:.65,pattern:"scratches"},{id:"rusted",name:"Rusted",price:1100,desc:"Left out in the rain on a dead world.",metal:.3,rough:.9,pattern:"rust"},{id:"woodland",name:"Woodland Camo",price:1200,desc:"Blotched forest pattern.",metal:.15,rough:.7,pattern:"camo"},{id:"desert",name:"Desert Camo",price:1200,desc:"Sun-faded dune pattern.",metal:.15,rough:.75,pattern:"camo2"},{id:"urban",name:"Urban Camo",price:1400,desc:"Hard-edged city blocks.",metal:.2,rough:.6,pattern:"urban"},{id:"digital",name:"Digital Camo",price:1600,desc:"Pixelated disruption pattern.",metal:.2,rough:.6,pattern:"digital"},{id:"arctic",name:"Arctic Camo",price:1600,desc:"Broken white and grey.",metal:.15,rough:.6,pattern:"arctic"},{id:"tiger",name:"Tiger Stripe",price:1800,desc:"Jungle hunter stripes.",metal:.2,rough:.6,pattern:"tiger"},{id:"hex",name:"Hex Lattice",price:2e3,desc:"Honeycomb armor weave.",metal:.6,rough:.35,pattern:"hex"},{id:"hazard",name:"Hazard",price:2200,desc:"Warning stripes. Stay back.",metal:.3,rough:.5,pattern:"hazard"},{id:"circuit",name:"Circuit",price:2600,desc:"Etched conductive traces.",metal:.7,rough:.3,pattern:"circuit"},{id:"scales",name:"Scaled",price:2800,desc:"Overlapping reptilian scales.",metal:.5,rough:.35,pattern:"scales"},{id:"damascus",name:"Damascus",price:3200,desc:"Folded-steel ripple pattern.",metal:.9,rough:.25,pattern:"damascus"},{id:"forged",name:"Forged",price:3800,desc:"Hammered, hand-forged plates.",metal:.85,rough:.35,pattern:"hammered"},{id:"obsidianf",name:"Volcanic",price:4500,desc:"Black glass veined with cracks.",metal:.6,rough:.1,pattern:"cracks"}],Vs=[{id:"none",name:"None",price:0},{id:"chevron",name:"Chevron",price:0},{id:"star",name:"Star",price:0},{id:"bolt",name:"Bolt",price:300},{id:"crosshair",name:"Crosshair",price:300},{id:"wings",name:"Wings",price:600},{id:"flame",name:"Flame",price:600},{id:"fang",name:"Fang",price:800},{id:"eye",name:"Eye",price:900},{id:"crown",name:"Crown",price:1200},{id:"spear",name:"Spearhead",price:1e3},{id:"atom",name:"Orbit",price:1500},{id:"skull",name:"Skull",price:400},{id:"swords",name:"Crossed Blades",price:500},{id:"anchor",name:"Anchor",price:400},{id:"heart",name:"Heart",price:300},{id:"moon",name:"Crescent Moon",price:400},{id:"sun",name:"Sun",price:500},{id:"paw",name:"Paw",price:600},{id:"claws",name:"Claw Marks",price:700},{id:"trident",name:"Trident",price:800},{id:"hammer",name:"Hammer",price:700},{id:"compass",name:"Compass Star",price:900},{id:"feather",name:"Feather",price:800},{id:"hourglass",name:"Hourglass",price:900},{id:"infinity",name:"Infinity",price:1e3},{id:"shuriken",name:"Shuriken",price:1e3},{id:"snowflake",name:"Snowflake",price:1100},{id:"leaf",name:"Leaf",price:600},{id:"gem",name:"Gem",price:1200},{id:"arrows",name:"Arrows",price:1200},{id:"tower",name:"Tower",price:1400}],Cr=[{id:"none",name:"None",price:0},{id:"circle",name:"Circle",price:0},{id:"shield",name:"Shield",price:0},{id:"hex",name:"Hexagon",price:250},{id:"diamond",name:"Diamond",price:250},{id:"square",name:"Square",price:200},{id:"burst",name:"Burst",price:700},{id:"ring",name:"Ring",price:500},{id:"octagon",name:"Octagon",price:250},{id:"triangle",name:"Triangle",price:250},{id:"invtri",name:"Inverted Triangle",price:250},{id:"pentagon",name:"Pentagon",price:300},{id:"star4",name:"Four Point Star",price:400},{id:"star6",name:"Six Point Star",price:400},{id:"cross",name:"Cross",price:400},{id:"rsquare",name:"Rounded Square",price:300},{id:"oval",name:"Oval",price:300},{id:"dring",name:"Double Ring",price:600},{id:"banner",name:"Banner",price:600},{id:"chevbg",name:"Chevron",price:500},{id:"gear",name:"Gear",price:800},{id:"heater",name:"Heater Shield",price:500},{id:"kite",name:"Kite",price:500},{id:"wreath",name:"Wreath",price:1e3},{id:"flag",name:"Flag",price:700},{id:"split",name:"Split Circle",price:600},{id:"crescent",name:"Crescent",price:600},{id:"badge",name:"Badge",price:900}],ao=[{id:"none",name:"None",price:0,desc:"No armor effect."},{id:"embers",name:"Embers",price:2500,desc:"Smoldering sparks drift up from the armor."},{id:"static",name:"Static",price:3e3,desc:"Arcing electrical discharge crawls over the suit."},{id:"rings",name:"Orbitals",price:3500,desc:"Rings of hard light orbit the wearer."},{id:"motes",name:"Fireflies",price:4e3,desc:"Drifting points of light circle in the air."},{id:"aura",name:"Aura",price:6e3,desc:"A pulsing column of energy. For legends only."},{id:"frost",name:"Frostfall",price:2e3,desc:"Snow drifts down around you.",fx:["fall","#cfefff",80,.06,.25]},{id:"inferno",name:"Inferno",price:4500,desc:"A roaring column of flame.",fx:["rise","#ff5a1a",140,.09,.45]},{id:"toxic",name:"Toxic Fumes",price:2500,desc:"Slow green vapor seeps out.",fx:["rise","#7dff5a",60,.14,.12]},{id:"bloodmoon",name:"Blood Moon",price:3e3,desc:"Crimson motes orbit slowly.",fx:["orbit","#ff2d3c",70,.07,.3]},{id:"helix",name:"Helix",price:3500,desc:"A double spiral of light.",fx:["helix","#4fe0ff",90,.06,.6]},{id:"shockwave",name:"Shockwave",price:3e3,desc:"Pulses ripple out across the floor.",fx:["pulse","#66e0ff",3,0,.5]},{id:"voidswarm",name:"Void Swarm",price:4e3,desc:"A restless cloud of dark sparks.",fx:["swarm","#a35bff",90,.06,.8]},{id:"cyclone",name:"Cyclone",price:4e3,desc:"A spinning funnel of wind-blown sparks.",fx:["vortex","#bfe9ff",120,.05,1.2]},{id:"starlight",name:"Starlight",price:2200,desc:"Gentle white stars hang in the air.",fx:["orbit","#ffffff",60,.05,.15]},{id:"lightning",name:"Lightning Cage",price:3800,desc:"Crackling blue energy.",fx:["flicker","#5fb8ff",110,.06,0]},{id:"sunring",name:"Sun Crown",price:5e3,desc:"A ring of light above the head.",fx:["crown","#ffd76a",60,.07,.7]},{id:"spectral",name:"Spectral",price:4200,desc:"A ghostly green column.",fx:["aura","#7dffb2",40,.05,.3]},{id:"glitch",name:"Glitch",price:3300,desc:"Corrupted magenta pixels.",fx:["flicker","#ff3ad0",90,.07,0]},{id:"pollen",name:"Pollen",price:1800,desc:"Golden specks drift lazily.",fx:["swarm","#ffe066",70,.04,.25]},{id:"ashstorm",name:"Ash Storm",price:2800,desc:"Grey ash whirls about.",fx:["vortex","#9a9a9a",110,.06,.8]},{id:"plasma",name:"Plasma Orbit",price:3600,desc:"Violet bolts circle fast.",fx:["orbit","#b97aff",50,.08,1.4]},{id:"bubbles",name:"Bubbles",price:1500,desc:"Rising bubbles. Inexplicable.",fx:["rise","#9fe8ff",40,.12,.2]},{id:"confetti",name:"Confetti",price:2600,desc:"A celebration that never ends.",fx:["fall","rainbow",120,.06,.35]},{id:"emberhelix",name:"Firewheel",price:4800,desc:"Spiraling embers.",fx:["helix","#ff8a2a",110,.07,.9]},{id:"goldcrown",name:"Halo of Sparks",price:5500,desc:"Gold sparks orbit above the head.",fx:["crown","#fff1a8",100,.05,1.5]}],rn={helmet:[{id:"vanguard",name:"Vanguard",price:0,desc:"Standard-issue assault helmet with a wide panoramic visor."},{id:"rook",name:"Rook",price:750,desc:"Angular command helmet with a narrow slit visor and comms spine."},{id:"nomad",name:"Nomad",price:1500,desc:"Long-range scout helm with twin optical lenses and a raised crest."},{id:"kestrel",name:"Kestrel",price:1200,desc:"Aerodynamic jump-trooper helmet with swept-back fins."},{id:"bulwark",name:"Bulwark",price:2e3,desc:"Heavy breacher helmet. Triple-layer ceramic plating and rebreather jaw."},{id:"harrier",name:"Harrier",price:3e3,desc:"Aggressive vanguard helm with a blade crest and heavy brow."}],visor:[{id:"gold",name:"Gold",price:0,hex:"#e0a43a",desc:"Polarized gold reflective coating."},{id:"silver",name:"Silver",price:300,hex:"#c8d2da",desc:"High-albedo mirror visor."},{id:"cyan",name:"Cyan",price:400,hex:"#35c2e0",desc:"Low-light enhancement tint."},{id:"emerald",name:"Emerald",price:400,hex:"#2fb36b",desc:"Jungle-pattern spectral filter."},{id:"crimson",name:"Crimson",price:600,hex:"#d03a32",desc:"Thermal-tuned red visor."},{id:"amethyst",name:"Amethyst",price:800,hex:"#9a5ae0",desc:"Experimental violet layering."},{id:"obsidian",name:"Obsidian",price:800,hex:"#20242a",desc:"Blackout visor. Gives nothing away."},{id:"prismatic",name:"Prismatic",price:2500,hex:"#ff7ad9",desc:"Iridescent shifting coating.",prismatic:!0},...[["amber","Amber","#ff9d1a"],["sunset","Sunset","#ff6a3d"],["rose","Rose","#ff7aa8"],["magenta","Magenta","#e03ad0"],["indigo","Indigo","#5a4dff"],["azure","Azure","#3a8dff"],["teal","Teal","#20c2b0"],["lime","Lime","#a6ff3a"],["mint","Mint","#7affc8"],["ice","Ice","#cdf4ff"],["pearl","Pearl","#f0e8f8"],["bronze","Bronze","#b07a3a"],["copper","Copper","#d0703a"],["ruby","Ruby","#b0102a"],["sapphire","Sapphire","#1a3ab0"],["jade","Jade","#1a8a5a"],["smoke","Smoke","#5a5f66"],["midnight","Midnight","#141a3a"],["citrine","Citrine","#ffd23a"]].map(([n,e,t],i)=>({id:n,name:e,hex:t,price:300+i*60,desc:`${e}-tinted reflective coating.`})),{id:"aurora",name:"Aurora",price:4e3,hex:"#3affc8",desc:"Slow-shifting polar lights.",prismatic:!0}],chest:[{id:"standard",name:"Standard",price:0,desc:"Standard torso plating with integrated collar."},{id:"assault",name:"Assault Rig",price:600,desc:"Front-mounted utility pouches for extended deployments."},{id:"vest",name:"Plated Vest",price:900,desc:"Overlapping ablative slats across the chest."},{id:"breacher",name:"Breacher",price:1200,desc:"Diagonal munitions bandolier with charge canisters."},{id:"comms",name:"Commlink",price:1500,desc:"Back-mounted long-range transmitter with whip antenna."},{id:"heavy",name:"Juggernaut",price:2e3,desc:"Reinforced layered cuirass with raised gorget."}],shoulderL:"shoulder",shoulderR:"shoulder",shoulder:[{id:"standard",name:"Standard",price:0,desc:"Curved deflector pauldron."},{id:"layered",name:"Layered",price:500,desc:"Three overlapping articulated plates."},{id:"blade",name:"Blade",price:900,desc:"Angular pauldron with a raised deflector fin."},{id:"bruiser",name:"Bruiser",price:1500,desc:"Oversized impact block for close-quarters work."},{id:"guardian",name:"Guardian",price:1800,desc:"Ringed collar guard with rivetted strap."}],wrist:[{id:"standard",name:"Standard",price:0,desc:"Reinforced forearm guard."},{id:"tactical",name:"Tactical Pad",price:400,desc:"Wrist-mounted holographic data pad."},{id:"cuffed",name:"Cuffed",price:700,desc:"Heavy flared gauntlet cuffs."},{id:"blade",name:"Wrist Blade",price:1600,desc:"Retractable forearm blade, deployed."}],utility:[{id:"pouch",name:"Pouch",price:0,desc:"Basic thigh pouch."},{id:"holster",name:"Holster",price:500,desc:"Sidearm holster on the right thigh."},{id:"knife",name:"Combat Knife",price:700,desc:"Sheathed fighting knife."},{id:"canister",name:"Canisters",price:900,desc:"Pair of coolant canisters."},{id:"medkit",name:"Field Medic",price:1100,desc:"Biofoam medical kit with marking."}],knees:[{id:"standard",name:"Standard",price:0,desc:"Basic knee caps."},{id:"guard",name:"Guard",price:500,desc:"Extended knee guards."},{id:"greaves",name:"Greaves",price:1200,desc:"Full-length shin greaves."},{id:"armored",name:"Armored",price:1800,desc:"Heavy layered leg armor."}]};rn.helmet.push(...Wi.helmet);rn.chest.push(...Wi.chest);rn.shoulder.push(...Wi.shoulder);rn.wrist.push(...Wi.wrist);rn.utility.push(...Wi.utility);rn.knees.push(...Wi.knees);var ud=n=>n.map(({id:e,name:t,desc:i})=>({id:e,name:t,desc:i,price:0})),Mn={helmet:[{id:"stalker",name:"Stalker",price:0,desc:"Close-fitting hunter helm with a low swept crest."},{id:"prowler",name:"Prowler",price:900,desc:"Ridged night-raid helm with side fins."},{id:"crested",name:"Crested",price:1500,desc:"Tall ceremonial crest. Marks a veteran of many hunts."},{id:"tempest",name:"Tempest",price:2200,desc:"Twin-horned storm helm with glowing brow channels."},{id:"warlord",name:"Warlord",price:3500,desc:"Towering crown-crest helm worn by fleet commanders."}],harness:[{id:"skirmish",name:"Skirmish",price:0,desc:"Light combat harness."},{id:"raider",name:"Raider",price:800,desc:"Ridged harness with a forward energy channel."},{id:"champion",name:"Champion",price:1600,desc:"Layered plates with a radiant core."},{id:"overseer",name:"Overseer",price:2400,desc:"High-collared command harness with spinal fins."}],shoulder:[{id:"swept",name:"Swept",price:0,desc:"Curved deflector plates."},{id:"flared",name:"Flared",price:700,desc:"Wide upturned pauldrons."},{id:"spined",name:"Spined",price:1200,desc:"Plates fitted with rear-facing spines."},{id:"crescent",name:"Crescent",price:1800,desc:"Sweeping crescent guards with energy seams."}],wrist:[{id:"banded",name:"Banded",price:0,desc:"Segmented forearm bands."},{id:"spurred",name:"Spurred",price:600,desc:"Gauntlets with a rear spur."},{id:"gilded",name:"Glowing",price:1400,desc:"Gauntlets laced with energy filament."}],legs:[{id:"strider",name:"Strider",price:0,desc:"Light thigh and shin plates."},{id:"raptor",name:"Raptor",price:900,desc:"Ridged plates with hooked knee guards."},{id:"bladed",name:"Bladed",price:1700,desc:"Heavy greaves with forward blades."}],energy:[{id:"sky",name:"Azure",price:0,hex:"#4fc8ff",desc:"Standard energy coupling."},{id:"violet",name:"Violet",price:600,hex:"#a35bff",desc:"Sanctified violet plasma."},{id:"venom",name:"Venom",price:600,hex:"#7dff5a",desc:"Unstable green discharge."},{id:"ember",name:"Ember",price:900,hex:"#ff8a2a",desc:"Molten orange core."},{id:"solar",name:"Solar",price:1200,hex:"#ffe066",desc:"Blinding golden radiance."},{id:"blood",name:"Bloodfire",price:1500,hex:"#ff2d3c",desc:"Reserved for those who never retreat."},...[["frost","Frost","#c8f4ff"],["abyss","Abyssal","#2a3aff"],["rose","Rose","#ff6ab0"],["teal","Teal","#2affd0"],["amber","Amber","#ffb02a"],["lilac","Lilac","#d2a6ff"],["toxic","Toxic","#c8ff2a"],["white","White Star","#ffffff"],["magenta","Magenta","#ff2ad8"],["cyan","Cyan","#2ae8ff"],["scarlet","Scarlet","#ff4a2a"],["jade","Jade","#2aff8a"],["indigo","Indigo","#6a4aff"],["gold","Gold","#ffd700"],["coral","Coral","#ff7f6a"],["ice","Glacier","#9ad8ff"],["plasma","Plasma","#8a2aff"],["sun","Sunflare","#fff06a"],["ember","Dying Ember","#c84a1a"],["spirit","Spirit","#aaffee"]].map(([n,e,t],i)=>({id:"e_"+n,name:e,hex:t,price:500+i*100,desc:`${e} energy coupling.`}))],skin:[{id:"slate",name:"Slate",price:0,hex:"#4b4a46",desc:"Common hide tone."},{id:"umber",name:"Umber",price:0,hex:"#5a4636",desc:"Warm dark hide."},{id:"ash",name:"Ash",price:300,hex:"#77756d",desc:"Pale grey hide."},{id:"moss",name:"Moss",price:400,hex:"#4b5a3c",desc:"Swamp-world clans."},{id:"ochre",name:"Ochre",price:500,hex:"#8a6a3a",desc:"Desert-world clans."},{id:"abyss",name:"Abyss",price:800,hex:"#26303a",desc:"Deep-world clans. Rare."},...[["crimson","Crimson","#6a2a26"],["jungle","Jungle","#2f4a2a"],["sand","Sandscale","#a6946a"],["ivory","Ivory","#c8c2b0"],["charcoal","Charcoal","#25262a"],["rust","Rust","#7a4026"],["teal","Teal","#2f5a5a"],["violet","Violet","#4a3a5a"],["albino","Albino","#e6e0d6"],["copper","Copper","#8a5a3a"],["indigo","Indigo","#2e3058"],["emerald","Emerald","#2a6a4a"],["bone","Bone","#b0a890"],["ember","Ember","#8a3a1a"],["frost","Frost","#8aa6b6"],["golden","Golden","#a68a3a"],["venom","Venom","#4a6a1a"],["blood","Bloodscale","#4a1418"],["dusk","Dusk","#5a4a6a"],["obsidian","Obsidian","#121418"]].map(([n,e,t],i)=>({id:"s_"+n,name:e,hex:t,price:300+i*80,desc:`${e} hide.`}))]};Mn.helmet.push(...Hs.helmet);Mn.harness.push(...Hs.harness);Mn.shoulder.push(...Hs.shoulder);Mn.wrist.push(...Hs.wrist);Mn.legs.push(...Hs.legs);var Xt={spartan:{label:"SPARTAN",slots:[{key:"pose",label:"POSE",items:ud(io),focus:"full"},{key:"helmet",label:"HELMET",items:rn.helmet,focus:"head"},{key:"visor",label:"VISOR",items:rn.visor,focus:"head",type:"swatchItems"},{key:"chest",label:"CHEST",items:rn.chest,focus:"chest"},{key:"shoulderL",label:"LEFT SHOULDER",items:rn.shoulder,focus:"shoulderL",own:"shoulder"},{key:"shoulderR",label:"RIGHT SHOULDER",items:rn.shoulder,focus:"shoulderR",own:"shoulder"},{key:"wrist",label:"WRIST",items:rn.wrist,focus:"arms"},{key:"utility",label:"UTILITY",items:rn.utility,focus:"legs"},{key:"knees",label:"KNEES",items:rn.knees,focus:"legs"},{key:"finish",label:"ARMOR FINISH",items:ro,focus:"full"},{key:"effect",label:"ARMOR EFFECT",items:ao,focus:"full"},{key:"primary",label:"PRIMARY COLOR",type:"color",focus:"full"},{key:"secondary",label:"SECONDARY COLOR",type:"color",focus:"full"},{key:"emblem",label:"EMBLEM",type:"emblem",focus:"chest"}],defaults:{pose:"combat",helmet:"vanguard",visor:"gold",chest:"standard",shoulderL:"standard",shoulderR:"standard",wrist:"standard",utility:"pouch",knees:"standard",finish:"standard",effect:"none",primary:"olive",secondary:"olive",emblemFg:"chevron",emblemBg:"shield",emblemFgColor:"white",emblemBgColor:"charcoal"}},elite:{label:"ELITE",slots:[{key:"pose",label:"POSE",items:ud(so),focus:"full"},{key:"helmet",label:"HELMET",items:Mn.helmet,focus:"head"},{key:"harness",label:"HARNESS",items:Mn.harness,focus:"chest"},{key:"shoulder",label:"SHOULDERS",items:Mn.shoulder,focus:"chest"},{key:"wrist",label:"GAUNTLETS",items:Mn.wrist,focus:"arms"},{key:"legs",label:"GREAVES",items:Mn.legs,focus:"legs"},{key:"energy",label:"ENERGY",items:Mn.energy,focus:"full",type:"swatchItems"},{key:"skin",label:"HIDE",items:Mn.skin,focus:"head",type:"swatchItems"},{key:"finish",label:"ARMOR FINISH",items:ro,focus:"full"},{key:"effect",label:"ARMOR EFFECT",items:ao,focus:"full"},{key:"primary",label:"PRIMARY COLOR",type:"color",focus:"full"},{key:"secondary",label:"SECONDARY COLOR",type:"color",focus:"full"},{key:"emblem",label:"EMBLEM",type:"emblem",focus:"chest"}],defaults:{pose:"crouch",helmet:"stalker",harness:"skirmish",shoulder:"swept",wrist:"banded",legs:"strider",energy:"sky",skin:"slate",finish:"standard",effect:"none",primary:"cobalt",secondary:"silver",emblemFg:"fang",emblemBg:"none",emblemFgColor:"cyan",emblemBgColor:"black"}}};function oo(n,e){return e.key==="finish"||e.key==="effect"?e.key:`${n}.${e.own||e.key}`}function qt(n,e){return n.find(t=>t.id===e)||n[0]}function vi(n){return(xi.find(e=>e.id===n)||xi[0]).hex}var Rr=[{name:"RECRUIT",at:0},{name:"PRIVATE",at:1e3},{name:"CORPORAL",at:2500},{name:"SERGEANT",at:5e3},{name:"STAFF SERGEANT",at:8e3},{name:"WARRANT OFFICER",at:12e3},{name:"LIEUTENANT",at:17e3},{name:"CAPTAIN",at:24e3},{name:"MAJOR",at:32e3},{name:"COMMANDER",at:42e3},{name:"COLONEL",at:55e3},{name:"BRIGADIER",at:7e4},{name:"GENERAL",at:9e4}];function yc(n){let e=0;Rr.forEach((i,s)=>{n>=i.at&&(e=s)});let t=Rr[e+1];return{idx:e,rank:Rr[e],next:t,progress:t?(n-Rr[e].at)/(t.at-Rr[e].at):1}}function gt(n,e){n.beginPath(),e.forEach(([t,i],s)=>s?n.lineTo(t,i):n.moveTo(t,i)),n.closePath()}function fd(n,e,t,i){let s=[];for(let r=0;r<e;r++){let a=i+r*Math.PI*2/e;s.push([64+Math.cos(a)*t,64+Math.sin(a)*t])}gt(n,s)}function gd(n,e,t,i,s,r){n.beginPath(),n.moveTo(e+r,t),n.arcTo(e+i,t,e+i,t+s,r),n.arcTo(e+i,t+s,e,t+s,r),n.arcTo(e,t+s,e,t,r),n.arcTo(e,t,e+i,t,r),n.closePath()}function Gs(n,e){n.globalCompositeOperation="destination-out",e(),n.globalCompositeOperation="source-over"}function Xi(n,e,t,i,s,r){let a=[];for(let o=0;o<r*2;o++){let l=o%2?s:i,c=-Math.PI/2+o*Math.PI/r;a.push([e+Math.cos(c)*l,t+Math.sin(c)*l])}gt(n,a)}var pd={none(){},circle(n){n.beginPath(),n.arc(64,64,58,0,Math.PI*2),n.fill()},shield(n){n.beginPath(),n.moveTo(14,12),n.lineTo(114,12),n.lineTo(114,60),n.quadraticCurveTo(110,100,64,122),n.quadraticCurveTo(18,100,14,60),n.closePath(),n.fill()},hex(n){let e=[];for(let t=0;t<6;t++){let i=Math.PI/6+t*Math.PI/3;e.push([64+Math.cos(i)*60,64+Math.sin(i)*60])}gt(n,e),n.fill()},diamond(n){gt(n,[[64,4],[124,64],[64,124],[4,64]]),n.fill()},square(n){n.fillRect(10,10,108,108)},burst(n){Xi(n,64,64,62,40,12),n.fill()},ring(n){n.beginPath(),n.arc(64,64,58,0,Math.PI*2),n.arc(64,64,44,0,Math.PI*2,!0),n.fill()},octagon(n){fd(n,8,60,Math.PI/8),n.fill()},triangle(n){gt(n,[[64,6],[122,112],[6,112]]),n.fill()},invtri(n){gt(n,[[6,16],[122,16],[64,122]]),n.fill()},pentagon(n){fd(n,5,60,-Math.PI/2),n.fill()},star4(n){Xi(n,64,64,62,22,4),n.fill()},star6(n){Xi(n,64,64,62,36,6),n.fill()},cross(n){n.fillRect(44,6,40,116),n.fillRect(6,44,116,40)},rsquare(n){gd(n,10,10,108,108,24),n.fill()},oval(n){n.beginPath(),n.ellipse(64,64,44,60,0,0,Math.PI*2),n.fill()},dring(n){n.beginPath(),n.arc(64,64,60,0,7),n.arc(64,64,50,0,7,!0),n.fill(),n.beginPath(),n.arc(64,64,44,0,7),n.arc(64,64,36,0,7,!0),n.fill()},banner(n){gt(n,[[16,6],[112,6],[112,122],[64,96],[16,122]]),n.fill()},chevbg(n){gt(n,[[6,10],[64,50],[122,10],[122,78],[64,120],[6,78]]),n.fill()},gear(n){n.beginPath();for(let e=0;e<24;e++){let t=e/24*Math.PI*2,i=e%2?50:62;n.lineTo(64+Math.cos(t)*i,64+Math.sin(t)*i)}n.closePath(),n.fill()},heater(n){n.beginPath(),n.moveTo(10,8),n.lineTo(118,8),n.lineTo(118,50),n.bezierCurveTo(118,90,90,110,64,124),n.bezierCurveTo(38,110,10,90,10,50),n.closePath(),n.fill()},kite(n){gt(n,[[64,4],[116,40],[64,124],[12,40]]),n.fill()},wreath(n){for(let e=0;e<18;e++){let t=e/18*Math.PI*2;n.save(),n.translate(64+Math.cos(t)*50,64+Math.sin(t)*50),n.rotate(t+.8),n.beginPath(),n.ellipse(0,0,14,6,0,0,7),n.fill(),n.restore()}},flag(n){n.beginPath(),n.moveTo(8,14),n.quadraticCurveTo(64,-6,120,14),n.lineTo(120,104),n.quadraticCurveTo(64,84,8,104),n.closePath(),n.fill()},split(n){n.beginPath(),n.arc(64,64,58,Math.PI/2,Math.PI*1.5),n.fill(),n.globalAlpha=.55,n.beginPath(),n.arc(64,64,58,-Math.PI/2,Math.PI/2),n.fill(),n.globalAlpha=1},crescent(n){n.beginPath(),n.arc(64,64,60,0,7),n.arc(84,52,50,0,7,!0),n.fill("evenodd")},badge(n){n.beginPath();for(let e=0;e<16;e++){let t=e/16*Math.PI*2;n.arc(64+Math.cos(t)*50,64+Math.sin(t)*50,12,0,7)}n.fill(),n.beginPath(),n.arc(64,64,52,0,7),n.fill()}},md={none(){},chevron(n){gt(n,[[24,40],[64,66],[104,40],[104,60],[64,86],[24,60]]),n.fill(),gt(n,[[34,76],[64,95],[94,76],[94,88],[64,107],[34,88]]),n.fill()},star(n){Xi(n,64,66,46,19,5),n.fill()},bolt(n){gt(n,[[72,14],[34,70],[60,70],[50,114],[94,52],[68,52],[80,14]]),n.fill()},crosshair(n){n.lineWidth=9,n.beginPath(),n.arc(64,64,34,0,Math.PI*2),n.stroke(),n.fillRect(59,14,10,32),n.fillRect(59,82,10,32),n.fillRect(14,59,32,10),n.fillRect(82,59,32,10),n.beginPath(),n.arc(64,64,6,0,Math.PI*2),n.fill()},wings(n){for(let e of[-1,1])n.save(),n.translate(64,60),n.scale(e,1),gt(n,[[6,0],[56,-26],[50,-12],[60,-10],[46,4],[52,8],[34,16],[8,14]]),n.fill(),n.restore();n.beginPath(),n.arc(64,66,10,0,Math.PI*2),n.fill()},flame(n){n.beginPath(),n.moveTo(64,10),n.bezierCurveTo(86,40,100,58,94,84),n.bezierCurveTo(90,106,76,116,64,116),n.bezierCurveTo(46,116,32,102,34,82),n.bezierCurveTo(36,66,48,60,50,44),n.bezierCurveTo(58,54,60,62,60,70),n.bezierCurveTo(70,56,70,32,64,10),n.fill()},fang(n){gt(n,[[20,28],[108,28],[100,44],[84,44],[72,112],[64,58],[56,112],[44,44],[28,44]]),n.fill()},eye(n){n.beginPath(),n.moveTo(10,64),n.quadraticCurveTo(64,10,118,64),n.quadraticCurveTo(64,118,10,64),n.closePath(),n.fill(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(64,64,22,0,Math.PI*2),n.fill(),n.globalCompositeOperation="source-over",n.beginPath(),n.arc(64,64,11,0,Math.PI*2),n.fill()},crown(n){gt(n,[[16,96],[16,40],[40,64],[64,26],[88,64],[112,40],[112,96]]),n.fill(),n.fillRect(16,102,96,12)},spear(n){gt(n,[[64,8],[92,64],[72,58],[72,120],[56,120],[56,58],[36,64]]),n.fill()},atom(n){n.lineWidth=7;for(let e=0;e<3;e++)n.save(),n.translate(64,64),n.rotate(e*Math.PI/3),n.beginPath(),n.ellipse(0,0,52,18,0,0,Math.PI*2),n.stroke(),n.restore();n.beginPath(),n.arc(64,64,10,0,Math.PI*2),n.fill()},skull(n){n.beginPath(),n.arc(64,54,40,Math.PI,0),n.lineTo(104,74),n.quadraticCurveTo(100,88,86,90),n.lineTo(86,110),n.lineTo(42,110),n.lineTo(42,90),n.quadraticCurveTo(28,88,24,74),n.closePath(),n.fill(),Gs(n,()=>{n.beginPath(),n.ellipse(48,64,12,14,0,0,7),n.ellipse(80,64,12,14,0,0,7),n.fill(),gt(n,[[64,76],[70,88],[58,88]]),n.fill();for(let e=0;e<4;e++)n.fillRect(48+e*10,96,3,14)})},swords(n){for(let e of[1,-1])n.save(),n.translate(64,64),n.rotate(e*Math.PI/4),gt(n,[[-5,-56],[0,-64],[5,-56],[5,26],[-5,26]]),n.fill(),n.fillRect(-18,26,36,7),n.fillRect(-4,33,8,22),n.restore()},anchor(n){n.lineWidth=10,n.beginPath(),n.arc(64,22,10,0,7),n.stroke(),n.fillRect(59,30,10,80),n.fillRect(36,44,56,9),n.beginPath(),n.arc(64,72,42,.2,Math.PI-.2),n.stroke(),gt(n,[[20,74],[14,60],[30,64]]),n.fill(),gt(n,[[108,74],[114,60],[98,64]]),n.fill()},heart(n){n.beginPath(),n.moveTo(64,112),n.bezierCurveTo(10,72,14,20,64,40),n.bezierCurveTo(114,20,118,72,64,112),n.fill()},moon(n){n.beginPath(),n.arc(60,64,50,0,7),n.fill(),Gs(n,()=>{n.beginPath(),n.arc(84,52,42,0,7),n.fill()})},sun(n){n.beginPath(),n.arc(64,64,26,0,7),n.fill();for(let e=0;e<12;e++)n.save(),n.translate(64,64),n.rotate(e*Math.PI/6),gt(n,[[-6,-34],[0,-58],[6,-34]]),n.fill(),n.restore()},paw(n){n.beginPath(),n.ellipse(64,82,28,24,0,0,7),n.fill();for(let[e,t]of[[30,50],[50,32],[78,32],[98,50]])n.beginPath(),n.ellipse(e,t,11,14,0,0,7),n.fill()},claws(n){for(let e=0;e<3;e++)n.save(),n.translate(36+e*28,64),n.rotate(.3),gt(n,[[0,-56],[8,-20],[6,40],[0,58],[-6,40],[-8,-20]]),n.fill(),n.restore()},trident(n){n.fillRect(59,40,10,84),gt(n,[[64,4],[72,30],[56,30]]),n.fill(),n.lineWidth=9,n.beginPath(),n.moveTo(28,14),n.quadraticCurveTo(28,52,64,52),n.quadraticCurveTo(100,52,100,14),n.stroke()},hammer(n){gd(n,26,14,76,34,6),n.fill(),n.fillRect(57,46,14,76)},compass(n){Xi(n,64,64,62,14,4),n.fill(),n.save(),n.translate(64,64),n.rotate(Math.PI/4),n.translate(-64,-64),Xi(n,64,64,40,10,4),n.fill(),n.restore()},feather(n){n.beginPath(),n.moveTo(96,8),n.bezierCurveTo(40,20,20,70,34,104),n.lineTo(20,122),n.lineTo(40,108),n.bezierCurveTo(80,100,110,50,96,8),n.fill()},hourglass(n){n.fillRect(24,8,80,10),n.fillRect(24,110,80,10),gt(n,[[32,18],[96,18],[70,64],[96,110],[32,110],[58,64]]),n.fill()},infinity(n){n.lineWidth=14,n.beginPath(),n.moveTo(64,64),n.bezierCurveTo(84,30,120,40,120,64),n.bezierCurveTo(120,88,84,98,64,64),n.bezierCurveTo(44,30,8,40,8,64),n.bezierCurveTo(8,88,44,98,64,64),n.stroke()},shuriken(n){Xi(n,64,64,60,16,4),n.fill(),Gs(n,()=>{n.beginPath(),n.arc(64,64,9,0,7),n.fill()})},snowflake(n){n.lineWidth=8;for(let e=0;e<6;e++)n.save(),n.translate(64,64),n.rotate(e*Math.PI/3),n.beginPath(),n.moveTo(0,0),n.lineTo(0,-56),n.moveTo(0,-34),n.lineTo(-14,-48),n.moveTo(0,-34),n.lineTo(14,-48),n.stroke(),n.restore()},leaf(n){n.beginPath(),n.moveTo(64,6),n.bezierCurveTo(120,40,110,100,64,118),n.bezierCurveTo(18,100,8,40,64,6),n.fill(),Gs(n,()=>n.fillRect(62,20,4,96))},gem(n){gt(n,[[30,20],[98,20],[120,50],[64,120],[8,50]]),n.fill(),Gs(n,()=>{n.lineWidth=4,n.beginPath(),n.moveTo(8,50),n.lineTo(120,50),n.moveTo(44,50),n.lineTo(64,118),n.lineTo(84,50),n.stroke()})},arrows(n){for(let e of[1,-1])n.save(),n.translate(64,64),n.rotate(e*.5),n.fillRect(-4,-40,8,96),gt(n,[[0,-62],[14,-36],[-14,-36]]),n.fill(),n.restore()},tower(n){n.fillRect(34,40,60,80);for(let e=0;e<4;e++)n.fillRect(30+e*19,18,12,24);n.fillRect(30,34,68,10),Gs(n,()=>{n.beginPath(),n.arc(64,120,14,Math.PI,0),n.fill(),n.fillRect(56,60,16,22)})}};function Hy(n,{fg:e,bg:t,fgColor:i,bgColor:s},r=0,a=0,o=1){n.save(),n.translate(r,a),n.scale(o,o),n.fillStyle=s,n.strokeStyle=s,(pd[t]||pd.none)(n),n.fillStyle=i,n.strokeStyle=i;let l=document.createElement("canvas");l.width=l.height=128;let c=l.getContext("2d");c.fillStyle=i,c.strokeStyle=i;let h=t==="none"?1:.72;c.translate(64,64),c.scale(h,h),c.translate(-64,-64),(md[e]||md.none)(c),n.drawImage(l,0,0),n.restore()}function lo(n,e=128){let t=document.createElement("canvas");return t.width=t.height=e,Hy(t.getContext("2d"),n,0,0,e/128),t}var co={low:{ratio:1,aa:!1,fps:30},balanced:{ratio:1.5,aa:!0,fps:60},high:{ratio:2,aa:!0,fps:60}},ho={spartan:{full:[.98,5.1,1.15],head:[1.73,1.9,1.78],chest:[1.4,2.6,1.52],shoulderL:[1.5,2.3,1.62],shoulderR:[1.5,2.3,1.62],arms:[1.15,2.9,1.3],legs:[.55,3.2,.8]},elite:{full:[1.05,6,1.3],head:[1.72,3,1.85],chest:[1.45,3.3,1.65],arms:[1.3,3.8,1.45],legs:[.55,3.8,.85]}},_d={shoulderL:.7,shoulderR:-.7,arms:.35},uo=class{constructor(e,t="balanced"){this.canvas=e,this.q=co[t]||co.balanced,this.renderer=new ur({canvas:e,antialias:this.q.aa,alpha:!0,powerPreference:"high-performance",preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.ratio)),this.renderer.outputColorSpace=xt,this.renderer.toneMapping=Ql,this.renderer.toneMappingExposure=1.05,this.renderer.setClearColor(0,0),this.scene=new ws;let i=new Ss(this.renderer);this.scene.environment=i.fromScene(new Za,.04).texture,i.dispose(),this.camera=new Gt(30,1,.05,60),this.lookAt=new I(0,1,0),this.camTarget={look:1,dist:4,h:1.2},this.camCur={look:1,dist:4,h:1.2},this.panX=0,this.lights(),this.platform(),this.M=V0(),this.turn=new _n,this.scene.add(this.turn),this.yaw=.35,this.yawVel=0,this.yawTarget=null,this.zoom=1,this.effect=null,this.clock=new Ga,this.paused=!1,this.lastFrame=0,this.resize(),window.addEventListener("resize",()=>this.resize()),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}lights(){let e=this.scene;e.add(new Ha(10471679,1709072,.55));let t=new Is(16773596,2.2);t.position.set(2.5,4,3.5),e.add(t);let i=new Is(5822719,2.6);i.position.set(-3,2.5,-3.5),e.add(i);let s=new Is(9417983,1.2);s.position.set(3.5,1.5,-2.5),e.add(s);let r=new Ps(3127551,3,4,2);r.position.set(0,.25,.9),e.add(r)}platform(){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),i=t.createRadialGradient(256,256,10,256,256,256);i.addColorStop(0,"rgba(60,200,255,0.30)"),i.addColorStop(.55,"rgba(30,120,170,0.12)"),i.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=i,t.fillRect(0,0,512,512),t.strokeStyle="rgba(120,225,255,0.55)",t.lineWidth=3;for(let u of[235,200])t.beginPath(),t.arc(256,256,u,0,Math.PI*2),t.stroke();t.lineWidth=6,t.strokeStyle="rgba(120,225,255,0.8)";for(let u=0;u<24;u++){let f=u/24*Math.PI*2;t.beginPath(),t.arc(256,256,218,f,f+.12),t.stroke()}t.strokeStyle="rgba(120,225,255,0.12)",t.lineWidth=1.5;for(let u=-6;u<=6;u++)for(let f=-6;f<=6;f++){let g=256+f*34+(u%2?17:0),y=256+u*30;if(!(Math.hypot(g-256,y-256)>190)){t.beginPath();for(let m=0;m<6;m++){let p=Math.PI/6+m*Math.PI/3,b=g+Math.cos(p)*17,x=y+Math.sin(p)*17;m?t.lineTo(b,x):t.moveTo(b,x)}t.closePath(),t.stroke()}}let s=new xn(e);s.colorSpace=xt;let r=new nt(new gi(3.2,3.2),new Nt({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}));r.rotation.x=-Math.PI/2,r.position.y=.002,this.scene.add(r),this.disc=r;let a=document.createElement("canvas");a.width=a.height=128;let o=a.getContext("2d"),l=o.createRadialGradient(64,64,0,64,64,64);l.addColorStop(0,"rgba(0,0,0,0.75)"),l.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=l,o.fillRect(0,0,128,128);let c=new nt(new gi(1.3,1.3),new Nt({map:new xn(a),transparent:!0,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.004,this.scene.add(c);let h=new nt(new Fa(9,40),new Dt({color:329996,roughness:.35,metalness:.6,transparent:!0,opacity:.85}));h.rotation.x=-Math.PI/2,this.scene.add(h);let d=new nt(new ei(1.45,1.6,.06,48,1,!0),new Nt({color:4641023,transparent:!0,opacity:.35,side:St,toneMapped:!1}));d.position.y=.03,this.scene.add(d)}resize(){let e=window.innerWidth,t=window.innerHeight;this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}setQuality(e){this.q=co[e]||co.balanced,this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.q.ratio)),this.resize()}setCharacter(e,t){this.char&&this.turn.remove(this.char.root),this.species=e;let i=e==="elite"?nd(this.M):q0(this.M);this.char=i,this.cfg={...t},this.yaw=.35,this.yawVel=0,this.turn.add(i.root),this.applyAll()}pose(e){let t=this.species==="elite"?so:io,i=t.find(a=>a.id===e)||t[0],s=this.char.root;s.position.y=0,s.updateMatrixWorld(!0),dd(this.char.rig,this.species,i),s.updateMatrixWorld(!0);let r=new jn().setFromObject(s);s.position.y=-r.min.y}applyAll(){this.update(this.cfg,null)}update(e,t){this.cfg={...e};let i=this.M;i.primary.color.set(vi(e.primary)),i.secondary.color.set(vi(e.secondary)),W0(i,qt(ro,e.finish));let s=Xt[this.species];if(this.species==="spartan"){let o=qt(s.slots.find(l=>l.key==="visor").items,e.visor);i.visor.color.set(o.hex),this.prismatic=!!o.prismatic,i.visor.emissive.set(o.hex).multiplyScalar(o.id==="obsidian"?.02:.28),i.visor.roughness=o.id==="obsidian"?.2:.06}else{let o=qt(s.slots.find(c=>c.key==="energy").items,e.energy);i.glow.color.set(o.hex);let l=qt(s.slots.find(c=>c.key==="skin").items,e.skin);i.skin.color.set(l.hex),this.prismatic=!1}let r=!t||!["primary","secondary","finish","visor","energy","skin","effect","emblem","pose"].includes(t),a;r&&(a=this.species==="elite"?ad(this.char.rig,e,i,t):td(this.char.rig,e,i,t)),this.updateEmblem(e),(t==="effect"||!t)&&this.setEffect(e.effect),(t==="pose"||!t)&&this.pose(e.pose)}updateEmblem(e){let t=this.char.rig.chest,i=t.userData.emblem||[0,0,.2];this.emblemMesh||(this.emblemMesh=Us(.075,.075,this.M.emblem),this.emblemTex=new xn(document.createElement("canvas")));let s=lo({fg:e.emblemFg,bg:e.emblemBg,fgColor:vi(e.emblemFgColor),bgColor:vi(e.emblemBgColor)},128);this.M.emblem.map&&this.M.emblem.map.dispose();let r=new xn(s);r.colorSpace=xt,this.M.emblem.map=r,this.M.emblem.needsUpdate=!0,this.emblemMesh.visible=!(e.emblemFg==="none"&&e.emblemBg==="none"),t.add(this.emblemMesh),this.emblemMesh.position.set(i[0],i[1],i[2]+.004),this.emblemMesh.rotation.set(0,i[3]!==void 0?i[3]:-.15,0)}setEffect(e){if(this.effect&&(this.scene.remove(this.effect.obj),this.effect.dispose(),this.effect=null),!e||e==="none")return;let t=ao.find(s=>s.id===e),i=this.species==="elite"?2.3:2;this.effect=t&&t.fx?Gy(t.fx,i):Vy(e,i),this.scene.add(this.effect.obj)}focus(e){let t=ho[this.species]||ho.spartan,i=t[e]||t.full;this.camTarget={look:i[0],dist:i[1],h:i[2]},this.focusName=e,this.yawTarget=_d[e]!==void 0?_d[e]:e==="full"?null:this.species==="elite"&&e==="head"?1:.25,this.zoom=1}focusBone(){if(!this.char||!this.focusName||this.focusName==="full")return null;let e=this.char.rig;return{head:e.head,chest:e.chest,shoulderL:e.armL,shoulderR:e.armR,arms:e.elbowL,legs:e.pelvis}[this.focusName]||null}setPan(e){this.panX=e}drag(e){this.yawVel=e*.012,this.yaw+=e*.012,this.yawTarget=null}pinch(e){this.zoom=Math.max(.55,Math.min(1.5,this.zoom/e))}loop(e){if(requestAnimationFrame(this.loop),this.paused)return;let t=1e3/this.q.fps-2;if(e-this.lastFrame<t)return;this.lastFrame=e;let i=Math.min(this.clock.getDelta(),.05),s=this.clock.elapsedTime;if(this.yawTarget!==null){let d=this.yawTarget-this.yaw;d=Math.atan2(Math.sin(d),Math.cos(d)),this.yaw+=d*Math.min(1,i*5)}else this.yaw+=this.yawVel,this.yawVel*=.9;this.turn.rotation.y=this.yaw;let r=Math.min(1,i*4.5);for(let d of["look","dist","h"])this.camCur[d]+=(this.camTarget[d]-this.camCur[d])*r;let a=this.camCur.dist*this.zoom,o=this.focusBone(),l=this._want||(this._want=new I);o?(o.getWorldPosition(l),l.y+=this.focusName==="chest"?this.species==="elite"?0:.33:0,this.focusName==="legs"&&(l.y*=.55)):l.set(0,this.camCur.look,0),this._look||(this._look=l.clone()),this._look.lerp(l,r),this.camera.position.set(this._look.x,this._look.y+(this.camCur.h-this.camCur.look)+(a-this.camCur.dist)*.1,this._look.z+a),this.camera.lookAt(this._look);let c=window.innerWidth,h=window.innerHeight;if(this.panX?this.camera.setViewOffset(c,h,-this.panX,0,c,h):this.camera.clearViewOffset(),this.char){let d=this.char.rig,u=Math.sin(s*1.6);if(!d._base){d._base={};for(let g of["torso","head","armL","armR","pelvis","jaw"])d[g]&&(d._base[g]={rot:d[g].rotation.clone(),pos:d[g].position.clone()})}let f=d._base;d.torso.rotation.x=f.torso.rot.x+u*.015,d.head.rotation.y=f.head.rot.y+Math.sin(s*.45)*.1,d.head.rotation.x=f.head.rot.x+Math.sin(s*.33)*.04,d.armL&&(d.armL.rotation.z=f.armL.rot.z+u*.012,d.armR.rotation.z=f.armR.rot.z-u*.012),d.jaw&&(d.jaw.rotation.x=f.jaw.rot.x+Math.max(0,Math.sin(s*.7))*.08),d.pelvis.position.y=f.pelvis.pos.y+u*.005}this.prismatic&&(this.M.visor.color.setHSL(s*.08%1,.75,.6),this.M.visor.emissive.copy(this.M.visor.color).multiplyScalar(.28)),this.effect&&this.effect.tick(s,i),this.renderer.render(this.scene,this.camera)}snapshot(e=160){let t=new Gt(30,1,.05,40),i=(ho[this.species]||ho.spartan).full;t.position.set(0,i[2],i[1]*.9),t.lookAt(0,i[0],0);let s=this.turn.rotation.y;this.turn.rotation.y=.35;let r=new Pn(e,e,{colorSpace:xt}),a=this.renderer.getClearAlpha();this.renderer.setRenderTarget(r),this.renderer.setClearColor(662052,1),this.renderer.clear(),this.renderer.render(this.scene,t);let o=new Uint8Array(e*e*4);this.renderer.readRenderTargetPixels(r,0,0,e,e,o),this.renderer.setRenderTarget(null),this.renderer.setClearColor(0,a),r.dispose(),this.turn.rotation.y=s;let l=document.createElement("canvas");l.width=l.height=e;let c=l.getContext("2d"),h=c.createImageData(e,e);for(let d=0;d<e;d++)h.data.set(o.subarray((e-1-d)*e*4,(e-d)*e*4),d*e*4);return c.putImageData(h,0,0),l.toDataURL("image/jpeg",.8)}};function yd(){let n=document.createElement("canvas");n.width=n.height=64;let e=n.getContext("2d"),t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.25,"rgba(255,255,255,0.7)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new xn(n)}function Vy(n,e){let t=new _n,i=[],s=yd();i.push(s);let r=(o,l)=>{let c=new Es({color:o,size:l,map:s,transparent:!0,depthWrite:!1,blending:Jn,toneMapped:!1});return i.push(c),c},a=()=>{};if(n==="embers"||n==="motes"||n==="static"){let o=n==="static"?70:90,l=new Lt;i.push(l);let c=new Float32Array(o*3),h=new Float32Array(o*4);for(let f=0;f<o;f++)h[f*4]=Math.random(),h[f*4+1]=Math.random()*Math.PI*2,h[f*4+2]=.2+Math.random()*.45,h[f*4+3]=Math.random();l.setAttribute("position",new It(c,3));let d=n==="embers"?16742954:n==="motes"?13172602:9430783,u=new Ts(l,r(d,n==="static"?.05:.07));t.add(u),a=f=>{for(let g=0;g<o;g++){let y=h[g*4],m=h[g*4+1],p=h[g*4+2],b=h[g*4+3],x,T,C;if(n==="embers"){let A=(f*(.12+b*.15)+y)%1,R=p*(1-A*.4);x=Math.cos(m+A*2)*R,C=Math.sin(m+A*2)*R,T=A*e*1.25}else if(n==="motes"){let A=m+f*(.2+b*.4);x=Math.cos(A)*(p+.4),C=Math.sin(A)*(p+.4),T=.2+y*e+Math.sin(f*1.3+m*3)*.12}else{let A=Math.floor(f*12+y*30),R=(Math.sin(A*12.9898+g*78.233)*43758.5453%1+1)%1,B=R*Math.PI*2;x=Math.cos(B)*.28,C=Math.sin(B)*.22,T=.1+R*7.13%1*e*.95}c[g*3]=x,c[g*3+1]=T,c[g*3+2]=C}l.attributes.position.needsUpdate=!0,n==="static"&&(u.material.opacity=.5+Math.random()*.5)}}else if(n==="rings"){let o=[];for(let l=0;l<3;l++){let c=new Nt({color:6742271,transparent:!0,opacity:.6,blending:Jn,depthWrite:!1,toneMapped:!1,side:St}),h=new Rs(.55+l*.08,.008,4,64);i.push(c,h),o.push(c);let d=new nt(h,c);d.rotation.x=Math.PI/2,t.add(d)}a=l=>{t.children.forEach((c,h)=>{let d=(l*.35+h/3)%1;c.position.y=d*e*1.05,c.material.opacity=Math.sin(d*Math.PI)*.75,c.rotation.z=l*(h%2?1:-1)})}}else if(n==="aura"){let o=document.createElement("canvas");o.width=32,o.height=128;let l=o.getContext("2d"),c=l.createLinearGradient(0,128,0,0);c.addColorStop(0,"rgba(120,220,255,0.9)"),c.addColorStop(.6,"rgba(80,160,255,0.25)"),c.addColorStop(1,"rgba(80,160,255,0)"),l.fillStyle=c,l.fillRect(0,0,32,128);let h=new xn(o);i.push(h);let d=new Nt({map:h,transparent:!0,blending:Jn,depthWrite:!1,side:St,toneMapped:!1}),u=new ei(.55,.7,e*1.2,32,1,!0);i.push(d,u);let f=new nt(u,d);f.position.y=e*.6,t.add(f);let g=50,y=new Lt;i.push(y);let m=new Float32Array(g*3),p=Array.from({length:g},()=>[Math.random(),Math.random()*6.28]);y.setAttribute("position",new It(m,3)),t.add(new Ts(y,r(12578815,.05))),a=b=>{d.opacity=.55+Math.sin(b*3)*.25,f.scale.set(1+Math.sin(b*2)*.04,1,1+Math.sin(b*2)*.04),p.forEach(([x,T],C)=>{let A=(b*.35+x)%1;m[C*3]=Math.cos(T)*.55,m[C*3+1]=A*e*1.2,m[C*3+2]=Math.sin(T)*.55}),y.attributes.position.needsUpdate=!0}}return{obj:t,tick:a,dispose:()=>i.forEach(o=>o.dispose())}}function Gy([n,e,t,i,s],r){let a=new _n,o=yd(),l=[o];if(n==="pulse"){let p=[];for(let b=0;b<t;b++){let x=new Nt({color:e,transparent:!0,blending:Jn,depthWrite:!1,toneMapped:!1,side:St}),T=new Ba(.95,1,64);l.push(x,T);let C=new nt(T,x);C.rotation.x=-Math.PI/2,C.position.y=.01,a.add(C),p.push(C)}return{obj:a,dispose:()=>l.forEach(b=>b.dispose()),tick:b=>p.forEach((x,T)=>{let C=(b*s+T/t)%1;x.scale.setScalar(.2+C*1.6),x.material.opacity=(1-C)*.8})}}let c=new Lt;l.push(c);let h=new Float32Array(t*3);c.setAttribute("position",new It(h,3));let d=e==="rainbow";if(d){let p=new Float32Array(t*3),b=new tt;for(let x=0;x<t;x++)b.setHSL(Math.random(),.9,.6),p.set([b.r,b.g,b.b],x*3);c.setAttribute("color",new It(p,3))}let u=new Es({color:d?16777215:e,vertexColors:d,size:i,map:o,transparent:!0,depthWrite:!1,blending:Jn,toneMapped:!1});l.push(u);let f=new Ts(c,u);a.add(f);let g=Array.from({length:t},()=>[Math.random(),Math.random()*Math.PI*2,Math.random(),Math.random()]),y=null;if(n==="aura"){let p=document.createElement("canvas");p.width=32,p.height=128;let b=p.getContext("2d"),x=b.createLinearGradient(0,128,0,0);x.addColorStop(0,e),x.addColorStop(1,"rgba(0,0,0,0)"),b.fillStyle=x,b.fillRect(0,0,32,128);let T=new xn(p),C=new Nt({map:T,transparent:!0,opacity:.5,blending:Jn,depthWrite:!1,side:St,toneMapped:!1}),A=new ei(.6,.75,r*1.1,32,1,!0);l.push(T,C,A),y=new nt(A,C),y.position.y=r*.55,a.add(y)}return{obj:a,tick:p=>{for(let b=0;b<t;b++){let[x,T,C,A]=g[b],R,B,M;switch(n){case"rise":{let E=(p*s*(.6+A)+x)%1,U=.15+C*.45;R=Math.cos(T+E)*U,M=Math.sin(T+E)*U,B=E*r*1.3;break}case"fall":{let E=1-(p*s*(.6+A)+x)%1,U=.2+C*.9;R=Math.cos(T)*U+Math.sin(p+b)*.05,M=Math.sin(T)*U,B=E*r*1.4;break}case"orbit":{let E=T+p*s*(.5+A),U=.5+C*.3;R=Math.cos(E)*U,M=Math.sin(E)*U,B=.1+x*r+Math.sin(p*1.3+T*3)*.1;break}case"helix":{let E=(p*s*.3+x)%1,U=E*Math.PI*6+b%2*Math.PI+p*s;R=Math.cos(U)*.55,M=Math.sin(U)*.55,B=E*r*1.2;break}case"swarm":{R=Math.sin(p*s*(.7+A)+T)*(.4+C*.5),M=Math.cos(p*s*(.6+C)+T*2)*(.4+A*.4),B=.2+x*r+Math.sin(p*s+b)*.15;break}case"vortex":{let E=(p*s*.25+x)%1,U=T+p*s*3,X=.2+E*.8;R=Math.cos(U)*X,M=Math.sin(U)*X,B=E*r*1.3;break}case"flicker":{let E=Math.floor(p*14+x*40),U=Math.abs(Math.sin(E*12.9898+b*78.233))%1;R=Math.cos(U*40)*.32,M=Math.sin(U*40)*.26,B=.1+U*7.13%1*r;break}case"crown":{let E=T+p*s;R=Math.cos(E)*.3,M=Math.sin(E)*.3,B=r+.05+Math.sin(E*3+p*2)*.03;break}case"aura":default:{let E=(p*.35+x)%1;R=Math.cos(T)*.6,M=Math.sin(T)*.6,B=E*r*1.1}}h[b*3]=R,h[b*3+1]=B,h[b*3+2]=M}c.attributes.position.needsUpdate=!0,n==="flicker"&&(u.opacity=.5+Math.random()*.5),y&&(y.material.opacity=.4+Math.sin(p*3)*.15)},dispose:()=>l.forEach(p=>p.dispose())}}var vd="armory.profile.v1",Wy=500,fo=300,po=50,mo=30,bd={load(n){try{if(window.ArmoryNative)return window.ArmoryNative.load(n)}catch{}try{return localStorage.getItem(n)}catch{return null}},save(n,e){try{if(window.ArmoryNative){window.ArmoryNative.save(n,e);return}}catch{}try{localStorage.setItem(n,e)}catch{}}};function Xy(){return{credits:Wy,lifetime:0,owned:{},saves:[],savedHashes:[],settings:{sound:!0,music:!0,quality:"balanced"},last:{species:"spartan",spartan:null,elite:null}}}var Ue=(()=>{let n;try{n=JSON.parse(bd.load(vd)||"null")}catch{n=null}let e=Xy();return!n||typeof n!="object"?e:{...e,...n,settings:{...e.settings,...n.settings||{}},last:{...e.last,...n.last||{}}}})(),xd=null;function bi(n=!1){clearTimeout(xd);let e=()=>bd.save(vd,JSON.stringify(Ue));n?e():xd=setTimeout(e,250)}function Mi(n,e,t){return!t||!t.price?!0:(Ue.owned[oo(n,e)]||[]).includes(t.id)}function Sn(n,e,t){let s=(e==="fg"?Vs:Cr).find(r=>r.id===t);return!s||!s.price?!0:(Ue.owned[`emblem.${e}`]||[]).includes(t)}function Md(n,e,t){return Ue.credits<t?!1:(Ue.credits-=t,(Ue.owned[n]=Ue.owned[n]||[]).push(e),bi(!0),!0)}function xc(n){return{...Xt[n].defaults}}function Sd(n,e){let t=[];for(let i of Xt[n].slots)if(i.items){let s=qt(i.items,e[i.key]);Mi(n,i,s)||t.push(s.name)}return Sn(n,"fg",e.emblemFg)?Sn(n,"bg",e.emblemBg)||t.push("Emblem background"):t.push("Emblem"),t}function vc(n,e){let t=0;for(let i of Xt[n].slots)i.items&&qt(i.items,e[i.key]).price>0&&t++;return t}function bc(n,e){let t=Object.keys(e).filter(i=>i!=="pose").sort();return n+"|"+t.map(i=>`${i}=${e[i]}`).join(";")}function wd({species:n,cfg:e,name:t,thumb:i,overwriteId:s}){let r=bc(n,e),a=0;Ue.savedHashes.includes(r)||(a=fo+po*vc(n,e),Ue.savedHashes.push(r),Ue.credits+=a,Ue.lifetime+=a);let o={id:s||"c"+Date.now().toString(36),name:t,species:n,config:{...e},created:Date.now(),thumb:i},l=s?Ue.saves.findIndex(c=>c.id===s):-1;return l>=0&&Ue.saves.splice(l,1),Ue.saves.unshift(o),bi(!0),{reward:a,entry:o}}function Ed(n){Ue.saves=Ue.saves.filter(e=>e.id!==n),bi(!0)}var dt=null,Pr=null,Ws=null,Mc=!0,Sc=!0,qy=null;function Td(n){if(Sc=n.sound,Mc=n.music,!dt){try{dt=new(window.AudioContext||window.webkitAudioContext)}catch{return}Pr=dt.createGain(),Pr.gain.value=.5,Pr.connect(dt.destination),Ws=dt.createGain(),Ws.gain.value=0,Ws.connect(Pr),Yy(),Ec(Mc)}}function wc(){dt&&dt.state==="suspended"&&dt.resume()}function Ad(){dt&&dt.state==="running"&&dt.suspend()}function Bn(n,e,{type:t="sine",vol:i=.18,at:s=0,slide:r=0,attack:a=.004}={}){if(!dt||!Sc)return;let o=dt.currentTime+s,l=dt.createOscillator(),c=dt.createGain();l.type=t,l.frequency.setValueAtTime(n,o),r&&l.frequency.exponentialRampToValueAtTime(Math.max(30,n+r),o+e),c.gain.setValueAtTime(0,o),c.gain.linearRampToValueAtTime(i,o+a),c.gain.exponentialRampToValueAtTime(1e-4,o+e),l.connect(c),c.connect(Pr),l.start(o),l.stop(o+e+.02)}var Rt={move(){Bn(1850,.045,{vol:.06,type:"triangle"})},select(){Bn(1200,.06,{vol:.12,type:"triangle"}),Bn(1800,.09,{vol:.1,type:"triangle",at:.05})},back(){Bn(900,.08,{vol:.1,type:"triangle",slide:-400})},error(){Bn(160,.18,{vol:.16,type:"square"}),Bn(120,.2,{vol:.12,type:"square",at:.09})},buy(){[880,1108,1318,1760].forEach((n,e)=>Bn(n,.25,{vol:.1,at:e*.07,type:"sine"}))},save(){[523,659,784,1046,1318].forEach((n,e)=>Bn(n,.35,{vol:.09,at:e*.08,type:"triangle"}))},start(){Bn(220,.9,{vol:.12,type:"sawtooth",slide:440,attack:.2}),Bn(1760,.4,{vol:.06,at:.5})}};function Yy(){let n=dt.createBiquadFilter();n.type="lowpass",n.frequency.value=700,n.Q.value=2,n.connect(Ws);let e=dt.createOscillator();e.frequency.value=.05;let t=dt.createGain();t.gain.value=380,e.connect(t),t.connect(n.frequency),e.start();let i=[],s=[[55,82.41,110,164.81],[49,73.42,98,146.83],[43.65,65.41,87.31,130.81],[51.91,77.78,103.83,155.56]];for(let u=0;u<4;u++)for(let f of[-6,5]){let g=dt.createOscillator();g.type=u===0?"triangle":"sawtooth",g.detune.value=f;let y=dt.createGain();y.gain.value=u===0?.12:.035,g.connect(y),y.connect(n),g.start(),i.push({o:g,v:u})}let r=0,a=()=>{let u=s[r%s.length];r++,i.forEach(({o:f,v:g})=>f.frequency.setTargetAtTime(u[g],dt.currentTime,2.5))};a();let o=setInterval(a,9e3),l=dt.createOscillator();l.type="sine",l.frequency.value=880;let c=dt.createGain();c.gain.value=0;let h=dt.createOscillator();h.frequency.value=.11;let d=dt.createGain();d.gain.value=.012,h.connect(d),d.connect(c.gain),l.connect(c),c.connect(Ws),l.start(),h.start(),qy={id:o}}function Ec(n){Mc=n,dt&&Ws.gain.setTargetAtTime(n?.35:0,dt.currentTime,.6)}function Rd(n){Sc=n}var Se=n=>document.getElementById(n),Ld='<svg viewBox="0 0 10 10"><path d="M2 4.5V3a3 3 0 0 1 6 0v1.5h.6V10H1.4V4.5zM3.3 4.5h3.4V3a1.7 1.7 0 0 0-3.4 0z"/></svg>',wi=n=>n.toLocaleString("en-US"),ni=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ct,at=Ue.last.species||"spartan",ze,wn,Si=null,an=null,jt="fg",$y=null;function go(n){Se("boot").querySelector(".boot-bar i").style.width=`${Math.round(n*100)}%`}async function Zy(){go(.15),await new Promise(n=>setTimeout(n,60));try{await document.fonts.load("600 14px Rajdhani"),await document.fonts.load("700 14px Oxanium")}catch{}go(.4),Ct=new uo(Se("stage"),Ue.settings.quality),window.__stage=Ct,window.__SPECIES=Xt,window.__EXTRA={EMBLEM_FG:Vs,EMBLEM_BG:Cr},go(.7),vo(at,Ue.last[at]),go(1),setTimeout(()=>{Se("boot").style.opacity=0,setTimeout(()=>{Se("boot").classList.add("hidden"),Se("title").classList.remove("hidden")},450)},350),Ct.focus("full"),Ct.setPan(0)}Se("title").addEventListener("click",()=>{Td(Ue.settings),wc(),Rt.start(),Se("title").classList.add("hidden"),Se("ui").classList.remove("hidden"),Ei(),zn(),Mo(),setTimeout(()=>{Se("dragHint").style.opacity=0},5e3)});function Jy(n,e){let t=xc(n),i={...t,...e||{}};for(let s of Object.keys(i))s in t||delete i[s];return i}function vo(n,e,t=null){at=n,ze=Jy(n,e);let i=xc(n);for(let s of Xt[n].slots)s.items&&!Mi(n,s,qt(s.items,ze[s.key]))&&(ze[s.key]=i[s.key]);Sn(n,"fg",ze.emblemFg)||(ze.emblemFg=i.emblemFg),Sn(n,"bg",ze.emblemBg)||(ze.emblemBg=i.emblemBg),wn={...ze},Si=t,Ct.setCharacter(n,ze),Rc()}function Rc(){Ue.last.species=at,Ue.last[at]={...wn},bi()}function _o(n,e,t){ze[n]=e,Ct.update(ze,t||n)}function bo(){let n=!1;for(let e of Xt[at].slots)e.items&&!Mi(at,e,qt(e.items,ze[e.key]))&&(ze[e.key]=wn[e.key],Ct.update(ze,e.key),n=!0);Sn(at,"fg",ze.emblemFg)||(ze.emblemFg=wn.emblemFg,n=!0),Sn(at,"bg",ze.emblemBg)||(ze.emblemBg=wn.emblemBg,n=!0),n&&Ct.update(ze,"emblem")}function Xs(){for(let n of Xt[at].slots)n.items&&Mi(at,n,qt(n.items,ze[n.key]))&&(wn[n.key]=ze[n.key]);for(let n of["primary","secondary","emblemFgColor","emblemBgColor"])wn[n]=ze[n];Sn(at,"fg",ze.emblemFg)&&(wn.emblemFg=ze.emblemFg),Sn(at,"bg",ze.emblemBg)&&(wn.emblemBg=ze.emblemBg),Rc()}function Ei(){Se("tabs").innerHTML=Object.entries(Xt).map(([e,t])=>`<button class="tab ${e===at?"on":""}" data-sp="${e}">${t.label}</button>`).join(""),Se("creditVal").textContent=wi(Ue.credits);let n=yc(Ue.lifetime);Se("rankName").textContent=n.rank.name,Se("rankBar").firstElementChild.style.width=`${Math.round(n.progress*100)}%`,Se("crumb").textContent=an?`ARMORY  \u203A  ${an.label}`:`ARMORY  \u203A  ${Xt[at].label}`}Se("tabs").addEventListener("click",n=>{let e=n.target.closest(".tab");!e||e.dataset.sp===at||(Rt.select(),bo(),Xs(),Ys(!0),vo(e.dataset.sp,Ue.last[e.dataset.sp]),Ct.focus("full"),Ei(),zn())});function Dd(){let n=Se("credits");n.classList.remove("bump"),n.offsetWidth,n.classList.add("bump")}function Ky(n){return n.type==="color"?(xi.find(e=>e.id===ze[n.key])||xi[0]).name:n.type==="emblem"?qt(Vs,ze.emblemFg).name:qt(n.items,ze[n.key]).name}function zn(){let n=Xt[at].slots,e="";n.forEach((t,i)=>{i>0&&(t.key==="finish"||t.key==="primary")&&(e+='<div class="cat-sep"></div>'),e+=`<button class="row ${an&&an.key===t.key?"on":""}" data-slot="${t.key}"><span class="nm">${t.label}</span><span class="val">${ni(Ky(t))}</span></button>`}),Se("cats").innerHTML=e}Se("cats").addEventListener("click",n=>{let e=n.target.closest("[data-slot]");if(!e)return;let t=Xt[at].slots.find(i=>i.key===e.dataset.slot);if(an&&an.key===t.key){Ys();return}Rt.select(),bo(),jy(t)});function jy(n){an=n,Ct.focus(n.focus),Se("items").classList.remove("hidden"),Se("itemsTitle").textContent=n.label,$y=null,n.type==="emblem"&&(jt="fg"),Dr(),zn(),Ei(),Mo()}function Ys(n){return an?(n||Rt.back(),bo(),an=null,Se("items").classList.add("hidden"),Se("info").classList.add("hidden"),Se("emblemTabs").classList.add("hidden"),Ct.focus("full"),zn(),Ei(),Mo(),!0):!1}function Mo(){let n=Se("cats").getBoundingClientRect().right,e=an?window.innerWidth-Se("items").getBoundingClientRect().left:0;Ct.setPan(Se("ui").classList.contains("hidden")?0:(n-e)/2)}window.addEventListener("resize",()=>setTimeout(Mo,50));function Dr(){let n=an,e=Se("itemList");if(Se("emblemTabs").classList.toggle("hidden",n.type!=="emblem"),n.type==="color"){e.innerHTML=Nd(ze[n.key]),Se("info").classList.add("hidden");return}if(n.type==="emblem"){Ur();return}e.innerHTML=n.items.map(i=>Ud(i,Mi(at,n,i),ze[n.key]===i.id,wn[n.key]===i.id,n.type==="swatchItems"?i.hex:null)).join("");let t=qt(n.items,ze[n.key]);Od(t,Mi(at,n,t),oo(at,n)),Fd()}function Ud(n,e,t,i,s,r){let a=e?"":`<span class="lock">${Ld}${wi(n.price)}</span>`,o=s?`<span class="dot" style="background:${s}"></span>`:r||"";return`<button class="row ${t?"on":""} ${i?"eq":""}" data-id="${n.id}">${o}<span class="nm">${ni(n.name)}</span>${a}</button>`}function Nd(n){let e=(xi.find(t=>t.id===n)||xi[0]).name;return`<div class="swname">${ni(e)}</div><div class="swatches">${xi.map(t=>`<button class="sw ${t.id===n?"on":""}" data-color="${t.id}" style="background:${t.hex}"></button>`).join("")}</div>`}function Fd(){let n=Se("itemList").querySelector(".row.on");n&&n.scrollIntoView({block:"nearest"})}var Tc=null;function Od(n,e,t){Tc={item:n,key:t},Se("info").classList.remove("hidden"),Se("infoName").textContent=n.name.toUpperCase(),Se("infoDesc").textContent=n.desc||"";let i=Se("infoStatus"),s=Se("buyBtn");e?(i.textContent="UNLOCKED",i.className="",s.classList.add("hidden")):(i.innerHTML=`${Ld.replace("<svg",'<svg width="10" height="10" fill="currentColor"')} ${wi(n.price)} CR`,i.className="locked",s.classList.remove("hidden"),s.textContent=Ue.credits>=n.price?"PURCHASE":"NEED CREDITS",s.className=Ue.credits>=n.price?"btn gold":"btn")}Se("itemList").addEventListener("click",n=>{let e=an;if(!e)return;let t=n.target.closest("[data-color]");if(t){Rt.move(),e.type==="color"?(_o(e.key,t.dataset.color),Xs(),Dr()):(_o(jt==="fgc"?"emblemFgColor":"emblemBgColor",t.dataset.color,"emblem"),Xs(),Ur()),zn();return}let i=n.target.closest("[data-id]");if(i){if(Rt.move(),e.type==="emblem"){_o(jt==="fg"?"emblemFg":"emblemBg",i.dataset.id,"emblem"),Sn(at,jt,i.dataset.id)&&Xs(),Ur(),zn();return}_o(e.key,i.dataset.id),Mi(at,e,qt(e.items,i.dataset.id))&&Xs(),Dr(),zn()}});Se("buyBtn").addEventListener("click",()=>{if(!Tc)return;let{item:n,key:e}=Tc;if(Ue.credits<n.price){Rt.error(),qi(`Need <b>${wi(n.price-Ue.credits)} CR</b> more \u2014 save characters to earn credits`,"bad");return}Md(e,n.id,n.price),Rt.buy(),Dd(),qi(`Unlocked <b>${ni(n.name)}</b>`,"good"),Xs(),Ei(),zn(),an.type==="emblem"?Ur():Dr()});Se("emblemTabs").innerHTML=[["fg","ICON"],["bg","SHAPE"],["fgc","ICON CLR"],["bgc","SHAPE CLR"]].map(([n,e])=>`<button data-et="${n}">${e}</button>`).join("");Se("emblemTabs").addEventListener("click",n=>{let e=n.target.closest("[data-et]");e&&(Rt.move(),bo(),jt=e.dataset.et,Ur())});function Cd(n,e){return`<img class="ico" src="${lo({fg:n,bg:e,fgColor:vi(ze.emblemFgColor),bgColor:vi(ze.emblemBgColor)},44).toDataURL()}">`}function Ur(){[...Se("emblemTabs").children].forEach(s=>s.classList.toggle("on",s.dataset.et===jt));let n=Se("itemList");if(jt==="fgc"||jt==="bgc"){n.innerHTML=Nd(ze[jt==="fgc"?"emblemFgColor":"emblemBgColor"]),Se("info").classList.add("hidden");return}let e=jt==="fg"?Vs:Cr,t=jt==="fg"?"emblemFg":"emblemBg";n.innerHTML=e.map(s=>Ud(s,Sn(at,jt,s.id),ze[t]===s.id,wn[t]===s.id,null,jt==="fg"?Cd(s.id,ze.emblemBg):Cd(ze.emblemFg,s.id))).join("");let i=qt(e,ze[t]);Od({...i,desc:jt==="fg"?"Emblem icon. Displayed on your chest plate.":"Emblem background shape."},Sn(at,jt,i.id),`emblem.${jt}`),Fd()}function Pd(){let n=["IRON","GREY","SILENT","RED","COLD","IVORY","NIGHT","STORM","ASH","VOID","GOLDEN","BLUE"],e=at==="elite"?["FANG","TALON","STALKER","BLADE","HUNTER","SHADE","SERPENT"]:["FALCON","VIPER","ANVIL","LANCE","HAMMER","RAVEN","TITAN","NOMAD"];return`${n[Math.random()*n.length|0]} ${e[Math.random()*e.length|0]}`}function Qy(){let n=Sd(at,ze),e=bc(at,ze),t=!Ue.savedHashes.includes(e),i=fo+po*vc(at,ze),s=Si&&Ue.saves.find(r=>r.id===Si);Rt.select(),So(`
    <div class="mhead">SAVE ${Xt[at].label}<span style="color:var(--dim);font-size:11px">${Ue.saves.length}/${mo} SLOTS</span></div>
    <div class="mbody">
      <input id="saveName" class="field" maxlength="18" value="${ni(s?s.name:Pd())}">
      ${n.length?`<div class="warn">Purchase required before saving: ${ni(n.join(", "))}</div>`:t?`<div class="reward">NEW LOADOUT REWARD &nbsp;<b>+${wi(i)} CR</b><br><span style="font-size:11px">${fo} base + ${po} per premium item equipped</span></div>`:'<div class="reward">This exact loadout has already earned its reward. Change something to earn more credits.</div>'}
    </div>
    <div class="mfoot">
      <button class="btn" data-act="close">CANCEL</button>
      ${s?'<button class="btn" data-act="overwrite" '+(n.length?"disabled":"")+">OVERWRITE</button>":""}
      <button class="btn primary" data-act="save" ${n.length?"disabled":""}>${s?"SAVE NEW":"SAVE"}</button>
    </div>`,r=>{if(r!=="save"&&r!=="overwrite")return;let a=(Se("saveName").value||Pd()).trim().toUpperCase().slice(0,18);if(r==="save"&&Ue.saves.length>=mo)return Rt.error(),qi("All save slots are full \u2014 delete a loadout first","bad"),!1;let o=Ct.snapshot(150),{reward:l,entry:c}=wd({species:at,cfg:ze,name:a,thumb:o,overwriteId:r==="overwrite"?Si:null});Si=c.id,wn={...ze},Rc(),Rt.save(),l?(Dd(),qi(`Loadout saved &nbsp;<b>+${wi(l)} CR</b>`,"good")):qi("Loadout saved"),Ei(),an&&Dr()}),setTimeout(()=>{let r=Se("saveName");r&&r.select()},50)}function Ac(){Rt.select();let n=Ue.saves.map(e=>`
    <button class="card ${e.id===Si?"cur":""}" data-load="${e.id}">
      <img src="${e.thumb||""}" alt="">
      <div class="cn">${ni(e.name)}</div>
      <div class="cs">${Xt[e.species].label} \xB7 ${new Date(e.created).toLocaleDateString()}</div>
      <span class="del" data-del="${e.id}">\u2715</span>
    </button>`).join("");So(`
    <div class="mhead">LOADOUTS<span style="color:var(--dim);font-size:11px">${Ue.saves.length}/${mo}</span></div>
    <div class="mbody">${n?`<div class="grid">${n}</div>`:'<div class="empty">No saved characters yet.<br>Customize your armor and press SAVE to earn credits.</div>'}</div>
    <div class="mfoot"><button class="btn" data-act="close">CLOSE</button></div>`,null,e=>{let t=e.target.closest("[data-del]");if(t){e.stopPropagation();let s=Ue.saves.find(r=>r.id===t.dataset.del);return Bd(`Delete <b style="color:#fff">${ni(s.name)}</b>? Credits already earned are kept.`,"DELETE",()=>{Ed(s.id),Si===s.id&&(Si=null),Rt.back(),Ac()},Ac),!0}let i=e.target.closest("[data-load]");if(i){let s=Ue.saves.find(r=>r.id===i.dataset.load);return Rt.select(),Ys(!0),vo(s.species,s.config,s.id),Ct.focus("full"),Ei(),zn(),Ir(),qi(`Loaded <b>${ni(s.name)}</b>`),!0}return!1})}function kd(){Rt.select();let n=Ue.settings,e=(i,s,r)=>`<div class="seg" data-seg="${i}">${s.map(([a,o])=>`<button data-v="${a}" class="${String(r)===String(a)?"on":""}">${o}</button>`).join("")}</div>`,t=Object.values(Ue.owned).reduce((i,s)=>i+s.length,0);So(`
    <div class="mhead">OPTIONS</div>
    <div class="mbody">
      <div class="opt"><span>MUSIC</span>${e("music",[[!0,"ON"],[!1,"OFF"]],n.music)}</div>
      <div class="opt"><span>SOUND EFFECTS</span>${e("sound",[[!0,"ON"],[!1,"OFF"]],n.sound)}</div>
      <div class="opt"><span>GRAPHICS</span>${e("quality",[["low","LOW"],["balanced","MEDIUM"],["high","HIGH"]],n.quality)}</div>
      <div style="margin-top:10px">
        <div class="stat"><span>CREDITS EARNED (LIFETIME)</span><b>${wi(Ue.lifetime)}</b></div>
        <div class="stat"><span>ITEMS UNLOCKED</span><b>${t}</b></div>
        <div class="stat"><span>SAVED LOADOUTS</span><b>${Ue.saves.length}</b></div>
        <div class="stat"><span>NEXT RANK</span><b>${(()=>{let i=yc(Ue.lifetime);return i.next?`${i.next.name} @ ${wi(i.next.at)}`:"MAX"})()}</b></div>
      </div>
    </div>
    <div class="mfoot"><button class="btn danger" data-act="reset">RESET PROGRESS</button><span style="flex:1"></span><button class="btn primary" data-act="close">DONE</button></div>`,i=>{if(i==="reset")return Bd("Erase all credits, unlocks and saved characters? This cannot be undone.","ERASE",()=>{Ue.credits=500,Ue.lifetime=0,Ue.owned={},Ue.saves=[],Ue.savedHashes=[],Ue.last={species:"spartan",spartan:null,elite:null},bi(!0),Ys(!0),vo("spartan",null),Ei(),zn(),qi("Progress reset")},kd),!1},i=>{let s=i.target.closest(".seg button");if(!s)return!1;let r=s.parentElement.dataset.seg,a=s.dataset.v;return(a==="true"||a==="false")&&(a=a==="true"),n[r]=a,bi(!0),r==="music"&&Ec(a),r==="sound"&&Rd(a),r==="quality"&&Ct.setQuality(a),[...s.parentElement.children].forEach(o=>o.classList.toggle("on",o===s)),Rt.move(),!0})}var yo=null,xo=null;function So(n,e,t){Se("mbox").innerHTML=n,Se("modal").classList.remove("hidden"),yo=e,xo=t}function Ir(){Se("modal").classList.add("hidden"),Se("mbox").innerHTML="",yo=xo=null}function Bd(n,e,t,i){So(`<div class="mhead">CONFIRM</div><div class="mbody">${n}</div>
    <div class="mfoot"><button class="btn" data-act="no">CANCEL</button><button class="btn danger" data-act="yes">${e}</button></div>`,s=>{s==="yes"?t():i&&i()})}Se("modal").addEventListener("click",n=>{if(n.target===Se("modal")){Rt.back(),Ir();return}if(xo&&xo(n))return;let e=n.target.closest("[data-act]");if(!e||e.disabled)return;let t=e.dataset.act;if(t==="close"){Rt.back(),Ir();return}let i=yo;!(i?i(t)===!1:!1)&&i===yo&&Ir()});var Id;function qi(n,e=""){let t=Se("toast");t.innerHTML=n,t.className=e,t.offsetWidth,clearTimeout(Id),Id=setTimeout(()=>t.classList.add("hidden"),2600)}Se("hSave").addEventListener("click",Qy);Se("hLoad").addEventListener("click",Ac);Se("hSet").addEventListener("click",kd);Se("hBack").addEventListener("click",()=>{Ys()||Rt.back()});window.__armoryBack=()=>Se("modal").classList.contains("hidden")?!!(!Se("ui").classList.contains("hidden")&&Ys()):(Rt.back(),Ir(),!0);window.__armoryPause=n=>{Ct&&(Ct.paused=n,n?(Ad(),bi(!0)):wc())};document.addEventListener("visibilitychange",()=>window.__armoryPause(document.hidden));var qs=new Map,Lr=0;Se("stage").addEventListener("pointerdown",n=>{Se("stage").setPointerCapture(n.pointerId),qs.set(n.pointerId,{x:n.clientX,y:n.clientY}),Lr=0});Se("stage").addEventListener("pointermove",n=>{let e=qs.get(n.pointerId);if(!(!e||!Ct)){if(qs.size===1)Ct.drag(n.clientX-e.x);else if(qs.size===2){let[t,i]=[...qs.values()],s=t===e?i:t,r=Math.hypot(n.clientX-s.x,n.clientY-s.y);Lr&&Ct.pinch(r/Lr),Lr=r}e.x=n.clientX,e.y=n.clientY}});var zd=n=>{qs.delete(n.pointerId),Lr=0};Se("stage").addEventListener("pointerup",zd);Se("stage").addEventListener("pointercancel",zd);Se("stage").addEventListener("wheel",n=>Ct&&Ct.pinch(n.deltaY<0?1.08:.93),{passive:!0});window.addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"){if(n.key==="Enter"){let e=Se("mbox").querySelector('[data-act="save"]');e&&e.click()}return}(n.key==="Escape"||n.key==="Backspace")&&window.__armoryBack()});Zy();})();
