var Eu=0,Al=1,Tu=2;var uh=1,Au=2,Un=3,Zn=0,Xt=1,Wt=2;var qn=0,Vi=1,Cl=2,Rl=3,Pl=4,Cu=5,li=100,Ru=101,Pu=102,Ll=103,Il=104,Lu=200,Iu=201,Uu=202,Du=203,sa=204,ra=205,Nu=206,Ou=207,Fu=208,Bu=209,ku=210,zu=211,Vu=212,Hu=213,Gu=214,Wu=0,Xu=1,qu=2,_r=3,Yu=4,$u=5,Zu=6,Ju=7,dh=0,Ku=1,ju=2,Yn=0,Qu=1,ed=2,td=3,nd=4,id=5,sd=6;var fh=300,Wi=301,Xi=302,oa=303,aa=304,jr=306,la=1e3,un=1001,ca=1002,zt=1003,Ul=1004;var wo=1005;var jt=1006,rd=1007;var xs=1008;var $n=1009,od=1010,ad=1011,el=1012,ph=1013,Wn=1014,Xn=1015,ys=1016,mh=1017,gh=1018,hi=1020,ld=1021,dn=1023,cd=1024,hd=1025,ui=1026,qi=1027,ud=1028,_h=1029,dd=1030,xh=1031,yh=1033,Eo=33776,To=33777,Ao=33778,Co=33779,Dl=35840,Nl=35841,Ol=35842,Fl=35843,vh=36196,Bl=37492,kl=37496,zl=37808,Vl=37809,Hl=37810,Gl=37811,Wl=37812,Xl=37813,ql=37814,Yl=37815,$l=37816,Zl=37817,Jl=37818,Kl=37819,jl=37820,Ql=37821,Ro=36492,ec=36494,tc=36495,fd=36283,nc=36284,ic=36285,sc=36286;var xr=2300,yr=2301,Po=2302,rc=2400,oc=2401,ac=2402;var bh=3e3,di=3001,pd=3200,md=3201,Mh=0,gd=1,en="",Tt="srgb",Nn="srgb-linear",tl="display-p3",Qr="display-p3-linear",vr="linear",rt="srgb",br="rec709",Mr="p3";var bi=7680;var lc=519,_d=512,xd=513,yd=514,Sh=515,vd=516,bd=517,Md=518,Sd=519,ha=35044;var cc="300 es",ua=1035,Dn=2e3,Sr=2001,Jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hc=1234567,us=Math.PI/180,vs=180/Math.PI;function yn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]).toLowerCase()}function wt(n,e,t){return Math.max(e,Math.min(t,n))}function nl(n,e){return(n%e+e)%e}function wd(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Ed(n,e,t){return n!==e?(t-n)/(e-n):0}function ds(n,e,t){return(1-t)*n+t*e}function Td(n,e,t,i){return ds(n,e,1-Math.exp(-t*i))}function Ad(n,e=1){return e-Math.abs(nl(n,e*2)-e)}function Cd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Rd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Pd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ld(n,e){return n+Math.random()*(e-n)}function Id(n){return n*(.5-Math.random())}function Ud(n){n!==void 0&&(hc=n);let e=hc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Dd(n){return n*us}function Nd(n){return n*vs}function da(n){return(n&n-1)===0&&n!==0}function Od(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function wr(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fd(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),_=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*d,o*l);break;case"YZY":n.set(c*d,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*d,o*h,o*l);break;case"XZX":n.set(o*h,c*_,c*f,o*l);break;case"YXY":n.set(c*f,o*h,c*_,o*l);break;case"ZYZ":n.set(c*_,c*f,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function je(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var wh={DEG2RAD:us,RAD2DEG:vs,generateUUID:yn,clamp:wt,euclideanModulo:nl,mapLinear:wd,inverseLerp:Ed,lerp:ds,damp:Td,pingpong:Ad,smoothstep:Cd,smootherstep:Rd,randInt:Pd,randFloat:Ld,randFloatSpread:Id,seededRandom:Ud,degToRad:Dd,radToDeg:Nd,isPowerOfTwo:da,ceilPowerOfTwo:Od,floorPowerOfTwo:wr,setQuaternionFromProperEuler:Fd,normalize:je,denormalize:xn},pe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ge=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],_=i[8],v=s[0],m=s[3],p=s[6],R=s[1],M=s[4],I=s[7],V=s[2],g=s[5],x=s[8];return r[0]=a*v+o*R+c*V,r[3]=a*m+o*M+c*g,r[6]=a*p+o*I+c*x,r[1]=l*v+h*R+u*V,r[4]=l*m+h*M+u*g,r[7]=l*p+h*I+u*x,r[2]=d*v+f*R+_*V,r[5]=d*m+f*M+_*g,r[8]=d*p+f*I+_*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,_=t*u+i*d+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=d*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Lo.makeScale(e,t)),this}rotate(e){return this.premultiply(Lo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Lo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lo=new Ge;function Eh(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Er(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bd(){let n=Er("canvas");return n.style.display="block",n}var uc={};function fs(n){n in uc||(uc[n]=!0,console.warn(n))}var dc=new Ge().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fc=new Ge().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Vs={[Nn]:{transfer:vr,primaries:br,toReference:n=>n,fromReference:n=>n},[Tt]:{transfer:rt,primaries:br,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Qr]:{transfer:vr,primaries:Mr,toReference:n=>n.applyMatrix3(fc),fromReference:n=>n.applyMatrix3(dc)},[tl]:{transfer:rt,primaries:Mr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(fc),fromReference:n=>n.applyMatrix3(dc).convertLinearToSRGB()}},kd=new Set([Nn,Qr]),Qe={enabled:!0,_workingColorSpace:Nn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!kd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;let i=Vs[e].toReference,s=Vs[t].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Vs[n].primaries},getTransfer:function(n){return n===en?vr:Vs[n].transfer}};function Hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Io(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mi,Tr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Mi===void 0&&(Mi=Er("canvas")),Mi.width=e.width,Mi.height=e.height;let i=Mi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Mi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hi(t[i]/255)*255):t[i]=Hi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zd=0,Ar=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=yn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Uo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Tr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vd=0,tn=class n extends Jn{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=un,s=un,r=jt,a=xs,o=dn,c=$n,l=n.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=yn(),this.name="",this.source=new Ar(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(fs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===di?Tt:en),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case la:e.x=e.x-Math.floor(e.x);break;case un:e.x=e.x<0?0:1;break;case ca:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case la:e.y=e.y-Math.floor(e.y);break;case un:e.y=e.y<0?0:1;break;case ca:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return fs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Tt?di:bh}set encoding(e){fs("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===di?Tt:en}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=fh;tn.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],_=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,I=(f+1)/2,V=(p+1)/2,g=(h+d)/4,x=(u+v)/4,A=(_+m)/4;return M>I&&M>V?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=g/i,r=x/i):I>V?I<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),i=g/s,r=A/s):V<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(V),i=x/r,s=A/r),this.set(i,s,r,t),this}let R=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(R)<.001&&(R=1),this.x=(m-_)/R,this.y=(u-v)/R,this.z=(d-h)/R,this.w=Math.acos((l+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fa=class extends Jn{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:1};i.encoding!==void 0&&(fs("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===di?Tt:en),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new tn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,t,i=1){(this.width!==e||this.height!==t||this.depth!==i)&&(this.width=e,this.height=t,this.depth=i,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ar(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends fa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Cr=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pa=class extends tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=zt,this.minFilter=zt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],_=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==_){let m=1-o,p=c*d+l*f+h*_+u*v,R=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let V=Math.sqrt(M),g=Math.atan2(V,p*R);m=Math.sin(m*g)/V,o=Math.sin(o*g)/V}let I=o*R;if(c=c*m+d*I,l=l*m+f*I,h=h*m+_*I,u=u*m+v*I,m===1-o){let V=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=V,l*=V,h*=V,u*=V}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],_=r[a+3];return e[t]=o*_+h*u+c*f-l*d,e[t+1]=c*_+h*d+l*u-o*f,e[t+2]=l*_+h*f+o*d-c*u,e[t+3]=h*_-o*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"YXZ":this._x=d*h*u+l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"ZXY":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u-d*f*_;break;case"ZYX":this._x=d*h*u-l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u+d*f*_;break;case"YZX":this._x=d*h*u+l*f*_,this._y=l*f*u+d*h*_,this._z=l*h*_-d*f*u,this._w=l*h*u-d*f*_;break;case"XZY":this._x=d*h*u-l*f*_,this._y=l*f*u-d*h*_,this._z=l*h*_+d*f*u,this._w=l*h*u+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=Math.random(),t=Math.sqrt(1-e),i=Math.sqrt(e),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(s),i*Math.sin(r),i*Math.cos(r),t*Math.sin(s))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Do.copy(this).projectOnVector(e),this.sub(Do)}reflect(e){return this.sub(Do.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(wt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(t),this.y=i*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Do=new B,pc=new Kn,nn=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(r,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hs.copy(i.boundingBox)),Hs.applyMatrix4(e.matrixWorld),this.union(Hs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(as),Gs.subVectors(this.max,as),Si.subVectors(e.a,as),wi.subVectors(e.b,as),Ei.subVectors(e.c,as),kn.subVectors(wi,Si),zn.subVectors(Ei,wi),ii.subVectors(Si,Ei);let t=[0,-kn.z,kn.y,0,-zn.z,zn.y,0,-ii.z,ii.y,kn.z,0,-kn.x,zn.z,0,-zn.x,ii.z,0,-ii.x,-kn.y,kn.x,0,-zn.y,zn.x,0,-ii.y,ii.x,0];return!No(t,Si,wi,Ei,Gs)||(t=[1,0,0,0,1,0,0,0,1],!No(t,Si,wi,Ei,Gs))?!1:(Ws.crossVectors(kn,zn),t=[Ws.x,Ws.y,Ws.z],No(t,Si,wi,Ei,Gs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cn=[new B,new B,new B,new B,new B,new B,new B,new B],ln=new B,Hs=new nn,Si=new B,wi=new B,Ei=new B,kn=new B,zn=new B,ii=new B,as=new B,Gs=new B,Ws=new B,si=new B;function No(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){si.fromArray(n,r);let o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),c=e.dot(si),l=t.dot(si),h=i.dot(si);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Hd=new nn,ls=new B,Oo=new B,fn=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Hd.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ls.subVectors(e,this.center);let t=ls.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ls,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ls.copy(e.center).add(Oo)),this.expandByPoint(ls.copy(e.center).sub(Oo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Rn=new B,Fo=new B,Xs=new B,Vn=new B,Bo=new B,qs=new B,ko=new B,Yi=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Rn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Rn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Rn.copy(this.origin).addScaledVector(this.direction,t),Rn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fo.copy(e).add(t).multiplyScalar(.5),Xs.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(Fo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xs),o=Vn.dot(this.direction),c=-Vn.dot(Xs),l=Vn.lengthSq(),h=Math.abs(1-a*a),u,d,f,_;if(h>0)if(u=a*c-o,d=a*o-c,_=r*h,u>=0)if(d>=-_)if(d<=_){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fo).addScaledVector(Xs,d),f}intersectSphere(e,t){Rn.subVectors(e.center,this.origin);let i=Rn.dot(this.direction),s=Rn.dot(Rn)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Rn)!==null}intersectTriangle(e,t,i,s,r){Bo.subVectors(t,e),qs.subVectors(i,e),ko.crossVectors(Bo,qs);let a=this.direction.dot(ko),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,e);let c=o*this.direction.dot(qs.crossVectors(Vn,qs));if(c<0)return null;let l=o*this.direction.dot(Bo.cross(Vn));if(l<0||c+l>a)return null;let h=-o*Vn.dot(ko);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,d,f,_,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,d,f,_,v,m)}set(e,t,i,s,r,a,o,c,l,h,u,d,f,_,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=_,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Ti.setFromMatrixColumn(e,0).length(),r=1/Ti.setFromMatrixColumn(e,1).length(),a=1/Ti.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,_=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+_*l,t[5]=d-v*l,t[9]=-o*c,t[2]=v-d*l,t[6]=_+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,_=l*h,v=l*u;t[0]=d+v*o,t[4]=_*o-f,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-_,t[6]=v+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,_=l*h,v=l*u;t[0]=d-v*o,t[4]=-a*u,t[8]=_+f*o,t[1]=f+_*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*h,f=a*u,_=o*h,v=o*u;t[0]=c*h,t[4]=_*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-_,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,_=o*c,v=o*l;t[0]=c*h,t[4]=v-d*u,t[8]=_*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*u+_,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*c,f=a*l,_=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-_,t[2]=_*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Wd)}lookAt(e,t,i){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Hn.crossVectors(i,$t),Hn.lengthSq()===0&&(Math.abs(i.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Hn.crossVectors(i,$t)),Hn.normalize(),Ys.crossVectors($t,Hn),s[0]=Hn.x,s[4]=Ys.x,s[8]=$t.x,s[1]=Hn.y,s[5]=Ys.y,s[9]=$t.y,s[2]=Hn.z,s[6]=Ys.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],_=i[2],v=i[6],m=i[10],p=i[14],R=i[3],M=i[7],I=i[11],V=i[15],g=s[0],x=s[4],A=s[8],y=s[12],b=s[1],U=s[5],N=s[9],H=s[13],E=s[2],O=s[6],k=s[10],C=s[14],S=s[3],D=s[7],Y=s[11],G=s[15];return r[0]=a*g+o*b+c*E+l*S,r[4]=a*x+o*U+c*O+l*D,r[8]=a*A+o*N+c*k+l*Y,r[12]=a*y+o*H+c*C+l*G,r[1]=h*g+u*b+d*E+f*S,r[5]=h*x+u*U+d*O+f*D,r[9]=h*A+u*N+d*k+f*Y,r[13]=h*y+u*H+d*C+f*G,r[2]=_*g+v*b+m*E+p*S,r[6]=_*x+v*U+m*O+p*D,r[10]=_*A+v*N+m*k+p*Y,r[14]=_*y+v*H+m*C+p*G,r[3]=R*g+M*b+I*E+V*S,r[7]=R*x+M*U+I*O+V*D,r[11]=R*A+M*N+I*k+V*Y,r[15]=R*y+M*H+I*C+V*G,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],_=e[3],v=e[7],m=e[11],p=e[15];return _*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+v*(+t*c*f-t*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+t*l*u-t*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],_=e[12],v=e[13],m=e[14],p=e[15],R=u*m*l-v*d*l+v*c*f-o*m*f-u*c*p+o*d*p,M=_*d*l-h*m*l-_*c*f+a*m*f+h*c*p-a*d*p,I=h*v*l-_*u*l+_*o*f-a*v*f-h*o*p+a*u*p,V=_*u*c-h*v*c-_*o*d+a*v*d+h*o*m-a*u*m,g=t*R+i*M+s*I+r*V;if(g===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=R*x,e[1]=(v*d*r-u*m*r-v*s*f+i*m*f+u*s*p-i*d*p)*x,e[2]=(o*m*r-v*c*r+v*s*l-i*m*l-o*s*p+i*c*p)*x,e[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*x,e[4]=M*x,e[5]=(h*m*r-_*d*r+_*s*f-t*m*f-h*s*p+t*d*p)*x,e[6]=(_*c*r-a*m*r-_*s*l+t*m*l+a*s*p-t*c*p)*x,e[7]=(a*d*r-h*c*r+h*s*l-t*d*l-a*s*f+t*c*f)*x,e[8]=I*x,e[9]=(_*u*r-h*v*r-_*i*f+t*v*f+h*i*p-t*u*p)*x,e[10]=(a*v*r-_*o*r+_*i*l-t*v*l-a*i*p+t*o*p)*x,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*f-t*o*f)*x,e[12]=V*x,e[13]=(h*v*s-_*u*s+_*i*d-t*v*d-h*i*m+t*u*m)*x,e[14]=(_*o*s-a*v*s-_*i*c+t*v*c+a*i*m-t*o*m)*x,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*d+t*o*d)*x,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,_=r*u,v=a*h,m=a*u,p=o*u,R=c*l,M=c*h,I=c*u,V=i.x,g=i.y,x=i.z;return s[0]=(1-(v+p))*V,s[1]=(f+I)*V,s[2]=(_-M)*V,s[3]=0,s[4]=(f-I)*g,s[5]=(1-(d+p))*g,s[6]=(m+R)*g,s[7]=0,s[8]=(_+M)*x,s[9]=(m-R)*x,s[10]=(1-(d+v))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Ti.set(s[0],s[1],s[2]).length(),a=Ti.set(s[4],s[5],s[6]).length(),o=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],cn.copy(this);let l=1/r,h=1/a,u=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Dn){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),f,_;if(o===Dn)f=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Sr)f=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Dn){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*l,f=(i+s)*h,_,v;if(o===Dn)_=(a+r)*u,v=-2*u;else if(o===Sr)_=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ti=new B,cn=new Ze,Gd=new B(0,0,0),Wd=new B(1,1,1),Hn=new B,Ys=new B,$t=new B,mc=new Ze,gc=new Kn,Rr=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gc.setFromEuler(this),this.setFromQuaternion(gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rr.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xd=0,_c=new B,Ai=new Kn,Pn=new Ze,$s=new B,cs=new B,qd=new B,Yd=new Kn,xc=new B(1,0,0),yc=new B(0,1,0),vc=new B(0,0,1),$d={type:"added"},Zd={type:"removed"},At=class n extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new B,t=new Rr,i=new Kn,s=new B(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new Ge}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(xc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(vc,e)}translateOnAxis(e,t){return _c.copy(e).applyQuaternion(this.quaternion),this.position.add(_c.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(vc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?$s.copy(e):$s.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(cs,$s,this.up):Pn.lookAt($s,cs,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent($d)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Zd)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++){let r=t[i];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};At.DEFAULT_UP=new B(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hn=new B,Ln=new B,zo=new B,In=new B,Ci=new B,Ri=new B,bc=new B,Vo=new B,Ho=new B,Go=new B,Zs=!1,Fi=class n{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hn.subVectors(e,t),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hn.subVectors(s,t),Ln.subVectors(i,t),zo.subVectors(e,t);let a=hn.dot(hn),o=hn.dot(Ln),c=hn.dot(zo),l=Ln.dot(Ln),h=Ln.dot(zo),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,_=(a*h-o*c)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getUV(e,t,i,s,r,a,o,c){return Zs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zs=!0),this.getInterpolation(e,t,i,s,r,a,o,c)}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,In)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,In.x),c.addScaledVector(a,In.y),c.addScaledVector(o,In.z),c)}static isFrontFacing(e,t,i,s){return hn.subVectors(i,t),Ln.subVectors(e,t),hn.cross(Ln).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),hn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,i,s,r){return Zs===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Zs=!0),n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ci.subVectors(s,i),Ri.subVectors(r,i),Vo.subVectors(e,i);let c=Ci.dot(Vo),l=Ri.dot(Vo);if(c<=0&&l<=0)return t.copy(i);Ho.subVectors(e,s);let h=Ci.dot(Ho),u=Ri.dot(Ho);if(h>=0&&u<=h)return t.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Ci,a);Go.subVectors(e,r);let f=Ci.dot(Go),_=Ri.dot(Go);if(_>=0&&f<=_)return t.copy(r);let v=f*l-c*_;if(v<=0&&l>=0&&_<=0)return o=l/(l-_),t.copy(i).addScaledVector(Ri,o);let m=h*_-f*u;if(m<=0&&u-h>=0&&f-_>=0)return bc.subVectors(r,s),o=(u-h)/(u-h+(f-_)),t.copy(s).addScaledVector(bc,o);let p=1/(m+v+d);return a=v*p,o=d*p,t.copy(i).addScaledVector(Ci,a).addScaledVector(Ri,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Js={h:0,s:0,l:0};function Wo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var We=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=Qe.workingColorSpace){if(e=nl(e,1),t=wt(t,0,1),i=wt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Wo(a,r,e+1/3),this.g=Wo(a,r,e),this.b=Wo(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=Tt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let i=Th[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=Io(e.r),this.g=Io(e.g),this.b=Io(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return Qe.fromWorkingColorSpace(Dt.copy(this),e),Math.round(wt(Dt.r*255,0,255))*65536+Math.round(wt(Dt.g*255,0,255))*256+Math.round(wt(Dt.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Dt.copy(this),t);let i=Dt.r,s=Dt.g,r=Dt.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Dt.copy(this),t),e.r=Dt.r,e.g=Dt.g,e.b=Dt.b,e}getStyle(e=Tt){Qe.fromWorkingColorSpace(Dt.copy(this),e);let t=Dt.r,i=Dt.g,s=Dt.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(Js);let i=ds(Gn.h,Js.h,t),s=ds(Gn.s,Js.s,t),r=ds(Gn.l,Js.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dt=new We;We.NAMES=Th;var Jd=0,Fn=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=yn(),this.name="",this.type="Material",this.blending=Vi,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=_r,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bi,this.stencilZFail=bi,this.stencilZPass=bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==Zn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==sa&&(i.blendSrc=this.blendSrc),this.blendDst!==ra&&(i.blendDst=this.blendDst),this.blendEquation!==li&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==_r&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},vn=class extends Fn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var _t=new B,Ks=new pe,pt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ha,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Xn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ks.fromBufferAttribute(this,t),Ks.applyMatrix3(e),this.setXY(t,Ks.x,Ks.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=je(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xn(t,this.array)),t}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xn(t,this.array)),t}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xn(t,this.array)),t}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ha&&(e.usage=this.usage),e}};var Pr=class extends pt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Lr=class extends pt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var $e=class extends pt{constructor(e,t,i){super(new Float32Array(e),t,i)}};var Kd=0,Kt=new Ze,Xo=new At,Pi=new B,Zt=new nn,hs=new nn,St=new B,et=class n extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Eh(e)?Lr:Pr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ge().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,i){return Kt.makeTranslation(e,t,i),this.applyMatrix4(Kt),this}scale(e,t,i){return Kt.makeScale(e,t,i),this.applyMatrix4(Kt),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pi).negate(),this.translate(Pi.x,Pi.y,Pi.z),this}setFromPoints(e){let t=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $e(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Zt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new B,1/0);return}if(e){let i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];hs.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Zt.min,hs.min),Zt.expandByPoint(St),St.addVectors(Zt.max,hs.max),Zt.expandByPoint(St)):(Zt.expandByPoint(hs.min),Zt.expandByPoint(hs.max))}Zt.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)St.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(St));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)St.fromBufferAttribute(o,l),c&&(Pi.fromBufferAttribute(e,l),St.add(Pi)),s=Math.max(s,i.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,s=t.position.array,r=t.normal.array,a=t.uv.array,o=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<o;b++)l[b]=new B,h[b]=new B;let u=new B,d=new B,f=new B,_=new pe,v=new pe,m=new pe,p=new B,R=new B;function M(b,U,N){u.fromArray(s,b*3),d.fromArray(s,U*3),f.fromArray(s,N*3),_.fromArray(a,b*2),v.fromArray(a,U*2),m.fromArray(a,N*2),d.sub(u),f.sub(u),v.sub(_),m.sub(_);let H=1/(v.x*m.y-m.x*v.y);isFinite(H)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-v.y).multiplyScalar(H),R.copy(f).multiplyScalar(v.x).addScaledVector(d,-m.x).multiplyScalar(H),l[b].add(p),l[U].add(p),l[N].add(p),h[b].add(R),h[U].add(R),h[N].add(R))}let I=this.groups;I.length===0&&(I=[{start:0,count:i.length}]);for(let b=0,U=I.length;b<U;++b){let N=I[b],H=N.start,E=N.count;for(let O=H,k=H+E;O<k;O+=3)M(i[O+0],i[O+1],i[O+2])}let V=new B,g=new B,x=new B,A=new B;function y(b){x.fromArray(r,b*3),A.copy(x);let U=l[b];V.copy(U),V.sub(x.multiplyScalar(x.dot(U))).normalize(),g.crossVectors(A,U);let H=g.dot(h[b])<0?-1:1;c[b*4]=V.x,c[b*4+1]=V.y,c[b*4+2]=V.z,c[b*4+3]=H}for(let b=0,U=I.length;b<U;++b){let N=I[b],H=N.start,E=N.count;for(let O=H,k=H+E;O<k;O+=3)y(i[O+0]),y(i[O+1]),y(i[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,c=new B,l=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let _=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,_=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let p=0;p<h;p++)d[_++]=l[f++]}return new pt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mc=new Ze,ri=new Yi,js=new fn,Sc=new B,Li=new B,Ii=new B,Ui=new B,qo=new B,Qs=new B,er=new pe,tr=new pe,nr=new pe,wc=new B,Ec=new B,Tc=new B,ir=new B,sr=new B,xt=class extends At{constructor(e=new et,t=new vn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Qs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(qo.fromBufferAttribute(u,e),a?Qs.addScaledVector(qo,h):Qs.addScaledVector(qo.sub(t),h))}t.add(Qs)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),js.copy(i.boundingSphere),js.applyMatrix4(r),ri.copy(e.ray).recast(e.near),!(js.containsPoint(ri.origin)===!1&&(ri.intersectSphere(js,Sc)===null||ri.origin.distanceToSquared(Sc)>(e.far-e.near)**2))&&(Mc.copy(r).invert(),ri.copy(e.ray).applyMatrix4(Mc),!(i.boundingBox!==null&&ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let m=d[_],p=a[m.materialIndex],R=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let I=R,V=M;I<V;I+=3){let g=o.getX(I),x=o.getX(I+1),A=o.getX(I+2);s=rr(this,p,e,i,l,h,u,g,x,A),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){let R=o.getX(m),M=o.getX(m+1),I=o.getX(m+2);s=rr(this,a,e,i,l,h,u,R,M,I),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){let m=d[_],p=a[m.materialIndex],R=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let I=R,V=M;I<V;I+=3){let g=I,x=I+1,A=I+2;s=rr(this,p,e,i,l,h,u,g,x,A),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let _=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=_,p=v;m<p;m+=3){let R=m,M=m+1,I=m+2;s=rr(this,a,e,i,l,h,u,R,M,I),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function jd(n,e,t,i,s,r,a,o){let c;if(e.side===Xt?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Zn,o),c===null)return null;sr.copy(o),sr.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(sr);return l<t.near||l>t.far?null:{distance:l,point:sr.clone(),object:n}}function rr(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,Li),n.getVertexPosition(c,Ii),n.getVertexPosition(l,Ui);let h=jd(n,e,t,i,Li,Ii,Ui,ir);if(h){s&&(er.fromBufferAttribute(s,o),tr.fromBufferAttribute(s,c),nr.fromBufferAttribute(s,l),h.uv=Fi.getInterpolation(ir,Li,Ii,Ui,er,tr,nr,new pe)),r&&(er.fromBufferAttribute(r,o),tr.fromBufferAttribute(r,c),nr.fromBufferAttribute(r,l),h.uv1=Fi.getInterpolation(ir,Li,Ii,Ui,er,tr,nr,new pe),h.uv2=h.uv1),a&&(wc.fromBufferAttribute(a,o),Ec.fromBufferAttribute(a,c),Tc.fromBufferAttribute(a,l),h.normal=Fi.getInterpolation(ir,Li,Ii,Ui,wc,Ec,Tc,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new B,materialIndex:0};Fi.getNormal(Li,Ii,Ui,u.normal),h.face=u}return h}var Ms=class n extends et{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;_("z","y","x",-1,-1,i,t,e,a,r,0),_("z","y","x",1,-1,i,t,-e,a,r,1),_("x","z","y",1,1,e,i,t,s,a,2),_("x","z","y",1,-1,e,i,-t,s,a,3),_("x","y","z",1,-1,e,t,i,s,r,4),_("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(h,3)),this.setAttribute("uv",new $e(u,2));function _(v,m,p,R,M,I,V,g,x,A,y){let b=I/x,U=V/A,N=I/2,H=V/2,E=g/2,O=x+1,k=A+1,C=0,S=0,D=new B;for(let Y=0;Y<k;Y++){let G=Y*U-H;for(let $=0;$<O;$++){let W=$*b-N;D[v]=W*R,D[m]=G*M,D[p]=E,l.push(D.x,D.y,D.z),D[v]=0,D[m]=0,D[p]=g>0?1:-1,h.push(D.x,D.y,D.z),u.push($/x),u.push(1-Y/A),C+=1}}for(let Y=0;Y<A;Y++)for(let G=0;G<x;G++){let $=d+G+O*Y,W=d+G+O*(Y+1),X=d+(G+1)+O*(Y+1),Q=d+(G+1)+O*Y;c.push($,W,Q),c.push(W,X,Q),S+=6}o.addGroup(f,S,y),f+=S,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $i(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function kt(n){let e={};for(let t=0;t<n.length;t++){let i=$i(n[t]);for(let s in i)e[s]=i[s]}return e}function Qd(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ah(n){return n.getRenderTarget()===null?n.outputColorSpace:Qe.workingColorSpace}var eo={clone:$i,merge:kt},ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pn=class extends Fn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=Qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ir=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vt=class extends Ir{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(us*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Di=-90,Ni=1,ma=class extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vt(Di,Ni,e,t);s.layers=this.layers,this.add(s);let r=new Vt(Di,Ni,e,t);r.layers=this.layers,this.add(r);let a=new Vt(Di,Ni,e,t);a.layers=this.layers,this.add(a);let o=new Vt(Di,Ni,e,t);o.layers=this.layers,this.add(o);let c=new Vt(Di,Ni,e,t);c.layers=this.layers,this.add(c);let l=new Vt(Di,Ni,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Dn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Ur=class extends tn{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:Wi,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ga=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];t.encoding!==void 0&&(fs("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===di?Tt:en),this.texture=new Ur(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ms(5,5,5),r=new pn({name:"CubemapFromEquirect",uniforms:$i(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xt,blending:qn});r.uniforms.tEquirect.value=t;let a=new xt(s,r),o=t.minFilter;return t.minFilter===xs&&(t.minFilter=jt),new ma(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Yo=new B,nf=new B,sf=new Ge,Qt=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Yo.subVectors(i,t).cross(nf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Yo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||sf.getNormalMatrix(e),s=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},oi=new fn,or=new B,Ss=class{constructor(e=new Qt,t=new Qt,i=new Qt,s=new Qt,r=new Qt,a=new Qt){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Dn){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],_=s[9],v=s[10],m=s[11],p=s[12],R=s[13],M=s[14],I=s[15];if(i[0].setComponents(c-r,d-l,m-f,I-p).normalize(),i[1].setComponents(c+r,d+l,m+f,I+p).normalize(),i[2].setComponents(c+a,d+h,m+_,I+R).normalize(),i[3].setComponents(c-a,d-h,m-_,I-R).normalize(),i[4].setComponents(c-o,d-u,m-v,I-M).normalize(),t===Dn)i[5].setComponents(c+o,d+u,m+v,I+M).normalize();else if(t===Sr)i[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){return oi.center.set(0,0,0),oi.radius=.7071067811865476,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(or.x=s.normal.x>0?e.max.x:e.min.x,or.y=s.normal.y>0?e.max.y:e.min.y,or.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ch(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function rf(n,e){let t=e.isWebGL2,i=new WeakMap;function s(l,h){let u=l.array,d=l.usage,f=u.byteLength,_=n.createBuffer();n.bindBuffer(h,_),n.bufferData(h,u,d),l.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){let d=h.array,f=h._updateRange,_=h.updateRanges;if(n.bindBuffer(u,l),f.count===-1&&_.length===0&&n.bufferSubData(u,0,d),_.length!==0){for(let v=0,m=_.length;v<m;v++){let p=_[v];t?n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):n.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(t?n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):n.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),i.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=i.get(l);h&&(n.deleteBuffer(h.buffer),i.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=i.get(l);(!d||d.version<l.version)&&i.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=i.get(l);if(u===void 0)i.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var _a=class n extends et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,d=t/c,f=[],_=[],v=[],m=[];for(let p=0;p<h;p++){let R=p*d-a;for(let M=0;M<l;M++){let I=M*u-r;_.push(I,-R,0),v.push(0,0,1),m.push(M/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let R=0;R<o;R++){let M=R+l*p,I=R+l*(p+1),V=R+1+l*(p+1),g=R+1+l*p;f.push(M,I,g),f.push(I,V,g)}this.setIndex(f),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,af=`#ifdef USE_ALPHAHASH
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
#endif`,lf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hf=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,uf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,df=`#ifdef USE_AOMAP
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
#endif`,ff=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pf=`#ifdef USE_BATCHING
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
#endif`,mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,gf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_f=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,vf=`#ifdef USE_BUMPMAP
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ef=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Rf=`#define PI 3.141592653589793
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
} // validated`,Pf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lf=`vec3 transformedNormal = objectNormal;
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
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Uf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ff=`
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
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,kf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zf=`#ifdef USE_ENVMAP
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
#endif`,Vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,$f=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jf=`uniform bool receiveShadow;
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
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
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
#endif`,rp=`struct PhysicalMaterial {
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
}`,op=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Mp=`#ifdef USE_MORPHTARGETS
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
#endif`,Sp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ap=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cp=`#ifdef USE_NORMALMAP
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
#endif`,Rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Up=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wp=`float getShadowMask() {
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
}`,Xp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qp=`#ifdef USE_SKINNING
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
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qp=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`#include <common>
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
}`,dm=`#if DEPTH_PACKING == 3200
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
}`,fm=`#define DISTANCE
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
}`,pm=`#define DISTANCE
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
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
}`,xm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,vm=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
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
}`,Sm=`#define MATCAP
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
}`,wm=`#define MATCAP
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
}`,Em=`#define NORMAL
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
}`,Tm=`#define NORMAL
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
}`,Am=`#define PHONG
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
}`,Cm=`#define PHONG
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
}`,Rm=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Im=`#define TOON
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
}`,Um=`uniform float size;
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
}`,Dm=`uniform vec3 diffuse;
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
}`,Nm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Fm=`uniform float rotation;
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
}`,Bm=`uniform vec3 diffuse;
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
}`,Fe={alphahash_fragment:of,alphahash_pars_fragment:af,alphamap_fragment:lf,alphamap_pars_fragment:cf,alphatest_fragment:hf,alphatest_pars_fragment:uf,aomap_fragment:df,aomap_pars_fragment:ff,batching_pars_vertex:pf,batching_vertex:mf,begin_vertex:gf,beginnormal_vertex:_f,bsdfs:xf,iridescence_fragment:yf,bumpmap_pars_fragment:vf,clipping_planes_fragment:bf,clipping_planes_pars_fragment:Mf,clipping_planes_pars_vertex:Sf,clipping_planes_vertex:wf,color_fragment:Ef,color_pars_fragment:Tf,color_pars_vertex:Af,color_vertex:Cf,common:Rf,cube_uv_reflection_fragment:Pf,defaultnormal_vertex:Lf,displacementmap_pars_vertex:If,displacementmap_vertex:Uf,emissivemap_fragment:Df,emissivemap_pars_fragment:Nf,colorspace_fragment:Of,colorspace_pars_fragment:Ff,envmap_fragment:Bf,envmap_common_pars_fragment:kf,envmap_pars_fragment:zf,envmap_pars_vertex:Vf,envmap_physical_pars_fragment:Qf,envmap_vertex:Hf,fog_vertex:Gf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Yf,lightmap_fragment:$f,lightmap_pars_fragment:Zf,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:Kf,lights_pars_begin:jf,lights_toon_fragment:ep,lights_toon_pars_fragment:tp,lights_phong_fragment:np,lights_phong_pars_fragment:ip,lights_physical_fragment:sp,lights_physical_pars_fragment:rp,lights_fragment_begin:op,lights_fragment_maps:ap,lights_fragment_end:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:dp,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:xp,morphcolor_vertex:yp,morphnormal_vertex:vp,morphtarget_pars_vertex:bp,morphtarget_vertex:Mp,normal_fragment_begin:Sp,normal_fragment_maps:wp,normal_pars_fragment:Ep,normal_pars_vertex:Tp,normal_vertex:Ap,normalmap_pars_fragment:Cp,clearcoat_normal_fragment_begin:Rp,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Ip,opaque_fragment:Up,packing:Dp,premultiplied_alpha_fragment:Np,project_vertex:Op,dithering_fragment:Fp,dithering_pars_fragment:Bp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Gp,shadowmask_pars_fragment:Wp,skinbase_vertex:Xp,skinning_pars_vertex:qp,skinning_vertex:Yp,skinnormal_vertex:$p,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:Kp,tonemapping_pars_fragment:jp,transmission_fragment:Qp,transmission_pars_fragment:em,uv_pars_fragment:tm,uv_pars_vertex:nm,uv_vertex:im,worldpos_vertex:sm,background_vert:rm,background_frag:om,backgroundCube_vert:am,backgroundCube_frag:lm,cube_vert:cm,cube_frag:hm,depth_vert:um,depth_frag:dm,distanceRGBA_vert:fm,distanceRGBA_frag:pm,equirect_vert:mm,equirect_frag:gm,linedashed_vert:_m,linedashed_frag:xm,meshbasic_vert:ym,meshbasic_frag:vm,meshlambert_vert:bm,meshlambert_frag:Mm,meshmatcap_vert:Sm,meshmatcap_frag:wm,meshnormal_vert:Em,meshnormal_frag:Tm,meshphong_vert:Am,meshphong_frag:Cm,meshphysical_vert:Rm,meshphysical_frag:Pm,meshtoon_vert:Lm,meshtoon_frag:Im,points_vert:Um,points_frag:Dm,shadow_vert:Nm,shadow_frag:Om,sprite_vert:Fm,sprite_frag:Bm},ae={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},Ht={basic:{uniforms:kt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.fog]),vertexShader:Fe.meshbasic_vert,fragmentShader:Fe.meshbasic_frag},lambert:{uniforms:kt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new We(0)}}]),vertexShader:Fe.meshlambert_vert,fragmentShader:Fe.meshlambert_frag},phong:{uniforms:kt([ae.common,ae.specularmap,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,ae.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:Fe.meshphong_vert,fragmentShader:Fe.meshphong_frag},standard:{uniforms:kt([ae.common,ae.envmap,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.roughnessmap,ae.metalnessmap,ae.fog,ae.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag},toon:{uniforms:kt([ae.common,ae.aomap,ae.lightmap,ae.emissivemap,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.gradientmap,ae.fog,ae.lights,{emissive:{value:new We(0)}}]),vertexShader:Fe.meshtoon_vert,fragmentShader:Fe.meshtoon_frag},matcap:{uniforms:kt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,ae.fog,{matcap:{value:null}}]),vertexShader:Fe.meshmatcap_vert,fragmentShader:Fe.meshmatcap_frag},points:{uniforms:kt([ae.points,ae.fog]),vertexShader:Fe.points_vert,fragmentShader:Fe.points_frag},dashed:{uniforms:kt([ae.common,ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Fe.linedashed_vert,fragmentShader:Fe.linedashed_frag},depth:{uniforms:kt([ae.common,ae.displacementmap]),vertexShader:Fe.depth_vert,fragmentShader:Fe.depth_frag},normal:{uniforms:kt([ae.common,ae.bumpmap,ae.normalmap,ae.displacementmap,{opacity:{value:1}}]),vertexShader:Fe.meshnormal_vert,fragmentShader:Fe.meshnormal_frag},sprite:{uniforms:kt([ae.sprite,ae.fog]),vertexShader:Fe.sprite_vert,fragmentShader:Fe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Fe.background_vert,fragmentShader:Fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Fe.backgroundCube_vert,fragmentShader:Fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Fe.cube_vert,fragmentShader:Fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Fe.equirect_vert,fragmentShader:Fe.equirect_frag},distanceRGBA:{uniforms:kt([ae.common,ae.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Fe.distanceRGBA_vert,fragmentShader:Fe.distanceRGBA_frag},shadow:{uniforms:kt([ae.lights,ae.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Fe.shadow_vert,fragmentShader:Fe.shadow_frag}};Ht.physical={uniforms:kt([Ht.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Fe.meshphysical_vert,fragmentShader:Fe.meshphysical_frag};var ar={r:0,b:0,g:0};function km(n,e,t,i,s,r,a){let o=new We(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function _(m,p){let R=!1,M=p.isScene===!0?p.background:null;M&&M.isTexture&&(M=(p.backgroundBlurriness>0?t:e).get(M)),M===null?v(o,c):M&&M.isColor&&(v(M,1),R=!0);let I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||R)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===jr)?(h===void 0&&(h=new xt(new Ms(1,1,1),new pn({name:"BackgroundCubeMaterial",uniforms:$i(Ht.backgroundCube.uniforms),vertexShader:Ht.backgroundCube.vertexShader,fragmentShader:Ht.backgroundCube.fragmentShader,side:Xt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(V,g,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Qe.getTransfer(M.colorSpace)!==rt,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xt(new _a(2,2),new pn({name:"BackgroundMaterial",uniforms:$i(Ht.background.uniforms),vertexShader:Ht.background.vertexShader,fragmentShader:Ht.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(M.colorSpace)!==rt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function v(m,p){m.getRGB(ar,Ah(n)),i.buffers.color.setClear(ar.r,ar.g,ar.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,v(o,c)},render:_}}function zm(n,e,t,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function u(E,O,k,C,S){let D=!1;if(a){let Y=v(C,k,O);l!==Y&&(l=Y,f(l.object)),D=p(E,C,k,S),D&&R(E,C,k,S)}else{let Y=O.wireframe===!0;(l.geometry!==C.id||l.program!==k.id||l.wireframe!==Y)&&(l.geometry=C.id,l.program=k.id,l.wireframe=Y,D=!0)}S!==null&&t.update(S,n.ELEMENT_ARRAY_BUFFER),(D||h)&&(h=!1,A(E,O,k,C),S!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(S).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(E){return i.isWebGL2?n.bindVertexArray(E):r.bindVertexArrayOES(E)}function _(E){return i.isWebGL2?n.deleteVertexArray(E):r.deleteVertexArrayOES(E)}function v(E,O,k){let C=k.wireframe===!0,S=o[E.id];S===void 0&&(S={},o[E.id]=S);let D=S[O.id];D===void 0&&(D={},S[O.id]=D);let Y=D[C];return Y===void 0&&(Y=m(d()),D[C]=Y),Y}function m(E){let O=[],k=[],C=[];for(let S=0;S<s;S++)O[S]=0,k[S]=0,C[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:C,object:E,attributes:{},index:null}}function p(E,O,k,C){let S=l.attributes,D=O.attributes,Y=0,G=k.getAttributes();for(let $ in G)if(G[$].location>=0){let X=S[$],Q=D[$];if(Q===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),X===void 0||X.attribute!==Q||Q&&X.data!==Q.data)return!0;Y++}return l.attributesNum!==Y||l.index!==C}function R(E,O,k,C){let S={},D=O.attributes,Y=0,G=k.getAttributes();for(let $ in G)if(G[$].location>=0){let X=D[$];X===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(X=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(X=E.instanceColor));let Q={};Q.attribute=X,X&&X.data&&(Q.data=X.data),S[$]=Q,Y++}l.attributes=S,l.attributesNum=Y,l.index=C}function M(){let E=l.newAttributes;for(let O=0,k=E.length;O<k;O++)E[O]=0}function I(E){V(E,0)}function V(E,O){let k=l.newAttributes,C=l.enabledAttributes,S=l.attributeDivisors;k[E]=1,C[E]===0&&(n.enableVertexAttribArray(E),C[E]=1),S[E]!==O&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](E,O),S[E]=O)}function g(){let E=l.newAttributes,O=l.enabledAttributes;for(let k=0,C=O.length;k<C;k++)O[k]!==E[k]&&(n.disableVertexAttribArray(k),O[k]=0)}function x(E,O,k,C,S,D,Y){Y===!0?n.vertexAttribIPointer(E,O,k,S,D):n.vertexAttribPointer(E,O,k,C,S,D)}function A(E,O,k,C){if(i.isWebGL2===!1&&(E.isInstancedMesh||C.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;M();let S=C.attributes,D=k.getAttributes(),Y=O.defaultAttributeValues;for(let G in D){let $=D[G];if($.location>=0){let W=S[G];if(W===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let X=W.normalized,Q=W.itemSize,te=t.get(W);if(te===void 0)continue;let ce=te.buffer,ve=te.type,Pe=te.bytesPerElement,xe=i.isWebGL2===!0&&(ve===n.INT||ve===n.UNSIGNED_INT||W.gpuType===ph);if(W.isInterleavedBufferAttribute){let Ye=W.data,Z=Ye.stride,Nt=W.offset;if(Ye.isInstancedInterleavedBuffer){for(let we=0;we<$.locationSize;we++)V($.location+we,Ye.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Ye.meshPerAttribute*Ye.count)}else for(let we=0;we<$.locationSize;we++)I($.location+we);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let we=0;we<$.locationSize;we++)x($.location+we,Q/$.locationSize,ve,X,Z*Pe,(Nt+Q/$.locationSize*we)*Pe,xe)}else{if(W.isInstancedBufferAttribute){for(let Ye=0;Ye<$.locationSize;Ye++)V($.location+Ye,W.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let Ye=0;Ye<$.locationSize;Ye++)I($.location+Ye);n.bindBuffer(n.ARRAY_BUFFER,ce);for(let Ye=0;Ye<$.locationSize;Ye++)x($.location+Ye,Q/$.locationSize,ve,X,Q*Pe,Q/$.locationSize*Ye*Pe,xe)}}else if(Y!==void 0){let X=Y[G];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv($.location,X);break;case 3:n.vertexAttrib3fv($.location,X);break;case 4:n.vertexAttrib4fv($.location,X);break;default:n.vertexAttrib1fv($.location,X)}}}}g()}function y(){N();for(let E in o){let O=o[E];for(let k in O){let C=O[k];for(let S in C)_(C[S].object),delete C[S];delete O[k]}delete o[E]}}function b(E){if(o[E.id]===void 0)return;let O=o[E.id];for(let k in O){let C=O[k];for(let S in C)_(C[S].object),delete C[S];delete O[k]}delete o[E.id]}function U(E){for(let O in o){let k=o[O];if(k[E.id]===void 0)continue;let C=k[E.id];for(let S in C)_(C[S].object),delete C[S];delete k[E.id]}}function N(){H(),h=!0,l!==c&&(l=c,f(l.object))}function H(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:N,resetDefaultState:H,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:U,initAttributes:M,enableAttribute:I,disableUnusedAttributes:g}}function Vm(n,e,t,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),t.update(u,r,1)}function c(h,u,d){if(d===0)return;let f,_;if(s)f=n,_="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[_](r,h,u,d),t.update(u,r,d)}function l(h,u,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<d;_++)this.render(h[_],u[_]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let _=0;for(let v=0;v<d;v++)_+=u[v];t.update(_,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Hm(n,e,t){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext",o=t.precision!==void 0?t.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||e.has("WEBGL_draw_buffers"),h=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),R=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,I=a||e.has("OES_texture_float"),V=M&&I,g=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:R,vertexTextures:M,floatFragmentTextures:I,floatVertexTextures:V,maxSamples:g}}function Gm(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Qt,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||_===null||_.length===0||r&&!m)r?h(null):l();else{let R=r?0:i,M=R*4,I=p.clippingState||null;c.value=I,I=h(_,d,M,f);for(let V=0;V!==M;++V)I[V]=t[V];p.clippingState=I,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,_){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,_!==!0||m===null){let p=f+v*4,R=d.matrixWorldInverse;o.getNormalMatrix(R),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,I=f;M!==v;++M,I+=4)a.copy(u[M]).applyMatrix4(R,o),a.normal.toArray(m,I),m[I+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Wm(n){let e=new WeakMap;function t(a,o){return o===oa?a.mapping=Wi:o===aa&&(a.mapping=Xi),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===oa||o===aa)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new ga(c.height/2);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Zi=class extends Ir{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Bi=4,Ac=[.125,.215,.35,.446,.526,.582],ci=20,$o=new Zi,Cc=new We,Zo=null,Jo=0,Ko=0,ai=(1+Math.sqrt(5))/2,Oi=1/ai,Rc=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,ai,Oi),new B(0,ai,-Oi),new B(Oi,0,ai),new B(-Oi,0,ai),new B(ai,Oi,0),new B(-ai,Oi,0)],Dr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ic(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zo,Jo,Ko),e.scissorTest=!1,lr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Wi||e.mapping===Xi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel();let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:ys,format:dn,colorSpace:Nn,depthBuffer:!1},s=Pc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pc(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xm(r)),this._blurMaterial=qm(r,e,t)}return s}_compileMaterial(e){let t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,$o)}_sceneToCubeUV(e,t,i,s){let o=new Vt(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Cc),h.toneMapping=Yn,h.autoClear=!1;let f=new vn({name:"PMREM.Background",side:Xt,depthWrite:!1,depthTest:!1}),_=new xt(new Ms,f),v=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(Cc),v=!0);for(let p=0;p<6;p++){let R=p%3;R===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):R===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let M=this._cubeSize;lr(s,R*M,p>2?M:0,M,M),h.setRenderTarget(s),v&&h.render(_,o),h.render(e,o)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===Wi||e.mapping===Xi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ic()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new xt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;lr(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,$o)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Rc[(s-1)%Rc.length];this._blur(e,s-1,s,r,a)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ci-1),v=r/_,m=isFinite(r)?1+Math.floor(h*v):ci;m>ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ci}`);let p=[],R=0;for(let x=0;x<ci;++x){let A=x/v,y=Math.exp(-A*A/2);p.push(y),x===0?R+=y:x<m&&(R+=2*y)}for(let x=0;x<p.length;x++)p[x]=p[x]/R;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=_,d.mipInt.value=M-i;let I=this._sizeLods[s],V=3*I*(s>M-Bi?s-M+Bi:0),g=4*(this._cubeSize-I);lr(t,V,g,3*I,2*I),c.setRenderTarget(t),c.render(u,$o)}};function Xm(n){let e=[],t=[],i=[],s=n,r=n-Bi+1+Ac.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Bi?c=Ac[a-n+Bi-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,_=6,v=3,m=2,p=1,R=new Float32Array(v*_*f),M=new Float32Array(m*_*f),I=new Float32Array(p*_*f);for(let g=0;g<f;g++){let x=g%3*2/3-1,A=g>2?0:-1,y=[x,A,0,x+2/3,A,0,x+2/3,A+1,0,x,A,0,x+2/3,A+1,0,x,A+1,0];R.set(y,v*_*g),M.set(d,m*_*g);let b=[g,g,g,g,g,g];I.set(b,p*_*g)}let V=new et;V.setAttribute("position",new pt(R,v)),V.setAttribute("uv",new pt(M,m)),V.setAttribute("faceIndex",new pt(I,p)),e.push(V),s>Bi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Pc(n,e,t){let i=new On(n,e,t);return i.texture.mapping=jr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function lr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function qm(n,e,t){let i=new Float32Array(ci),s=new B(0,1,0);return new pn({name:"SphericalGaussianBlur",defines:{n:ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:il(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Lc(){return new pn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ic(){return new pn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function Ym(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===oa||c===aa,h=c===Wi||c===Xi;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=e.get(o);return t===null&&(t=new Dr(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),e.set(o,u),u.texture}else{if(e.has(o))return e.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){t===null&&(t=new Dr(n));let d=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function $m(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){let s=t(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zm(n,e,t,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let _ in d.attributes)e.remove(d.attributes[_]);for(let _ in d.morphAttributes){let v=d.morphAttributes[_];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let _ in d)e.update(d[_],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let _ in f){let v=f[_];for(let m=0,p=v.length;m<p;m++)e.update(v[m],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,_=u.attributes.position,v=0;if(f!==null){let R=f.array;v=f.version;for(let M=0,I=R.length;M<I;M+=3){let V=R[M+0],g=R[M+1],x=R[M+2];d.push(V,g,g,x,x,V)}}else if(_!==void 0){let R=_.array;v=_.version;for(let M=0,I=R.length/3-1;M<I;M+=3){let V=M+0,g=M+1,x=M+2;d.push(V,g,g,x,x,V)}}else return;let m=new(Eh(d)?Lr:Pr)(d,1);m.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Jm(n,e,t,i){let s=i.isWebGL2,r;function a(f){r=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,_){n.drawElements(r,_,o,f*c),t.update(_,r,1)}function u(f,_,v){if(v===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,_,o,f*c,v),t.update(_,r,v)}function d(f,_,v){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(f[p]/c,_[p]);else{m.multiDrawElementsWEBGL(r,_,0,o,f,0,v);let p=0;for(let R=0;R<v;R++)p+=_[R];t.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Km(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function jm(n,e){return n[0]-e[0]}function Qm(n,e){return Math.abs(e[1])-Math.abs(n[1])}function eg(n,e,t){let i={},s=new Float32Array(8),r=new WeakMap,a=new ht,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(e.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=f!==void 0?f.length:0,v=r.get(h);if(v===void 0||v.count!==_){let E=function(){N.dispose(),r.delete(h),h.removeEventListener("dispose",E)};v!==void 0&&v.texture.dispose();let R=h.morphAttributes.position!==void 0,M=h.morphAttributes.normal!==void 0,I=h.morphAttributes.color!==void 0,V=h.morphAttributes.position||[],g=h.morphAttributes.normal||[],x=h.morphAttributes.color||[],A=0;R===!0&&(A=1),M===!0&&(A=2),I===!0&&(A=3);let y=h.attributes.position.count*A,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let U=new Float32Array(y*b*4*_),N=new Cr(U,y,b,_);N.type=Xn,N.needsUpdate=!0;let H=A*4;for(let O=0;O<_;O++){let k=V[O],C=g[O],S=x[O],D=y*b*4*O;for(let Y=0;Y<k.count;Y++){let G=Y*H;R===!0&&(a.fromBufferAttribute(k,Y),U[D+G+0]=a.x,U[D+G+1]=a.y,U[D+G+2]=a.z,U[D+G+3]=0),M===!0&&(a.fromBufferAttribute(C,Y),U[D+G+4]=a.x,U[D+G+5]=a.y,U[D+G+6]=a.z,U[D+G+7]=0),I===!0&&(a.fromBufferAttribute(S,Y),U[D+G+8]=a.x,U[D+G+9]=a.y,U[D+G+10]=a.z,U[D+G+11]=S.itemSize===4?a.w:1)}}v={count:_,texture:N,size:new pe(y,b)},r.set(h,v),h.addEventListener("dispose",E)}let m=0;for(let R=0;R<d.length;R++)m+=d[R];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",p),u.getUniforms().setValue(n,"morphTargetInfluences",d),u.getUniforms().setValue(n,"morphTargetsTexture",v.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let f=d===void 0?0:d.length,_=i[h.id];if(_===void 0||_.length!==f){_=[];for(let M=0;M<f;M++)_[M]=[M,0];i[h.id]=_}for(let M=0;M<f;M++){let I=_[M];I[0]=M,I[1]=d[M]}_.sort(Qm);for(let M=0;M<8;M++)M<f&&_[M][1]?(o[M][0]=_[M][0],o[M][1]=_[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(jm);let v=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let M=0;M<8;M++){let I=o[M],V=I[0],g=I[1];V!==Number.MAX_SAFE_INTEGER&&g?(v&&h.getAttribute("morphTarget"+M)!==v[V]&&h.setAttribute("morphTarget"+M,v[V]),m&&h.getAttribute("morphNormal"+M)!==m[V]&&h.setAttribute("morphNormal"+M,m[V]),s[M]=g,p+=g):(v&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),m&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),s[M]=0)}let R=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(n,"morphTargetBaseInfluence",R),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function tg(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var Nr=class extends tn{constructor(e,t,i,s,r,a,o,c,l,h){if(h=h!==void 0?h:ui,h!==ui&&h!==qi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ui&&(i=Wn),i===void 0&&h===qi&&(i=hi),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:zt,this.minFilter=c!==void 0?c:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rh=new tn,Ph=new Nr(1,1);Ph.compareFunction=Sh;var Lh=new Cr,Ih=new pa,Uh=new Ur,Uc=[],Dc=[],Nc=new Float32Array(16),Oc=new Float32Array(9),Fc=new Float32Array(4);function Qi(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Uc[s];if(r===void 0&&(r=new Float32Array(s),Uc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function to(n,e){let t=Dc[e];t===void 0&&(t=new Int32Array(e),Dc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ng(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ig(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2fv(this.addr,e),vt(t,e)}}function sg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(yt(t,e))return;n.uniform3fv(this.addr,e),vt(t,e)}}function rg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4fv(this.addr,e),vt(t,e)}}function og(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(yt(t,i))return;Fc.set(i),n.uniformMatrix2fv(this.addr,!1,Fc),vt(t,i)}}function ag(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(yt(t,i))return;Oc.set(i),n.uniformMatrix3fv(this.addr,!1,Oc),vt(t,i)}}function lg(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(yt(t,i))return;Nc.set(i),n.uniformMatrix4fv(this.addr,!1,Nc),vt(t,i)}}function cg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2iv(this.addr,e),vt(t,e)}}function ug(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3iv(this.addr,e),vt(t,e)}}function dg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4iv(this.addr,e),vt(t,e)}}function fg(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function pg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(yt(t,e))return;n.uniform2uiv(this.addr,e),vt(t,e)}}function mg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(yt(t,e))return;n.uniform3uiv(this.addr,e),vt(t,e)}}function gg(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(yt(t,e))return;n.uniform4uiv(this.addr,e),vt(t,e)}}function _g(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?Ph:Rh;t.setTexture2D(e||r,s)}function xg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Ih,s)}function yg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Uh,s)}function vg(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Lh,s)}function bg(n){switch(n){case 5126:return ng;case 35664:return ig;case 35665:return sg;case 35666:return rg;case 35674:return og;case 35675:return ag;case 35676:return lg;case 5124:case 35670:return cg;case 35667:case 35671:return hg;case 35668:case 35672:return ug;case 35669:case 35673:return dg;case 5125:return fg;case 36294:return pg;case 36295:return mg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return vg}}function Mg(n,e){n.uniform1fv(this.addr,e)}function Sg(n,e){let t=Qi(e,this.size,2);n.uniform2fv(this.addr,t)}function wg(n,e){let t=Qi(e,this.size,3);n.uniform3fv(this.addr,t)}function Eg(n,e){let t=Qi(e,this.size,4);n.uniform4fv(this.addr,t)}function Tg(n,e){let t=Qi(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ag(n,e){let t=Qi(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cg(n,e){let t=Qi(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Rg(n,e){n.uniform1iv(this.addr,e)}function Pg(n,e){n.uniform2iv(this.addr,e)}function Lg(n,e){n.uniform3iv(this.addr,e)}function Ig(n,e){n.uniform4iv(this.addr,e)}function Ug(n,e){n.uniform1uiv(this.addr,e)}function Dg(n,e){n.uniform2uiv(this.addr,e)}function Ng(n,e){n.uniform3uiv(this.addr,e)}function Og(n,e){n.uniform4uiv(this.addr,e)}function Fg(n,e,t){let i=this.cache,s=e.length,r=to(t,s);yt(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Rh,r[a])}function Bg(n,e,t){let i=this.cache,s=e.length,r=to(t,s);yt(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Ih,r[a])}function kg(n,e,t){let i=this.cache,s=e.length,r=to(t,s);yt(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Uh,r[a])}function zg(n,e,t){let i=this.cache,s=e.length,r=to(t,s);yt(i,r)||(n.uniform1iv(this.addr,r),vt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lh,r[a])}function Vg(n){switch(n){case 5126:return Mg;case 35664:return Sg;case 35665:return wg;case 35666:return Eg;case 35674:return Tg;case 35675:return Ag;case 35676:return Cg;case 5124:case 35670:return Rg;case 35667:case 35671:return Pg;case 35668:case 35672:return Lg;case 35669:case 35673:return Ig;case 5125:return Ug;case 36294:return Dg;case 36295:return Ng;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return kg;case 36289:case 36303:case 36311:case 36292:return zg}}var xa=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=bg(t.type)}},ya=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vg(t.type)}},va=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},jo=/(\w+)(\])?(\[|\.)?/g;function Bc(n,e){n.seq.push(e),n.map[e.id]=e}function Hg(n,e,t){let i=n.name,s=i.length;for(jo.lastIndex=0;;){let r=jo.exec(i),a=jo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bc(t,l===void 0?new xa(o,n,e):new ya(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new va(o),Bc(t,u)),t=u}}}var Gi=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Hg(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function kc(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gg=37297,Wg=0;function Xg(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function qg(n){let e=Qe.getPrimaries(Qe.workingColorSpace),t=Qe.getPrimaries(n),i;switch(e===t?i="":e===Mr&&t===br?i="LinearDisplayP3ToLinearSRGB":e===br&&t===Mr&&(i="LinearSRGBToLinearDisplayP3"),n){case Nn:case Qr:return[i,"LinearTransferOETF"];case Tt:case tl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function zc(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Xg(n.getShaderSource(e),a)}else return s}function Yg(n,e){let t=qg(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function $g(n,e){let t;switch(e){case Qu:t="Linear";break;case ed:t="Reinhard";break;case td:t="OptimizedCineon";break;case nd:t="ACESFilmic";break;case sd:t="AgX";break;case id:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Zg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ki).join(`
`)}function Jg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ki).join(`
`)}function Kg(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jg(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ki(n){return n!==""}function Vc(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Qg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ba(n){return n.replace(Qg,t0)}var e0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function t0(n,e){let t=Fe[e];if(t===void 0){let i=e0.get(e);if(i!==void 0)t=Fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ba(t)}var n0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(n){return n.replace(n0,i0)}function i0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wc(n){let e="precision "+n.precision+` float;
precision `+n.precision+" int;";return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function s0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Au?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Un&&(e="SHADOWMAP_TYPE_VSM"),e}function r0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Wi:case Xi:e="ENVMAP_TYPE_CUBE";break;case jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function o0(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Xi&&(e="ENVMAP_MODE_REFRACTION"),e}function a0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Ku:e="ENVMAP_BLENDING_MIX";break;case ju:e="ENVMAP_BLENDING_ADD";break}return e}function l0(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function c0(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=s0(t),l=r0(t),h=o0(t),u=a0(t),d=l0(t),f=t.isWebGL2?"":Zg(t),_=Jg(t),v=Kg(r),m=s.createProgram(),p,R,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ki).join(`
`),p.length>0&&(p+=`
`),R=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(ki).join(`
`),R.length>0&&(R+=`
`)):(p=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ki).join(`
`),R=[f,Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?Fe.tonemapping_pars_fragment:"",t.toneMapping!==Yn?$g("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Fe.colorspace_pars_fragment,Yg("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ki).join(`
`)),a=ba(a),a=Vc(a,t),a=Hc(a,t),o=ba(o),o=Vc(o,t),o=Hc(o,t),a=Gc(a),o=Gc(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,R=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R);let I=M+p+a,V=M+R+o,g=kc(s,s.VERTEX_SHADER,I),x=kc(s,s.FRAGMENT_SHADER,V);s.attachShader(m,g),s.attachShader(m,x),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(N){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(m).trim(),E=s.getShaderInfoLog(g).trim(),O=s.getShaderInfoLog(x).trim(),k=!0,C=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,g,x);else{let S=zc(s,g,"vertex"),D=zc(s,x,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Program Info Log: `+H+`
`+S+`
`+D)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(E===""||O==="")&&(C=!1);C&&(N.diagnostics={runnable:k,programLog:H,vertexShader:{log:E,prefix:p},fragmentShader:{log:O,prefix:R}})}s.deleteShader(g),s.deleteShader(x),y=new Gi(s,m),b=jg(s,m)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(m,Gg)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Wg++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=g,this.fragmentShader=x,this}var h0=0,Ma=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Sa(e),t.set(e,i)),i}},Sa=class{constructor(e){this.id=h0++,this.code=e,this.usedTimes=0}};function u0(n,e,t,i,s,r,a){let o=new bs,c=new Ma,l=[],h=s.isWebGL2,u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return y===0?"uv":`uv${y}`}function m(y,b,U,N,H){let E=N.fog,O=H.geometry,k=y.isMeshStandardMaterial?N.environment:null,C=(y.isMeshStandardMaterial?t:e).get(y.envMap||k),S=C&&C.mapping===jr?C.image.height:null,D=_[y.type];y.precision!==null&&(f=s.getMaxPrecision(y.precision),f!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",f,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,G=Y!==void 0?Y.length:0,$=0;O.morphAttributes.position!==void 0&&($=1),O.morphAttributes.normal!==void 0&&($=2),O.morphAttributes.color!==void 0&&($=3);let W,X,Q,te;if(D){let Ot=Ht[D];W=Ot.vertexShader,X=Ot.fragmentShader}else W=y.vertexShader,X=y.fragmentShader,c.update(y),Q=c.getVertexShaderID(y),te=c.getFragmentShaderID(y);let ce=n.getRenderTarget(),ve=H.isInstancedMesh===!0,Pe=H.isBatchedMesh===!0,xe=!!y.map,Ye=!!y.matcap,Z=!!C,Nt=!!y.aoMap,we=!!y.lightMap,Ue=!!y.bumpMap,ye=!!y.normalMap,at=!!y.displacementMap,Be=!!y.emissiveMap,L=!!y.metalnessMap,w=!!y.roughnessMap,K=y.anisotropy>0,se=y.clearcoat>0,ie=y.iridescence>0,re=y.sheen>0,be=y.transmission>0,de=K&&!!y.anisotropyMap,ge=se&&!!y.clearcoatMap,Ae=se&&!!y.clearcoatNormalMap,ke=se&&!!y.clearcoatRoughnessMap,ne=ie&&!!y.iridescenceMap,Ke=ie&&!!y.iridescenceThicknessMap,qe=re&&!!y.sheenColorMap,Ie=re&&!!y.sheenRoughnessMap,Se=!!y.specularMap,_e=!!y.specularColorMap,Oe=!!y.specularIntensityMap,Je=be&&!!y.transmissionMap,ut=be&&!!y.thicknessMap,Ve=!!y.gradientMap,le=!!y.alphaMap,z=y.alphaTest>0,he=!!y.alphaHash,ue=!!y.extensions,Ce=!!O.attributes.uv1,Ee=!!O.attributes.uv2,nt=!!O.attributes.uv3,it=Yn;return y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(it=n.toneMapping),{isWebGL2:h,shaderID:D,shaderType:y.type,shaderName:y.name,vertexShader:W,fragmentShader:X,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:te,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:f,batching:Pe,instancing:ve,instancingColor:ve&&H.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Nn,map:xe,matcap:Ye,envMap:Z,envMapMode:Z&&C.mapping,envMapCubeUVHeight:S,aoMap:Nt,lightMap:we,bumpMap:Ue,normalMap:ye,displacementMap:d&&at,emissiveMap:Be,normalMapObjectSpace:ye&&y.normalMapType===gd,normalMapTangentSpace:ye&&y.normalMapType===Mh,metalnessMap:L,roughnessMap:w,anisotropy:K,anisotropyMap:de,clearcoat:se,clearcoatMap:ge,clearcoatNormalMap:Ae,clearcoatRoughnessMap:ke,iridescence:ie,iridescenceMap:ne,iridescenceThicknessMap:Ke,sheen:re,sheenColorMap:qe,sheenRoughnessMap:Ie,specularMap:Se,specularColorMap:_e,specularIntensityMap:Oe,transmission:be,transmissionMap:Je,thicknessMap:ut,gradientMap:Ve,opaque:y.transparent===!1&&y.blending===Vi,alphaMap:le,alphaTest:z,alphaHash:he,combine:y.combine,mapUv:xe&&v(y.map.channel),aoMapUv:Nt&&v(y.aoMap.channel),lightMapUv:we&&v(y.lightMap.channel),bumpMapUv:Ue&&v(y.bumpMap.channel),normalMapUv:ye&&v(y.normalMap.channel),displacementMapUv:at&&v(y.displacementMap.channel),emissiveMapUv:Be&&v(y.emissiveMap.channel),metalnessMapUv:L&&v(y.metalnessMap.channel),roughnessMapUv:w&&v(y.roughnessMap.channel),anisotropyMapUv:de&&v(y.anisotropyMap.channel),clearcoatMapUv:ge&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ke&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ke&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&v(y.sheenRoughnessMap.channel),specularMapUv:Se&&v(y.specularMap.channel),specularColorMapUv:_e&&v(y.specularColorMap.channel),specularIntensityMapUv:Oe&&v(y.specularIntensityMap.channel),transmissionMapUv:Je&&v(y.transmissionMap.channel),thicknessMapUv:ut&&v(y.thicknessMap.channel),alphaMapUv:le&&v(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||K),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Ce,vertexUv2s:Ee,vertexUv3s:nt,pointsUvs:H.isPoints===!0&&!!O.attributes.uv&&(xe||le),fog:!!E,useFog:y.fog===!0,fogExp2:E&&E.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:H.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:$,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,useLegacyLights:n._useLegacyLights,decodeVideoTexture:xe&&y.map.isVideoTexture===!0&&Qe.getTransfer(y.map.colorSpace)===rt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Wt,flipSided:y.side===Xt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ue&&y.extensions.derivatives===!0,extensionFragDepth:ue&&y.extensions.fragDepth===!0,extensionDrawBuffers:ue&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ue&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ue&&y.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function p(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)b.push(U),b.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(R(b,y),M(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function R(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function M(y,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),y.push(o.mask)}function I(y){let b=_[y.type],U;if(b){let N=Ht[b];U=eo.clone(N.uniforms)}else U=y.uniforms;return U}function V(y,b){let U;for(let N=0,H=l.length;N<H;N++){let E=l[N];if(E.cacheKey===b){U=E,++U.usedTimes;break}}return U===void 0&&(U=new c0(n,b,y,r),l.push(U)),U}function g(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),y.destroy()}}function x(y){c.remove(y)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:I,acquireProgram:V,releaseProgram:g,releaseShaderCache:x,programs:l,dispose:A}}function d0(){let n=new WeakMap;function e(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function t(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:s}}function f0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Xc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function qc(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,_,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:_,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function o(u,d,f,_,v,m){let p=a(u,d,f,_,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(u,d,f,_,v,m){let p=a(u,d,f,_,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||f0),i.length>1&&i.sort(d||Xc),s.length>1&&s.sort(d||Xc)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function p0(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new qc,n.set(i,[a])):s>=r.length?(a=new qc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function m0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new We};break;case"SpotLight":t={position:new B,direction:new B,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function g0(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var _0=0;function x0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function y0(n,e){let t=new m0,i=g0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,a=new Ze,o=new Ze;function c(h,u){let d=0,f=0,_=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let v=0,m=0,p=0,R=0,M=0,I=0,V=0,g=0,x=0,A=0,y=0;h.sort(x0);let b=u===!0?Math.PI:1;for(let N=0,H=h.length;N<H;N++){let E=h[N],O=E.color,k=E.intensity,C=E.distance,S=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=O.r*k*b,f+=O.g*k*b,_+=O.b*k*b;else if(E.isLightProbe){for(let D=0;D<9;D++)s.probe[D].addScaledVector(E.sh.coefficients[D],k);y++}else if(E.isDirectionalLight){let D=t.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity*b),E.castShadow){let Y=E.shadow,G=i.get(E);G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,s.directionalShadow[v]=G,s.directionalShadowMap[v]=S,s.directionalShadowMatrix[v]=E.shadow.matrix,I++}s.directional[v]=D,v++}else if(E.isSpotLight){let D=t.get(E);D.position.setFromMatrixPosition(E.matrixWorld),D.color.copy(O).multiplyScalar(k*b),D.distance=C,D.coneCos=Math.cos(E.angle),D.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),D.decay=E.decay,s.spot[p]=D;let Y=E.shadow;if(E.map&&(s.spotLightMap[x]=E.map,x++,Y.updateMatrices(E),E.castShadow&&A++),s.spotLightMatrix[p]=Y.matrix,E.castShadow){let G=i.get(E);G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,s.spotShadow[p]=G,s.spotShadowMap[p]=S,g++}p++}else if(E.isRectAreaLight){let D=t.get(E);D.color.copy(O).multiplyScalar(k),D.halfWidth.set(E.width*.5,0,0),D.halfHeight.set(0,E.height*.5,0),s.rectArea[R]=D,R++}else if(E.isPointLight){let D=t.get(E);if(D.color.copy(E.color).multiplyScalar(E.intensity*b),D.distance=E.distance,D.decay=E.decay,E.castShadow){let Y=E.shadow,G=i.get(E);G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,s.pointShadow[m]=G,s.pointShadowMap[m]=S,s.pointShadowMatrix[m]=E.shadow.matrix,V++}s.point[m]=D,m++}else if(E.isHemisphereLight){let D=t.get(E);D.skyColor.copy(E.color).multiplyScalar(k*b),D.groundColor.copy(E.groundColor).multiplyScalar(k*b),s.hemi[M]=D,M++}}R>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ae.LTC_FLOAT_1,s.rectAreaLTC2=ae.LTC_FLOAT_2):(s.rectAreaLTC1=ae.LTC_HALF_1,s.rectAreaLTC2=ae.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ae.LTC_FLOAT_1,s.rectAreaLTC2=ae.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ae.LTC_HALF_1,s.rectAreaLTC2=ae.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=_;let U=s.hash;(U.directionalLength!==v||U.pointLength!==m||U.spotLength!==p||U.rectAreaLength!==R||U.hemiLength!==M||U.numDirectionalShadows!==I||U.numPointShadows!==V||U.numSpotShadows!==g||U.numSpotMaps!==x||U.numLightProbes!==y)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=R,s.point.length=m,s.hemi.length=M,s.directionalShadow.length=I,s.directionalShadowMap.length=I,s.pointShadow.length=V,s.pointShadowMap.length=V,s.spotShadow.length=g,s.spotShadowMap.length=g,s.directionalShadowMatrix.length=I,s.pointShadowMatrix.length=V,s.spotLightMatrix.length=g+x-A,s.spotLightMap.length=x,s.numSpotLightShadowsWithMaps=A,s.numLightProbes=y,U.directionalLength=v,U.pointLength=m,U.spotLength=p,U.rectAreaLength=R,U.hemiLength=M,U.numDirectionalShadows=I,U.numPointShadows=V,U.numSpotShadows=g,U.numSpotMaps=x,U.numLightProbes=y,s.version=_0++)}function l(h,u){let d=0,f=0,_=0,v=0,m=0,p=u.matrixWorldInverse;for(let R=0,M=h.length;R<M;R++){let I=h[R];if(I.isDirectionalLight){let V=s.directional[d];V.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),V.direction.sub(r),V.direction.transformDirection(p),d++}else if(I.isSpotLight){let V=s.spot[_];V.position.setFromMatrixPosition(I.matrixWorld),V.position.applyMatrix4(p),V.direction.setFromMatrixPosition(I.matrixWorld),r.setFromMatrixPosition(I.target.matrixWorld),V.direction.sub(r),V.direction.transformDirection(p),_++}else if(I.isRectAreaLight){let V=s.rectArea[v];V.position.setFromMatrixPosition(I.matrixWorld),V.position.applyMatrix4(p),o.identity(),a.copy(I.matrixWorld),a.premultiply(p),o.extractRotation(a),V.halfWidth.set(I.width*.5,0,0),V.halfHeight.set(0,I.height*.5,0),V.halfWidth.applyMatrix4(o),V.halfHeight.applyMatrix4(o),v++}else if(I.isPointLight){let V=s.point[f];V.position.setFromMatrixPosition(I.matrixWorld),V.position.applyMatrix4(p),f++}else if(I.isHemisphereLight){let V=s.hemi[m];V.direction.setFromMatrixPosition(I.matrixWorld),V.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Yc(n,e){let t=new y0(n,e),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function c(u){t.setup(i,u)}function l(u){t.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:t},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function v0(n,e){let t=new WeakMap;function i(r,a=0){let o=t.get(r),c;return o===void 0?(c=new Yc(n,e),t.set(r,[c])):a>=o.length?(c=new Yc(n,e),o.push(c)):c=o[a],c}function s(){t=new WeakMap}return{get:i,dispose:s}}var wa=class extends Fn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ea=class extends Fn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},b0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,M0=`uniform sampler2D shadow_pass;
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
}`;function S0(n,e,t){let i=new Ss,s=new pe,r=new pe,a=new ht,o=new wa({depthPacking:md}),c=new Ea,l={},h=t.maxTextureSize,u={[Zn]:Xt,[Xt]:Zn,[Wt]:Wt},d=new pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:b0,fragmentShader:M0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let _=new et;_.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new xt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let p=this.type;this.render=function(g,x,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||g.length===0)return;let y=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),N=n.state;N.setBlending(qn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=p!==Un&&this.type===Un,E=p===Un&&this.type!==Un;for(let O=0,k=g.length;O<k;O++){let C=g[O],S=C.shadow;if(S===void 0){console.warn("THREE.WebGLShadowMap:",C,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;s.copy(S.mapSize);let D=S.getFrameExtents();if(s.multiply(D),r.copy(S.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,S.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,S.mapSize.y=r.y)),S.map===null||H===!0||E===!0){let G=this.type!==Un?{minFilter:zt,magFilter:zt}:{};S.map!==null&&S.map.dispose(),S.map=new On(s.x,s.y,G),S.map.texture.name=C.name+".shadowMap",S.camera.updateProjectionMatrix()}n.setRenderTarget(S.map),n.clear();let Y=S.getViewportCount();for(let G=0;G<Y;G++){let $=S.getViewport(G);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),N.viewport(a),S.updateMatrices(C,G),i=S.getFrustum(),I(x,A,S.camera,C,this.type)}S.isPointLightShadow!==!0&&this.type===Un&&R(S,A),S.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,b,U)};function R(g,x){let A=e.update(v);d.defines.VSM_SAMPLES!==g.blurSamples&&(d.defines.VSM_SAMPLES=g.blurSamples,f.defines.VSM_SAMPLES=g.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),g.mapPass===null&&(g.mapPass=new On(s.x,s.y)),d.uniforms.shadow_pass.value=g.map.texture,d.uniforms.resolution.value=g.mapSize,d.uniforms.radius.value=g.radius,n.setRenderTarget(g.mapPass),n.clear(),n.renderBufferDirect(x,null,A,d,v,null),f.uniforms.shadow_pass.value=g.mapPass.texture,f.uniforms.resolution.value=g.mapSize,f.uniforms.radius.value=g.radius,n.setRenderTarget(g.map),n.clear(),n.renderBufferDirect(x,null,A,f,v,null)}function M(g,x,A,y){let b=null,U=A.isPointLight===!0?g.customDistanceMaterial:g.customDepthMaterial;if(U!==void 0)b=U;else if(b=A.isPointLight===!0?c:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0){let N=b.uuid,H=x.uuid,E=l[N];E===void 0&&(E={},l[N]=E);let O=E[H];O===void 0&&(O=b.clone(),E[H]=O,x.addEventListener("dispose",V)),b=O}if(b.visible=x.visible,b.wireframe=x.wireframe,y===Un?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=n.properties.get(b);N.light=A}return b}function I(g,x,A,y,b){if(g.visible===!1)return;if(g.layers.test(x.layers)&&(g.isMesh||g.isLine||g.isPoints)&&(g.castShadow||g.receiveShadow&&b===Un)&&(!g.frustumCulled||i.intersectsObject(g))){g.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,g.matrixWorld);let H=e.update(g),E=g.material;if(Array.isArray(E)){let O=H.groups;for(let k=0,C=O.length;k<C;k++){let S=O[k],D=E[S.materialIndex];if(D&&D.visible){let Y=M(g,D,y,b);g.onBeforeShadow(n,g,x,A,H,Y,S),n.renderBufferDirect(A,null,H,Y,g,S),g.onAfterShadow(n,g,x,A,H,Y,S)}}}else if(E.visible){let O=M(g,E,y,b);g.onBeforeShadow(n,g,x,A,H,O,null),n.renderBufferDirect(A,null,H,O,g,null),g.onAfterShadow(n,g,x,A,H,O,null)}}let N=g.children;for(let H=0,E=N.length;H<E;H++)I(N[H],x,A,y,b)}function V(g){g.target.removeEventListener("dispose",V);for(let A in l){let y=l[A],b=g.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function w0(n,e,t){let i=t.isWebGL2;function s(){let z=!1,he=new ht,ue=null,Ce=new ht(0,0,0,0);return{setMask:function(Ee){ue!==Ee&&!z&&(n.colorMask(Ee,Ee,Ee,Ee),ue=Ee)},setLocked:function(Ee){z=Ee},setClear:function(Ee,nt,it,bt,Ot){Ot===!0&&(Ee*=bt,nt*=bt,it*=bt),he.set(Ee,nt,it,bt),Ce.equals(he)===!1&&(n.clearColor(Ee,nt,it,bt),Ce.copy(he))},reset:function(){z=!1,ue=null,Ce.set(-1,0,0,0)}}}function r(){let z=!1,he=null,ue=null,Ce=null;return{setTest:function(Ee){Ee?Pe(n.DEPTH_TEST):xe(n.DEPTH_TEST)},setMask:function(Ee){he!==Ee&&!z&&(n.depthMask(Ee),he=Ee)},setFunc:function(Ee){if(ue!==Ee){switch(Ee){case Wu:n.depthFunc(n.NEVER);break;case Xu:n.depthFunc(n.ALWAYS);break;case qu:n.depthFunc(n.LESS);break;case _r:n.depthFunc(n.LEQUAL);break;case Yu:n.depthFunc(n.EQUAL);break;case $u:n.depthFunc(n.GEQUAL);break;case Zu:n.depthFunc(n.GREATER);break;case Ju:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=Ee}},setLocked:function(Ee){z=Ee},setClear:function(Ee){Ce!==Ee&&(n.clearDepth(Ee),Ce=Ee)},reset:function(){z=!1,he=null,ue=null,Ce=null}}}function a(){let z=!1,he=null,ue=null,Ce=null,Ee=null,nt=null,it=null,bt=null,Ot=null;return{setTest:function(st){z||(st?Pe(n.STENCIL_TEST):xe(n.STENCIL_TEST))},setMask:function(st){he!==st&&!z&&(n.stencilMask(st),he=st)},setFunc:function(st,Ft,_n){(ue!==st||Ce!==Ft||Ee!==_n)&&(n.stencilFunc(st,Ft,_n),ue=st,Ce=Ft,Ee=_n)},setOp:function(st,Ft,_n){(nt!==st||it!==Ft||bt!==_n)&&(n.stencilOp(st,Ft,_n),nt=st,it=Ft,bt=_n)},setLocked:function(st){z=st},setClear:function(st){Ot!==st&&(n.clearStencil(st),Ot=st)},reset:function(){z=!1,he=null,ue=null,Ce=null,Ee=null,nt=null,it=null,bt=null,Ot=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},f={},_=new WeakMap,v=[],m=null,p=!1,R=null,M=null,I=null,V=null,g=null,x=null,A=null,y=new We(0,0,0),b=0,U=!1,N=null,H=null,E=null,O=null,k=null,C=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),S=!1,D=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(Y)[1]),S=D>=1):Y.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),S=D>=2);let G=null,$={},W=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),Q=new ht().fromArray(W),te=new ht().fromArray(X);function ce(z,he,ue,Ce){let Ee=new Uint8Array(4),nt=n.createTexture();n.bindTexture(z,nt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let it=0;it<ue;it++)i&&(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)?n.texImage3D(he,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(he+it,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return nt}let ve={};ve[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(ve[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Pe(n.DEPTH_TEST),c.setFunc(_r),Be(!1),L(Al),Pe(n.CULL_FACE),ye(qn);function Pe(z){d[z]!==!0&&(n.enable(z),d[z]=!0)}function xe(z){d[z]!==!1&&(n.disable(z),d[z]=!1)}function Ye(z,he){return f[z]!==he?(n.bindFramebuffer(z,he),f[z]=he,i&&(z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=he),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=he)),!0):!1}function Z(z,he){let ue=v,Ce=!1;if(z)if(ue=_.get(he),ue===void 0&&(ue=[],_.set(he,ue)),z.isWebGLMultipleRenderTargets){let Ee=z.texture;if(ue.length!==Ee.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,it=Ee.length;nt<it;nt++)ue[nt]=n.COLOR_ATTACHMENT0+nt;ue.length=Ee.length,Ce=!0}}else ue[0]!==n.COLOR_ATTACHMENT0&&(ue[0]=n.COLOR_ATTACHMENT0,Ce=!0);else ue[0]!==n.BACK&&(ue[0]=n.BACK,Ce=!0);Ce&&(t.isWebGL2?n.drawBuffers(ue):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ue))}function Nt(z){return m!==z?(n.useProgram(z),m=z,!0):!1}let we={[li]:n.FUNC_ADD,[Ru]:n.FUNC_SUBTRACT,[Pu]:n.FUNC_REVERSE_SUBTRACT};if(i)we[Ll]=n.MIN,we[Il]=n.MAX;else{let z=e.get("EXT_blend_minmax");z!==null&&(we[Ll]=z.MIN_EXT,we[Il]=z.MAX_EXT)}let Ue={[Lu]:n.ZERO,[Iu]:n.ONE,[Uu]:n.SRC_COLOR,[sa]:n.SRC_ALPHA,[ku]:n.SRC_ALPHA_SATURATE,[Fu]:n.DST_COLOR,[Nu]:n.DST_ALPHA,[Du]:n.ONE_MINUS_SRC_COLOR,[ra]:n.ONE_MINUS_SRC_ALPHA,[Bu]:n.ONE_MINUS_DST_COLOR,[Ou]:n.ONE_MINUS_DST_ALPHA,[zu]:n.CONSTANT_COLOR,[Vu]:n.ONE_MINUS_CONSTANT_COLOR,[Hu]:n.CONSTANT_ALPHA,[Gu]:n.ONE_MINUS_CONSTANT_ALPHA};function ye(z,he,ue,Ce,Ee,nt,it,bt,Ot,st){if(z===qn){p===!0&&(xe(n.BLEND),p=!1);return}if(p===!1&&(Pe(n.BLEND),p=!0),z!==Cu){if(z!==R||st!==U){if((M!==li||g!==li)&&(n.blendEquation(n.FUNC_ADD),M=li,g=li),st)switch(z){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.ONE,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}I=null,V=null,x=null,A=null,y.set(0,0,0),b=0,R=z,U=st}return}Ee=Ee||he,nt=nt||ue,it=it||Ce,(he!==M||Ee!==g)&&(n.blendEquationSeparate(we[he],we[Ee]),M=he,g=Ee),(ue!==I||Ce!==V||nt!==x||it!==A)&&(n.blendFuncSeparate(Ue[ue],Ue[Ce],Ue[nt],Ue[it]),I=ue,V=Ce,x=nt,A=it),(bt.equals(y)===!1||Ot!==b)&&(n.blendColor(bt.r,bt.g,bt.b,Ot),y.copy(bt),b=Ot),R=z,U=!1}function at(z,he){z.side===Wt?xe(n.CULL_FACE):Pe(n.CULL_FACE);let ue=z.side===Xt;he&&(ue=!ue),Be(ue),z.blending===Vi&&z.transparent===!1?ye(qn):ye(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),c.setFunc(z.depthFunc),c.setTest(z.depthTest),c.setMask(z.depthWrite),o.setMask(z.colorWrite);let Ce=z.stencilWrite;l.setTest(Ce),Ce&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),K(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Pe(n.SAMPLE_ALPHA_TO_COVERAGE):xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(z){N!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),N=z)}function L(z){z!==Eu?(Pe(n.CULL_FACE),z!==H&&(z===Al?n.cullFace(n.BACK):z===Tu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):xe(n.CULL_FACE),H=z}function w(z){z!==E&&(S&&n.lineWidth(z),E=z)}function K(z,he,ue){z?(Pe(n.POLYGON_OFFSET_FILL),(O!==he||k!==ue)&&(n.polygonOffset(he,ue),O=he,k=ue)):xe(n.POLYGON_OFFSET_FILL)}function se(z){z?Pe(n.SCISSOR_TEST):xe(n.SCISSOR_TEST)}function ie(z){z===void 0&&(z=n.TEXTURE0+C-1),G!==z&&(n.activeTexture(z),G=z)}function re(z,he,ue){ue===void 0&&(G===null?ue=n.TEXTURE0+C-1:ue=G);let Ce=$[ue];Ce===void 0&&(Ce={type:void 0,texture:void 0},$[ue]=Ce),(Ce.type!==z||Ce.texture!==he)&&(G!==ue&&(n.activeTexture(ue),G=ue),n.bindTexture(z,he||ve[z]),Ce.type=z,Ce.texture=he)}function be(){let z=$[G];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function de(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ae(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ke(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ke(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function qe(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ie(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function _e(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Oe(z){Q.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Q.copy(z))}function Je(z){te.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),te.copy(z))}function ut(z,he){let ue=u.get(he);ue===void 0&&(ue=new WeakMap,u.set(he,ue));let Ce=ue.get(z);Ce===void 0&&(Ce=n.getUniformBlockIndex(he,z.name),ue.set(z,Ce))}function Ve(z,he){let Ce=u.get(he).get(z);h.get(he)!==Ce&&(n.uniformBlockBinding(he,Ce,z.__bindingPointIndex),h.set(he,Ce))}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},G=null,$={},f={},_=new WeakMap,v=[],m=null,p=!1,R=null,M=null,I=null,V=null,g=null,x=null,A=null,y=new We(0,0,0),b=0,U=!1,N=null,H=null,E=null,O=null,k=null,Q.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Pe,disable:xe,bindFramebuffer:Ye,drawBuffers:Z,useProgram:Nt,setBlending:ye,setMaterial:at,setFlipSided:Be,setCullFace:L,setLineWidth:w,setPolygonOffset:K,setScissorTest:se,activeTexture:ie,bindTexture:re,unbindTexture:be,compressedTexImage2D:de,compressedTexImage3D:ge,texImage2D:Se,texImage3D:_e,updateUBOMapping:ut,uniformBlockBinding:Ve,texStorage2D:qe,texStorage3D:Ie,texSubImage2D:Ae,texSubImage3D:ke,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ke,scissor:Oe,viewport:Je,reset:le}}function E0(n,e,t,i,s,r,a){let o=s.isWebGL2,c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,w){return f?new OffscreenCanvas(L,w):Er("canvas")}function v(L,w,K,se){let ie=1;if((L.width>se||L.height>se)&&(ie=se/Math.max(L.width,L.height)),ie<1||w===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let re=w?wr:Math.floor,be=re(ie*L.width),de=re(ie*L.height);u===void 0&&(u=_(be,de));let ge=K?_(be,de):u;return ge.width=be,ge.height=de,ge.getContext("2d").drawImage(L,0,0,be,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+be+"x"+de+")."),ge}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+")."),L;return L}function m(L){return da(L.width)&&da(L.height)}function p(L){return o?!1:L.wrapS!==un||L.wrapT!==un||L.minFilter!==zt&&L.minFilter!==jt}function R(L,w){return L.generateMipmaps&&w&&L.minFilter!==zt&&L.minFilter!==jt}function M(L){n.generateMipmap(L)}function I(L,w,K,se,ie=!1){if(o===!1)return w;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let re=w;if(w===n.RED&&(K===n.FLOAT&&(re=n.R32F),K===n.HALF_FLOAT&&(re=n.R16F),K===n.UNSIGNED_BYTE&&(re=n.R8)),w===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(re=n.R8UI),K===n.UNSIGNED_SHORT&&(re=n.R16UI),K===n.UNSIGNED_INT&&(re=n.R32UI),K===n.BYTE&&(re=n.R8I),K===n.SHORT&&(re=n.R16I),K===n.INT&&(re=n.R32I)),w===n.RG&&(K===n.FLOAT&&(re=n.RG32F),K===n.HALF_FLOAT&&(re=n.RG16F),K===n.UNSIGNED_BYTE&&(re=n.RG8)),w===n.RGBA){let be=ie?vr:Qe.getTransfer(se);K===n.FLOAT&&(re=n.RGBA32F),K===n.HALF_FLOAT&&(re=n.RGBA16F),K===n.UNSIGNED_BYTE&&(re=be===rt?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(re=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(re=n.RGB5_A1)}return(re===n.R16F||re===n.R32F||re===n.RG16F||re===n.RG32F||re===n.RGBA16F||re===n.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function V(L,w,K){return R(L,K)===!0||L.isFramebufferTexture&&L.minFilter!==zt&&L.minFilter!==jt?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function g(L){return L===zt||L===Ul||L===wo?n.NEAREST:n.LINEAR}function x(L){let w=L.target;w.removeEventListener("dispose",x),y(w),w.isVideoTexture&&h.delete(w)}function A(L){let w=L.target;w.removeEventListener("dispose",A),U(w)}function y(L){let w=i.get(L);if(w.__webglInit===void 0)return;let K=L.source,se=d.get(K);if(se){let ie=se[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&b(L),Object.keys(se).length===0&&d.delete(K)}i.remove(L)}function b(L){let w=i.get(L);n.deleteTexture(w.__webglTexture);let K=L.source,se=d.get(K);delete se[w.__cacheKey],a.memory.textures--}function U(L){let w=L.texture,K=i.get(L),se=i.get(w);if(se.__webglTexture!==void 0&&(n.deleteTexture(se.__webglTexture),a.memory.textures--),L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(K.__webglFramebuffer[ie]))for(let re=0;re<K.__webglFramebuffer[ie].length;re++)n.deleteFramebuffer(K.__webglFramebuffer[ie][re]);else n.deleteFramebuffer(K.__webglFramebuffer[ie]);K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer[ie])}else{if(Array.isArray(K.__webglFramebuffer))for(let ie=0;ie<K.__webglFramebuffer.length;ie++)n.deleteFramebuffer(K.__webglFramebuffer[ie]);else n.deleteFramebuffer(K.__webglFramebuffer);if(K.__webglDepthbuffer&&n.deleteRenderbuffer(K.__webglDepthbuffer),K.__webglMultisampledFramebuffer&&n.deleteFramebuffer(K.__webglMultisampledFramebuffer),K.__webglColorRenderbuffer)for(let ie=0;ie<K.__webglColorRenderbuffer.length;ie++)K.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(K.__webglColorRenderbuffer[ie]);K.__webglDepthRenderbuffer&&n.deleteRenderbuffer(K.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let ie=0,re=w.length;ie<re;ie++){let be=i.get(w[ie]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),a.memory.textures--),i.remove(w[ie])}i.remove(w),i.remove(L)}let N=0;function H(){N=0}function E(){let L=N;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),N+=1,L}function O(L){let w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function k(L,w){let K=i.get(L);if(L.isVideoTexture&&at(L),L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){let se=L.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(K,L,w);return}}t.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+w)}function C(L,w){let K=i.get(L);if(L.version>0&&K.__version!==L.version){Q(K,L,w);return}t.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+w)}function S(L,w){let K=i.get(L);if(L.version>0&&K.__version!==L.version){Q(K,L,w);return}t.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+w)}function D(L,w){let K=i.get(L);if(L.version>0&&K.__version!==L.version){te(K,L,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+w)}let Y={[la]:n.REPEAT,[un]:n.CLAMP_TO_EDGE,[ca]:n.MIRRORED_REPEAT},G={[zt]:n.NEAREST,[Ul]:n.NEAREST_MIPMAP_NEAREST,[wo]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[rd]:n.LINEAR_MIPMAP_NEAREST,[xs]:n.LINEAR_MIPMAP_LINEAR},$={[_d]:n.NEVER,[Sd]:n.ALWAYS,[xd]:n.LESS,[Sh]:n.LEQUAL,[yd]:n.EQUAL,[Md]:n.GEQUAL,[vd]:n.GREATER,[bd]:n.NOTEQUAL};function W(L,w,K){if(K?(n.texParameteri(L,n.TEXTURE_WRAP_S,Y[w.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Y[w.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Y[w.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,G[w.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,G[w.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(w.wrapS!==un||w.wrapT!==un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,g(w.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,g(w.minFilter)),w.minFilter!==zt&&w.minFilter!==jt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),w.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,$[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let se=e.get("EXT_texture_filter_anisotropic");if(w.magFilter===zt||w.minFilter!==wo&&w.minFilter!==xs||w.type===Xn&&e.has("OES_texture_float_linear")===!1||o===!1&&w.type===ys&&e.has("OES_texture_half_float_linear")===!1)return;(w.anisotropy>1||i.get(w).__currentAnisotropy)&&(n.texParameterf(L,se.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy)}}function X(L,w){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",x));let se=w.source,ie=d.get(se);ie===void 0&&(ie={},d.set(se,ie));let re=O(w);if(re!==L.__cacheKey){ie[re]===void 0&&(ie[re]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ie[re].usedTimes++;let be=ie[L.__cacheKey];be!==void 0&&(ie[L.__cacheKey].usedTimes--,be.usedTimes===0&&b(w)),L.__cacheKey=re,L.__webglTexture=ie[re].texture}return K}function Q(L,w,K){let se=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(se=n.TEXTURE_3D);let ie=X(L,w),re=w.source;t.bindTexture(se,L.__webglTexture,n.TEXTURE0+K);let be=i.get(re);if(re.version!==be.__version||ie===!0){t.activeTexture(n.TEXTURE0+K);let de=Qe.getPrimaries(Qe.workingColorSpace),ge=w.colorSpace===en?null:Qe.getPrimaries(w.colorSpace),Ae=w.colorSpace===en||de===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ke=p(w)&&m(w.image)===!1,ne=v(w.image,ke,!1,s.maxTextureSize);ne=Be(w,ne);let Ke=m(ne)||o,qe=r.convert(w.format,w.colorSpace),Ie=r.convert(w.type),Se=I(w.internalFormat,qe,Ie,w.colorSpace,w.isVideoTexture);W(se,w,Ke);let _e,Oe=w.mipmaps,Je=o&&w.isVideoTexture!==!0&&Se!==vh,ut=be.__version===void 0||ie===!0,Ve=V(w,ne,Ke);if(w.isDepthTexture)Se=n.DEPTH_COMPONENT,o?w.type===Xn?Se=n.DEPTH_COMPONENT32F:w.type===Wn?Se=n.DEPTH_COMPONENT24:w.type===hi?Se=n.DEPTH24_STENCIL8:Se=n.DEPTH_COMPONENT16:w.type===Xn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),w.format===ui&&Se===n.DEPTH_COMPONENT&&w.type!==el&&w.type!==Wn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),w.type=Wn,Ie=r.convert(w.type)),w.format===qi&&Se===n.DEPTH_COMPONENT&&(Se=n.DEPTH_STENCIL,w.type!==hi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),w.type=hi,Ie=r.convert(w.type))),ut&&(Je?t.texStorage2D(n.TEXTURE_2D,1,Se,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Se,ne.width,ne.height,0,qe,Ie,null));else if(w.isDataTexture)if(Oe.length>0&&Ke){Je&&ut&&t.texStorage2D(n.TEXTURE_2D,Ve,Se,Oe[0].width,Oe[0].height);for(let le=0,z=Oe.length;le<z;le++)_e=Oe[le],Je?t.texSubImage2D(n.TEXTURE_2D,le,0,0,_e.width,_e.height,qe,Ie,_e.data):t.texImage2D(n.TEXTURE_2D,le,Se,_e.width,_e.height,0,qe,Ie,_e.data);w.generateMipmaps=!1}else Je?(ut&&t.texStorage2D(n.TEXTURE_2D,Ve,Se,ne.width,ne.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,qe,Ie,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Se,ne.width,ne.height,0,qe,Ie,ne.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Je&&ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Se,Oe[0].width,Oe[0].height,ne.depth);for(let le=0,z=Oe.length;le<z;le++)_e=Oe[le],w.format!==dn?qe!==null?Je?t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ne.depth,qe,_e.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,Se,_e.width,_e.height,ne.depth,0,_e.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,_e.width,_e.height,ne.depth,qe,Ie,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,Se,_e.width,_e.height,ne.depth,0,qe,Ie,_e.data)}else{Je&&ut&&t.texStorage2D(n.TEXTURE_2D,Ve,Se,Oe[0].width,Oe[0].height);for(let le=0,z=Oe.length;le<z;le++)_e=Oe[le],w.format!==dn?qe!==null?Je?t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,_e.width,_e.height,qe,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,le,Se,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?t.texSubImage2D(n.TEXTURE_2D,le,0,0,_e.width,_e.height,qe,Ie,_e.data):t.texImage2D(n.TEXTURE_2D,le,Se,_e.width,_e.height,0,qe,Ie,_e.data)}else if(w.isDataArrayTexture)Je?(ut&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,Se,ne.width,ne.height,ne.depth),t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,qe,Ie,ne.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,ne.width,ne.height,ne.depth,0,qe,Ie,ne.data);else if(w.isData3DTexture)Je?(ut&&t.texStorage3D(n.TEXTURE_3D,Ve,Se,ne.width,ne.height,ne.depth),t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,qe,Ie,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Se,ne.width,ne.height,ne.depth,0,qe,Ie,ne.data);else if(w.isFramebufferTexture){if(ut)if(Je)t.texStorage2D(n.TEXTURE_2D,Ve,Se,ne.width,ne.height);else{let le=ne.width,z=ne.height;for(let he=0;he<Ve;he++)t.texImage2D(n.TEXTURE_2D,he,Se,le,z,0,qe,Ie,null),le>>=1,z>>=1}}else if(Oe.length>0&&Ke){Je&&ut&&t.texStorage2D(n.TEXTURE_2D,Ve,Se,Oe[0].width,Oe[0].height);for(let le=0,z=Oe.length;le<z;le++)_e=Oe[le],Je?t.texSubImage2D(n.TEXTURE_2D,le,0,0,qe,Ie,_e):t.texImage2D(n.TEXTURE_2D,le,Se,qe,Ie,_e);w.generateMipmaps=!1}else Je?(ut&&t.texStorage2D(n.TEXTURE_2D,Ve,Se,ne.width,ne.height),t.texSubImage2D(n.TEXTURE_2D,0,0,0,qe,Ie,ne)):t.texImage2D(n.TEXTURE_2D,0,Se,qe,Ie,ne);R(w,Ke)&&M(se),be.__version=re.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function te(L,w,K){if(w.image.length!==6)return;let se=X(L,w),ie=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+K);let re=i.get(ie);if(ie.version!==re.__version||se===!0){t.activeTexture(n.TEXTURE0+K);let be=Qe.getPrimaries(Qe.workingColorSpace),de=w.colorSpace===en?null:Qe.getPrimaries(w.colorSpace),ge=w.colorSpace===en||be===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ae=w.isCompressedTexture||w.image[0].isCompressedTexture,ke=w.image[0]&&w.image[0].isDataTexture,ne=[];for(let le=0;le<6;le++)!Ae&&!ke?ne[le]=v(w.image[le],!1,!0,s.maxCubemapSize):ne[le]=ke?w.image[le].image:w.image[le],ne[le]=Be(w,ne[le]);let Ke=ne[0],qe=m(Ke)||o,Ie=r.convert(w.format,w.colorSpace),Se=r.convert(w.type),_e=I(w.internalFormat,Ie,Se,w.colorSpace),Oe=o&&w.isVideoTexture!==!0,Je=re.__version===void 0||se===!0,ut=V(w,Ke,qe);W(n.TEXTURE_CUBE_MAP,w,qe);let Ve;if(Ae){Oe&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,_e,Ke.width,Ke.height);for(let le=0;le<6;le++){Ve=ne[le].mipmaps;for(let z=0;z<Ve.length;z++){let he=Ve[z];w.format!==dn?Ie!==null?Oe?t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,z,0,0,he.width,he.height,Ie,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,z,_e,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,z,0,0,he.width,he.height,Ie,Se,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,z,_e,he.width,he.height,0,Ie,Se,he.data)}}}else{Ve=w.mipmaps,Oe&&Je&&(Ve.length>0&&ut++,t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,_e,ne[0].width,ne[0].height));for(let le=0;le<6;le++)if(ke){Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,ne[le].width,ne[le].height,Ie,Se,ne[le].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,_e,ne[le].width,ne[le].height,0,Ie,Se,ne[le].data);for(let z=0;z<Ve.length;z++){let ue=Ve[z].image[le].image;Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,z+1,0,0,ue.width,ue.height,Ie,Se,ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,z+1,_e,ue.width,ue.height,0,Ie,Se,ue.data)}}else{Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Ie,Se,ne[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,_e,Ie,Se,ne[le]);for(let z=0;z<Ve.length;z++){let he=Ve[z];Oe?t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,z+1,0,0,Ie,Se,he.image[le]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+le,z+1,_e,Ie,Se,he.image[le])}}}R(w,qe)&&M(n.TEXTURE_CUBE_MAP),re.__version=ie.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function ce(L,w,K,se,ie,re){let be=r.convert(K.format,K.colorSpace),de=r.convert(K.type),ge=I(K.internalFormat,be,de,K.colorSpace);if(!i.get(w).__hasExternalTextures){let ke=Math.max(1,w.width>>re),ne=Math.max(1,w.height>>re);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,re,ge,ke,ne,w.depth,0,be,de,null):t.texImage2D(ie,re,ge,ke,ne,0,be,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ye(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ie,i.get(K).__webglTexture,0,Ue(w)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ie,i.get(K).__webglTexture,re),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ve(L,w,K){if(n.bindRenderbuffer(n.RENDERBUFFER,L),w.depthBuffer&&!w.stencilBuffer){let se=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(K||ye(w)){let ie=w.depthTexture;ie&&ie.isDepthTexture&&(ie.type===Xn?se=n.DEPTH_COMPONENT32F:ie.type===Wn&&(se=n.DEPTH_COMPONENT24));let re=Ue(w);ye(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,se,w.width,w.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,re,se,w.width,w.height)}else n.renderbufferStorage(n.RENDERBUFFER,se,w.width,w.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(w.depthBuffer&&w.stencilBuffer){let se=Ue(w);K&&ye(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,w.width,w.height):ye(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,n.DEPTH24_STENCIL8,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{let se=w.isWebGLMultipleRenderTargets===!0?w.texture:[w.texture];for(let ie=0;ie<se.length;ie++){let re=se[ie],be=r.convert(re.format,re.colorSpace),de=r.convert(re.type),ge=I(re.internalFormat,be,de,re.colorSpace),Ae=Ue(w);K&&ye(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,ge,w.width,w.height):ye(w)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,ge,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,ge,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pe(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);let se=i.get(w.depthTexture).__webglTexture,ie=Ue(w);if(w.depthTexture.format===ui)ye(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(w.depthTexture.format===qi)ye(w)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function xe(L){let w=i.get(L),K=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Pe(w.__webglFramebuffer,L)}else if(K){w.__webglDepthbuffer=[];for(let se=0;se<6;se++)t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[se]),w.__webglDepthbuffer[se]=n.createRenderbuffer(),ve(w.__webglDepthbuffer[se],L,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer=n.createRenderbuffer(),ve(w.__webglDepthbuffer,L,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(L,w,K){let se=i.get(L);w!==void 0&&ce(se.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&xe(L)}function Z(L){let w=L.texture,K=i.get(L),se=i.get(w);L.addEventListener("dispose",A),L.isWebGLMultipleRenderTargets!==!0&&(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=w.version,a.memory.textures++);let ie=L.isWebGLCubeRenderTarget===!0,re=L.isWebGLMultipleRenderTargets===!0,be=m(L)||o;if(ie){K.__webglFramebuffer=[];for(let de=0;de<6;de++)if(o&&w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer[de]=[];for(let ge=0;ge<w.mipmaps.length;ge++)K.__webglFramebuffer[de][ge]=n.createFramebuffer()}else K.__webglFramebuffer[de]=n.createFramebuffer()}else{if(o&&w.mipmaps&&w.mipmaps.length>0){K.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)K.__webglFramebuffer[de]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(re)if(s.drawBuffers){let de=L.texture;for(let ge=0,Ae=de.length;ge<Ae;ge++){let ke=i.get(de[ge]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&L.samples>0&&ye(L)===!1){let de=re?w:[w];K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ge=0;ge<de.length;ge++){let Ae=de[ge];K.__webglColorRenderbuffer[ge]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[ge]);let ke=r.convert(Ae.format,Ae.colorSpace),ne=r.convert(Ae.type),Ke=I(Ae.internalFormat,ke,ne,Ae.colorSpace,L.isXRRenderTarget===!0),qe=Ue(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,Ke,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,K.__webglColorRenderbuffer[ge])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),ve(K.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ie){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),W(n.TEXTURE_CUBE_MAP,w,be);for(let de=0;de<6;de++)if(o&&w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)ce(K.__webglFramebuffer[de][ge],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ge);else ce(K.__webglFramebuffer[de],L,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);R(w,be)&&M(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(re){let de=L.texture;for(let ge=0,Ae=de.length;ge<Ae;ge++){let ke=de[ge],ne=i.get(ke);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),W(n.TEXTURE_2D,ke,be),ce(K.__webglFramebuffer,L,ke,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,0),R(ke,be)&&M(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(o?de=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(de,se.__webglTexture),W(de,w,be),o&&w.mipmaps&&w.mipmaps.length>0)for(let ge=0;ge<w.mipmaps.length;ge++)ce(K.__webglFramebuffer[ge],L,w,n.COLOR_ATTACHMENT0,de,ge);else ce(K.__webglFramebuffer,L,w,n.COLOR_ATTACHMENT0,de,0);R(w,be)&&M(de),t.unbindTexture()}L.depthBuffer&&xe(L)}function Nt(L){let w=m(L)||o,K=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let se=0,ie=K.length;se<ie;se++){let re=K[se];if(R(re,w)){let be=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,de=i.get(re).__webglTexture;t.bindTexture(be,de),M(be),t.unbindTexture()}}}function we(L){if(o&&L.samples>0&&ye(L)===!1){let w=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],K=L.width,se=L.height,ie=n.COLOR_BUFFER_BIT,re=[],be=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(L),ge=L.isWebGLMultipleRenderTargets===!0;if(ge)for(let Ae=0;Ae<w.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let Ae=0;Ae<w.length;Ae++){re.push(n.COLOR_ATTACHMENT0+Ae),L.depthBuffer&&re.push(be);let ke=de.__ignoreDepthValues!==void 0?de.__ignoreDepthValues:!1;if(ke===!1&&(L.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ge&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[Ae]),ke===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[be]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[be])),ge){let ne=i.get(w[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,K,se,0,0,K,se,ie,n.NEAREST),l&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ge)for(let Ae=0;Ae<w.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,de.__webglColorRenderbuffer[Ae]);let ke=i.get(w[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}}function Ue(L){return Math.min(s.maxSamples,L.samples)}function ye(L){let w=i.get(L);return o&&L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function at(L){let w=a.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function Be(L,w){let K=L.colorSpace,se=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===ua||K!==Nn&&K!==en&&(Qe.getTransfer(K)===rt?o===!1?e.has("EXT_sRGB")===!0&&se===dn?(L.format=ua,L.minFilter=jt,L.generateMipmaps=!1):w=Tr.sRGBToLinear(w):(se!==dn||ie!==$n)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),w}this.allocateTextureUnit=E,this.resetTextureUnits=H,this.setTexture2D=k,this.setTexture2DArray=C,this.setTexture3D=S,this.setTextureCube=D,this.rebindTextures=Ye,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=Nt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=ye}function T0(n,e,t){let i=t.isWebGL2;function s(r,a=en){let o,c=Qe.getTransfer(a);if(r===$n)return n.UNSIGNED_BYTE;if(r===mh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===gh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===od)return n.BYTE;if(r===ad)return n.SHORT;if(r===el)return n.UNSIGNED_SHORT;if(r===ph)return n.INT;if(r===Wn)return n.UNSIGNED_INT;if(r===Xn)return n.FLOAT;if(r===ys)return i?n.HALF_FLOAT:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===ld)return n.ALPHA;if(r===dn)return n.RGBA;if(r===cd)return n.LUMINANCE;if(r===hd)return n.LUMINANCE_ALPHA;if(r===ui)return n.DEPTH_COMPONENT;if(r===qi)return n.DEPTH_STENCIL;if(r===ua)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ud)return n.RED;if(r===_h)return n.RED_INTEGER;if(r===dd)return n.RG;if(r===xh)return n.RG_INTEGER;if(r===yh)return n.RGBA_INTEGER;if(r===Eo||r===To||r===Ao||r===Co)if(c===rt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Eo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===To)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Eo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===To)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ao)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Co)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Dl||r===Nl||r===Ol||r===Fl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Dl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Nl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ol)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Fl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===vh)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Bl||r===kl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Bl)return c===rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===kl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===zl||r===Vl||r===Hl||r===Gl||r===Wl||r===Xl||r===ql||r===Yl||r===$l||r===Zl||r===Jl||r===Kl||r===jl||r===Ql)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===zl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Vl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Hl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Wl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ql)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Yl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===$l)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Zl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Jl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Kl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jl)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ql)return c===rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ro||r===ec||r===tc)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Ro)return c===rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ec)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===tc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===fd||r===nc||r===ic||r===sc)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ro)return o.COMPRESSED_RED_RGTC1_EXT;if(r===nc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ic)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===hi?i?n.UNSIGNED_INT_24_8:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Ta=class extends Vt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},ft=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},A0={type:"move"},ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,_=.005;l.inputState.pinching&&d>f+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(A0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Aa=class extends Jn{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,_=null,v=t.getContextAttributes(),m=null,p=null,R=[],M=[],I=new pe,V=null,g=new Vt;g.layers.enable(1),g.viewport=new ht;let x=new Vt;x.layers.enable(2),x.viewport=new ht;let A=[g,x],y=new Ta;y.layers.enable(1),y.layers.enable(2);let b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let X=R[W];return X===void 0&&(X=new ps,R[W]=X),X.getTargetRaySpace()},this.getControllerGrip=function(W){let X=R[W];return X===void 0&&(X=new ps,R[W]=X),X.getGripSpace()},this.getHand=function(W){let X=R[W];return X===void 0&&(X=new ps,R[W]=X),X.getHandSpace()};function N(W){let X=M.indexOf(W.inputSource);if(X===-1)return;let Q=R[X];Q!==void 0&&(Q.update(W.inputSource,W.frame,l||a),Q.dispatchEvent({type:W.type,data:W.inputSource}))}function H(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",E);for(let W=0;W<R.length;W++){let X=M[W];X!==null&&(M[W]=null,R[W].disconnect(X))}b=null,U=null,e.setRenderTarget(m),f=null,d=null,u=null,s=null,p=null,$.stop(),i.isPresenting=!1,e.setPixelRatio(V),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",H),s.addEventListener("inputsourceschange",E),v.xrCompatible!==!0&&await t.makeXRCompatible(),V=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let X={antialias:s.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,X),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new On(f.framebufferWidth,f.framebufferHeight,{format:dn,type:$n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let X=null,Q=null,te=null;v.depth&&(te=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,X=v.stencil?qi:ui,Q=v.stencil?hi:Wn);let ce={colorFormat:t.RGBA8,depthFormat:te,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new On(d.textureWidth,d.textureHeight,{format:dn,type:$n,depthTexture:new Nr(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,X),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let ve=e.properties.get(p);ve.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function E(W){for(let X=0;X<W.removed.length;X++){let Q=W.removed[X],te=M.indexOf(Q);te>=0&&(M[te]=null,R[te].disconnect(Q))}for(let X=0;X<W.added.length;X++){let Q=W.added[X],te=M.indexOf(Q);if(te===-1){for(let ve=0;ve<R.length;ve++)if(ve>=M.length){M.push(Q),te=ve;break}else if(M[ve]===null){M[ve]=Q,te=ve;break}if(te===-1)break}let ce=R[te];ce&&ce.connect(Q)}}let O=new B,k=new B;function C(W,X,Q){O.setFromMatrixPosition(X.matrixWorld),k.setFromMatrixPosition(Q.matrixWorld);let te=O.distanceTo(k),ce=X.projectionMatrix.elements,ve=Q.projectionMatrix.elements,Pe=ce[14]/(ce[10]-1),xe=ce[14]/(ce[10]+1),Ye=(ce[9]+1)/ce[5],Z=(ce[9]-1)/ce[5],Nt=(ce[8]-1)/ce[0],we=(ve[8]+1)/ve[0],Ue=Pe*Nt,ye=Pe*we,at=te/(-Nt+we),Be=at*-Nt;X.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Be),W.translateZ(at),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let L=Pe+at,w=xe+at,K=Ue-Be,se=ye+(te-Be),ie=Ye*xe/w*L,re=Z*xe/w*L;W.projectionMatrix.makePerspective(K,se,ie,re,L,w),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function S(W,X){X===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(X.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;y.near=x.near=g.near=W.near,y.far=x.far=g.far=W.far,(b!==y.near||U!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,U=y.far);let X=W.parent,Q=y.cameras;S(y,X);for(let te=0;te<Q.length;te++)S(Q[te],X);Q.length===2?C(y,g,x):y.projectionMatrix.copy(g.projectionMatrix),D(W,y,X)};function D(W,X,Q){Q===null?W.matrix.copy(X.matrixWorld):(W.matrix.copy(Q.matrixWorld),W.matrix.invert(),W.matrix.multiply(X.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(X.projectionMatrix),W.projectionMatrixInverse.copy(X.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=vs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)};let Y=null;function G(W,X){if(h=X.getViewerPose(l||a),_=X,h!==null){let Q=h.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let te=!1;Q.length!==y.cameras.length&&(y.cameras.length=0,te=!0);for(let ce=0;ce<Q.length;ce++){let ve=Q[ce],Pe=null;if(f!==null)Pe=f.getViewport(ve);else{let Ye=u.getViewSubImage(d,ve);Pe=Ye.viewport,ce===0&&(e.setRenderTargetTextures(p,Ye.colorTexture,d.ignoreDepthValues?void 0:Ye.depthStencilTexture),e.setRenderTarget(p))}let xe=A[ce];xe===void 0&&(xe=new Vt,xe.layers.enable(ce),xe.viewport=new ht,A[ce]=xe),xe.matrix.fromArray(ve.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ve.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),ce===0&&(y.matrix.copy(xe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),te===!0&&y.cameras.push(xe)}}for(let Q=0;Q<R.length;Q++){let te=M[Q],ce=R[Q];te!==null&&ce!==void 0&&ce.update(te,X,l||a)}Y&&Y(W,X),X.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:X}),_=null}let $=new Ch;$.setAnimationLoop(G),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}};function C0(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Ah(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,R,M,I){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,I)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,R,M):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let R=e.get(p).envMap;if(R&&(m.envMap.value=R,m.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let M=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*M,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,R,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*R,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,R){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xt&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let R=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R0(n,e,t,i){let s={},r={},a=[],o=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(R,M){let I=M.program;i.uniformBlockBinding(R,I)}function l(R,M){let I=s[R.id];I===void 0&&(_(R),I=h(R),s[R.id]=I,R.addEventListener("dispose",m));let V=M.program;i.updateUBOMapping(R,V);let g=e.render.frame;r[R.id]!==g&&(d(R),r[R.id]=g)}function h(R){let M=u();R.__bindingPointIndex=M;let I=n.createBuffer(),V=R.__size,g=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,V,g),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,I),I}function u(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(R){let M=s[R.id],I=R.uniforms,V=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let g=0,x=I.length;g<x;g++){let A=Array.isArray(I[g])?I[g]:[I[g]];for(let y=0,b=A.length;y<b;y++){let U=A[y];if(f(U,g,y,V)===!0){let N=U.__offset,H=Array.isArray(U.value)?U.value:[U.value],E=0;for(let O=0;O<H.length;O++){let k=H[O],C=v(k);typeof k=="number"||typeof k=="boolean"?(U.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,N+E,U.__data)):k.isMatrix3?(U.__data[0]=k.elements[0],U.__data[1]=k.elements[1],U.__data[2]=k.elements[2],U.__data[3]=0,U.__data[4]=k.elements[3],U.__data[5]=k.elements[4],U.__data[6]=k.elements[5],U.__data[7]=0,U.__data[8]=k.elements[6],U.__data[9]=k.elements[7],U.__data[10]=k.elements[8],U.__data[11]=0):(k.toArray(U.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(R,M,I,V){let g=R.value,x=M+"_"+I;if(V[x]===void 0)return typeof g=="number"||typeof g=="boolean"?V[x]=g:V[x]=g.clone(),!0;{let A=V[x];if(typeof g=="number"||typeof g=="boolean"){if(A!==g)return V[x]=g,!0}else if(A.equals(g)===!1)return A.copy(g),!0}return!1}function _(R){let M=R.uniforms,I=0,V=16;for(let x=0,A=M.length;x<A;x++){let y=Array.isArray(M[x])?M[x]:[M[x]];for(let b=0,U=y.length;b<U;b++){let N=y[b],H=Array.isArray(N.value)?N.value:[N.value];for(let E=0,O=H.length;E<O;E++){let k=H[E],C=v(k),S=I%V;S!==0&&V-S<C.boundary&&(I+=V-S),N.__data=new Float32Array(C.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=I,I+=C.storage}}}let g=I%V;return g>0&&(I+=V-g),R.__size=I,R.__cache={},this}function v(R){let M={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(M.boundary=4,M.storage=4):R.isVector2?(M.boundary=8,M.storage=8):R.isVector3||R.isColor?(M.boundary=16,M.storage=12):R.isVector4?(M.boundary=16,M.storage=16):R.isMatrix3?(M.boundary=48,M.storage=48):R.isMatrix4?(M.boundary=64,M.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),M}function m(R){let M=R.target;M.removeEventListener("dispose",m);let I=a.indexOf(M.__bindingPointIndex);a.splice(I,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let R in s)n.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ws=class{constructor(e={}){let{canvas:t=Bd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),_=new Int32Array(4),v=null,m=null,p=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this._useLegacyLights=!1,this.toneMapping=Yn,this.toneMappingExposure=1;let M=this,I=!1,V=0,g=0,x=null,A=-1,y=null,b=new ht,U=new ht,N=null,H=new We(0),E=0,O=t.width,k=t.height,C=1,S=null,D=null,Y=new ht(0,0,O,k),G=new ht(0,0,O,k),$=!1,W=new Ss,X=!1,Q=!1,te=null,ce=new Ze,ve=new pe,Pe=new B,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ye(){return x===null?C:1}let Z=i;function Nt(T,q){for(let j=0;j<T.length;j++){let ee=T[j],J=t.getContext(ee,q);if(J!==null)return J}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r160"),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",z,!1),t.addEventListener("webglcontextcreationerror",he,!1),Z===null){let q=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&q.shift(),Z=Nt(q,T),Z===null)throw Nt(q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),Z.getShaderPrecisionFormat===void 0&&(Z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let we,Ue,ye,at,Be,L,w,K,se,ie,re,be,de,ge,Ae,ke,ne,Ke,qe,Ie,Se,_e,Oe,Je;function ut(){we=new $m(Z),Ue=new Hm(Z,we,e),we.init(Ue),_e=new T0(Z,we,Ue),ye=new w0(Z,we,Ue),at=new Km(Z),Be=new d0,L=new E0(Z,we,ye,Be,Ue,_e,at),w=new Wm(M),K=new Ym(M),se=new rf(Z,Ue),Oe=new zm(Z,we,se,Ue),ie=new Zm(Z,se,at,Oe),re=new tg(Z,ie,se,at),qe=new eg(Z,Ue,L),ke=new Gm(Be),be=new u0(M,w,K,we,Ue,Oe,ke),de=new C0(M,Be),ge=new p0,Ae=new v0(we,Ue),Ke=new km(M,w,K,ye,re,d,c),ne=new S0(M,re,Ue),Je=new R0(Z,at,Ue,ye),Ie=new Vm(Z,we,at,Ue),Se=new Jm(Z,we,at,Ue),at.programs=be.programs,M.capabilities=Ue,M.extensions=we,M.properties=Be,M.renderLists=ge,M.shadowMap=ne,M.state=ye,M.info=at}ut();let Ve=new Aa(M,Z);this.xr=Ve,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let T=we.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=we.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return C},this.setPixelRatio=function(T){T!==void 0&&(C=T,this.setSize(O,k,!1))},this.getSize=function(T){return T.set(O,k)},this.setSize=function(T,q,j=!0){if(Ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,k=q,t.width=Math.floor(T*C),t.height=Math.floor(q*C),j===!0&&(t.style.width=T+"px",t.style.height=q+"px"),this.setViewport(0,0,T,q)},this.getDrawingBufferSize=function(T){return T.set(O*C,k*C).floor()},this.setDrawingBufferSize=function(T,q,j){O=T,k=q,C=j,t.width=Math.floor(T*j),t.height=Math.floor(q*j),this.setViewport(0,0,T,q)},this.getCurrentViewport=function(T){return T.copy(b)},this.getViewport=function(T){return T.copy(Y)},this.setViewport=function(T,q,j,ee){T.isVector4?Y.set(T.x,T.y,T.z,T.w):Y.set(T,q,j,ee),ye.viewport(b.copy(Y).multiplyScalar(C).floor())},this.getScissor=function(T){return T.copy(G)},this.setScissor=function(T,q,j,ee){T.isVector4?G.set(T.x,T.y,T.z,T.w):G.set(T,q,j,ee),ye.scissor(U.copy(G).multiplyScalar(C).floor())},this.getScissorTest=function(){return $},this.setScissorTest=function(T){ye.setScissorTest($=T)},this.setOpaqueSort=function(T){S=T},this.setTransparentSort=function(T){D=T},this.getClearColor=function(T){return T.copy(Ke.getClearColor())},this.setClearColor=function(){Ke.setClearColor.apply(Ke,arguments)},this.getClearAlpha=function(){return Ke.getClearAlpha()},this.setClearAlpha=function(){Ke.setClearAlpha.apply(Ke,arguments)},this.clear=function(T=!0,q=!0,j=!0){let ee=0;if(T){let J=!1;if(x!==null){let fe=x.texture.format;J=fe===yh||fe===xh||fe===_h}if(J){let fe=x.texture.type,Me=fe===$n||fe===Wn||fe===el||fe===hi||fe===mh||fe===gh,Te=Ke.getClearColor(),Re=Ke.getClearAlpha(),ze=Te.r,De=Te.g,Ne=Te.b;Me?(f[0]=ze,f[1]=De,f[2]=Ne,f[3]=Re,Z.clearBufferuiv(Z.COLOR,0,f)):(_[0]=ze,_[1]=De,_[2]=Ne,_[3]=Re,Z.clearBufferiv(Z.COLOR,0,_))}else ee|=Z.COLOR_BUFFER_BIT}q&&(ee|=Z.DEPTH_BUFFER_BIT),j&&(ee|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",z,!1),t.removeEventListener("webglcontextcreationerror",he,!1),ge.dispose(),Ae.dispose(),Be.dispose(),w.dispose(),K.dispose(),re.dispose(),Oe.dispose(),Je.dispose(),be.dispose(),Ve.dispose(),Ve.removeEventListener("sessionstart",Ot),Ve.removeEventListener("sessionend",st),te&&(te.dispose(),te=null),Ft.stop()};function le(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function z(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let T=at.autoReset,q=ne.enabled,j=ne.autoUpdate,ee=ne.needsUpdate,J=ne.type;ut(),at.autoReset=T,ne.enabled=q,ne.autoUpdate=j,ne.needsUpdate=ee,ne.type=J}function he(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ue(T){let q=T.target;q.removeEventListener("dispose",ue),Ce(q)}function Ce(T){Ee(T),Be.remove(T)}function Ee(T){let q=Be.get(T).programs;q!==void 0&&(q.forEach(function(j){be.releaseProgram(j)}),T.isShaderMaterial&&be.releaseShaderCache(T))}this.renderBufferDirect=function(T,q,j,ee,J,fe){q===null&&(q=xe);let Me=J.isMesh&&J.matrixWorld.determinant()<0,Te=bu(T,q,j,ee,J);ye.setMaterial(ee,Me);let Re=j.index,ze=1;if(ee.wireframe===!0){if(Re=ie.getWireframeAttribute(j),Re===void 0)return;ze=2}let De=j.drawRange,Ne=j.attributes.position,gt=De.start*ze,Yt=(De.start+De.count)*ze;fe!==null&&(gt=Math.max(gt,fe.start*ze),Yt=Math.min(Yt,(fe.start+fe.count)*ze)),Re!==null?(gt=Math.max(gt,0),Yt=Math.min(Yt,Re.count)):Ne!=null&&(gt=Math.max(gt,0),Yt=Math.min(Yt,Ne.count));let Mt=Yt-gt;if(Mt<0||Mt===1/0)return;Oe.setup(J,ee,Te,j,Re);let An,lt=Ie;if(Re!==null&&(An=se.get(Re),lt=Se,lt.setIndex(An)),J.isMesh)ee.wireframe===!0?(ye.setLineWidth(ee.wireframeLinewidth*Ye()),lt.setMode(Z.LINES)):lt.setMode(Z.TRIANGLES);else if(J.isLine){let He=ee.linewidth;He===void 0&&(He=1),ye.setLineWidth(He*Ye()),J.isLineSegments?lt.setMode(Z.LINES):J.isLineLoop?lt.setMode(Z.LINE_LOOP):lt.setMode(Z.LINE_STRIP)}else J.isPoints?lt.setMode(Z.POINTS):J.isSprite&&lt.setMode(Z.TRIANGLES);if(J.isBatchedMesh)lt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else if(J.isInstancedMesh)lt.renderInstances(gt,Mt,J.count);else if(j.isInstancedBufferGeometry){let He=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,vo=Math.min(j.instanceCount,He);lt.renderInstances(gt,Mt,vo)}else lt.render(gt,Mt)};function nt(T,q,j){T.transparent===!0&&T.side===Wt&&T.forceSinglePass===!1?(T.side=Xt,T.needsUpdate=!0,zs(T,q,j),T.side=Zn,T.needsUpdate=!0,zs(T,q,j),T.side=Wt):zs(T,q,j)}this.compile=function(T,q,j=null){j===null&&(j=T),m=Ae.get(j),m.init(),R.push(m),j.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),T!==j&&T.traverseVisible(function(J){J.isLight&&J.layers.test(q.layers)&&(m.pushLight(J),J.castShadow&&m.pushShadow(J))}),m.setupLights(M._useLegacyLights);let ee=new Set;return T.traverse(function(J){let fe=J.material;if(fe)if(Array.isArray(fe))for(let Me=0;Me<fe.length;Me++){let Te=fe[Me];nt(Te,j,J),ee.add(Te)}else nt(fe,j,J),ee.add(fe)}),R.pop(),m=null,ee},this.compileAsync=function(T,q,j=null){let ee=this.compile(T,q,j);return new Promise(J=>{function fe(){if(ee.forEach(function(Me){Be.get(Me).currentProgram.isReady()&&ee.delete(Me)}),ee.size===0){J(T);return}setTimeout(fe,10)}we.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let it=null;function bt(T){it&&it(T)}function Ot(){Ft.stop()}function st(){Ft.start()}let Ft=new Ch;Ft.setAnimationLoop(bt),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(T){it=T,Ve.setAnimationLoop(T),T===null?Ft.stop():Ft.start()},Ve.addEventListener("sessionstart",Ot),Ve.addEventListener("sessionend",st),this.render=function(T,q){if(q!==void 0&&q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),Ve.enabled===!0&&Ve.isPresenting===!0&&(Ve.cameraAutoUpdate===!0&&Ve.updateCamera(q),q=Ve.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,q,x),m=Ae.get(T,R.length),m.init(),R.push(m),ce.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),W.setFromProjectionMatrix(ce),Q=this.localClippingEnabled,X=ke.init(this.clippingPlanes,Q),v=ge.get(T,p.length),v.init(),p.push(v),_n(T,q,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(S,D),this.info.render.frame++,X===!0&&ke.beginShadows();let j=m.state.shadowsArray;if(ne.render(j,T,q),X===!0&&ke.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ke.render(v,T),m.setupLights(M._useLegacyLights),q.isArrayCamera){let ee=q.cameras;for(let J=0,fe=ee.length;J<fe;J++){let Me=ee[J];bl(v,T,Me,Me.viewport)}}else bl(v,T,q);x!==null&&(L.updateMultisampleRenderTarget(x),L.updateRenderTargetMipmap(x)),T.isScene===!0&&T.onAfterRender(M,T,q),Oe.resetDefaultState(),A=-1,y=null,R.pop(),R.length>0?m=R[R.length-1]:m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function _n(T,q,j,ee){if(T.visible===!1)return;if(T.layers.test(q.layers)){if(T.isGroup)j=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(q);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){ee&&Pe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ce);let Me=re.update(T),Te=T.material;Te.visible&&v.push(T,Me,Te,j,Pe.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){let Me=re.update(T),Te=T.material;if(ee&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Pe.copy(T.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Pe.copy(Me.boundingSphere.center)),Pe.applyMatrix4(T.matrixWorld).applyMatrix4(ce)),Array.isArray(Te)){let Re=Me.groups;for(let ze=0,De=Re.length;ze<De;ze++){let Ne=Re[ze],gt=Te[Ne.materialIndex];gt&&gt.visible&&v.push(T,Me,gt,j,Pe.z,Ne)}}else Te.visible&&v.push(T,Me,Te,j,Pe.z,null)}}let fe=T.children;for(let Me=0,Te=fe.length;Me<Te;Me++)_n(fe[Me],q,j,ee)}function bl(T,q,j,ee){let J=T.opaque,fe=T.transmissive,Me=T.transparent;m.setupLightsView(j),X===!0&&ke.setGlobalState(M.clippingPlanes,j),fe.length>0&&vu(J,fe,q,j),ee&&ye.viewport(b.copy(ee)),J.length>0&&ks(J,q,j),fe.length>0&&ks(fe,q,j),Me.length>0&&ks(Me,q,j),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function vu(T,q,j,ee){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let fe=Ue.isWebGL2;te===null&&(te=new On(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")?ys:$n,minFilter:xs,samples:fe?4:0})),M.getDrawingBufferSize(ve),fe?te.setSize(ve.x,ve.y):te.setSize(wr(ve.x),wr(ve.y));let Me=M.getRenderTarget();M.setRenderTarget(te),M.getClearColor(H),E=M.getClearAlpha(),E<1&&M.setClearColor(16777215,.5),M.clear();let Te=M.toneMapping;M.toneMapping=Yn,ks(T,j,ee),L.updateMultisampleRenderTarget(te),L.updateRenderTargetMipmap(te);let Re=!1;for(let ze=0,De=q.length;ze<De;ze++){let Ne=q[ze],gt=Ne.object,Yt=Ne.geometry,Mt=Ne.material,An=Ne.group;if(Mt.side===Wt&&gt.layers.test(ee.layers)){let lt=Mt.side;Mt.side=Xt,Mt.needsUpdate=!0,Ml(gt,j,ee,Yt,Mt,An),Mt.side=lt,Mt.needsUpdate=!0,Re=!0}}Re===!0&&(L.updateMultisampleRenderTarget(te),L.updateRenderTargetMipmap(te)),M.setRenderTarget(Me),M.setClearColor(H,E),M.toneMapping=Te}function ks(T,q,j){let ee=q.isScene===!0?q.overrideMaterial:null;for(let J=0,fe=T.length;J<fe;J++){let Me=T[J],Te=Me.object,Re=Me.geometry,ze=ee===null?Me.material:ee,De=Me.group;Te.layers.test(j.layers)&&Ml(Te,q,j,Re,ze,De)}}function Ml(T,q,j,ee,J,fe){T.onBeforeRender(M,q,j,ee,J,fe),T.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(M,q,j,ee,T,fe),J.transparent===!0&&J.side===Wt&&J.forceSinglePass===!1?(J.side=Xt,J.needsUpdate=!0,M.renderBufferDirect(j,q,ee,J,T,fe),J.side=Zn,J.needsUpdate=!0,M.renderBufferDirect(j,q,ee,J,T,fe),J.side=Wt):M.renderBufferDirect(j,q,ee,J,T,fe),T.onAfterRender(M,q,j,ee,J,fe)}function zs(T,q,j){q.isScene!==!0&&(q=xe);let ee=Be.get(T),J=m.state.lights,fe=m.state.shadowsArray,Me=J.state.version,Te=be.getParameters(T,J.state,fe,q,j),Re=be.getProgramCacheKey(Te),ze=ee.programs;ee.environment=T.isMeshStandardMaterial?q.environment:null,ee.fog=q.fog,ee.envMap=(T.isMeshStandardMaterial?K:w).get(T.envMap||ee.environment),ze===void 0&&(T.addEventListener("dispose",ue),ze=new Map,ee.programs=ze);let De=ze.get(Re);if(De!==void 0){if(ee.currentProgram===De&&ee.lightsStateVersion===Me)return wl(T,Te),De}else Te.uniforms=be.getUniforms(T),T.onBuild(j,Te,M),T.onBeforeCompile(Te,M),De=be.acquireProgram(Te,Re),ze.set(Re,De),ee.uniforms=Te.uniforms;let Ne=ee.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=ke.uniform),wl(T,Te),ee.needsLights=Su(T),ee.lightsStateVersion=Me,ee.needsLights&&(Ne.ambientLightColor.value=J.state.ambient,Ne.lightProbe.value=J.state.probe,Ne.directionalLights.value=J.state.directional,Ne.directionalLightShadows.value=J.state.directionalShadow,Ne.spotLights.value=J.state.spot,Ne.spotLightShadows.value=J.state.spotShadow,Ne.rectAreaLights.value=J.state.rectArea,Ne.ltc_1.value=J.state.rectAreaLTC1,Ne.ltc_2.value=J.state.rectAreaLTC2,Ne.pointLights.value=J.state.point,Ne.pointLightShadows.value=J.state.pointShadow,Ne.hemisphereLights.value=J.state.hemi,Ne.directionalShadowMap.value=J.state.directionalShadowMap,Ne.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ne.spotShadowMap.value=J.state.spotShadowMap,Ne.spotLightMatrix.value=J.state.spotLightMatrix,Ne.spotLightMap.value=J.state.spotLightMap,Ne.pointShadowMap.value=J.state.pointShadowMap,Ne.pointShadowMatrix.value=J.state.pointShadowMatrix),ee.currentProgram=De,ee.uniformsList=null,De}function Sl(T){if(T.uniformsList===null){let q=T.currentProgram.getUniforms();T.uniformsList=Gi.seqWithValue(q.seq,T.uniforms)}return T.uniformsList}function wl(T,q){let j=Be.get(T);j.outputColorSpace=q.outputColorSpace,j.batching=q.batching,j.instancing=q.instancing,j.instancingColor=q.instancingColor,j.skinning=q.skinning,j.morphTargets=q.morphTargets,j.morphNormals=q.morphNormals,j.morphColors=q.morphColors,j.morphTargetsCount=q.morphTargetsCount,j.numClippingPlanes=q.numClippingPlanes,j.numIntersection=q.numClipIntersection,j.vertexAlphas=q.vertexAlphas,j.vertexTangents=q.vertexTangents,j.toneMapping=q.toneMapping}function bu(T,q,j,ee,J){q.isScene!==!0&&(q=xe),L.resetTextureUnits();let fe=q.fog,Me=ee.isMeshStandardMaterial?q.environment:null,Te=x===null?M.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:Nn,Re=(ee.isMeshStandardMaterial?K:w).get(ee.envMap||Me),ze=ee.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,De=!!j.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Ne=!!j.morphAttributes.position,gt=!!j.morphAttributes.normal,Yt=!!j.morphAttributes.color,Mt=Yn;ee.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(Mt=M.toneMapping);let An=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,lt=An!==void 0?An.length:0,He=Be.get(ee),vo=m.state.lights;if(X===!0&&(Q===!0||T!==y)){let Jt=T===y&&ee.id===A;ke.setState(ee,T,Jt)}let dt=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==vo.state.version||He.outputColorSpace!==Te||J.isBatchedMesh&&He.batching===!1||!J.isBatchedMesh&&He.batching===!0||J.isInstancedMesh&&He.instancing===!1||!J.isInstancedMesh&&He.instancing===!0||J.isSkinnedMesh&&He.skinning===!1||!J.isSkinnedMesh&&He.skinning===!0||J.isInstancedMesh&&He.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&He.instancingColor===!1&&J.instanceColor!==null||He.envMap!==Re||ee.fog===!0&&He.fog!==fe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ke.numPlanes||He.numIntersection!==ke.numIntersection)||He.vertexAlphas!==ze||He.vertexTangents!==De||He.morphTargets!==Ne||He.morphNormals!==gt||He.morphColors!==Yt||He.toneMapping!==Mt||Ue.isWebGL2===!0&&He.morphTargetsCount!==lt)&&(dt=!0):(dt=!0,He.__version=ee.version);let ti=He.currentProgram;dt===!0&&(ti=zs(ee,q,J));let El=!1,os=!1,bo=!1,It=ti.getUniforms(),ni=He.uniforms;if(ye.useProgram(ti.program)&&(El=!0,os=!0,bo=!0),ee.id!==A&&(A=ee.id,os=!0),El||y!==T){It.setValue(Z,"projectionMatrix",T.projectionMatrix),It.setValue(Z,"viewMatrix",T.matrixWorldInverse);let Jt=It.map.cameraPosition;Jt!==void 0&&Jt.setValue(Z,Pe.setFromMatrixPosition(T.matrixWorld)),Ue.logarithmicDepthBuffer&&It.setValue(Z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&It.setValue(Z,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,os=!0,bo=!0)}if(J.isSkinnedMesh){It.setOptional(Z,J,"bindMatrix"),It.setOptional(Z,J,"bindMatrixInverse");let Jt=J.skeleton;Jt&&(Ue.floatVertexTextures?(Jt.boneTexture===null&&Jt.computeBoneTexture(),It.setValue(Z,"boneTexture",Jt.boneTexture,L)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}J.isBatchedMesh&&(It.setOptional(Z,J,"batchingTexture"),It.setValue(Z,"batchingTexture",J._matricesTexture,L));let Mo=j.morphAttributes;if((Mo.position!==void 0||Mo.normal!==void 0||Mo.color!==void 0&&Ue.isWebGL2===!0)&&qe.update(J,j,ti),(os||He.receiveShadow!==J.receiveShadow)&&(He.receiveShadow=J.receiveShadow,It.setValue(Z,"receiveShadow",J.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(ni.envMap.value=Re,ni.flipEnvMap.value=Re.isCubeTexture&&Re.isRenderTargetTexture===!1?-1:1),os&&(It.setValue(Z,"toneMappingExposure",M.toneMappingExposure),He.needsLights&&Mu(ni,bo),fe&&ee.fog===!0&&de.refreshFogUniforms(ni,fe),de.refreshMaterialUniforms(ni,ee,C,k,te),Gi.upload(Z,Sl(He),ni,L)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Gi.upload(Z,Sl(He),ni,L),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&It.setValue(Z,"center",J.center),It.setValue(Z,"modelViewMatrix",J.modelViewMatrix),It.setValue(Z,"normalMatrix",J.normalMatrix),It.setValue(Z,"modelMatrix",J.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let Jt=ee.uniformsGroups;for(let So=0,wu=Jt.length;So<wu;So++)if(Ue.isWebGL2){let Tl=Jt[So];Je.update(Tl,ti),Je.bind(Tl,ti)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return ti}function Mu(T,q){T.ambientLightColor.needsUpdate=q,T.lightProbe.needsUpdate=q,T.directionalLights.needsUpdate=q,T.directionalLightShadows.needsUpdate=q,T.pointLights.needsUpdate=q,T.pointLightShadows.needsUpdate=q,T.spotLights.needsUpdate=q,T.spotLightShadows.needsUpdate=q,T.rectAreaLights.needsUpdate=q,T.hemisphereLights.needsUpdate=q}function Su(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return g},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(T,q,j){Be.get(T.texture).__webglTexture=q,Be.get(T.depthTexture).__webglTexture=j;let ee=Be.get(T);ee.__hasExternalTextures=!0,ee.__hasExternalTextures&&(ee.__autoAllocateDepthBuffer=j===void 0,ee.__autoAllocateDepthBuffer||we.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(T,q){let j=Be.get(T);j.__webglFramebuffer=q,j.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(T,q=0,j=0){x=T,V=q,g=j;let ee=!0,J=null,fe=!1,Me=!1;if(T){let Re=Be.get(T);Re.__useDefaultFramebuffer!==void 0?(ye.bindFramebuffer(Z.FRAMEBUFFER,null),ee=!1):Re.__webglFramebuffer===void 0?L.setupRenderTarget(T):Re.__hasExternalTextures&&L.rebindTextures(T,Be.get(T.texture).__webglTexture,Be.get(T.depthTexture).__webglTexture);let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Me=!0);let De=Be.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[q])?J=De[q][j]:J=De[q],fe=!0):Ue.isWebGL2&&T.samples>0&&L.useMultisampledRTT(T)===!1?J=Be.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?J=De[j]:J=De,b.copy(T.viewport),U.copy(T.scissor),N=T.scissorTest}else b.copy(Y).multiplyScalar(C).floor(),U.copy(G).multiplyScalar(C).floor(),N=$;if(ye.bindFramebuffer(Z.FRAMEBUFFER,J)&&Ue.drawBuffers&&ee&&ye.drawBuffers(T,J),ye.viewport(b),ye.scissor(U),ye.setScissorTest(N),fe){let Re=Be.get(T.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Re.__webglTexture,j)}else if(Me){let Re=Be.get(T.texture),ze=q||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Re.__webglTexture,j||0,ze)}A=-1},this.readRenderTargetPixels=function(T,q,j,ee,J,fe,Me){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Be.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Me!==void 0&&(Te=Te[Me]),Te){ye.bindFramebuffer(Z.FRAMEBUFFER,Te);try{let Re=T.texture,ze=Re.format,De=Re.type;if(ze!==dn&&_e.convert(ze)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ne=De===ys&&(we.has("EXT_color_buffer_half_float")||Ue.isWebGL2&&we.has("EXT_color_buffer_float"));if(De!==$n&&_e.convert(De)!==Z.getParameter(Z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(De===Xn&&(Ue.isWebGL2||we.has("OES_texture_float")||we.has("WEBGL_color_buffer_float")))&&!Ne){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=T.width-ee&&j>=0&&j<=T.height-J&&Z.readPixels(q,j,ee,J,_e.convert(ze),_e.convert(De),fe)}finally{let Re=x!==null?Be.get(x).__webglFramebuffer:null;ye.bindFramebuffer(Z.FRAMEBUFFER,Re)}}},this.copyFramebufferToTexture=function(T,q,j=0){let ee=Math.pow(2,-j),J=Math.floor(q.image.width*ee),fe=Math.floor(q.image.height*ee);L.setTexture2D(q,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,j,0,0,T.x,T.y,J,fe),ye.unbindTexture()},this.copyTextureToTexture=function(T,q,j,ee=0){let J=q.image.width,fe=q.image.height,Me=_e.convert(j.format),Te=_e.convert(j.type);L.setTexture2D(j,0),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,j.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,j.unpackAlignment),q.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,ee,T.x,T.y,J,fe,Me,Te,q.image.data):q.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,ee,T.x,T.y,q.mipmaps[0].width,q.mipmaps[0].height,Me,q.mipmaps[0].data):Z.texSubImage2D(Z.TEXTURE_2D,ee,T.x,T.y,Me,Te,q.image),ee===0&&j.generateMipmaps&&Z.generateMipmap(Z.TEXTURE_2D),ye.unbindTexture()},this.copyTextureToTexture3D=function(T,q,j,ee,J=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let fe=T.max.x-T.min.x+1,Me=T.max.y-T.min.y+1,Te=T.max.z-T.min.z+1,Re=_e.convert(ee.format),ze=_e.convert(ee.type),De;if(ee.isData3DTexture)L.setTexture3D(ee,0),De=Z.TEXTURE_3D;else if(ee.isDataArrayTexture||ee.isCompressedArrayTexture)L.setTexture2DArray(ee,0),De=Z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,ee.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ee.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,ee.unpackAlignment);let Ne=Z.getParameter(Z.UNPACK_ROW_LENGTH),gt=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),Yt=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Mt=Z.getParameter(Z.UNPACK_SKIP_ROWS),An=Z.getParameter(Z.UNPACK_SKIP_IMAGES),lt=j.isCompressedTexture?j.mipmaps[J]:j.image;Z.pixelStorei(Z.UNPACK_ROW_LENGTH,lt.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,lt.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,T.min.x),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,T.min.y),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,T.min.z),j.isDataTexture||j.isData3DTexture?Z.texSubImage3D(De,J,q.x,q.y,q.z,fe,Me,Te,Re,ze,lt.data):j.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),Z.compressedTexSubImage3D(De,J,q.x,q.y,q.z,fe,Me,Te,Re,lt.data)):Z.texSubImage3D(De,J,q.x,q.y,q.z,fe,Me,Te,Re,ze,lt),Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Ne),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,gt),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,Yt),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Mt),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,An),J===0&&ee.generateMipmaps&&Z.generateMipmap(De),ye.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),ye.unbindTexture()},this.resetState=function(){V=0,g=0,x=null,ye.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===tl?"display-p3":"srgb",t.unpackColorSpace=Qe.workingColorSpace===Qr?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Tt?di:bh}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===di?Tt:Nn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Ca=class extends ws{};Ca.prototype.isWebGL1Renderer=!0;var Or=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ra=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ha,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bt=new B,bn=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}setX(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=je(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=xn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=xn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=xn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=xn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=je(t,this.array),i=je(i,this.array),s=je(s,this.array),r=je(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var jn=class extends Fn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$c=new B,Zc=new B,Jc=new Ze,Qo=new Yi,cr=new fn,Pa=class extends At{constructor(e=new et,t=new jn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)$c.fromBufferAttribute(t,s-1),Zc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=$c.distanceTo(Zc);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),cr.copy(i.boundingSphere),cr.applyMatrix4(s),cr.radius+=r,e.ray.intersectsSphere(cr)===!1)return;Jc.copy(s).invert(),Qo.copy(e.ray).applyMatrix4(Jc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new B,h=new B,u=new B,d=new B,f=this.isLineSegments?2:1,_=i.index,m=i.attributes.position;if(_!==null){let p=Math.max(0,a.start),R=Math.min(_.count,a.start+a.count);for(let M=p,I=R-1;M<I;M+=f){let V=_.getX(M),g=_.getX(M+1);if(l.fromBufferAttribute(m,V),h.fromBufferAttribute(m,g),Qo.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let A=e.ray.origin.distanceTo(d);A<e.near||A>e.far||t.push({distance:A,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,a.start),R=Math.min(m.count,a.start+a.count);for(let M=p,I=R-1;M<I;M+=f){if(l.fromBufferAttribute(m,M),h.fromBufferAttribute(m,M+1),Qo.distanceSqToSegment(l,h,d,u)>c)continue;d.applyMatrix4(this.matrixWorld);let g=e.ray.origin.distanceTo(d);g<e.near||g>e.far||t.push({distance:g,point:u.clone().applyMatrix4(this.matrixWorld),index:M,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Kc=new B,jc=new B,fi=class extends Pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Kc.fromBufferAttribute(t,s),jc.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Kc.distanceTo(jc);e.setAttribute("lineDistance",new $e(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ji=class extends Fn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qc=new Ze,La=new Yi,hr=new fn,ur=new B,Es=class extends At{constructor(e=new et,t=new Ji){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),hr.copy(i.boundingSphere),hr.applyMatrix4(s),hr.radius+=r,e.ray.intersectsSphere(hr)===!1)return;Qc.copy(s).invert(),La.copy(e.ray).applyMatrix4(Qc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let _=d,v=f;_<v;_++){let m=l.getX(_);ur.fromBufferAttribute(u,m),eh(ur,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let _=d,v=f;_<v;_++)ur.fromBufferAttribute(u,_),eh(ur,_,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function eh(n,e,t,i,s,r,a){let o=La.distanceSqToPoint(n);if(o<t){let c=new B;La.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,object:a})}}var Fr=class extends tn{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new pe:new B);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new B,s=[],r=[],a=[],o=new B,c=new Ze;for(let f=0;f<=e;f++){let _=f/e;s[f]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(wt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,_))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(wt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(c.makeRotationAxis(s[_],f*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ts=class extends sn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t){let i=t||new pe,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ia=class extends Ts{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sl(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var dr=new B,ea=new sl,ta=new sl,na=new sl,Ua=class extends sn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new B){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(dr.subVectors(s[0],s[1]).add(s[0]),l=dr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,_=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),ea.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,_,v,m),ta.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,_,v,m),na.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,_,v,m)}else this.curveType==="catmullrom"&&(ea.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),ta.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),na.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(ea.calc(c),ta.calc(c),na.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new B().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function th(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function P0(n,e){let t=1-n;return t*t*e}function L0(n,e){return 2*(1-n)*n*e}function I0(n,e){return n*n*e}function ms(n,e,t,i){return P0(n,e)+L0(n,t)+I0(n,i)}function U0(n,e){let t=1-n;return t*t*t*e}function D0(n,e){let t=1-n;return 3*t*t*n*e}function N0(n,e){return 3*(1-n)*n*n*e}function O0(n,e){return n*n*n*e}function gs(n,e,t,i,s){return U0(n,e)+D0(n,t)+N0(n,i)+O0(n,s)}var Br=class extends sn{constructor(e=new pe,t=new pe,i=new pe,s=new pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gs(e,s.x,r.x,a.x,o.x),gs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends sn{constructor(e=new B,t=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(gs(e,s.x,r.x,a.x,o.x),gs(e,s.y,r.y,a.y,o.y),gs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kr=class extends sn{constructor(e=new pe,t=new pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends sn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zr=class extends sn{constructor(e=new pe,t=new pe,i=new pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new pe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ms(e,s.x,r.x,a.x),ms(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends sn{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ms(e,s.x,r.x,a.x),ms(e,s.y,r.y,a.y),ms(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vr=class extends sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new pe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(th(o,c.x,l.x,h.x,u.x),th(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new pe().fromArray(s))}return this}},nh=Object.freeze({__proto__:null,ArcCurve:Ia,CatmullRomCurve3:Ua,CubicBezierCurve:Br,CubicBezierCurve3:Da,EllipseCurve:Ts,LineCurve:kr,LineCurve3:Na,QuadraticBezierCurve:zr,QuadraticBezierCurve3:Oa,SplineCurve:Vr}),Fa=class extends sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new nh[s.type]().fromJSON(s))}return this}},Ki=class extends Fa{constructor(e){super(),this.type="Path",this.currentPoint=new pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new kr(this.currentPoint.clone(),new pe(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new zr(this.currentPoint.clone(),new pe(e,t),new pe(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new Br(this.currentPoint.clone(),new pe(e,t),new pe(i,s),new pe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Vr(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Ts(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var Ba=class n extends et{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],_=0,v=[],m=i/2,p=0;R(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new $e(u,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(f,2));function R(){let I=new B,V=new B,g=0,x=(t-e)/i;for(let A=0;A<=r;A++){let y=[],b=A/r,U=b*(t-e)+e;for(let N=0;N<=s;N++){let H=N/s,E=H*c+o,O=Math.sin(E),k=Math.cos(E);V.x=U*O,V.y=-b*i+m,V.z=U*k,u.push(V.x,V.y,V.z),I.set(O,x,k).normalize(),d.push(I.x,I.y,I.z),f.push(H,1-b),y.push(_++)}v.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let b=v[y][A],U=v[y+1][A],N=v[y+1][A+1],H=v[y][A+1];h.push(b,U,H),h.push(U,N,H),g+=6}l.addGroup(p,g,0),p+=g}function M(I){let V=_,g=new pe,x=new B,A=0,y=I===!0?e:t,b=I===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),_++;let U=_;for(let N=0;N<=s;N++){let E=N/s*c+o,O=Math.cos(E),k=Math.sin(E);x.x=y*k,x.y=m*b,x.z=y*O,u.push(x.x,x.y,x.z),d.push(0,b,0),g.x=O*.5+.5,g.y=k*.5*b+.5,f.push(g.x,g.y),_++}for(let N=0;N<s;N++){let H=V+N,E=U+N;I===!0?h.push(E,E+1,H):h.push(E+1,E,H),A+=3}l.addGroup(p,A,I===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hr=class n extends Ba{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var As=class extends Ki{constructor(e){super(e),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new Ki().fromJSON(s))}return this}},F0={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Dh(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(i&&(r=H0(n,e,r,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let _=t;_<s;_+=t)u=n[_],d=n[_+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return Cs(r,a,t,o,c,f,0),a}};function Dh(n,e,t,i,s){let r,a;if(s===Q0(n,e,t,i)>0)for(r=e;r<t;r+=i)a=ih(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=ih(r,n[r],n[r+1],a);return a&&no(a,a.next)&&(Ps(a),a=a.next),a}function pi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(no(t,t.next)||ct(t.prev,t,t.next)===0)){if(Ps(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Cs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Y0(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?k0(n,i,s,r):B0(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Ps(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=z0(pi(n),e,t),Cs(n,e,t,i,s,r,2)):a===2&&V0(n,e,t,i,s,r):Cs(pi(n),e,t,i,s,r,1);break}}}function B0(n){let e=n.prev,t=n,i=n.next;if(ct(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,_=i.next;for(;_!==e;){if(_.x>=h&&_.x<=d&&_.y>=u&&_.y<=f&&zi(s,o,r,c,a,l,_.x,_.y)&&ct(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function k0(n,e,t,i){let s=n.prev,r=n,a=n.next;if(ct(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,_=h<u?h<d?h:d:u<d?u:d,v=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=ka(f,_,e,t,i),R=ka(v,m,e,t,i),M=n.prevZ,I=n.nextZ;for(;M&&M.z>=p&&I&&I.z<=R;){if(M.x>=f&&M.x<=v&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&zi(o,h,c,u,l,d,M.x,M.y)&&ct(M.prev,M,M.next)>=0||(M=M.prevZ,I.x>=f&&I.x<=v&&I.y>=_&&I.y<=m&&I!==s&&I!==a&&zi(o,h,c,u,l,d,I.x,I.y)&&ct(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;M&&M.z>=p;){if(M.x>=f&&M.x<=v&&M.y>=_&&M.y<=m&&M!==s&&M!==a&&zi(o,h,c,u,l,d,M.x,M.y)&&ct(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;I&&I.z<=R;){if(I.x>=f&&I.x<=v&&I.y>=_&&I.y<=m&&I!==s&&I!==a&&zi(o,h,c,u,l,d,I.x,I.y)&&ct(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function z0(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!no(s,r)&&Nh(s,i,i.next,r)&&Rs(s,r)&&Rs(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Ps(i),Ps(i.next),i=n=r),i=i.next}while(i!==n);return pi(i)}function V0(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&J0(a,o)){let c=Oh(a,o);a=pi(a,a.next),c=pi(c,c.next),Cs(a,e,t,i,s,r,0),Cs(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function H0(n,e,t,i){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=Dh(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Z0(l));for(s.sort(G0),r=0;r<s.length;r++)t=W0(s[r],t);return t}function G0(n,e){return n.x-e.x}function W0(n,e){let t=X0(n,e);if(!t)return e;let i=Oh(t,n);return pi(i,i.next),pi(t,t.next)}function X0(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&zi(a<l?r:i,a,c,l,a<l?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Rs(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&q0(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function q0(n,e){return ct(n.prev,n,e.prev)<0&&ct(e.next,n,n.next)<0}function Y0(n,e,t,i){let s=n;do s.z===0&&(s.z=ka(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,$0(s)}function $0(n){let e,t,i,s,r,a,o,c,l=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<l&&(o++,i=i.nextZ,!!i);e++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(a>1);return n}function ka(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Z0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function zi(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function J0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!K0(n,e)&&(Rs(n,e)&&Rs(e,n)&&j0(n,e)&&(ct(n.prev,n,e.prev)||ct(n,e.prev,e))||no(n,e)&&ct(n.prev,n,n.next)>0&&ct(e.prev,e,e.next)>0)}function ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function no(n,e){return n.x===e.x&&n.y===e.y}function Nh(n,e,t,i){let s=pr(ct(n,e,t)),r=pr(ct(n,e,i)),a=pr(ct(t,i,n)),o=pr(ct(t,i,e));return!!(s!==r&&a!==o||s===0&&fr(n,t,e)||r===0&&fr(n,i,e)||a===0&&fr(t,n,i)||o===0&&fr(t,e,i))}function fr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function pr(n){return n>0?1:n<0?-1:0}function K0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Rs(n,e){return ct(n.prev,n,n.next)<0?ct(n,e,n.next)>=0&&ct(n,n.prev,e)>=0:ct(n,e,n.prev)<0||ct(n,n.next,e)<0}function j0(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Oh(n,e){let t=new za(n.i,n.x,n.y),i=new za(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ih(n,e,t,i){let s=new za(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ps(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function za(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Q0(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var _s=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];sh(e),rh(i,e);let a=e.length;t.forEach(sh);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,rh(i,t[c]);let o=F0.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function sh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rh(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Gr=class n extends et{constructor(e=new As([new pe(0,.5),new pe(-.5,-.5),new pe(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(i),this.setAttribute("position",new $e(s,3)),this.setAttribute("normal",new $e(r,3)),this.setAttribute("uv",new $e(a,2));function l(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,_=d.holes;_s.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=_.length;m<p;m++){let R=_[m];_s.isClockWise(R)===!0&&(_[m]=R.reverse())}let v=_s.triangulateShape(f,_);for(let m=0,p=_.length;m<p;m++){let R=_[m];f=f.concat(R)}for(let m=0,p=f.length;m<p;m++){let R=f[m];s.push(R.x,R.y,0),r.push(0,0,1),a.push(R.x,R.y)}for(let m=0,p=v.length;m<p;m++){let R=v[m],M=R[0]+u,I=R[1]+u,V=R[2]+u;i.push(M,I,V),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return e_(t,e)}static fromJSON(e,t){let i=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];i.push(a)}return new n(i,e.curveSegments)}};function e_(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}var Wr=class n extends et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new B,d=new B,f=[],_=[],v=[],m=[];for(let p=0;p<=i;p++){let R=[],M=p/i,I=0;p===0&&a===0?I=.5/t:p===i&&c===Math.PI&&(I=-.5/t);for(let V=0;V<=t;V++){let g=V/t;u.x=-e*Math.cos(s+g*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+g*r)*Math.sin(a+M*o),_.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(g+I,1-M),R.push(l++)}h.push(R)}for(let p=0;p<i;p++)for(let R=0;R<t;R++){let M=h[p][R+1],I=h[p][R],V=h[p+1][R],g=h[p+1][R+1];(p!==0||a>0)&&f.push(M,I,g),(p!==i-1||c<Math.PI)&&f.push(I,V,g)}this.setIndex(f),this.setAttribute("position",new $e(_,3)),this.setAttribute("normal",new $e(v,3)),this.setAttribute("uv",new $e(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Xr=class n extends et{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new B,u=new B,d=new B;for(let f=0;f<=i;f++)for(let _=0;_<=s;_++){let v=_/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(_/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let _=1;_<=s;_++){let v=(s+1)*f+_-1,m=(s+1)*(f-1)+_-1,p=(s+1)*(f-1)+_,R=(s+1)*f+_;a.push(v,m,R),a.push(m,p,R)}this.setIndex(a),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var qr=class extends et{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],i=new Set,s=new B,r=new B;if(e.index!==null){let a=e.attributes.position,o=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,h=c.length;l<h;++l){let u=c[l],d=u.start,f=u.count;for(let _=d,v=d+f;_<v;_+=3)for(let m=0;m<3;m++){let p=o.getX(_+m),R=o.getX(_+(m+1)%3);s.fromBufferAttribute(a,p),r.fromBufferAttribute(a,R),oh(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,c=a.count/3;o<c;o++)for(let l=0;l<3;l++){let h=3*o+l,u=3*o+(l+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),oh(s,r,i)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new $e(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function oh(n,e,t){let i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(s)===!0?!1:(t.add(i),t.add(s),!0)}var Ls=class extends Fn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function mr(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function t_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Va=class extends ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:r=e,o=2*t-i;break;case ac:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case oc:a=e,c=2*i-t;break;case ac:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(i-t)/(s-t),v=_*_,m=v*_,p=-d*m+2*d*v-d*_,R=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*_+1,M=(-1-f)*m+(1.5+f)*v+.5*_,I=f*m-f*v;for(let V=0;V!==o;++V)r[V]=p*a[h+V]+R*a[l+V]+M*a[c+V]+I*a[u+V];return r}},Ha=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Ga=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ha(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Va(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case yr:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return yr;case this.InterpolantFactoryMethodSmooth:return Po}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&t_(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let _=0;_!==i;++_){let v=t[u+_];if(v!==t[d+_]||v!==t[f+_]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=yr;var mi=class extends mn{};mi.prototype.ValueTypeName="bool";mi.prototype.ValueBufferType=Array;mi.prototype.DefaultInterpolation=xr;mi.prototype.InterpolantFactoryMethodLinear=void 0;mi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends mn{};Wa.prototype.ValueTypeName="color";var Xa=class extends mn{};Xa.prototype.ValueTypeName="number";var qa=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Kn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Is=class extends mn{InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};Is.prototype.ValueTypeName="quaternion";Is.prototype.DefaultInterpolation=yr;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends mn{};gi.prototype.ValueTypeName="string";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=xr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends mn{};Ya.prototype.ValueTypeName="vector";var $a=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],_=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return _}return null}}},n_=new $a,Za=class{constructor(e){this.manager=e!==void 0?e:n_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Za.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Yr=class extends Us{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ia=new Ze,ah=new B,lh=new B,Ja=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ss,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;ah.setFromMatrixPosition(e.matrixWorld),t.position.copy(ah),lh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lh),t.updateMatrixWorld(),ia.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ia),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ia)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ka=class extends Ja{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Us{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Ka}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},$r=class extends Us{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var Zr=class extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rl="\\[\\]\\.:\\/",i_=new RegExp("["+rl+"]","g"),ol="[^"+rl+"]",s_="[^"+rl.replace("\\.","")+"]",r_=/((?:WC+[\/:])*)/.source.replace("WC",ol),o_=/(WCOD+)?/.source.replace("WCOD",s_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),l_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),c_=new RegExp("^"+r_+o_+a_+l_+"$"),h_=["material","materials","bones","map"],ja=class{constructor(e,t,i){let s=i||ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ot=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(i_,"")}static parseTrackName(e){let t=c_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);h_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ot.Composite=ja;ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ot.prototype.GetterByBindingType=[ot.prototype._getValue_direct,ot.prototype._getValue_array,ot.prototype._getValue_arrayElement,ot.prototype._getValue_toArray];ot.prototype.SetterByBindingTypeAndVersioning=[[ot.prototype._setValue_direct,ot.prototype._setValue_direct_setNeedsUpdate,ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_array,ot.prototype._setValue_array_setNeedsUpdate,ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_arrayElement,ot.prototype._setValue_arrayElement_setNeedsUpdate,ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ot.prototype._setValue_fromArray,ot.prototype._setValue_fromArray_setNeedsUpdate,ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var _i=class extends Ra{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var Jr=class{constructor(e,t,i=0,s=1/0){this.ray=new Yi(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new bs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,i=[]){return Qa(e,this,i,t),i.sort(ch),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Qa(e[s],this,i,t);return i.sort(ch),i}};function ch(n,e){return n.distance-e.distance}function Qa(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Qa(s[r],e,t,!0)}}var hh=new B,gr=new B,Kr=class{constructor(e=new B,t=new B){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){hh.subVectors(e,this.start),gr.subVectors(this.end,this.start);let i=gr.dot(gr),r=gr.dot(hh)/i;return t&&(r=wt(r,0,1)),r}closestPointToPoint(e,t,i){let s=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(s).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");var Fh=new nn,io=new B,es=class extends Zr{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new $e(e,3)),this.setAttribute("uv",new $e(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new _i(t,6,1);return this.setAttribute("instanceStart",new bn(i,3,0)),this.setAttribute("instanceEnd",new bn(i,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let i=new _i(t,6,1);return this.setAttribute("instanceColorStart",new bn(i,3,0)),this.setAttribute("instanceColorEnd",new bn(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new qr(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Fh.setFromBufferAttribute(t),this.boundingBox.union(Fh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fn),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let i=this.boundingSphere.center;this.boundingBox.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)io.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(io)),io.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(io));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};ae.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new pe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Ht.line={uniforms:eo.merge([ae.common,ae.fog,ae.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ts=class extends pn{constructor(e){super({type:"LineMaterial",uniforms:eo.clone(Ht.line.uniforms),vertexShader:Ht.line.vertexShader,fragmentShader:Ht.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}};var Bh=new B,kh=new B,Ct=new ht,Rt=new ht,Mn=new ht,al=new B,ll=new Ze,Pt=new Kr,zh=new B,so=new nn,ro=new fn,Sn=new ht,wn,xi;function Vh(n,e,t){return Sn.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),Sn.multiplyScalar(1/Sn.w),Sn.x=xi/t.width,Sn.y=xi/t.height,Sn.applyMatrix4(n.projectionMatrixInverse),Sn.multiplyScalar(1/Sn.w),Math.abs(Math.max(Sn.x,Sn.y))}function u_(n,e){let t=n.matrixWorld,i=n.geometry,s=i.attributes.instanceStart,r=i.attributes.instanceEnd,a=Math.min(i.instanceCount,s.count);for(let o=0,c=a;o<c;o++){Pt.start.fromBufferAttribute(s,o),Pt.end.fromBufferAttribute(r,o),Pt.applyMatrix4(t);let l=new B,h=new B;wn.distanceSqToSegment(Pt.start,Pt.end,h,l),h.distanceTo(l)<xi*.5&&e.push({point:h,pointOnLine:l,distance:wn.origin.distanceTo(h),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function d_(n,e,t){let i=e.projectionMatrix,r=n.material.resolution,a=n.matrixWorld,o=n.geometry,c=o.attributes.instanceStart,l=o.attributes.instanceEnd,h=Math.min(o.instanceCount,c.count),u=-e.near;wn.at(1,Mn),Mn.w=1,Mn.applyMatrix4(e.matrixWorldInverse),Mn.applyMatrix4(i),Mn.multiplyScalar(1/Mn.w),Mn.x*=r.x/2,Mn.y*=r.y/2,Mn.z=0,al.copy(Mn),ll.multiplyMatrices(e.matrixWorldInverse,a);for(let d=0,f=h;d<f;d++){if(Ct.fromBufferAttribute(c,d),Rt.fromBufferAttribute(l,d),Ct.w=1,Rt.w=1,Ct.applyMatrix4(ll),Rt.applyMatrix4(ll),Ct.z>u&&Rt.z>u)continue;if(Ct.z>u){let M=Ct.z-Rt.z,I=(Ct.z-u)/M;Ct.lerp(Rt,I)}else if(Rt.z>u){let M=Rt.z-Ct.z,I=(Rt.z-u)/M;Rt.lerp(Ct,I)}Ct.applyMatrix4(i),Rt.applyMatrix4(i),Ct.multiplyScalar(1/Ct.w),Rt.multiplyScalar(1/Rt.w),Ct.x*=r.x/2,Ct.y*=r.y/2,Rt.x*=r.x/2,Rt.y*=r.y/2,Pt.start.copy(Ct),Pt.start.z=0,Pt.end.copy(Rt),Pt.end.z=0;let v=Pt.closestPointToPointParameter(al,!0);Pt.at(v,zh);let m=wh.lerp(Ct.z,Rt.z,v),p=m>=-1&&m<=1,R=al.distanceTo(zh)<xi*.5;if(p&&R){Pt.start.fromBufferAttribute(c,d),Pt.end.fromBufferAttribute(l,d),Pt.start.applyMatrix4(a),Pt.end.applyMatrix4(a);let M=new B,I=new B;wn.distanceSqToSegment(Pt.start,Pt.end,I,M),t.push({point:I,pointOnLine:M,distance:wn.origin.distanceTo(I),object:n,face:null,faceIndex:d,uv:null,uv1:null})}}}var oo=class extends xt{constructor(e=new es,t=new ts({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,s=new Float32Array(2*t.count);for(let a=0,o=0,c=t.count;a<c;a++,o+=2)Bh.fromBufferAttribute(t,a),kh.fromBufferAttribute(i,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Bh.distanceTo(kh);let r=new _i(s,2,1);return e.setAttribute("instanceDistanceStart",new bn(r,1,0)),e.setAttribute("instanceDistanceEnd",new bn(r,1,1)),this}raycast(e,t){let i=this.material.worldUnits,s=e.camera;s===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;wn=e.ray;let a=this.matrixWorld,o=this.geometry,c=this.material;xi=c.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),ro.copy(o.boundingSphere).applyMatrix4(a);let l;if(i)l=xi*.5;else{let u=Math.max(s.near,ro.distanceToPoint(wn.origin));l=Vh(s,u,c.resolution)}if(ro.radius+=l,wn.intersectsSphere(ro)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),so.copy(o.boundingBox).applyMatrix4(a);let h;if(i)h=xi*.5;else{let u=Math.max(s.near,so.distanceToPoint(wn.origin));h=Vh(s,u,c.resolution)}so.expandByScalar(h),wn.intersectsBox(so)!==!1&&(i?u_(this,t):d_(this,s,t))}};var Tn={XY:{o:[0,0,0],x:[1,0,0],n:[0,0,1]},XZ:{o:[0,0,0],x:[1,0,0],n:[0,-1,0]},YZ:{o:[0,0,0],x:[0,1,0],n:[1,0,0]}},qh=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],rn=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],ss=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],gn=(n,e)=>[n[0]+e[0],n[1]+e[1],n[2]+e[2]],on=(n,e)=>[n[0]*e,n[1]*e,n[2]*e],ao=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},lo=n=>qh(n.n,n.x);function tt(n,e){let t=lo(n);return gn(n.o,gn(on(n.x,e[0]),on(t,e[1])))}function Ns(n,e){let t=ss(e,n.o);return[rn(t,n.x),rn(t,lo(n))]}function Yh(n,e){n=ao(n);let t;Math.abs(n[2])>.9?t=n[2]>0?[1,0,0]:[1,0,0]:t=ao(qh([0,0,1],n));let i=on(n,rn(n,e)),s=r=>r.map(a=>Math.abs(a)<1e-12?0:a);return{o:s(i),x:s(t),n:s(n)}}function co(n,e){return rn(n.n,e.n)>.99999&&Math.abs(rn(n.n,ss(e.o,n.o)))<1e-5&&rn(n.x,e.x)>.99999}var Qn=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]),yi=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t];function ho(n,e,t){let i=n[0],s=n[1],r=e[0],a=e[1],o=t[0],c=t[1],l=2*(i*(a-c)+r*(c-s)+o*(s-a));if(Math.abs(l)<1e-12)return null;let h=((i*i+s*s)*(a-c)+(r*r+a*a)*(c-s)+(o*o+c*c)*(s-a))/l,u=((i*i+s*s)*(o-r)+(r*r+a*a)*(i-o)+(o*o+c*c)*(r-i))/l;return{c:[h,u],r:Math.hypot(i-h,s-u)}}function vi(n,e,t){let i=ho(n,e,t);if(!i)return null;let s=d=>Math.atan2(d[1]-i.c[1],d[0]-i.c[0]),r=s(n),a=s(e),o=s(t),c=d=>{for(;d<0;)d+=2*Math.PI;for(;d>=2*Math.PI;)d-=2*Math.PI;return d},l=c(a-r),h=c(o-r),u=l<h?h:h-2*Math.PI;return{c:i.c,r:i.r,a0:r,sweep:u}}function ns(n,e){let t=n.a0+n.sweep*e;return[n.c[0]+n.r*Math.cos(t),n.c[1]+n.r*Math.sin(t)]}function $h(n,e,t,i){let s=vi(n,e,t);if(!s)return[n,t];let r=i||Math.max(8,Math.ceil(Math.abs(s.sweep)/(Math.PI/24))),a=[];for(let o=0;o<=r;o++)a.push(ns(s,o/r));return a[0]=n,a[r]=t,a}function cl(n){let[e,t]=n.p,i=n.w,s=n.h;return[[e,t],[e+i,t],[e+i,t+s],[e,t+s]]}function hl(n){let e=[];for(let t=0;t<n.n;t++){let i=n.ang+t*2*Math.PI/n.n;e.push([n.c[0]+n.r*Math.cos(i),n.c[1]+n.r*Math.sin(i)])}return e}function rs(n){switch(n.t){case"line":return[[n.a,n.b]];case"rect":{let e=cl(n);return[[...e,e[0]]]}case"poly":{let e=hl(n);return[[...e,e[0]]]}case"circle":{let e=[];for(let t=0;t<=96;t++){let i=t/96*2*Math.PI;e.push([n.c[0]+n.r*Math.cos(i),n.c[1]+n.r*Math.sin(i)])}return[e]}case"arc":return[$h(n.a,n.m,n.b)]}return[]}function ul(n){let e=[],t=(i,s)=>e.push({p:i,kind:s});switch(n.t){case"line":t(n.a,"end"),t(n.b,"end"),t(yi(n.a,n.b,.5),"mid");break;case"rect":{let i=cl(n);i.forEach(s=>t(s,"end"));for(let s=0;s<4;s++)t(yi(i[s],i[(s+1)%4],.5),"mid");t(yi(i[0],i[2],.5),"center");break}case"poly":{hl(n).forEach(s=>t(s,"end")),t(n.c,"center");break}case"circle":t(n.c,"center"),[0,1,2,3].forEach(i=>t([n.c[0]+n.r*Math.cos(i*Math.PI/2),n.c[1]+n.r*Math.sin(i*Math.PI/2)],"quad"));break;case"arc":{t(n.a,"end"),t(n.b,"end");let i=vi(n.a,n.m,n.b);i&&(t(i.c,"center"),t(ns(i,.5),"mid"));break}}return e}function Zh(n,e){let t=1/0;for(let i of rs(n))for(let s=0;s<i.length-1;s++)t=Math.min(t,Jh(e,i[s],i[s+1]));return t}function Jh(n,e,t){let i=t[0]-e[0],s=t[1]-e[1],r=i*i+s*s,a=r?((n[0]-e[0])*i+(n[1]-e[1])*s)/r:0;return a=Math.max(0,Math.min(1,a)),Math.hypot(n[0]-e[0]-a*i,n[1]-e[1]-a*s)}function Kh(n){switch(n.t){case"line":return{length:Qn(n.a,n.b),angle:Math.atan2(n.b[1]-n.a[1],n.b[0]-n.a[0])*180/Math.PI};case"rect":return{w:Math.abs(n.w),h:Math.abs(n.h)};case"circle":return{r:n.r};case"poly":return{r:n.r,n:n.n};case"arc":{let e=vi(n.a,n.m,n.b);return e?{r:e.r,sweep:Math.abs(e.sweep*180/Math.PI)}:{}}}return{}}function f_(n,e,t){return{t:"a",a:ns(n,e),m:ns(n,(e+t)/2),b:ns(n,t)}}function p_(n,e,t,i){let s=[e[0]-n[0],e[1]-n[1]],r=[i[0]-t[0],i[1]-t[1]],a=s[0]*r[1]-s[1]*r[0];if(Math.abs(a)<1e-12)return null;let o=[t[0]-n[0],t[1]-n[1]],c=(o[0]*r[1]-o[1]*r[0])/a,l=(o[0]*s[1]-o[1]*s[0])/a;return c<-1e-9||c>1+1e-9||l<-1e-9||l>1+1e-9?null:{t:c,u:l,p:[n[0]+c*s[0],n[1]+c*s[1]]}}function m_(n,e,t){let i=t[0]-e[0],s=t[1]-e[1],r=i*i+s*s;if(!r)return null;let a=((n[0]-e[0])*i+(n[1]-e[1])*s)/r,o=[e[0]+a*i,e[1]+a*s];return{t:a,d:Qn(n,o)}}function g_(n,e,t,i){let s=e[0]-n[0],r=e[1]-n[1],a=n[0]-t[0],o=n[1]-t[1],c=s*s+r*r,l=2*(a*s+o*r),h=a*a+o*o-i*i,u=l*l-4*c*h;if(u<0||!c)return[];let d=Math.sqrt(u);return[(-l-d)/(2*c),(-l+d)/(2*c)].filter(f=>f>-1e-9&&f<1+1e-9)}function Hh(n,e){let t=Math.atan2(e[1]-n.c[1],e[0]-n.c[0])-n.a0;if(n.sweep>0){for(;t<0;)t+=2*Math.PI;for(;t>2*Math.PI;)t-=2*Math.PI;return t/n.sweep}for(;t>0;)t-=2*Math.PI;for(;t<-2*Math.PI;)t+=2*Math.PI;return t/n.sweep}function __(n){let e=[];for(let r of n)if(r.t==="line")Qn(r.a,r.b)>1e-6&&e.push({t:"l",a:r.a,b:r.b,src:r.id});else if(r.t==="rect"||r.t==="poly"){let a=r.t==="rect"?cl(r):hl(r);for(let o=0;o<a.length;o++)e.push({t:"l",a:a[o],b:a[(o+1)%a.length],src:r.id})}else if(r.t==="arc"){let a=vi(r.a,r.m,r.b);a&&e.push({t:"a",a:r.a,m:r.m,b:r.b,P:a,src:r.id})}let t=e.map(()=>[0,1]),i=1e-6;for(let r=0;r<e.length;r++)for(let a=r+1;a<e.length;a++){let o=e[r],c=e[a];if(o.t==="l"&&c.t==="l"){let l=p_(o.a,o.b,c.a,c.b);if(l)t[r].push(l.t),t[a].push(l.u);else for(let[h,u,d]of[[o,r,c],[c,a,o]])for(let f of[d.a,d.b]){let _=m_(f,h.a,h.b);_&&_.d<i&&_.t>0&&_.t<1&&t[u].push(_.t)}}else if(o.t!==c.t){let l=o.t==="l"?o:c,h=o.t==="a"?o:c,u=o.t==="l"?r:a,d=o.t==="a"?r:a;for(let f of g_(l.a,l.b,h.P.c,h.P.r)){let _=[l.a[0]+f*(l.b[0]-l.a[0]),l.a[1]+f*(l.b[1]-l.a[1])],v=Hh(h.P,_);v>-1e-9&&v<1+1e-9&&(t[u].push(f),t[d].push(v))}}else for(let[l,h,u]of[[o,r,c],[c,a,o]])for(let d of[u.a,u.b])if(Math.abs(Qn(d,l.P.c)-l.P.r)<i){let f=Hh(l.P,d);f>1e-9&&f<1-1e-9&&t[h].push(f)}}let s=[];return e.forEach((r,a)=>{let o=[...new Set(t[a].map(c=>Math.round(Math.min(1,Math.max(0,c))*1e9)/1e9))].sort((c,l)=>c-l);for(let c=0;c<o.length-1;c++){let l=o[c],h=o[c+1];if(!(h-l<1e-9))if(r.t==="l"){let u=yi(r.a,r.b,l),d=yi(r.a,r.b,h);Qn(u,d)>1e-6&&s.push({t:"l",a:l===0?r.a:u,b:h===1?r.b:d,src:r.src})}else{let u=f_(r.P,l,h);l===0&&(u.a=r.a),h===1&&(u.b=r.b),u.src=r.src,s.push(u)}}}),s}var En=n=>Math.round(n[0]*1e5)+","+Math.round(n[1]*1e5);function x_(n){let e=0;for(let t=0;t<n.length;t++){let i=n[t],s=n[(t+1)%n.length];e+=i[0]*s[1]-s[0]*i[1]}return e/2}function is(n,e){let t=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){let r=e[i],a=e[s];r[1]>n[1]!=a[1]>n[1]&&n[0]<(a[0]-r[0])*(n[1]-r[1])/(a[1]-r[1])+r[0]&&(t=!t)}return t}function y_(n){let e=new Map,t=c=>{let l=En(c),h=e.get(l);return h||(h={k:l,p:c,out:[]},e.set(l,h)),h},i=[];n.forEach((c,l)=>{let h=t(c.a),u=t(c.b);if(h===u)return;let d=v=>{if(c.t==="l")return v?Math.atan2(c.b[1]-c.a[1],c.b[0]-c.a[0]):Math.atan2(c.a[1]-c.b[1],c.a[0]-c.b[0]);let m=vi(c.a,c.m,c.b),p=ns(m,v?.01:.99),R=v?c.a:c.b;return Math.atan2(p[1]-R[1],p[0]-R[0])},f={s:c,si:l,from:h,to:u,fwd:!0,ang:d(!0)},_={s:c,si:l,from:u,to:h,fwd:!1,ang:d(!1)};f.twin=_,_.twin=f,i.push(f,_),h.out.push(f),u.out.push(_)});let s=!0,r=new Set;for(;s;){s=!1;for(let c of e.values()){let l=c.out.filter(h=>!r.has(h));l.length===1&&(r.add(l[0]),r.add(l[0].twin),s=!0)}}for(let c of e.values())c.out=c.out.filter(l=>!r.has(l)),c.out.sort((l,h)=>l.ang-h.ang);let a=new Set,o=[];for(let c of i){if(r.has(c)||a.has(c))continue;let l=[],h=c,u=0;for(;h&&!a.has(h)&&u++<1e4;){a.add(h),l.push(h);let m=h.to.out,p=m.indexOf(h.twin);h=m[(p-1+m.length)%m.length]}if(h!==c)continue;let d=l.map(v=>v.fwd?{...v.s}:v.s.t==="l"?{t:"l",a:v.s.b,b:v.s.a,src:v.s.src}:{t:"a",a:v.s.b,m:v.s.m,b:v.s.a,src:v.s.src}),f=[];for(let v of d)if(v.t==="l")f.push(v.a);else{let m=$h(v.a,v.m,v.b);m.pop(),f.push(...m)}let _=x_(f);_>1e-9&&o.push({kind:"path",segs:d.map(({t:v,a:m,m:p,b:R})=>v==="l"?{t:v,a:m,b:R}:{t:v,a:m,m:p,b:R}),pts:f,area:_,srcs:[...new Set(d.map(v=>v.src))]})}return o}function jh(n){let e=n.ents,t=y_(__(e));for(let o of e)if(o.t==="circle"&&o.r>1e-6){let c=rs(o)[0].slice(0,-1);t.push({kind:"circle",c:o.c,r:o.r,pts:c,area:Math.PI*o.r*o.r,srcs:[o.id]})}let i=o=>{if(o.kind==="circle")return o.c;let c=o.pts[0],l=o.pts[1],h=l[0]-c[0],u=l[1]-c[1],d=Math.hypot(h,u)||1,f=[(c[0]+l[0])/2-u/d*1e-4,(c[1]+l[1])/2+h/d*1e-4];return is(f,o.pts)?f:Wh(o.pts)},s=t.length,r=t.map(()=>[]);for(let o=0;o<s;o++)for(let c=0;c<s;c++){if(o===c||t[c].area>=t[o].area-1e-9)continue;let l=i(t[c]),h=t[c].pts.every((u,d)=>d%4!==0||is(u,t[o].pts)||v_(u,t[o].pts));is(l,t[o].pts)&&h&&r[o].push(c)}let a=[];for(let o=0;o<s;o++){let l=r[o].filter(d=>!r[o].some(f=>f!==d&&r[f].includes(d))).filter(d=>!b_(t[o],t[d])),h=t[o],u=h.area-l.reduce((d,f)=>d+t[f].area,0);u<=1e-9||a.push({id:n.id+":"+o,outer:Gh(h),holes:l.map(d=>Gh(t[d])),pts:h.pts,holePts:l.map(d=>t[d].pts),area:u,center:Wh(h.pts),srcs:[...new Set([...h.srcs,...l.flatMap(d=>t[d].srcs)])]})}return a}function Gh(n){return n.kind==="circle"?{kind:"circle",c:n.c,r:n.r}:{kind:"path",segs:n.segs}}function v_(n,e){for(let t=0;t<e.length;t++)if(Jh(n,e[t],e[(t+1)%e.length])<1e-6)return!0;return!1}function b_(n,e){return n.kind==="circle"||e.kind==="circle"?!1:M_(n,e)}function M_(n,e){let t=s=>{let r=En(s.a),a=En(s.b);return r<a?r+"|"+a:a+"|"+r},i=new Set(n.segs.map(t));return e.segs.some(s=>i.has(t(s)))}function Wh(n){let e=0,t=0,i=0;for(let s=0;s<n.length;s++){let r=n[s],a=n[(s+1)%n.length],o=r[0]*a[1]-a[0]*r[1];e+=o,t+=(r[0]+a[0])*o,i+=(r[1]+a[1])*o}if(Math.abs(e)<1e-12){let s=0,r=0;return n.forEach(a=>{s+=a[0],r+=a[1]}),[s/n.length,r/n.length]}return[t/(3*e),i/(3*e)]}function Xh(n,e,t,i){let s=En(e);for(let r of n.ents)if(r.id!==i&&(r.t==="line"&&(En(r.a)===s&&(r.a=[...t]),En(r.b)===s&&(r.b=[...t])),r.t==="arc"&&(En(r.a)===s||En(r.b)===s))){let a=vi(r.a,r.m,r.b);if(En(r.a)===s&&(r.a=[...t]),En(r.b)===s&&(r.b=[...t]),a){let o=yi(r.a,r.b,.5),c=Qn(r.a,r.b),l=Math.max(a.r,c/2+1e-9),h=l-Math.sqrt(Math.max(0,l*l-c*c/4)),u=Math.sign((r.b[0]-r.a[0])*(r.m[1]-r.a[1])-(r.b[1]-r.a[1])*(r.m[0]-r.a[0]))||1,d=Math.abs(a.sweep)>Math.PI,f=-(r.b[1]-r.a[1])/(c||1),_=(r.b[0]-r.a[0])/(c||1),v=d?2*l-h:h;r.m=[o[0]+f*v*u,o[1]+_*v*u]}}}function Qh(n,e,t,i){if(!(i>-1e12))return!1;if(e.t==="line"){let s=Qn(e.a,e.b),r=Math.atan2(e.b[1]-e.a[1],e.b[0]-e.a[0]),a;if(t==="length"){if(i<=0)return!1;a=[e.a[0]+Math.cos(r)*i,e.a[1]+Math.sin(r)*i]}else if(t==="angle"){let o=i*Math.PI/180;a=[e.a[0]+Math.cos(o)*s,e.a[1]+Math.sin(o)*s]}else if(t==="ax"||t==="ay"){let o=t==="ax"?[i,e.a[1]]:[e.a[0],i];return Xh(n,e.a,o,e.id),e.a=o,!0}else(t==="bx"||t==="by")&&(a=t==="bx"?[i,e.b[1]]:[e.b[0],i]);if(a)return Xh(n,e.b,a,e.id),e.b=a,!0}if(e.t==="rect"){if(t==="w")return i<=0?!1:(e.w=Math.sign(e.w||1)*i,!0);if(t==="h")return i<=0?!1:(e.h=Math.sign(e.h||1)*i,!0);if(t==="x")return e.p=[i,e.p[1]],!0;if(t==="y")return e.p=[e.p[0],i],!0}if(e.t==="circle"){if(t==="r")return i<=0?!1:(e.r=i,!0);if(t==="d")return i<=0?!1:(e.r=i/2,!0);if(t==="cx")return e.c=[i,e.c[1]],!0;if(t==="cy")return e.c=[e.c[0],i],!0}if(e.t==="poly"){if(t==="r")return i<=0?!1:(e.r=i,!0);if(t==="n"){let s=Math.round(i);return s<3||s>64?!1:(e.n=s,!0)}if(t==="cx")return e.c=[i,e.c[1]],!0;if(t==="cy")return e.c=[e.c[0],i],!0;if(t==="ang")return e.ang=i*Math.PI/180,!0}if(e.t==="arc"&&t==="r"){let s=Qn(e.a,e.b);if(i<s/2)return!1;let r=vi(e.a,e.m,e.b);if(!r)return!1;let a=yi(e.a,e.b,.5),o=i-Math.sqrt(i*i-s*s/4),c=Math.sign((e.b[0]-e.a[0])*(e.m[1]-e.a[1])-(e.b[1]-e.a[1])*(e.m[0]-e.a[0]))||1,h=Math.abs(r.sweep)>Math.PI?2*i-o:o,u=-(e.b[1]-e.a[1])/s,d=(e.b[0]-e.a[0])/s;return e.m=[a[0]+u*h*c,a[1]+d*h*c],!0}return!1}var Le={sky:9425919,pink:16735370,white:16777215,edge:664896,deep:664896,x:16739179,y:7070624,z:7059455},uo=class{constructor(e){this.host=e,this.renderer=new ws({antialias:!0,alpha:!0,preserveDrawingBuffer:!1}),this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setClearColor(0,0),e.insertBefore(this.renderer.domElement,e.firstChild),this.canvas=this.renderer.domElement,this.scene=new Or,this.persp=new Vt(40,1,.1,1e5),this.ortho=new Zi(-1,1,1,-1,-1e5,1e5);for(let s of[this.persp,this.ortho])s.up.set(0,0,1);this.useOrtho=!1,this.target=new B(0,0,0),this.theta=-Math.PI/4-Math.PI/2+Math.PI,this.phi=.55,this.dist=220,this.theta=-Math.PI*.27,this.phi=.6,this.scene.add(new Yr(16777215,3824250,1.35)),this.scene.add(new $r(16777215,.25)),this.head=new Ds(16777215,1.6),this.scene.add(this.head),this.scene.add(this.head.target),this.fill=new Ds(12576511,.5),this.fill.position.set(-1,2,3),this.scene.add(this.fill),this.world=new ft,this.scene.add(this.world),this.bodyGroup=new ft,this.world.add(this.bodyGroup),this.sketchGroup=new ft,this.world.add(this.sketchGroup),this.overlay=new ft,this.world.add(this.overlay),this.bodies=new Map,this.sketchObjs=new Map,this.lineMats=new Set,this.displayMode="shaded-edges",this.gridVisible=!0,this._buildGrid(),this._buildDot(),this.needs=!0,this.ray=new Jr,this.onAfterRender=null;let t=new ResizeObserver(()=>this.resize());t.observe(e),this._ro=t,this.resize();let i=()=>{this.needs&&(this.needs=!1,this._render()),requestAnimationFrame(i)};requestAnimationFrame(i)}get camera(){return this.useOrtho?this.ortho:this.persp}request(){this.needs=!0}resize(){let e=Math.max(1,this.host.clientWidth),t=Math.max(1,this.host.clientHeight);this.w=e,this.h=t,this.renderer.setSize(e,t,!1),this.canvas.style.width=e+"px",this.canvas.style.height=t+"px";for(let i of this.lineMats)i.resolution.set(e,t);this.request()}_updateCamera(){let e=Math.cos(this.phi),t=Math.sin(this.phi),i=new B(e*Math.cos(this.theta),e*Math.sin(this.theta),t),s=this.target.clone().addScaledVector(i,this.dist),r=this.w/this.h;this.persp.aspect=r,this.persp.position.copy(s),this.persp.lookAt(this.target),this.persp.near=Math.max(.01,this.dist/1e3),this.persp.far=this.dist*200+1e4,this.persp.updateProjectionMatrix();let a=this.dist*Math.tan(this.persp.fov*Math.PI/360);this.ortho.left=-a*r,this.ortho.right=a*r,this.ortho.top=a,this.ortho.bottom=-a,this.ortho.position.copy(s),this.ortho.lookAt(this.target),this.ortho.near=-this.dist*100-1e4,this.ortho.far=this.dist*100+1e4,this.ortho.updateProjectionMatrix(),this.head.position.copy(s).add(new B(0,0,this.dist*.4)),this.head.target.position.copy(this.target),this.persp.updateMatrixWorld(),this.ortho.updateMatrixWorld()}_render(){this._updateCamera(),this._updateGrid(),this.renderer.render(this.scene,this.camera),this.onAfterRender&&this.onAfterRender()}worldPerPixel(e){let t=e?this.camera.position.distanceTo(e):this.dist;return this.useOrtho?2*this.dist*Math.tan(this.persp.fov*Math.PI/360)/this.h:2*t*Math.tan(this.persp.fov*Math.PI/360)/this.h}orbit(e,t){this.theta-=e*.008,this.phi+=t*.008,this.phi=Math.max(-Math.PI/2+.001,Math.min(Math.PI/2-.001,this.phi)),this.request()}pan(e,t){this._updateCamera();let i=this.worldPerPixel(),s=this.camera,r=new B().setFromMatrixColumn(s.matrixWorld,0),a=new B().setFromMatrixColumn(s.matrixWorld,1);this.target.addScaledVector(r,-e*i).addScaledVector(a,t*i),this.request()}zoom(e,t,i){this._updateCamera();let s=t!=null?this._pointOnTargetPlane(t,i):null;if(this.dist=Math.max(.5,Math.min(5e4,this.dist*e)),s){this._updateCamera();let r=this._pointOnTargetPlane(t,i);this.target.add(s.sub(r))}this.request()}_pointOnTargetPlane(e,t){let i=this.rayAt(e,t),s=new B().subVectors(this.camera.position,this.target).normalize(),r=new Qt().setFromNormalAndCoplanarPoint(s,this.target),a=new B;return i.intersectPlane(r,a)?a:this.target.clone()}setView(e){let i={iso:[-Math.PI*.27,.6],top:[-Math.PI/2,Math.PI/2-.001],bottom:[-Math.PI/2,-Math.PI/2+.001],front:[-Math.PI/2,0],back:[Math.PI/2,0],right:[0,0],left:[Math.PI,0]}[e];i&&this._animateTo(i[0],i[1])}viewAlongNormal(e){let t=Math.atan2(e[1],e[0]),i=Math.asin(Math.max(-1,Math.min(1,e[2])));this._animateTo(Math.abs(e[2])>.999?-Math.PI/2:t,Math.max(-Math.PI/2+.001,Math.min(Math.PI/2-.001,i)))}_animateTo(e,t){let i=this.theta,s=this.phi,r=e-i;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;let a=performance.now(),o=matchMedia("(prefers-reduced-motion: reduce)").matches?0:320,c=()=>{let l=o?Math.min(1,(performance.now()-a)/o):1,h=1-(1-l)**3;this.theta=i+r*h,this.phi=s+(t-s)*h,this.request(),l<1&&requestAnimationFrame(c)};c()}fit(e){if(e||(e=this.sceneBox()),!e){this.target.set(0,0,0),this.dist=220,this.request();return}let t=new B((e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2,(e[0][2]+e[1][2])/2),i=Math.max(5,Math.hypot(e[1][0]-e[0][0],e[1][1]-e[0][1],e[1][2]-e[0][2])/2);this.target.copy(t);let s=this.persp.fov*Math.PI/180,r=Math.min(1,this.w/this.h);this.dist=i/Math.sin(s/2)/Math.max(.6,r)*1.05,this.request()}sceneBox(){let e=null,t=i=>{if(!e)e=[[...i],[...i]];else for(let s=0;s<3;s++)e[0][s]=Math.min(e[0][s],i[s]),e[1][s]=Math.max(e[1][s],i[s])};for(let i of this.bodies.values())i.visible&&i.data&&(t(i.data.bbox[0]),t(i.data.bbox[1]));for(let i of this.sketchObjs.values())i.visible&&i.box&&(t(i.box[0]),t(i.box[1]));return e}rayAt(e,t){this._updateCamera();let i=new pe(e/this.w*2-1,-(t/this.h)*2+1);return this.ray.setFromCamera(i,this.camera),this.ray.ray.clone()}project(e){let t=new B(e[0],e[1],e[2]).project(this.camera);return[(t.x+1)*.5*this.w,(1-t.y)*.5*this.h,t.z]}planePoint(e,t,i){let s=this.rayAt(t,i),r=new Qt().setFromNormalAndCoplanarPoint(new B(...e.n),new B(...e.o)),a=new B;if(!s.intersectPlane(r,a))return null;let o=s.origin.distanceTo(a);return{world:[a.x,a.y,a.z],local:Ns(e,[a.x,a.y,a.z]),dist:o}}_buildGrid(){this.grid=new ft,this.world.add(this.grid);let e=s=>{let r=new jn({color:Le.sky,transparent:!0,opacity:s,depthWrite:!1});return new fi(new et,r)};this.gridMinor=e(.07),this.gridMajor=e(.16),this.grid.add(this.gridMinor,this.gridMajor);let t=s=>new jn({color:s,transparent:!0,opacity:.8,depthWrite:!1}),i=(s,r,a)=>{let o=new et;return o.setAttribute("position",new $e([...s,...r],3)),new fi(o,t(a))};this.axes=new ft,this.world.add(this.axes),this.axX=i([0,0,0],[1,0,0],Le.x),this.axY=i([0,0,0],[0,1,0],Le.y),this.axZ=i([0,0,0],[0,0,1],Le.z),this.axes.add(this.axX,this.axY,this.axZ),this.gridPlane={o:[0,0,0],x:[1,0,0],n:[0,0,1]},this._gridKey=""}setGridPlane(e){this.gridPlane=e,this._gridKey="",this.request()}gridStep(){let t=this.worldPerPixel(this.target)*28,i=Math.pow(10,Math.floor(Math.log10(t))),s=t/i;return(s<1.5?1:s<3.5?2:s<7.5?5:10)*i}_updateGrid(){if(this.grid.visible=this.gridVisible,this.axes.visible=this.gridVisible,!this.gridVisible)return;let e=this.gridStep(),t=e*5,i=this.gridPlane,s=Ns(i,[this.target.x,this.target.y,this.target.z]),r=Math.ceil(this.dist*1.6/t)*t,a=Math.round(s[0]/t)*t,o=Math.round(s[1]/t)*t,c=[e,a,o,r,i.o,i.x,i.n].join("|");if(c===this._gridKey)return;this._gridKey=c;let l=[],h=[],u=Math.round(r/e);for(let m=-u;m<=u;m++){let p=m*e,M=Math.abs(Math.round((a+p)/t)*t-(a+p))<e*.01?h:l,I=tt(i,[a+p,o-r]),V=tt(i,[a+p,o+r]),g=tt(i,[a-r,o+p]),x=tt(i,[a+r,o+p]);M.push(...I,...V,...g,...x)}this.gridMinor.geometry.dispose(),this.gridMajor.geometry.dispose();let d=new et;d.setAttribute("position",new $e(l,3)),this.gridMinor.geometry=d;let f=new et;f.setAttribute("position",new $e(h,3)),this.gridMajor.geometry=f;let _=r*1.2,v=(m,p,R)=>{m.geometry.attributes.position.array.set([...p,...R]),m.geometry.attributes.position.needsUpdate=!0,m.geometry.computeBoundingSphere()};v(this.axX,[0,0,0],[_,0,0]),v(this.axY,[0,0,0],[0,_,0]),v(this.axZ,[0,0,0],[0,0,t])}setBody(e,t,i,s=!0){let r=this.bodies.get(e);r&&this._disposeBody(r);let a=new ft,o=new et;o.setAttribute("position",new pt(t.pos,3)),o.setAttribute("normal",new pt(t.nor,3)),o.setIndex(new pt(t.idx,1)),o.computeBoundingSphere(),o.computeBoundingBox();let c=new Ls({color:new We(i),metalness:.05,roughness:.62,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:Wt}),l=new xt(o,c);l.userData.body=e;let h=new et;h.setAttribute("position",new pt(t.lines,3));let u=new fi(h,new jn({color:Le.edge,transparent:!0,opacity:.85}));return a.add(l,u),r={id:e,group:a,mesh:l,edges:u,data:t,color:i,visible:s,hl:null},this.bodies.set(e,r),this.bodyGroup.add(a),this._applyDisplay(r),a.visible=s,this.request(),r}_disposeBody(e){this.bodyGroup.remove(e.group),e.mesh.geometry.dispose(),e.mesh.material.dispose(),e.edges.geometry.dispose(),e.edges.material.dispose(),e.hl&&this._disposeHl(e)}removeBody(e){let t=this.bodies.get(e);t&&(this._disposeBody(t),this.bodies.delete(e),this.request())}setBodyColor(e,t){let i=this.bodies.get(e);i&&(i.color=t,i.mesh.material.color.set(t),this.request())}setBodyVisible(e,t){let i=this.bodies.get(e);i&&(i.visible=t,i.group.visible=t,this.request())}setBodyTransform(e,t){let i=this.bodies.get(e);i&&(i.group.matrixAutoUpdate=!1,i.group.matrix.copy(t||new Ze),i.group.matrixWorldNeedsUpdate=!0,this.request())}setDisplayMode(e){this.displayMode=e;for(let t of this.bodies.values())this._applyDisplay(t);this.request()}_applyDisplay(e){let t=this.displayMode;e.mesh.visible=t!=="wire",e.edges.visible=t!=="shaded",e.mesh.material.transparent=t==="xray",e.mesh.material.opacity=t==="xray"?.35:1,e.mesh.material.depthWrite=t!=="xray",e.edges.material.color.set(t==="wire"||t==="xray"?Le.sky:Le.edge)}setHighlights(e){for(let t of this.bodies.values()){t.hl&&this._disposeHl(t);let i=e.get(t.id);if(!i)continue;t.hl=new ft,t.group.add(t.hl);let s=t.data,r=new Map,a=i.whole!=null?s.fg.map(l=>({i:l[2],color:i.whole,alpha:.28})):i.faces||[];for(let l of a){let h=l.color+":"+(l.alpha||.45);r.has(h)||r.set(h,{color:l.color,alpha:l.alpha||.45,idx:[]});let u=s.fg.find(d=>d[2]===l.i);if(u)for(let d=u[0];d<u[0]+u[1];d++)r.get(h).idx.push(s.idx[d])}for(let{color:l,alpha:h,idx:u}of r.values()){let d=new et;d.setAttribute("position",t.mesh.geometry.attributes.position),d.setIndex(u);let f=new vn({color:l,transparent:!0,opacity:h,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,side:Wt});t.hl.add(new xt(d,f))}let o=i.whole!=null?[]:i.edges||[],c=new Map;for(let l of o){c.has(l.color)||c.set(l.color,[]);let h=s.eg.find(u=>u[2]===l.i);if(h){let u=c.get(l.color);for(let d=h[0];d<h[0]+h[1];d++)u.push(s.lines[d*3],s.lines[d*3+1],s.lines[d*3+2])}}for(let[l,h]of c)t.hl.add(this.fatLines(h,l,4));i.whole!=null&&t.hl.add(this.fatLines(Array.from(s.lines),i.whole,2.5))}this.request()}_disposeHl(e){e.hl.traverse(t=>{t.geometry&&t.geometry!==e.mesh.geometry&&t.geometry.dispose(),t.material&&(this.lineMats.delete(t.material),t.material.dispose())}),e.group.remove(e.hl),e.hl=null}fatLines(e,t,i=2,s={}){let r=new es;r.setPositions(e);let a=new ts({color:t,linewidth:i,transparent:!0,opacity:s.opacity??1,depthTest:s.depthTest??!0,dashed:!!s.dashed,dashSize:s.dash||3,gapSize:s.gap||2});a.resolution.set(this.w,this.h),this.lineMats.add(a);let o=new oo(r,a);return s.dashed&&o.computeLineDistances(),o.renderOrder=s.order??2,o}disposeObj(e){e.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(this.lineMats.delete(t.material),t.material.map&&t.material.map!==this.dotTex&&t.material.map.dispose(),t.material.dispose())})}_buildDot(){let e=document.createElement("canvas");e.width=e.height=32;let t=e.getContext("2d");t.fillStyle="#ffffff",t.beginPath(),t.arc(16,16,11,0,Math.PI*2),t.fill(),t.fillStyle="#0a2540",t.beginPath(),t.arc(16,16,6,0,Math.PI*2),t.fill(),this.dotTex=new Fr(e)}setSketch(e,t,i){this.removeSketch(e.id);let s=new ft;s.visible=e.visible!==!1;let r=e.plane,a=lo(r),o=new Ze().makeBasis(new B(...r.x),new B(...a),new B(...r.n));o.setPosition(new B(...r.o));let c=new ft;c.matrixAutoUpdate=!1,c.matrix.copy(o),s.add(c);for(let f of t){let _=new As(f.pts.map(I=>new pe(I[0],I[1])));for(let I of f.holePts)_.holes.push(new Ki(I.map(V=>new pe(V[0],V[1]))));let v=i.selRegions.has(f.id),m=i.hoverRegion===f.id,p=new Gr(_),R=new vn({color:v?Le.pink:Le.sky,transparent:!0,opacity:v?.42:m?.3:i.active?.14:.1,side:Wt,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),M=new xt(p,R);M.userData.region=f.id,M.renderOrder=1,c.add(M)}let l={n:[],s:[],h:[]},h=[],u=null,d=f=>{if(!u)u=[[...f],[...f]];else for(let _=0;_<3;_++)u[0][_]=Math.min(u[0][_],f[_]),u[1][_]=Math.max(u[1][_],f[_])};for(let f of e.ents){let _=i.selEnts.has(f.id)?"s":i.hoverEnt===f.id?"h":"n";for(let v of rs(f))for(let m=0;m<v.length-1;m++){let p=tt(r,v[m]),R=tt(r,v[m+1]);l[_].push(...p,...R),d(p)}f.t==="line"&&h.push(...tt(r,f.a),...tt(r,f.b)),f.t==="arc"&&h.push(...tt(r,f.a),...tt(r,f.b)),(f.t==="circle"||f.t==="poly")&&h.push(...tt(r,f.c))}if(l.n.length&&s.add(this.fatLines(l.n,Le.sky,2)),l.h.length&&s.add(this.fatLines(l.h,Le.white,3)),l.s.length&&s.add(this.fatLines(l.s,Le.pink,3.5)),h.length&&i.active){let f=new et;f.setAttribute("position",new $e(h,3));let _=new Es(f,new Ji({size:9,sizeAttenuation:!1,map:this.dotTex,transparent:!0,alphaTest:.3,depthTest:!1}));_.renderOrder=5,s.add(_)}this.sketchGroup.add(s),this.sketchObjs.set(e.id,{group:s,regGroup:c,visible:e.visible!==!1,box:u}),this.request()}removeSketch(e){let t=this.sketchObjs.get(e);t&&(this.sketchGroup.remove(t.group),this.disposeObj(t.group),this.sketchObjs.delete(e),this.request())}pickBody(e,t){let i=this.rayAt(e,t);this.ray.ray.copy(i);let s=[...this.bodies.values()].filter(u=>u.visible&&u.mesh.visible!==!1||u.visible&&this.displayMode==="wire").map(u=>u.mesh),r=this.ray.intersectObjects(s,!1);if(!r.length)return null;let a=r[0],o=a.object.userData.body,c=this.bodies.get(o),l=a.faceIndex*3,h=c.data.fg.find(u=>l>=u[0]&&l<u[0]+u[1]);return{body:o,face:h?h[2]:-1,point:[a.point.x,a.point.y,a.point.z],dist:a.distance,normal:a.face?[a.face.normal.x,a.face.normal.y,a.face.normal.z]:null}}pickEdge(e,t,i=12,s){this._updateCamera();let a=new Ze().multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse).elements,o=null,c=(h,u,d)=>{let f=a[3]*h+a[7]*u+a[11]*d+a[15];return[((a[0]*h+a[4]*u+a[8]*d+a[12])/f+1)*.5*this.w,(1-(a[1]*h+a[5]*u+a[9]*d+a[13])/f)*.5*this.h,f]},l=this.camera.position;for(let h of this.bodies.values()){if(!h.visible)continue;let u=h.data.lines;for(let d of h.data.eg)for(let f=d[0];f<d[0]+d[1];f+=2){let _=c(u[f*3],u[f*3+1],u[f*3+2]),v=c(u[f*3+3],u[f*3+4],u[f*3+5]);if(_[2]<=0||v[2]<=0)continue;let m=v[0]-_[0],p=v[1]-_[1],R=m*m+p*p,M=R?((e-_[0])*m+(t-_[1])*p)/R:0;M=Math.max(0,Math.min(1,M));let I=Math.hypot(e-_[0]-M*m,t-_[1]-M*p);if(I<i&&(!o||I<o.d)){let V=[u[f*3]+(u[f*3+3]-u[f*3])*M,u[f*3+1]+(u[f*3+4]-u[f*3+1])*M,u[f*3+2]+(u[f*3+5]-u[f*3+2])*M],g=Math.hypot(V[0]-l.x,V[1]-l.y,V[2]-l.z);o={d:I,body:h.id,edge:d[2],point:V,dist:g}}}}return o&&s&&this.displayMode!=="xray"&&this.displayMode!=="wire"&&s.dist<o.dist-Math.max(.05,o.dist*.004)?null:o}pickVertex(e,t,i=14){let s=null;for(let r of this.bodies.values()){if(!r.visible)continue;let a=r.data.lines;for(let o of r.data.eg)for(let c of[o[0],o[0]+o[1]-1]){let l=[a[c*3],a[c*3+1],a[c*3+2]],h=this.project(l),u=Math.hypot(h[0]-e,h[1]-t);u<i&&(!s||u<s.d)&&(s={d:u,point:l})}}return s}pickSketch(e,t,i,s,r=12){let a=null,o=null;for(let c of e){if(c.visible===!1)continue;let l=this.planePoint(c.plane,i,s);if(!l)continue;let h=r*this.worldPerPixel(new B(...l.world));for(let u of c.ents){let d=Zh(u,l.local);d<h&&(!a||d/h<a.score)&&(a={sketch:c.id,ent:u.id,score:d/h,dist:l.dist,local:l.local})}for(let u of t.get(c.id)||[])is(l.local,u.pts)&&!u.holePts.some(d=>is(l.local,d))&&(!o||l.dist<o.dist-1e-6||Math.abs(l.dist-o.dist)<1e-6&&u.area<o.area)&&(o={sketch:c.id,region:u.id,dist:l.dist,area:u.area,local:l.local})}return{ent:a,region:o}}clearOverlay(){for(let e of[...this.overlay.children])this.overlay.remove(e),this.disposeObj(e);this.request()}addOverlay(e){return this.overlay.add(e),this.request(),e}removeOverlay(e){e&&(this.overlay.remove(e),this.disposeObj(e),this.request())}previewMesh(e,t=Le.sky,i=.45,s={}){let r=new ft,a=new et;a.setAttribute("position",new pt(e.pos,3)),a.setAttribute("normal",new pt(e.nor,3)),a.setIndex(new pt(e.idx,1));let o=i>=1,c=new Ls({color:t,transparent:!o,opacity:i,depthWrite:o,depthTest:!s.xray,roughness:.55,metalness:.05,side:Wt,polygonOffset:!0,polygonOffsetFactor:o?1:-1,polygonOffsetUnits:o?1:-1}),l=new xt(a,c);if(l.renderOrder=s.xray?6:3,r.add(l),o){let h=new et;h.setAttribute("position",new pt(e.lines,3)),r.add(new fi(h,new jn({color:Le.edge,transparent:!0,opacity:.85})))}else r.add(this.fatLines(Array.from(e.lines),t,1.5,{opacity:.9,depthTest:!s.xray,order:s.xray?7:2}));return r}arrow(e,t,i,s=Le.pink){let r=new ft,a=new B(...e),o=new B(...t).normalize();r.add(this.fatLines([a.x,a.y,a.z,a.x+o.x*i,a.y+o.y*i,a.z+o.z*i],s,3,{depthTest:!1,order:10}));let c=new xt(new Hr(i*.09,i*.24,20),new vn({color:s,depthTest:!1,transparent:!0}));c.renderOrder=10,c.position.copy(a).addScaledVector(o,i),c.quaternion.setFromUnitVectors(new B(0,1,0),o),r.add(c);let l=new xt(new Wr(i*.06,16,12),new vn({color:16777215,depthTest:!1,transparent:!0}));return l.renderOrder=10,l.position.copy(a),r.add(l),r}marker(e,t=Le.pink,i=14){let s=new et;s.setAttribute("position",new $e([...e],3));let r=new Es(s,new Ji({size:i,sizeAttenuation:!1,map:this.dotTex,transparent:!0,alphaTest:.3,depthTest:!1,color:t}));return r.renderOrder=12,r}ring(e,t,i,s){let r=new xt(new Xr(i,i*.02,8,64),new vn({color:s,depthTest:!1,transparent:!0,opacity:.85}));return r.position.set(...e),r.quaternion.setFromUnitVectors(new B(0,0,1),new B(...t)),r.renderOrder=9,r}};var eu=[{title:"Esquisse",tools:[{id:"select",label:"S\xE9lectionner",icon:"select",key:"V"},{id:"line",label:"Ligne",icon:"line",key:"L"},{id:"rect",label:"Rectangle",icon:"rect",key:"R"},{id:"circle",label:"Cercle",icon:"circle",key:"C"},{id:"arc",label:"Arc 3 points",icon:"arc",key:"A"},{id:"polygon",label:"Polygone",icon:"polygon",key:"P"},{id:"plane",label:"Plan d\u2019esquisse",icon:"plane"},{id:"measure",label:"Mesurer",icon:"measure",key:"D"}]},{title:"Solide",tools:[{id:"extrude",label:"Extruder \xB7 pousser/tirer",icon:"extrude",key:"E"},{id:"revolve",label:"R\xE9volution",icon:"revolve",key:"T"},{id:"union",label:"Union",icon:"union"},{id:"subtract",label:"Soustraire",icon:"subtract"},{id:"intersect",label:"Intersecter",icon:"intersect"},{id:"fillet",label:"Cong\xE9",icon:"fillet",key:"G"},{id:"chamfer",label:"Chanfrein",icon:"chamfer",key:"H"},{id:"shell",label:"Coque",icon:"shell",key:"K"}]},{title:"Transformer",tools:[{id:"move",label:"D\xE9placer \xB7 pivoter",icon:"move",key:"M"},{id:"mirror",label:"Miroir",icon:"mirror"},{id:"duplicate",label:"Dupliquer",icon:"duplicate"},{id:"delete",label:"Supprimer",icon:"delete"}]},{title:"Primitives",tools:[{id:"box",label:"Bo\xEEte",icon:"box",key:"B"},{id:"cylinder",label:"Cylindre",icon:"cylinder"},{id:"sphere",label:"Sph\xE8re",icon:"sphere"},{id:"cone",label:"C\xF4ne",icon:"cone"}]}],S_={end:"Extr\xE9mit\xE9",mid:"Milieu",center:"Centre",quad:"Quadrant",origin:"Origine",vertex:"Sommet",h:"Horizontal",v:"Vertical",align:"Align\xE9",start:"D\xE9part"},Gt=(n,e)=>Math.hypot(n[0]-e[0],n[1]-e[1]);function tu(n){let e=n.S,t=n.vp,i=()=>t.gridStep()/2,s=g=>{let x=i();return Math.round(g/x)*x},r=()=>e.doc.order.filter(g=>e.doc.bodies[g]&&e.doc.bodies[g].visible);function a(g){if(e.plane)return{plane:e.plane.plane,onBody:e.plane.onBody||null};let x=t.pickBody(g.x,g.y),A=t.pickSketch(e.doc.sketches,e.regions,g.x,g.y),y=A.ent||A.region;if(y&&(!x||y.dist<=x.dist+Math.max(.01,x.dist*.002))){let b=n.sketch(y.sketch);return{plane:b.plane,onBody:b.onBody}}if(x&&x.face>=0){let b=n.facePlane(x.body,x.face,x.point);if(b)return{plane:b,onBody:x.body}}return{plane:{...Tn.XY},onBody:null}}function o(g,x,A,y){let b=t.planePoint(x.plane,g.x,g.y);if(!b)return null;let U=t.worldPerPixel(new B(...b.world)),N=b.local.slice(),H=null,E=[],O=e.doc.sketches.find(D=>co(D.plane,x.plane)),k=[{p:[0,0],kind:"origin"}];if(O)for(let D of O.ents)k.push(...ul(D));y&&k.push(...y);let C=t.pickVertex(g.x,g.y,14);if(C){let D=rn(ss(C.point,x.plane.o),x.plane.n);Math.abs(D)<1e-4*Math.max(1,t.dist)&&k.push({p:Ns(x.plane,C.point),kind:"vertex"})}let S=null;for(let D of k){let Y=Gt(D.p,N);Y<14*U&&(!S||Y<S.d)&&(S={d:Y,...D})}if(S)N=S.p.slice(),H=S.kind;else{let D=!1,Y=!1;if(A){let G=N[0]-A[0],$=N[1]-A[1];Math.hypot(G,$)>20*U&&(Math.abs($)<8*U?(N[1]=A[1],Y=!0,H="h",E.push([A,N])):Math.abs(G)<8*U&&(N[0]=A[0],D=!0,H="v",E.push([A,N])))}for(let G of k)if(!D&&Math.abs(N[0]-G.p[0])<7*U){N[0]=G.p[0],D=!0,E.push([G.p,[N[0],N[1]]]),H=H||"align";break}for(let G of k)if(!Y&&Math.abs(N[1]-G.p[1])<7*U){N[1]=G.p[1],Y=!0,E.push([G.p,[N[0],N[1]]]),H=H||"align";break}if(e.snapGrid){let G=i();D||(N[0]=Math.round(N[0]/G)*G),Y||(N[1]=Math.round(N[1]/G)*G)}for(let G of E)G[1]=N}return{p:N,kind:H,guides:E,world:tt(x.plane,N),wpp:U}}function c(g,x,A,y=[]){t.clearOverlay();let b=[];for(let U of x)for(let N of rs(U))for(let H=0;H<N.length-1;H++)b.push(...tt(g.plane,N[H]),...tt(g.plane,N[H+1]));if(b.length&&t.addOverlay(t.fatLines(b,Le.white,2.5,{depthTest:!1,order:8})),A){if(A.guides.length){let U=[];for(let[N,H]of A.guides)U.push(...tt(g.plane,N),...tt(g.plane,H));t.addOverlay(t.fatLines(U,Le.sky,1.5,{depthTest:!1,dashed:!0,dash:6*A.wpp,gap:4*A.wpp,order:7}))}t.addOverlay(t.marker(A.world,A.kind&&!["h","v","align"].includes(A.kind)?Le.pink:Le.white,A.kind?16:11)),A.kind&&(y=[...y,{p:A.world,text:S_[A.kind]||"",cls:"sn"}])}n.setLabels(y)}let l=()=>{t.clearOverlay(),n.setLabels([])},h=(g,x,A)=>({p:tt(g.plane,[(x[0]+A[0])/2,(x[1]+A[1])/2]),text:n.fmt(Gt(x,A))});function u(g){return g.draw=!0,g.ctx=null,g.ensureCtx=x=>(g.ctx||(g.ctx=a(x),t.setGridPlane(g.ctx.plane)),g.ctx),g.resetCtx=()=>{g.ctx=e.plane?{plane:e.plane.plane,onBody:e.plane.onBody||null}:null,t.setGridPlane(n.activePlane())},g.hoverCtx=x=>g.ctx||a(x),g.commitEnt=(x,A)=>{let y=n.sketchForPlane(g.ctx.plane,g.ctx.onBody);n.addEntity(y,x,A)},g.exit=()=>{l(),t.setGridPlane(Tn.XY)},g}let d={};d.select=()=>({enter(){n.hint(e.sel.length?"":"Touchez une face, une ar\xEAte ou une r\xE9gion \xB7 double-touche : corps entier")},tap(g){n.hint("");let x=n.pickAt(g.x,g.y);if(!x){n.clearSel();return}let A=n.clean(x);if(A.body&&e.sel.some(y=>y.kind==="body"&&y.body===A.body)){n.toggleSel({kind:"body",body:A.body});return}n.toggleSel(A)},doubleTap(g){let x=t.pickBody(g.x,g.y);if(x){e.sel=e.sel.filter(b=>b.body!==x.body),n.toggleSel({kind:"body",body:x.body});return}let A=t.pickSketch(e.doc.sketches,e.regions,g.x,g.y),y=A.ent||A.region;if(y){let b=n.sketch(y.sketch);n.setSel(b.ents.map(U=>({kind:"ent",sketch:b.id,ent:U.id})))}},hover(g){let x=n.pickAt(g.x,g.y);n.setHover(x?n.clean(x):null)},leave(){n.setHover(null)},exit(){n.setHover(null)}}),d.line=()=>{let g=u({}),x=null,A=null,y={length:null,angle:null},b,U=()=>{b=n.panel({title:"Ligne",hint:x?"Point suivant \xB7 touchez le d\xE9part pour fermer":"Touchez ou glissez pour poser le premier point",fields:[{key:"length",label:"Longueur",kind:"len"},{key:"angle",label:"Angle",kind:"deg"}],buttons:x?[{label:"Terminer",act:()=>k()},{label:"Valider",ok:!0,act:()=>g.validate()}]:[],onField:(C,S)=>{y[C]=S,H()},validate:()=>g.validate()})},N=()=>{if(!x||!A)return A&&A.p;let C=x.last,S=A.p,D=Math.atan2(S[1]-C[1],S[0]-C[0]),Y=Gt(S,C);return y.angle!=null&&(D=y.angle*Math.PI/180),y.length!=null&&(Y=y.length),(y.angle!=null||y.length!=null)&&(S=[C[0]+Math.cos(D)*Y,C[1]+Math.sin(D)*Y]),S},H=()=>{if(!A)return;let C=g.ctx||A.ctx;if(!x){c(C,[],A);return}let S=N();c(C,[{t:"line",a:x.last,b:S}],{...A,world:tt(C.plane,S)},Gt(S,x.last)>1e-9?[h(C,x.last,S)]:[]),b&&(b.set("length",Gt(S,x.last)),b.set("angle",Math.atan2(S[1]-x.last[1],S[0]-x.last[0])*180/Math.PI))},E=()=>x?[{p:x.start,kind:"start"}]:[];function O(C){if(!x){x={start:C,last:C},U(),H();return}if(Gt(C,x.last)<1e-9)return;g.commitEnt({t:"line",a:x.last,b:C},"Ligne");let S=Gt(C,x.start)<1e-9;x.last=C,y={length:null,angle:null},b&&b.unlockAll(),S?k():H()}function k(){x=null,A=null,l(),g.resetCtx(),U()}return g.enter=()=>{g.resetCtx(),U()},g.validate=()=>{x&&A&&O(N())},g.hover=C=>{let S=g.hoverCtx(C),D=o(C,S,x&&x.last,E());D&&(A={...D,ctx:S},H())},g.leave=()=>{x||l()},g.tap=C=>{let S=g.ensureCtx(C),D=o(C,S,x&&x.last,E());D&&(A=D,O(N()))},g.dragStart=C=>{let S=g.ensureCtx(C),D=o(C,S,x&&x.last,E());return D?(x||O(D.p),!0):!1},g.dragMove=C=>{let S=o(C,g.ctx,x.last,E());S&&(A=S,H())},g.dragEnd=C=>{let S=o(C,g.ctx,x.last,E());S&&(A=S,O(N()))},g.dragCancel=()=>{x&&Gt(x.start,x.last)<1e-9&&k()},g.cancel=()=>k(),g.key=C=>C.key==="Escape"&&x?(k(),!0):!1,g},d.rect=()=>{let g=u({}),x=null,A=null,y={w:null,h:null},b=e.rectMode||"corner",U,N=()=>{U=n.panel({title:"Rectangle",hint:x?"Touchez le coin oppos\xE9 ou tapez les cotes":"Touchez ou glissez pour poser le premier "+(b==="center"?"point (centre)":"coin"),fields:[{key:"w",label:"Largeur",kind:"len"},{key:"h",label:"Hauteur",kind:"len"}],segs:[{key:"mode",label:"Depuis",options:[["corner","Coin"],["center","Centre"]],value:b}],buttons:x?[{label:"Annuler",act:()=>O()},{label:"Valider",ok:!0,act:()=>g.validate()}]:[],onField:(C,S)=>{y[C]=S,E()},onSeg:(C,S)=>{b=e.rectMode=S,E()},validate:()=>g.validate()})},H=()=>{let C=A.p,S=C[0]-x[0],D=C[1]-x[1],Y=Math.sign(S)||1,G=Math.sign(D)||1;if(b==="center"){let $=Math.abs(S),W=Math.abs(D);return y.w!=null&&($=y.w/2),y.h!=null&&(W=y.h/2),{t:"rect",p:[x[0]-$,x[1]-W],w:2*$,h:2*W}}return y.w!=null&&(S=Y*y.w),y.h!=null&&(D=G*y.h),{t:"rect",p:[Math.min(x[0],x[0]+S),Math.min(x[1],x[1]+D)],w:Math.abs(S),h:Math.abs(D)}},E=()=>{if(!A)return;let C=g.ctx||A.ctx;if(!x){c(C,[],A);return}let S=H(),D=[[S.p[0],S.p[1]],[S.p[0]+S.w,S.p[1]],[S.p[0]+S.w,S.p[1]+S.h]];c(C,[S],A,S.w>1e-9&&S.h>1e-9?[h(C,D[0],D[1]),h(C,D[1],D[2])]:[]),U&&(U.set("w",S.w),U.set("h",S.h))};function O(){x=null,y={w:null,h:null},l(),g.resetCtx(),N()}function k(){let C=H();C.w<1e-9||C.h<1e-9||(g.commitEnt(C,"Rectangle"),O())}return g.enter=()=>{g.resetCtx(),N()},g.validate=()=>{x&&A&&k()},g.hover=C=>{let S=g.hoverCtx(C),D=o(C,S,x);D&&(A={...D,ctx:S},E())},g.leave=()=>{x||l()},g.tap=C=>{let S=g.ensureCtx(C),D=o(C,S,x);D&&(A=D,x?k():(x=D.p,N(),E()))},g.dragStart=C=>{let S=g.ensureCtx(C),D=o(C,S);return D?(x||(x=D.p,N()),!0):!1},g.dragMove=C=>{let S=o(C,g.ctx,x);S&&(A=S,E())},g.dragEnd=C=>{let S=o(C,g.ctx,x);S&&(A=S,k())},g.dragCancel=()=>O(),g.cancel=()=>O(),g.key=C=>C.key==="Escape"&&x?(O(),!0):!1,g},d.circle=()=>{let g=u({}),x=null,A=null,y=null,b,U=()=>{b=n.panel({title:"Cercle",hint:x?"Touchez pour fixer le rayon ou tapez-le":"Touchez ou glissez depuis le centre",fields:[{key:"r",label:"Rayon",kind:"len"},{key:"d",label:"Diam\xE8tre",kind:"len"}],buttons:x?[{label:"Annuler",act:()=>E()},{label:"Valider",ok:!0,act:()=>g.validate()}]:[],onField:(k,C)=>{y=C==null?null:k==="d"?C/2:C,H()},validate:()=>g.validate()})},N=()=>y??Gt(A.p,x),H=()=>{if(!A)return;let k=g.ctx||A.ctx;if(!x){c(k,[],A);return}let C=N();c(k,[{t:"circle",c:x,r:C},{t:"line",a:x,b:y!=null?[x[0]+C,x[1]]:A.p}],A,C>1e-9?[{p:tt(k.plane,[x[0]+C*.5,x[1]]),text:"R "+n.fmt(C)}]:[]),b&&(b.set("r",C),b.set("d",2*C))};function E(){x=null,y=null,l(),g.resetCtx(),U()}function O(){let k=N();k<1e-9||(g.commitEnt({t:"circle",c:x,r:k},"Cercle"),E())}return g.enter=()=>{g.resetCtx(),U()},g.validate=()=>{x&&A&&O()},g.hover=k=>{let C=g.hoverCtx(k),S=o(k,C,x);S&&(A={...S,ctx:C},H())},g.leave=()=>{x||l()},g.tap=k=>{let C=g.ensureCtx(k),S=o(k,C,x);S&&(A=S,x?O():(x=S.p,U(),H()))},g.dragStart=k=>{let C=g.ensureCtx(k),S=o(k,C);return S?(x||(x=S.p,U()),!0):!1},g.dragMove=k=>{let C=o(k,g.ctx,x);C&&(A=C,H())},g.dragEnd=k=>{let C=o(k,g.ctx,x);C&&(A=C,O())},g.dragCancel=()=>E(),g.cancel=()=>E(),g.key=k=>k.key==="Escape"&&x?(E(),!0):!1,g},d.arc=()=>{let g=u({}),x=null,A=null,y=null,b=null,U,N=()=>{U=n.panel({title:"Arc",hint:x?A?"Touchez un point de l\u2019arc pour le courber":"Touchez le point d\u2019arriv\xE9e":"Touchez le point de d\xE9part",fields:A?[{key:"r",label:"Rayon",kind:"len"}]:[],buttons:x?[{label:"Annuler",act:()=>O()},...A?[{label:"Valider",ok:!0,act:()=>g.validate()}]:[]]:[],onField:(C,S)=>{b=S,E()},validate:()=>g.validate()})},H=()=>{let C=y.p,S=[(x[0]+A[0])/2,(x[1]+A[1])/2],D=Gt(x,A);if(D<1e-9)return null;let Y=[-(A[1]-x[1])/D,(A[0]-x[0])/D],G=Math.sign((C[0]-S[0])*Y[0]+(C[1]-S[1])*Y[1])||1;if(b!=null){if(b<D/2)return null;let $=b-Math.sqrt(b*b-D*D/4);return[S[0]+Y[0]*$*G,S[1]+Y[1]*$*G]}return ho(x,C,A)?C:null},E=()=>{if(!y)return;let C=g.ctx||y.ctx;if(!x){c(C,[],y);return}if(!A){c(C,[{t:"line",a:x,b:y.p}],y,[h(C,x,y.p)]);return}let S=H();if(!S){c(C,[{t:"line",a:x,b:A}],y);return}let D=ho(x,S,A);c(C,[{t:"arc",a:x,m:S,b:A}],y,D?[{p:tt(C.plane,S),text:"R "+n.fmt(D.r)}]:[]),U&&D&&U.set("r",D.r)};function O(){x=A=null,b=null,l(),g.resetCtx(),N()}function k(C){if(!x){x=C,N();return}if(!A){if(Gt(x,C)<1e-9)return;A=C,N();return}let S=H();S&&(g.commitEnt({t:"arc",a:x,m:S,b:A},"Arc"),O())}return g.enter=()=>{g.resetCtx(),N()},g.validate=()=>{A&&y&&k(y.p)},g.hover=C=>{let S=g.hoverCtx(C),D=o(C,S,A?null:x);D&&(y={...D,ctx:S},E())},g.leave=()=>{x||l()},g.tap=C=>{let S=g.ensureCtx(C),D=o(C,S,A?null:x);D&&(y=D,k(D.p),E())},g.dragStart=C=>{if(A)return!1;let S=g.ensureCtx(C),D=o(C,S);return D?(x||(x=D.p,N()),!0):!1},g.dragMove=C=>{let S=o(C,g.ctx,x);S&&(y=S,E())},g.dragEnd=C=>{let S=o(C,g.ctx,x);S&&(y=S,k(S.p),E())},g.dragCancel=()=>O(),g.cancel=()=>O(),g.key=C=>C.key==="Escape"&&x?(O(),!0):!1,g},d.polygon=()=>{let g=u({}),x=null,A=null,y=null,b=e.polyN||6,U,N=()=>{U=n.panel({title:"Polygone",hint:x?"Touchez un sommet ou tapez le rayon":"Touchez ou glissez depuis le centre",fields:[{key:"n",label:"C\xF4t\xE9s",kind:"int",value:b},{key:"r",label:"Rayon",kind:"len"}],buttons:x?[{label:"Annuler",act:()=>O()},{label:"Valider",ok:!0,act:()=>g.validate()}]:[],onField:(C,S)=>{C==="n"?S>=3&&S<=64&&(b=e.polyN=S):y=S,E()},validate:()=>g.validate()})},H=()=>{let C=y??Gt(A.p,x),S=y!=null&&Gt(A.p,x)<1e-9?Math.PI/2:Math.atan2(A.p[1]-x[1],A.p[0]-x[0]);return{t:"poly",c:x,r:C,n:b,ang:S}},E=()=>{if(!A)return;let C=g.ctx||A.ctx;if(!x){c(C,[],A);return}let S=H();c(C,[S],A,[{p:tt(C.plane,x),text:b+" c\xF4t\xE9s \xB7 R "+n.fmt(S.r)}]),U&&U.set("r",S.r)};function O(){x=null,y=null,l(),g.resetCtx(),N()}function k(){let C=H();C.r<1e-9||(g.commitEnt(C,"Polygone"),O())}return g.enter=()=>{g.resetCtx(),N()},g.validate=()=>{x&&A&&k()},g.hover=C=>{let S=g.hoverCtx(C),D=o(C,S,x);D&&(A={...D,ctx:S},E())},g.leave=()=>{x||l()},g.tap=C=>{let S=g.ensureCtx(C),D=o(C,S,x);D&&(A=D,x?k():(x=D.p,N(),E()))},g.dragStart=C=>{let S=g.ensureCtx(C),D=o(C,S);return D?(x||(x=D.p,N()),!0):!1},g.dragMove=C=>{let S=o(C,g.ctx,x);S&&(A=S,E())},g.dragEnd=C=>{let S=o(C,g.ctx,x);S&&(A=S,k())},g.dragCancel=()=>O(),g.cancel=()=>O(),g.key=C=>C.key==="Escape"&&x?(O(),!0):!1,g};function f(g,x,A){let y=t.rayAt(A.x,A.y),b=new B(...g),U=new B(...x).normalize(),N=b.clone().sub(y.origin),H=U.dot(U),E=U.dot(y.direction),O=y.direction.dot(y.direction),k=U.dot(N),C=y.direction.dot(N),S=H*O-E*E;return Math.abs(S)<1e-9?null:(E*C-O*k)/S}function _(g,x,A,y){let b=t.project(x),U=t.project(A),N=U[0]-b[0],H=U[1]-b[1],E=N*N+H*H,O=E?((g.x-b[0])*N+(g.y-b[1])*H)/E:0;return O=Math.max(0,Math.min(1,O)),Math.hypot(g.x-b[0]-O*N,g.y-b[1]-O*H)<y}let v=(g,x)=>x*t.worldPerPixel(new B(...g));function m(g,x,A={}){for(let y of x){let b=n.pickAt(g.x,g.y,y);if(b&&(!A.accept||A.accept(b))){let U=n.clean(b);return A.single?n.setSel([U]):n.toggleSel(U),!0}}return!1}d.extrude=()=>{let g=null,x=e.lastExtrude||10,A="auto",y=!1,b=null,U=null,N=null,H=null,E=!1,O=0,k={title:"Extruder"};function C(){let X=e.sel.filter(te=>te.kind==="region"),Q=e.sel.filter(te=>te.kind==="face"&&n.facePlane(te.body,te.index));if(X.length){let te=X[0].sketch,ce=n.sketch(te),ve=X.filter(xe=>xe.sketch===te).map(xe=>n.region(xe.region)).filter(Boolean);if(!ve.length)return null;let Pe=[0,0];return ve.forEach(xe=>{Pe[0]+=xe.center[0]/ve.length,Pe[1]+=xe.center[1]/ve.length}),{kind:"regions",plane:ce.plane,regions:ve.map(xe=>({outer:xe.outer,holes:xe.holes})),origin:tt(ce.plane,Pe),n:ce.plane.n,onBody:ce.onBody&&e.doc.bodies[ce.onBody]?ce.onBody:null,label:"Extrusion"}}if(Q.length){let te=Q[0],ce=n.faceNormal(te.body,te.index);return{kind:"faces",faces:Q.filter(ve=>ve.body===te.body).map(ve=>({body:ve.body,index:ve.index})),origin:n.faceCenter(te.body,te.index),n:ao(ce),onBody:te.body,label:"Pousser / tirer"}}return null}let S=()=>A!=="auto"?A:g.onBody?x>=0?"add":"cut":"new",D=()=>g.kind==="regions"?{kind:"regions",plane:g.plane,regions:g.regions}:{kind:"faces",faces:g.faces};function Y(X){b=n.panel({title:g?g.label:"Extruder",hint:g?"Glissez la fl\xE8che ou tapez la distance":"Touchez une r\xE9gion d\u2019esquisse ou une face plane",fields:g?[{key:"d",label:"Distance",kind:"len",value:x}]:[],segs:g?[{key:"mode",label:"R\xE9sultat",options:[["auto","Auto"],["new","Nouveau"],["add","Unir"],["cut","Soustraire"],["intersect","Intersecter"]],value:A}]:[],checks:g?[{key:"sym",label:"Sym\xE9trique",value:y}]:[],buttons:[{label:"Annuler",act:()=>n.setTool("select")},...g?[{label:"Valider",ok:!0,act:()=>k.validate()}]:[]],onField:(Q,te)=>{if(te==null){E=!1;return}E=!0,x=te,$()},onSeg:(Q,te)=>{A=te,$()},onCheck:(Q,te)=>{y=te,$()},validate:()=>k.validate(),error:X})}function G(){if(t.removeOverlay(N),N=null,!g)return;let X=gn(g.origin,on(g.n,y?Math.abs(x):x)),Q=v(X,80),te=x<0&&!y?on(g.n,-1):g.n;N=t.addOverlay(t.arrow(X,te,Q,S()==="cut"?Le.pink:Le.sky)),n.setLabels([{p:gn(X,on(te,Q*1.25)),text:n.fmt(x),cls:"pk"}])}function $(){if(!g)return;G(),b&&b.set("d",x);let X=++O;if(Math.abs(x)<1e-6){t.removeOverlay(U),U=null;return}n.preview({op:"extrude",source:D(),distance:x,symmetric:y},Q=>{if(X!==O&&H==null)return;t.removeOverlay(U);let te=S();U=t.addOverlay(t.previewMesh(Q.mesh,te==="cut"?Le.pink:te==="intersect"?16765562:Le.sky,te==="cut"?.38:.42,{xray:te==="cut"||te==="intersect"})),b&&b.error("")},Q=>{b&&b.error(Q.message),t.removeOverlay(U),U=null})}function W(){g=C(),Y(),t.removeOverlay(U),U=null,g?$():(t.removeOverlay(N),N=null,n.setLabels([]))}return k.enter=()=>W(),k.selChanged=()=>W(),k.tap=X=>{m(X,["region","face"],{accept:Q=>Q.kind==="region"||!!n.facePlane(Q.body,Q.index)})},k.dragStart=X=>{if(!g)return!1;let Q=gn(g.origin,on(g.n,y?Math.abs(x):x)),te=v(Q,80),ce=x<0&&!y?on(g.n,-1):g.n;if(!_(X,gn(Q,on(ce,-te*.2)),gn(Q,on(ce,te*1.15)),34))return!1;let ve=f(g.origin,g.n,X);return ve==null?!1:(H={t0:ve,d0:x},!0)},k.dragMove=X=>{if(!H)return;let Q=f(g.origin,g.n,X);Q!=null&&(x=s(H.d0+(Q-H.t0)),y&&(x=Math.abs(x)),E=!1,b&&b.force("d",x),$())},k.dragEnd=()=>{H=null,$()},k.dragCancel=()=>{H&&(x=H.d0,H=null,$())},k.validate=async()=>{if(!g||e.busy)return;if(Math.abs(x)<1e-6){b.error("La distance ne peut pas \xEAtre nulle");return}let X=S(),Q=n.newId("b"),te={op:"extrude",source:D(),distance:x,symmetric:y,mode:X,targets:g.onBody?[g.onBody]:[],visible:r(),newId:Q};await n.run(g.label,te)&&(e.lastExtrude=Math.abs(x),n.clearSel(),n.setTool("select"))},k.exit=()=>{n.cancelPreview(),t.removeOverlay(U),t.removeOverlay(N),n.setLabels([])},k},d.revolve=()=>{let g=null,x="y",A=null,y=360,b="auto",U,N=null,H=null,E=0,O={title:"R\xE9volution"};function k(){let $=e.sel.filter(te=>te.kind==="region");if(!$.length)return null;let W=$[0].sketch,X=n.sketch(W),Q=$.filter(te=>te.sketch===W).map(te=>n.region(te.region)).filter(Boolean);return Q.length?{sketch:X,plane:X.plane,regions:Q.map(te=>({outer:te.outer,holes:te.holes})),onBody:X.onBody&&e.doc.bodies[X.onBody]?X.onBody:null}:null}let C=()=>x==="x"?{p:[0,0],d:[1,0]}:x==="y"?{p:[0,0],d:[0,1]}:A,S=()=>b!=="auto"?b:"new";function D($){U=n.panel({title:"R\xE9volution",hint:g?x==="line"&&!A?"Touchez une ligne de l\u2019esquisse comme axe":"Choisissez l\u2019axe et l\u2019angle":"Touchez une r\xE9gion d\u2019esquisse",fields:g?[{key:"a",label:"Angle",kind:"deg",value:y}]:[],segs:g?[{key:"axis",label:"Axe",options:[["x","X du plan"],["y","Y du plan"],["line","Ligne\u2026"]],value:x},{key:"mode",label:"R\xE9sultat",options:[["auto","Nouveau"],["add","Unir"],["cut","Soustraire"]],value:b}]:[],buttons:[{label:"Annuler",act:()=>n.setTool("select")},...g?[{label:"Valider",ok:!0,act:()=>O.validate()}]:[]],onField:(W,X)=>{X!=null&&X>0&&X<=360&&(y=X,Y())},onSeg:(W,X)=>{W==="axis"?(x=X,X==="line"&&(A=null),D()):b=X,Y()},validate:()=>O.validate(),error:$})}function Y(){if(t.removeOverlay(H),H=null,!g)return;let $=C();if(!$){t.removeOverlay(N),N=null;return}let W=Math.max(t.dist,200),X=tt(g.plane,[$.p[0]-$.d[0]*W,$.p[1]-$.d[1]*W]),Q=tt(g.plane,[$.p[0]+$.d[0]*W,$.p[1]+$.d[1]*W]);H=t.addOverlay(t.fatLines([...X,...Q],Le.pink,2,{dashed:!0,dash:v(g.plane.o,8),gap:v(g.plane.o,6),depthTest:!1}));let te=++E;n.preview({op:"revolve",source:{kind:"regions",plane:g.plane,regions:g.regions},axis:$,angle:y},ce=>{te===E&&(t.removeOverlay(N),N=t.addOverlay(t.previewMesh(ce.mesh,S()==="cut"?Le.pink:Le.sky,.42,{xray:S()==="cut"})),U&&U.error(""))},ce=>{t.removeOverlay(N),N=null,U&&U.error(ce.message)})}function G(){g=k(),D(),t.removeOverlay(N),N=null,Y()}return O.enter=()=>G(),O.selChanged=()=>{(!g||e.sel.some($=>$.kind==="region"))&&G()},O.tap=$=>{if(g&&x==="line"){let W=n.pickAt($.x,$.y,"ent");if(W&&W.sketch===g.sketch.id){let X=g.sketch.ents.find(Q=>Q.id===W.ent);if(X&&X.t==="line"){let Q=Gt(X.a,X.b);A={p:X.a,d:[(X.b[0]-X.a[0])/Q,(X.b[1]-X.a[1])/Q]},D(),Y();return}}n.toast("Touchez une ligne droite de la m\xEAme esquisse",!0);return}m($,["region"])},O.validate=async()=>{if(!g||e.busy)return;let $=C();if(!$){U.error("Choisissez un axe");return}let W=n.newId("b"),X=S();await n.run("R\xE9volution",{op:"revolve",source:{kind:"regions",plane:g.plane,regions:g.regions},axis:$,angle:y,mode:X,targets:g.onBody?[g.onBody]:[],visible:r(),newId:W})&&(n.clearSel(),n.setTool("select"))},O.exit=()=>{n.cancelPreview(),t.removeOverlay(N),t.removeOverlay(H)},O};function p(g){let x=g==="shell",A={fillet:"Cong\xE9",chamfer:"Chanfrein",shell:"Coque"},y=null,b=[],U=g==="fillet"?e.lastFillet||2:g==="chamfer"?e.lastChamfer||1:e.lastShell||2,N=!0,H,E=null,O=0,k=null,C={title:A[g]},S=x?"face":"edge";function D(){let Q=e.sel.filter(te=>te.kind===S);y=Q.length?Q[0].body:null,b=Q.filter(te=>te.body===y).map(te=>te.index)}function Y(Q){H=n.panel({title:A[g],hint:b.length?b.length+(x?" face":" ar\xEAte")+(b.length>1?"s":"")+" \xB7 touchez pour en ajouter":x?"Touchez la ou les faces \xE0 ouvrir":"Touchez les ar\xEAtes \xE0 "+(g==="fillet"?"arrondir":"biseauter"),fields:b.length?[{key:"v",label:x?"\xC9paisseur":g==="fillet"?"Rayon":"Distance",kind:"len",value:U}]:[],segs:x&&b.length?[{key:"dir",label:"Mati\xE8re",options:[["in","Int\xE9rieur"],["out","Ext\xE9rieur"]],value:N?"in":"out"}]:[],buttons:[{label:"Annuler",act:()=>n.setTool("select")},...b.length?[{label:"Valider",ok:!0,act:()=>C.validate()}]:[]],onField:(te,ce)=>{ce>0&&(U=ce,W())},onSeg:(te,ce)=>{N=ce==="in",W()},validate:()=>C.validate(),error:Q})}let G=()=>x?{op:"shell",body:y,faces:b,thickness:N?U:-U}:{op:g,body:y,edges:b,radius:U};function $(){if(k){let Q=e.doc.bodies[k];t.setBodyVisible(k,Q?Q.visible:!0),k=null}}function W(){if(!b.length){t.removeOverlay(E),E=null,$();return}let Q=++O;n.preview(G(),te=>{if(Q!==O)return;t.removeOverlay(E);let ce=e.doc.bodies[y]?e.doc.bodies[y].color:Le.sky;E=t.addOverlay(t.previewMesh(te.mesh,ce,1)),k!==y&&($(),k=y,t.setBodyVisible(y,!1)),H&&H.error("")},te=>{t.removeOverlay(E),E=null,$(),H&&H.error(te.message)})}function X(){D(),Y(),W()}return C.enter=()=>X(),C.selChanged=()=>X(),C.tap=Q=>{$();let te=n.pickAt(Q.x,Q.y,S);if(te){if(y&&te.body!==y){n.setSel([n.clean(te)]);return}n.toggleSel(n.clean(te))}},C.hover=Q=>{if(k)return;let te=n.pickAt(Q.x,Q.y,S);n.setHover(te?n.clean(te):null)},C.validate=async()=>{if(!b.length||e.busy)return;n.cancelPreview(),t.removeOverlay(E),E=null,$(),await n.run(A[g]+" "+n.fmt(U),G())?(g==="fillet"?e.lastFillet=U:g==="chamfer"?e.lastChamfer=U:e.lastShell=U,n.clearSel(),n.setTool("select")):W()},C.exit=()=>{n.cancelPreview(),t.removeOverlay(E),$(),n.setHover(null)},C}d.fillet=()=>p("fillet"),d.chamfer=()=>p("chamfer"),d.shell=()=>p("shell");function R(g){let x={fuse:"Union",cut:"Soustraire",intersect:"Intersecter"},A=!1,y,b={title:x[g]},U=()=>n.selBodies();function N(){let E=U();n.renderHighlights(O=>{E.forEach((k,C)=>{let S=O(k);S.faces=[],S.edges=[],S.whole=C===0?Le.pink:Le.sky})})}function H(){let E=U(),O=C=>e.doc.bodies[C]?e.doc.bodies[C].name:"?",k=E.length?E.length===1?"Cible : "+O(E[0])+" \xB7 touchez le ou les corps "+(g==="cut"?"\xE0 soustraire":"outils"):"Cible : "+O(E[0])+" (rose) \xB7 outils : "+E.slice(1).map(O).join(", "):"Touchez le corps cible";y=n.panel({title:x[g],hint:k,checks:E.length>=2?[{key:"keep",label:"Conserver les outils",value:A}]:[],buttons:[{label:"Annuler",act:()=>n.setTool("select")},...E.length>=2?[{label:"Valider",ok:!0,act:()=>b.validate()}]:[]],onCheck:(C,S)=>{A=S},validate:()=>b.validate()})}return b.enter=()=>{let E=U();e.sel=E.map(O=>({kind:"body",body:O})),n.selChanged()},b.selChanged=()=>{H(),N()},b.tap=E=>{let O=t.pickBody(E.x,E.y);O&&n.toggleSel({kind:"body",body:O.body})},b.validate=async()=>{let E=U();if(E.length<2||e.busy)return;let O=await n.run(x[g],{op:"boolean",kind:g,target:E[0],tools:E.slice(1),keepTools:A});O&&(n.setSel(O.changed.length?[{kind:"body",body:E[0]}]:[]),n.setTool("select"))},b.exit=()=>n.renderHighlights(),b}d.union=()=>R("fuse"),d.subtract=()=>R("cut"),d.intersect=()=>R("intersect");function M(g){let x=null;for(let A of g){let y=t.bodies.get(A);if(!y)continue;let b=y.data.bbox;if(!x)x=[[...b[0]],[...b[1]]];else for(let U=0;U<3;U++)x[0][U]=Math.min(x[0][U],b[0][U]),x[1][U]=Math.max(x[1][U],b[1][U])}return x}let I={x:[1,0,0],y:[0,1,0],z:[0,0,1]};d.move=()=>{let g=[],x=[0,0,0],A=[0,0,0],y="z",b=0,U=!1,N,H=null,E=null,O={title:"D\xE9placer"},k=()=>{let G=new Ze().makeTranslation(A[0]+x[0],A[1]+x[1],A[2]+x[2]);return b&&G.multiply(new Ze().makeRotationAxis(new B(...I[y]),b*Math.PI/180)),G.multiply(new Ze().makeTranslation(-x[0],-x[1],-x[2]))};function C(){let G=k();for(let $ of g)t.setBodyTransform($,G);S(),N&&(N.set("dx",A[0]),N.set("dy",A[1]),N.set("dz",A[2]))}function S(){if(t.removeOverlay(H),H=null,!g.length)return;let G=gn(x,A),$=v(G,78);H=new ft,H.add(t.arrow(G,I.x,$,Le.x),t.arrow(G,I.y,$,Le.y),t.arrow(G,I.z,$,Le.z)),t.addOverlay(H),n.setLabels(A.some(W=>Math.abs(W)>1e-9)?[{p:G,text:"\u0394 "+n.fmt(Math.hypot(...A)),cls:"pk"}]:[])}function D(){N=n.panel({title:"D\xE9placer \xB7 pivoter",hint:g.length?"Glissez une fl\xE8che ou tapez les valeurs":"Touchez le ou les corps \xE0 d\xE9placer",fields:g.length?[{key:"dx",label:"\u0394X",kind:"len",value:A[0]},{key:"dy",label:"\u0394Y",kind:"len",value:A[1]},{key:"dz",label:"\u0394Z",kind:"len",value:A[2]},{key:"ang",label:"Rotation",kind:"deg",value:b}]:[],segs:g.length?[{key:"rot",label:"Axe",options:[["x","X"],["y","Y"],["z","Z"]],value:y}]:[],checks:g.length?[{key:"copy",label:"Copier",value:U}]:[],buttons:[{label:"Annuler",act:()=>n.setTool("select")},...g.length?[{label:"+90\xB0",act:()=>{b=(b+90)%360,N.force("ang",b),C()}},{label:"Valider",ok:!0,act:()=>O.validate()}]:[]],onField:(G,$)=>{let W=$??0;G==="ang"?b=W:A[{dx:0,dy:1,dz:2}[G]]=W,C()},onSeg:(G,$)=>{y=$,C()},onCheck:(G,$)=>{U=$},validate:()=>O.validate()})}function Y(){for(let $ of g)t.setBodyTransform($,null);g=n.selBodies();let G=M(g);x=G?[(G[0][0]+G[1][0])/2,(G[0][1]+G[1][1])/2,(G[0][2]+G[1][2])/2]:[0,0,0],D(),C(),n.renderHighlights($=>g.forEach(W=>{let X=$(W);X.faces=[],X.edges=[],X.whole=Le.pink}))}return O.enter=()=>{let G=n.selBodies();e.sel=G.map($=>({kind:"body",body:$})),n.selChanged()},O.selChanged=()=>Y(),O.tap=G=>{let $=t.pickBody(G.x,G.y);$&&n.toggleSel({kind:"body",body:$.body})},O.dragStart=G=>{if(!g.length)return!1;let $=gn(x,A),W=v($,78);for(let X of["x","y","z"])if(_(G,$,gn($,on(I[X],W*1.2)),26)){let Q=f($,I[X],G);if(Q==null)continue;return E={k:X,i:{x:0,y:1,z:2}[X],t0:Q,d0:A[{x:0,y:1,z:2}[X]],c:$},!0}return!1},O.dragMove=G=>{if(!E)return;let $=f(E.c,I[E.k],G);$!=null&&(A[E.i]=s(E.d0+$-E.t0),N.force(["dx","dy","dz"][E.i],A[E.i]),C())},O.dragEnd=()=>{E=null,S()},O.dragCancel=()=>{E&&(A[E.i]=E.d0,E=null,C())},O.validate=async()=>{if(!g.length||e.busy)return;if(!b&&!A.some(Q=>Math.abs(Q)>1e-12)){n.setTool("select");return}let G=U?g.map(()=>n.newId("b")):[],$={},W={};G.forEach((Q,te)=>{$[Q]=e.doc.bodies[g[te]].name+" (copie)",W[Q]=e.doc.bodies[g[te]].color});for(let Q of g)t.setBodyTransform(Q,null);await n.run(U?"Copier":"D\xE9placer",{op:"transform",ids:g,t:{rotate:b?{angle:b,axis:I[y],origin:x}:null,translate:A},copy:U,newIds:G},{names:$,colors:W})?(n.setSel((U?G:g).map(Q=>({kind:"body",body:Q}))),n.setTool("select")):C()},O.exit=()=>{for(let G of g)t.setBodyTransform(G,null);t.removeOverlay(H),n.setLabels([]),n.renderHighlights()},O},d.mirror=()=>{let g=[],x="YZ",A="center",y=!0,b,U=null,N={title:"Miroir"},H={YZ:[1,0,0],XZ:[0,1,0],XY:[0,0,1]},E=()=>{if(A==="origin")return[0,0,0];let S=M(g);return S?[(S[0][0]+S[1][0])/2,(S[0][1]+S[1][1])/2,(S[0][2]+S[1][2])/2]:[0,0,0]};function O(){let S=H[x],D=E(),Y=2*rn(S,D);return new Ze().set(1-2*S[0]*S[0],-2*S[0]*S[1],-2*S[0]*S[2],Y*S[0],-2*S[1]*S[0],1-2*S[1]*S[1],-2*S[1]*S[2],Y*S[1],-2*S[2]*S[0],-2*S[2]*S[1],1-2*S[2]*S[2],Y*S[2],0,0,0,1)}function k(){if(t.removeOverlay(U),U=null,!g.length)return;U=new ft;let S=O();for(let D of g){let Y=t.bodies.get(D);if(!Y)continue;let G=t.previewMesh(Y.data,Le.sky,.45);G.applyMatrix4(S),U.add(G)}t.addOverlay(U)}function C(){b=n.panel({title:"Miroir",hint:g.length?"Choisissez le plan de sym\xE9trie":"Touchez le ou les corps \xE0 sym\xE9triser",segs:g.length?[{key:"plane",label:"Plan",options:[["YZ","YZ"],["XZ","XZ"],["XY","XY"]],value:x},{key:"through",label:"Passant par",options:[["center","Centre"],["origin","Origine"]],value:A}]:[],checks:g.length?[{key:"keep",label:"Garder l\u2019original",value:y}]:[],buttons:[{label:"Annuler",act:()=>n.setTool("select")},...g.length?[{label:"Valider",ok:!0,act:()=>N.validate()}]:[]],onSeg:(S,D)=>{S==="plane"?x=D:A=D,k()},onCheck:(S,D)=>{y=D},validate:()=>N.validate()})}return N.enter=()=>{let S=n.selBodies();e.sel=S.map(D=>({kind:"body",body:D})),n.selChanged()},N.selChanged=()=>{g=n.selBodies(),C(),k()},N.tap=S=>{let D=t.pickBody(S.x,S.y);D&&n.toggleSel({kind:"body",body:D.body})},N.validate=async()=>{if(!g.length||e.busy)return;let S=y?g.map(()=>n.newId("b")):[],D={},Y={};S.forEach(($,W)=>{D[$]=e.doc.bodies[g[W]].name+" (miroir)",Y[$]=e.doc.bodies[g[W]].color}),await n.run("Miroir "+x,{op:"transform",ids:g,t:{mirror:{o:E(),n:H[x]}},copy:y,newIds:S},{names:D,colors:Y})&&(n.clearSel(),n.setTool("select"))},N.exit=()=>{t.removeOverlay(U)},N},d.duplicate=()=>{let g=async()=>{let x=n.selBodies();if(!x.length){n.toast("S\xE9lectionnez d\u2019abord un corps (double-touche)",!0),n.setTool("select");return}let A=x.map(()=>n.newId("b")),y={},b={};A.forEach((N,H)=>{y[N]=e.doc.bodies[x[H]].name+" (copie)",b[N]=e.doc.bodies[x[H]].color}),await n.run("Dupliquer",{op:"duplicate",ids:x,newIds:A},{names:y,colors:b})&&(n.setSel(A.map(N=>({kind:"body",body:N}))),n.setTool("move"),n.toast("Copie cr\xE9\xE9e : d\xE9placez-la"))};return{title:"Dupliquer",run:g,enter(){setTimeout(g,0)}}},d.delete=()=>({title:"Supprimer",enter(){setTimeout(async()=>{await n.deleteSelection(),n.setTool("select")},0)}});function V(g){let x={box:"Bo\xEEte",cylinder:"Cylindre",sphere:"Sph\xE8re",cone:"C\xF4ne"},y={...{box:{w:40,d:30,h:20},cylinder:{r:15,h:30},sphere:{r:20},cone:{r:15,r2:0,h:30}}[g],...e.lastPrim&&e.lastPrim[g]},b=[0,0,0],U,N=null,H=0,E={title:x[g]},O=()=>g==="box"?{o:[b[0]-y.w/2,b[1]-y.d/2,b[2]],w:y.w,d:y.d,h:y.h}:g==="sphere"?{o:[b[0],b[1],b[2]+y.r],r:y.r}:{o:[...b],...y},k={box:[["w","Longueur X"],["d","Largeur Y"],["h","Hauteur Z"]],cylinder:[["r","Rayon"],["h","Hauteur"]],sphere:[["r","Rayon"]],cone:[["r","Rayon base"],["r2","Rayon sommet"],["h","Hauteur"]]};function C(D){U=n.panel({title:x[g],hint:"Touchez la grille ou une face pour placer la base",fields:[...k[g].map(([Y,G])=>({key:Y,label:G,kind:"len",value:y[Y]})),{key:"x",label:"X",kind:"len",value:b[0]},{key:"y",label:"Y",kind:"len",value:b[1]},{key:"z",label:"Z",kind:"len",value:b[2]}],buttons:[{label:"Annuler",act:()=>n.setTool("select")},{label:"Cr\xE9er",ok:!0,act:()=>E.validate()}],onField:(Y,G)=>{G!=null&&(Y==="x"||Y==="y"||Y==="z"?b[{x:0,y:1,z:2}[Y]]=G:(G>0||Y==="r2"&&G>=0)&&(y[Y]=G),S())},validate:()=>E.validate(),error:D})}function S(){let D=++H;n.preview({op:"primitive",kind:g,p:O()},Y=>{D===H&&(t.removeOverlay(N),N=t.addOverlay(t.previewMesh(Y.mesh,Le.sky,.5)),U&&U.error(""))},Y=>U&&U.error(Y.message))}return E.enter=()=>{C(),e.ready&&S()},E.tap=D=>{let Y=t.pickBody(D.x,D.y),G=Y?Y.point:null;if(!G){let W=t.planePoint(Tn.XY,D.x,D.y);if(!W)return;G=W.world}let $=i();b=e.snapGrid?G.map((W,X)=>Y&&X===2?W:Math.round(W/$)*$):[...G],C(),S()},E.validate=async()=>{if(e.busy)return;let D=n.newId("b"),Y=e.doc.order.length+1;await n.run(x[g],{op:"primitive",kind:g,p:O(),newId:D},{names:{[D]:x[g]+" "+Y}})&&(e.lastPrim={...e.lastPrim||{},[g]:{...y}},t.removeOverlay(N),N=null,n.setSel([{kind:"body",body:D}]),n.setTool("select"))},E.exit=()=>{n.cancelPreview(),t.removeOverlay(N)},E}return d.box=()=>V("box"),d.cylinder=()=>V("cylinder"),d.sphere=()=>V("sphere"),d.cone=()=>V("cone"),d.measure=()=>{let g=[],x,A={title:"Mesurer"};function y(U){let N=t.pickVertex(U.x,U.y,14);if(N)return{p:N.point,k:"Sommet"};let H=t.pickBody(U.x,U.y),E=t.pickEdge(U.x,U.y,10,H);if(E)return{p:E.point,k:"Ar\xEAte"};let O=t.pickSketch(e.doc.sketches,e.regions,U.x,U.y);if(O.ent){let C=n.sketch(O.ent.sketch),S=C.ents.find(Y=>Y.id===O.ent.ent),D=null;for(let Y of ul(S)){let G=Gt(Y.p,O.ent.local);(!D||G<D.d)&&(D={d:G,p:Y.p})}if(D)return{p:tt(C.plane,D.p),k:"Esquisse"}}if(H)return{p:H.point,k:"Face"};let k=t.planePoint(Tn.XY,U.x,U.y);return k?{p:k.world,k:"Sol"}:null}function b(){t.clearOverlay();let U=[];for(let H of g)t.addOverlay(t.marker(H.p,Le.pink,16));let N=g.length?"Touchez le second point":"Touchez un sommet, une ar\xEAte, une face ou la grille";if(g.length===2){let[H,E]=g.map(k=>k.p);t.addOverlay(t.fatLines([...H,...E],Le.pink,2.5,{depthTest:!1,order:9}));let O=Math.hypot(E[0]-H[0],E[1]-H[1],E[2]-H[2]);U.push({p:[(H[0]+E[0])/2,(H[1]+E[1])/2,(H[2]+E[2])/2],text:n.fmt(O),cls:"pk"}),N="\u0394X "+n.fmt(Math.abs(E[0]-H[0]))+" \xB7 \u0394Y "+n.fmt(Math.abs(E[1]-H[1]))+" \xB7 \u0394Z "+n.fmt(Math.abs(E[2]-H[2]))}n.setLabels(U),x&&x.hint(N)}return A.enter=()=>{x=n.panel({title:"Mesurer",hint:"Touchez un sommet, une ar\xEAte, une face ou la grille",buttons:[{label:"Effacer",act:()=>{g=[],b()}},{label:"Terminer",ok:!0,act:()=>n.setTool("select")}]})},A.tap=U=>{let N=y(U);N&&(g.length>=2&&(g=[]),g.push(N),b())},A.exit=()=>{t.clearOverlay(),n.setLabels([])},A},d}var w_={select:'<path d="M5 3l14 7-6 2-2 6Z"/>',line:'<path d="M5 19 19 5"/><circle cx="5" cy="19" r="1.8"/><circle cx="19" cy="5" r="1.8"/>',rect:'<rect x="4" y="6" width="16" height="12" rx="1"/>',circle:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="1.2"/>',arc:'<path d="M4 18a8 8 0 0 1 16 0"/><circle cx="4" cy="18" r="1.6"/><circle cx="20" cy="18" r="1.6"/>',polygon:'<path d="M12 3.5 19.8 8v8L12 20.5 4.2 16V8Z"/>',plane:'<path d="M3 15 9 6h12l-6 9Z"/><path d="M12 15v5"/>',extrude:'<path d="M4 15 12 19l8-4"/><path d="M4 15l8-4 8 4"/><path d="M12 11V3"/><path d="m9 6 3-3 3 3"/>',revolve:'<path d="M12 3v18"/><path d="M16 6.5A7 3 0 1 1 8 6.5"/><path d="m15 4 1 2.5-2.6.7"/>',union:'<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/><path d="M12 7.2v9.6" stroke-dasharray="2 2"/>',subtract:'<circle cx="9" cy="12" r="6"/><path d="M15 6a6 6 0 1 1 0 12" stroke-dasharray="2 2"/><path d="M12 7.2a6 6 0 0 1 0 9.6"/>',intersect:'<path d="M12 7.2a6 6 0 0 1 0 9.6 6 6 0 0 1 0-9.6Z" fill="currentColor" opacity=".35"/><circle cx="9" cy="12" r="6" stroke-dasharray="2 2"/><circle cx="15" cy="12" r="6" stroke-dasharray="2 2"/>',fillet:'<path d="M4 20V11a7 7 0 0 1 7-7h9"/><path d="M4 4h4M4 4v4" stroke-dasharray="1.5 2"/>',chamfer:'<path d="M4 20V10l6-6h10"/><path d="M4 4h4M4 4v4" stroke-dasharray="1.5 2"/>',shell:'<path d="M3 8l9-4 9 4v9l-9 4-9-4Z"/><path d="M7 9.5l5-2.2 5 2.2v5.2l-5 2.2-5-2.2Z"/>',move:'<path d="M12 3v18M3 12h18"/><path d="m9 6 3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',mirror:'<path d="M12 3v18" stroke-dasharray="2 2"/><path d="M9 7 4 17h5Z"/><path d="M15 7l5 10h-5Z"/>',duplicate:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',delete:'<path d="M4 7h16M10 7V4h4v3M6 7l1 13h10l1-13"/>',box:'<path d="M12 3 20 7.5v9L12 21 4 16.5v-9Z"/><path d="M12 12 20 7.5M12 12 4 7.5M12 12v9"/>',cylinder:'<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12a7 3 0 0 0 14 0V6"/>',sphere:'<circle cx="12" cy="12" r="8"/><ellipse cx="12" cy="12" rx="8" ry="3"/>',cone:'<path d="M12 3 5 18M12 3l7 15"/><ellipse cx="12" cy="18" rx="7" ry="2.6"/>',measure:'<path d="m3 17 14-14 4 4L7 21Z"/><path d="m7 13 2 2M10 10l2 2M13 7l2 2"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a9.6 9.6 0 0 0 5.4-1.6"/>',views:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',file:'<path d="M6 3h8l4 4v14H6Z"/><path d="M14 3v4h4"/>',open:'<path d="M4 5h6l2 2h8v12H4Z"/>',save:'<path d="M5 4h11l3 3v13H5Z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',grid:'<path d="M4 4h16v16H4ZM4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7M12 17h.01"/>',check:'<path d="m5 12 5 5 9-10"/>'},mt=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${w_[n]||""}</svg>`;function nu(n,e){let t=["# Gabarit 3D \u2014 export OBJ (unit\xE9s : mm)","mtllib "+e],i=["# Gabarit 3D"],s=1;return n.forEach((r,a)=>{let o=(r.name||"corps").replace(/\s+/g,"_"),c="mat_"+a,l=r.color||"#cccccc",h=[1,3,5].map(_=>(parseInt(l.slice(_,_+2),16)/255).toFixed(4)).join(" ");i.push("newmtl "+c,"Kd "+h,"Ka 0 0 0","Ks 0.1 0.1 0.1","Ns 20","d 1",""),t.push("o "+o,"usemtl "+c);let u=r.pos,d=r.nor,f=r.idx;for(let _=0;_<u.length;_+=3)t.push("v "+ +u[_].toFixed(5)+" "+ +u[_+1].toFixed(5)+" "+ +u[_+2].toFixed(5));for(let _=0;_<d.length;_+=3)t.push("vn "+ +d[_].toFixed(4)+" "+ +d[_+1].toFixed(4)+" "+ +d[_+2].toFixed(4));for(let _=0;_<f.length;_+=3){let v=f[_]+s,m=f[_+1]+s,p=f[_+2]+s;t.push(`f ${v}//${v} ${m}//${m} ${p}//${p}`)}s+=u.length/3}),{obj:t.join(`
`)+`
`,mtl:i.join(`
`)+`
`}}var E_=(()=>{let n=new Uint32Array(256);for(let e=0;e<256;e++){let t=e;for(let i=0;i<8;i++)t=t&1?3988292384^t>>>1:t>>>1;n[e]=t>>>0}return n})();function T_(n){let e=4294967295;for(let t=0;t<n.length;t++)e=E_[(e^n[t])&255]^e>>>8;return(e^4294967295)>>>0}function iu(n){let e=new TextEncoder,t=[],i=[],s=0;for(let[o,c]of n){let l=e.encode(o),h=typeof c=="string"?e.encode(c):new Uint8Array(c),u=T_(h),d=new DataView(new ArrayBuffer(30));d.setUint32(0,67324752,!0),d.setUint16(4,20,!0),d.setUint16(6,2048,!0),d.setUint16(8,0,!0),d.setUint16(10,0,!0),d.setUint16(12,33,!0),d.setUint32(14,u,!0),d.setUint32(18,h.length,!0),d.setUint32(22,h.length,!0),d.setUint16(26,l.length,!0),d.setUint16(28,0,!0),t.push(new Uint8Array(d.buffer),l,h);let f=new DataView(new ArrayBuffer(46));f.setUint32(0,33639248,!0),f.setUint16(4,20,!0),f.setUint16(6,20,!0),f.setUint16(8,2048,!0),f.setUint16(10,0,!0),f.setUint16(12,0,!0),f.setUint16(14,33,!0),f.setUint32(16,u,!0),f.setUint32(20,h.length,!0),f.setUint32(24,h.length,!0),f.setUint16(28,l.length,!0),f.setUint32(42,s,!0),i.push(new Uint8Array(f.buffer),l),s+=30+l.length+h.length}let r=i.reduce((o,c)=>o+c.length,0),a=new DataView(new ArrayBuffer(22));return a.setUint32(0,101010256,!0),a.setUint16(8,n.length,!0),a.setUint16(10,n.length,!0),a.setUint32(12,r,!0),a.setUint32(16,s,!0),new Blob([...t,...i,new Uint8Array(a.buffer)],{type:"application/zip"})}var me=n=>document.querySelector(n),Xe=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),go=!!(window.claude&&typeof window.claude.use=="function"),fl=["#d9e2ec","#8fd3ff","#ffd27a","#9be7c4","#ff9fb8","#c3b5ff","#f4a261","#ffffff"],P={doc:{name:"Sans titre",unit:"mm",bodies:{},order:[],sketches:[],seq:1,bodyCount:0,sketchCount:0},version:0,vseq:0,hist:[],hi:-1,sel:[],hover:null,tool:null,regions:new Map,plane:null,ready:!1,busy:!1,penSeen:!1,snapGrid:!0,tab:"items",meas:new Map,downloads:null},F={S:P,esc:Xe,$:me};window.__gabarit=F;var ou={mm:1,cm:10,m:1e3,in:25.4};F.U=()=>ou[P.doc.unit]||1;F.num=(n,e=3)=>{if(!isFinite(n))return"\u2014";let t=Math.pow(10,e),i=Math.round(n*t)/t;return Object.is(i,-0)&&(i=0),String(i).replace(".",",")};F.fmt=(n,e)=>F.num(n/F.U(),e??(P.doc.unit==="m"?4:3))+" "+P.doc.unit;F.fmtArea=n=>F.num(n/F.U()**2,2)+" "+P.doc.unit+"\xB2";F.fmtVol=n=>F.num(n/F.U()**3,2)+" "+P.doc.unit+"\xB3";F.toDisp=n=>F.num(n/F.U(),P.doc.unit==="m"?4:3);function A_(n){let e=String(n).replace(/,/g,".").replace(/\s+/g,""),t=0,i=()=>e[t],s=()=>{let l=/^\d*\.?\d+(e[+-]?\d+)?/i.exec(e.slice(t));if(!l)throw 0;return t+=l[0].length,parseFloat(l[0])},r=()=>{if(i()==="-")return t++,-r();if(i()==="+")return t++,r();if(i()==="("){t++;let l=o();if(e[t++]!==")")throw 0;return l}return s()},a=()=>{let l=r();for(;i()==="*"||i()==="/";){let h=e[t++],u=r();l=h==="*"?l*u:l/u}return l},o=()=>{let l=a();for(;i()==="+"||i()==="-";){let h=e[t++],u=a();l=h==="+"?l+u:l-u}return l},c=o();if(t!==e.length||!isFinite(c))throw 0;return c}F.parse=n=>{try{return A_(n)}catch{return NaN}};F.toast=(n,e)=>{let t=document.createElement("div");t.textContent=n,e&&(t.className="bad"),me("#toast").appendChild(t),setTimeout(()=>t.remove(),e?4200:2600)};F.hint=n=>{me("#hint").textContent=n||""};var pl=class{constructor(e){this.w=new Worker(e,{type:"module"}),this.n=0,this.p=new Map,this.w.onmessage=t=>{let i=t.data;if(i.type==="progress")return this.onProgress&&this.onProgress(i);if(i.type==="compiling")return this.onCompiling&&this.onCompiling();let s=this.p.get(i.id);s&&(this.p.delete(i.id),i.ok?s.res(i.result):s.rej(new Error(i.error)))},this.w.onerror=t=>{this.onFatal&&this.onFatal(t.message||"Erreur du worker")}}call(e,t,i){let s=++this.n;return new Promise((r,a)=>{this.p.set(s,{res:r,rej:a}),this.w.postMessage({id:s,cmd:e,args:t},i||[])})}},au=new URL(".",location.href),Lt=new pl(new URL("worker.js",au).href);F.K=Lt;var qt={busy:!1,next:null,token:0};F.preview=(n,e,t)=>{qt.next={args:n,onResult:e,onError:t,token:qt.token},qt.busy||lu()};F.cancelPreview=()=>{qt.token++,qt.next=null};async function lu(){let n=qt.next;if(qt.next=null,!!n){qt.busy=!0;try{let e=await Lt.call("preview",n.args);!qt.next&&n.token===qt.token&&n.onResult(e)}catch(e){!qt.next&&n.token===qt.token&&n.onError&&n.onError(e)}qt.busy=!1,qt.next&&lu()}}var oe;try{oe=new uo(me("#view"))}catch(n){throw me("#loader h2").textContent="Affichage 3D indisponible",me("#loader p").textContent="Ce navigateur n\u2019a pas pu activer WebGL. Ouvrez Gabarit 3D dans Safari ou Chrome \xE0 jour, avec l\u2019acc\xE9l\xE9ration graphique activ\xE9e.",me("#ltext").textContent="",me(".bar").remove(),n}F.vp=oe;oe.canvas.setAttribute("aria-label","Vue 3D");F.newId=n=>n+P.doc.seq++;F.bodyMeta=n=>P.doc.bodies[n];F.sketch=n=>P.doc.sketches.find(e=>e.id===n);F.regionsOf=n=>P.regions.get(n)||[];F.region=n=>{let e=n.split(":")[0];return F.regionsOf(e).find(t=>t.id===n)};F.recompute=n=>{let e=F.sketch(n);if(!e){P.regions.delete(n);return}try{P.regions.set(n,jh(e))}catch(t){console.warn(t),P.regions.set(n,[])}};F.renderSketch=n=>{let e=F.sketch(n);if(!e){oe.removeSketch(n);return}let t=new Set(P.sel.filter(r=>r.kind==="ent"&&r.sketch===n).map(r=>r.ent)),i=new Set(P.sel.filter(r=>r.kind==="region"&&r.sketch===n).map(r=>r.region)),s=P.hover;oe.setSketch(e,F.regionsOf(n),{selEnts:t,selRegions:i,hoverEnt:s&&s.kind==="ent"&&s.sketch===n?s.ent:null,hoverRegion:s&&s.kind==="region"&&s.sketch===n?s.region:null,active:!!(P.tool&&P.tool.draw)||t.size>0})};F.renderSketches=()=>{for(let n of P.doc.sketches)F.renderSketch(n.id);for(let n of[...oe.sketchObjs.keys()])F.sketch(n)||oe.removeSketch(n)};F.sketchForPlane=(n,e)=>{let t=P.doc.sketches.find(i=>co(i.plane,n));return t?e&&!t.onBody&&(t.onBody=e):(P.doc.sketchCount++,t={id:F.newId("s"),name:"Esquisse "+P.doc.sketchCount,plane:n,ents:[],visible:!0,onBody:e||null},P.doc.sketches.push(t)),t.visible=!0,t};F.addEntity=(n,e,t)=>(e.id=P.doc.seq++,n.ents.push(e),P.sel=P.sel.filter(i=>!(i.kind==="region"&&i.sketch===n.id)),F.recompute(n.id),F.renderSketch(n.id),F.commit(t),e);F.facePlane=(n,e,t)=>{let i=oe.bodies.get(n);if(!i)return null;let s=i.data;if(!s.planar[e])return null;let r=s.fg.find(d=>d[2]===e);if(!r)return null;let a=s.idx[r[0]],o=[s.nor[a*3],s.nor[a*3+1],s.nor[a*3+2]],c=[s.pos[a*3],s.pos[a*3+1],s.pos[a*3+2]],h=Yh((d=>d.map(f=>Math.abs(f-Math.round(f))<1e-5?Math.round(f):f))(o),t||c),u=rn(h.n,ss(c,h.o));return h.o=h.o.map((d,f)=>{let _=d+h.n[f]*u;return Math.abs(_-Math.round(_*1e4)/1e4)<1e-6?Math.round(_*1e4)/1e4:_}),h};F.faceCenter=(n,e)=>{let i=oe.bodies.get(n).data,s=i.fg.find(l=>l[2]===e);if(!s)return null;let r=0,a=0,o=0,c=0;for(let l=s[0];l<s[0]+s[1];l++){let h=i.idx[l];r+=i.pos[h*3],a+=i.pos[h*3+1],o+=i.pos[h*3+2],c++}return[r/c,a/c,o/c]};F.faceNormal=(n,e)=>{let t=oe.bodies.get(n).data,i=t.fg.find(r=>r[2]===e),s=t.idx[i[0]];return[t.nor[s*3],t.nor[s*3+1],t.nor[s*3+2]]};F.activePlane=()=>P.plane?P.plane.plane:Tn.XY;F.applyBodyChanges=(n,e={})=>{for(let t of n.changed){let i=P.doc.bodies[t.id];i||(P.doc.bodyCount++,i={name:e.names?.[t.id]||"Corps "+P.doc.bodyCount,color:e.colors?.[t.id]||fl[(P.doc.bodyCount-1)%fl.length],visible:!0},P.doc.bodies[t.id]=i,P.doc.order.push(t.id)),oe.setBody(t.id,t.mesh,i.color,i.visible),P.meas.delete(t.id)}for(let t of n.removed)oe.removeBody(t),delete P.doc.bodies[t],P.doc.order=P.doc.order.filter(i=>i!==t),P.meas.delete(t)};F.run=async(n,e,t={})=>{if(!P.ready)return F.toast("Le noyau CAO se charge encore\u2026",!0),null;if(P.busy)return null;P.busy=!0,document.body.style.cursor="progress";let i=++P.vseq;try{let s=await Lt.call(t.cmd||"apply",{...e,version:i},t.transfer);return P.version=i,F.applyBodyChanges(s,t),t.after&&t.after(s),F.commit(n),s}catch(s){return F.toast(s.message||String(s),!0),null}finally{P.busy=!1,document.body.style.cursor=""}};F.commit=n=>{P.hist=P.hist.slice(0,P.hi+1),P.hist.push({label:n,doc:JSON.stringify(P.doc),version:P.version}),P.hist.length>120&&P.hist.shift(),P.hi=P.hist.length-1,C_(),xo(),_u()};F.goto=async n=>{if(n<0||n>=P.hist.length||n===P.hi||P.busy)return;let e=P.hist[n];P.tool&&P.tool.cancel&&P.tool.cancel(),P.busy=!0;try{if(e.version!==P.version){let t=await Lt.call("restore",{version:e.version});P.doc=JSON.parse(e.doc),P.version=e.version,F.applyBodyChanges(t)}else P.doc=JSON.parse(e.doc);P.hi=n,ml()}catch(t){F.toast("Impossible de revenir \xE0 cet \xE9tat : "+t.message,!0)}finally{P.busy=!1}_u()};F.undo=()=>F.goto(P.hi-1);F.redo=()=>F.goto(P.hi+1);function ml(){for(let n of[...oe.bodies.keys()])P.doc.bodies[n]||oe.removeBody(n);for(let[n,e]of Object.entries(P.doc.bodies))oe.setBodyColor(n,e.color),oe.setBodyVisible(n,e.visible);P.regions.clear();for(let n of P.doc.sketches)F.recompute(n.id);P.plane&&!P.doc.sketches.length&&(P.plane=null),me("#docName").value=P.doc.name,P.sel=[],P.hover=null,F.renderSketches(),xo(),P.tool&&P.tool.name!=="select"&&F.setTool("select")}var gl=(n,e)=>n.kind===e.kind&&n.body===e.body&&n.index===e.index&&n.sketch===e.sketch&&n.ent===e.ent&&n.region===e.region;F.isSel=n=>P.sel.some(e=>gl(e,n));F.toggleSel=n=>{F.isSel(n)?P.sel=P.sel.filter(e=>!gl(e,n)):P.sel.push(n),Bs()};F.setSel=n=>{P.sel=n,Bs()};F.clearSel=()=>{P.sel.length&&(P.sel=[],Bs())};function C_(){P.sel=P.sel.filter(n=>{if(n.body)return!!P.doc.bodies[n.body]&&oe.bodies.has(n.body);if(n.kind==="region")return!!F.region(n.region);if(n.kind==="ent"){let e=F.sketch(n.sketch);return e&&e.ents.some(t=>t.id===n.ent)}return n.kind==="sketch"?!!F.sketch(n.sketch):!0})}F.selBodies=()=>{let n=[];for(let e of P.sel)e.body&&!n.includes(e.body)&&n.push(e.body);return n};function Bs(){F.renderHighlights(),F.renderSketches(),_o(),P.tab==="props"?ei():uu(),P.tool&&P.tool.selChanged&&P.tool.selChanged()}F.selChanged=Bs;F.renderHighlights=n=>{let e=new Map,t=s=>(e.has(s)||e.set(s,{faces:[],edges:[]}),e.get(s));for(let s of P.sel)s.kind==="body"&&(t(s.body).whole=Le.pink),s.kind==="face"&&t(s.body).faces.push({i:s.index,color:Le.pink,alpha:.5}),s.kind==="edge"&&t(s.body).edges.push({i:s.index,color:Le.pink});let i=P.hover;i&&i.body&&!F.isSel(i)&&(i.kind==="face"&&t(i.body).faces.push({i:i.index,color:Le.sky,alpha:.3}),i.kind==="edge"&&t(i.body).edges.push({i:i.index,color:16777215})),n&&n(t),oe.setHighlights(e)};F.setHover=n=>{let e=P.hover;!e&&!n||e&&n&&gl(e,n)||(P.hover=n,(e&&e.body||n&&n.body)&&F.renderHighlights(),(e&&e.sketch||n&&n.sketch)&&(e&&e.sketch&&F.renderSketch(e.sketch),n&&n.sketch&&(!e||e.sketch!==n.sketch)&&F.renderSketch(n.sketch)))};F.pickAt=(n,e,t="any")=>{let i=t==="ent"||t==="region"?null:oe.pickBody(n,e),s=t==="any"||t==="ent"||t==="region"?oe.pickSketch(P.doc.sketches,P.regions,n,e):{ent:null,region:null};if((t==="any"||t==="ent")&&s.ent&&(!i||s.ent.dist<=i.dist+.001*i.dist+.01))return{kind:"ent",sketch:s.ent.sketch,ent:s.ent.ent};if(t==="any"||t==="edge"){let r=oe.pickEdge(n,e,12,i);if(r)return{kind:"edge",body:r.body,index:r.edge,point:r.point}}if((t==="any"||t==="region")&&s.region&&(!i||s.region.dist<=i.dist+Math.max(.01,i.dist*.002)))return{kind:"region",sketch:s.region.sketch,region:s.region.region};if(i){if(t==="body")return{kind:"body",body:i.body,point:i.point};if(t==="any"||t==="face")return{kind:"face",body:i.body,index:i.face,point:i.point}}return null};F.clean=n=>{if(!n)return n;let{point:e,...t}=n;return t};var cu=[];F.setLabels=n=>{cu=n||[],hu()};function hu(){let n=me("#labels");n.textContent="";for(let e of cu){let t=e.screen||oe.project(e.p);if(!e.screen&&(t[2]>1||t[2]<-1))continue;let i=document.createElement("div");i.className="lab "+(e.cls||""),i.textContent=e.text,i.style.left=t[0]+"px",i.style.top=t[1]+"px",n.appendChild(i)}}oe.onAfterRender=()=>{hu(),R_()};function R_(){let e=oe.camera.matrixWorldInverse.elements,t=[["X",[1,0,0],"#ff6b6b","right"],["Y",[0,1,0],"#6be3a0","back"],["Z",[0,0,1],"#6bb7ff","top"]].map(([i,s,r,a])=>{let o=e[0]*s[0]+e[4]*s[1]+e[8]*s[2],c=e[1]*s[0]+e[5]*s[1]+e[9]*s[2],l=e[2]*s[0]+e[6]*s[1]+e[10]*s[2];return{n:i,c:r,view:a,x:o*30,y:-c*30,z:l}}).sort((i,s)=>i.z-s.z);me("#triad").innerHTML='<circle r="44" fill="rgba(10,37,64,.55)"/>'+t.map(i=>`<line x1="0" y1="0" x2="${i.x.toFixed(1)}" y2="${i.y.toFixed(1)}" stroke="${i.c}" stroke-width="3" stroke-linecap="round"/><g data-view="${i.view}" style="cursor:pointer"><circle cx="${i.x.toFixed(1)}" cy="${i.y.toFixed(1)}" r="10" fill="${i.c}"/><text x="${i.x.toFixed(1)}" y="${(i.y+4.5).toFixed(1)}" text-anchor="middle" fill="#0a2540">${i.n}</text></g>`).join("")}me("#triad").addEventListener("click",n=>{let e=n.target.closest("[data-view]");e&&oe.setView(e.dataset.view)});F.panel=n=>{let e=me("#panel");if(e.textContent="",!n)return null;let t=document.createElement("div");t.className="hd",t.innerHTML=`<b>${Xe(n.title)}</b><span class="ht">${Xe(n.hint||"")}</span>`,e.appendChild(t);let i=document.createElement("div");i.className="row",e.appendChild(i);let s={},r=l=>l==="len"?P.doc.unit:l==="deg"?"\xB0":"";for(let l of n.fields||[]){let h=document.createElement("label");h.className="fld";let u=r(l.kind);h.innerHTML=`<span>${Xe(l.label)}${u?" ("+u+")":""}</span><input inputmode="decimal" enterkeyhint="done" autocomplete="off" spellcheck="false">`;let d=h.querySelector("input");d.dataset.key=l.key,s[l.key]=d;let f=_=>{if(_==null||!isFinite(_)){d.value="";return}d.value=l.kind==="len"?F.toDisp(_):F.num(_,3)};f(l.value),d.addEventListener("input",()=>{let _=d.value.trim();if(!_){d.classList.remove("lock"),n.onField&&n.onField(l.key,null);return}let v=F.parse(_);isFinite(v)&&(l.kind==="len"&&(v*=F.U()),l.kind==="int"&&(v=Math.round(v)),d.classList.add("lock"),n.onField&&n.onField(l.key,v))}),d.addEventListener("keydown",_=>{_.key==="Enter"&&(_.preventDefault(),d.blur(),n.validate&&n.validate()),_.key==="Escape"&&d.blur(),_.stopPropagation()}),d._show=f,i.appendChild(h)}for(let l of n.segs||[]){let h=document.createElement("div");h.className="fld",h.innerHTML=`<span>${Xe(l.label)}</span><div class="seg" role="radiogroup">${l.options.map(([u,d])=>`<button data-v="${Xe(u)}" role="radio" aria-checked="${u===l.value}" class="${u===l.value?"on":""}">${Xe(d)}</button>`).join("")}</div>`,h.querySelectorAll("button").forEach(u=>u.addEventListener("click",()=>{h.querySelectorAll("button").forEach(d=>{d.classList.toggle("on",d===u),d.setAttribute("aria-checked",d===u)}),n.onSeg&&n.onSeg(l.key,u.dataset.v)})),i.appendChild(h)}for(let l of n.checks||[]){let h=document.createElement("label");h.className="chk",h.innerHTML=`<input type="checkbox" ${l.value?"checked":""}><span>${Xe(l.label)}</span>`,h.querySelector("input").addEventListener("change",u=>n.onCheck&&n.onCheck(l.key,u.target.checked)),i.appendChild(h)}let a=document.createElement("div");a.style.flex="1",i.appendChild(a);let o={};for(let l of n.buttons||[]){let h=document.createElement("button");h.className="btn"+(l.ok?" ok":""),h.textContent=l.label,h.addEventListener("click",()=>l.act()),i.appendChild(h),o[l.key||l.label]=h}let c=document.createElement("div");return c.className="err",c.hidden=!n.error,c.textContent=n.error||"",e.appendChild(c),{set(l,h){let u=s[l];u&&document.activeElement!==u&&!u.classList.contains("lock")&&u._show(h)},force(l,h){let u=s[l];u&&(u.classList.remove("lock"),u._show(h))},locked(l){let h=s[l];return h&&h.classList.contains("lock")},unlockAll(){Object.values(s).forEach(l=>l.classList.remove("lock"))},error(l){c.hidden=!l,c.textContent=l||""},hint(l){t.querySelector(".ht").textContent=l||""},btn(l){return o[l]},focus(l){let h=s[l];h&&(h.focus(),h.select())}}};var _l=tu(F);F.Tools=_l;F.setTool=(n,e)=>{P.tool&&P.tool.exit&&P.tool.exit(),n==="select"&&P.plane&&P.plane.temp&&(P.plane=null),F.cancelPreview(),oe.clearOverlay(),F.setLabels([]),F.hint("");let t=_l[n];if(!t)return;P.tool=t(e||{}),P.tool.name=n,document.querySelectorAll("#rail .tl").forEach(s=>s.classList.toggle("on",s.dataset.tool===n)),F.panel(null),P.tool.enter&&P.tool.enter(),F.renderSketches(),_o();let i=P.tool.draw?F.activePlane():Tn.XY;oe.setGridPlane(P.plane?P.plane.plane:i)};function P_(){let n=me("#rail");n.innerHTML=eu.map(e=>`<h3>${Xe(e.title)}</h3><div class="g">${e.tools.map(t=>`<button class="tl" data-tool="${t.id}" title="${Xe(t.label+(t.key?" ("+t.key+")":""))}" aria-label="${Xe(t.label)}">${mt(t.icon)}</button>`).join("")}</div>`).join(""),n.addEventListener("click",e=>{let t=e.target.closest(".tl");if(t){if(t.dataset.tool==="plane"){N_(t);return}F.setTool(t.dataset.tool)}})}function _o(){let n=me("#suggest");if(n.textContent="",!P.tool||P.tool.name!=="select"||!P.sel.length)return;let e=l=>P.sel.filter(h=>h.kind===l),t=[],i=(l,h,u,d)=>t.push({label:l,ic:h,fn:u,cls:d}),s=e("region"),r=e("face"),a=e("edge"),o=e("body"),c=e("ent");s.length&&(i("Extruder","extrude",()=>F.setTool("extrude")),i("R\xE9volution","revolve",()=>F.setTool("revolve"))),r.length&&(i("Pousser / tirer","extrude",()=>F.setTool("extrude")),r.length===1&&F.facePlane(r[0].body,r[0].index)&&(i("Esquisser ici","plane",()=>{let l=r[0],h=F.facePlane(l.body,l.index,l.point);P.plane={plane:h,onBody:l.body,label:"Face",temp:!0},F.clearSel(),oe.viewAlongNormal(h.n),F.setTool("line"),F.toast("Plan d\u2019esquisse : la face choisie")}),i("Vue normale","views",()=>{let l=F.facePlane(r[0].body,r[0].index);oe.viewAlongNormal(l.n)})),i("Coque","shell",()=>F.setTool("shell"))),a.length&&(i("Cong\xE9","fillet",()=>F.setTool("fillet")),i("Chanfrein","chamfer",()=>F.setTool("chamfer"))),o.length&&(i("D\xE9placer","move",()=>F.setTool("move")),i("Miroir","mirror",()=>F.setTool("mirror")),i("Dupliquer","duplicate",()=>_l.duplicate().run()),o.length>=2&&(i("Union","union",()=>F.setTool("union")),i("Soustraire","subtract",()=>F.setTool("subtract")),i("Intersecter","intersect",()=>F.setTool("intersect")))),(c.length||o.length)&&i("Supprimer","delete",()=>F.deleteSelection(),"warn"),i("D\xE9s\xE9lectionner","close",()=>F.clearSel());for(let l of t){let h=document.createElement("button");l.cls&&(h.className=l.cls),h.innerHTML=mt(l.ic)+"<span>"+Xe(l.label)+"</span>",h.addEventListener("click",l.fn),n.appendChild(h)}}F.refreshSuggest=_o;F.deleteSelection=async()=>{let n=F.selBodies().filter(s=>P.sel.some(r=>r.kind==="body"&&r.body===s)),e=P.sel.filter(s=>s.kind==="ent"),t=P.sel.filter(s=>s.kind==="sketch");if(!n.length&&!e.length&&!t.length){F.toast("S\xE9lectionnez un corps (double-touche) ou une ligne d\u2019esquisse \xE0 supprimer",!0);return}let i=new Set;for(let s of e){let r=F.sketch(s.sketch);r&&(r.ents=r.ents.filter(a=>a.id!==s.ent),i.add(r.id))}for(let s of t)P.doc.sketches=P.doc.sketches.filter(r=>r.id!==s.sketch),i.add(s.sketch);P.doc.sketches=P.doc.sketches.filter(s=>s.ents.length||!i.has(s.id));for(let s of i)F.recompute(s);P.sel=[],n.length?await F.run("Suppression",{op:"delete",ids:n}):F.commit("Suppression"),F.renderSketches(),Bs()};function xo(){me("#undoBtn").disabled=P.hi<=0,me("#redoBtn").disabled=P.hi>=P.hist.length-1,ei(),_o()}F.refreshUI=xo;document.querySelectorAll(".tabs button").forEach(n=>n.addEventListener("click",()=>{P.tab=n.dataset.tab,document.querySelectorAll(".tabs button").forEach(e=>e.classList.toggle("on",e===n)),ei()}));function uu(){document.querySelectorAll("#sideBody .it[data-body]").forEach(n=>n.classList.toggle("sel",P.sel.some(e=>e.kind==="body"&&e.body===n.dataset.body)))}function ei(){let n=me("#sideBody");if(P.tab==="items"){let e=P.doc.order.filter(i=>P.doc.bodies[i]),t=`<div class="sec"><h4><span>Corps</span><span>${e.length}</span></h4>`;t+=e.length?e.map(i=>{let s=P.doc.bodies[i];return`<div class="it ${s.visible?"":"off"}" data-body="${Xe(i)}"><span class="dot" style="background:${Xe(s.color)}"></span><span class="nm">${Xe(s.name)}</span><button data-eye aria-label="Afficher ou masquer">${mt(s.visible?"eye":"eyeoff")}</button></div>`}).join(""):'<div class="empty">Aucun corps. Dessinez un profil puis extrudez-le.</div>',t+=`</div><div class="sec"><h4><span>Esquisses</span><span>${P.doc.sketches.length}</span></h4>`,t+=P.doc.sketches.length?P.doc.sketches.map(i=>`<div class="it ${i.visible?"":"off"}" data-sketch="${Xe(i.id)}"><span class="dot" style="background:transparent;border:2px solid var(--sky)"></span><span class="nm">${Xe(i.name)} <small style="color:var(--mute)">\xB7 ${i.ents.length}</small></span><button data-eye aria-label="Afficher ou masquer">${mt(i.visible?"eye":"eyeoff")}</button><button data-del aria-label="Supprimer l'esquisse">${mt("delete")}</button></div>`).join(""):'<div class="empty">Aucune esquisse.</div>',t+="</div>",P.doc.sample&&(t+='<div class="note">Mod\xE8le d\u2019exemple \u2014 Fichier \u203A Nouveau projet pour repartir de z\xE9ro.</div>'),n.innerHTML=t,uu()}else if(P.tab==="hist"){n.innerHTML=`<div class="sec hist"><h4><span>Historique</span><span>${P.hist.length} \xE9tapes</span></h4>${P.hist.map((t,i)=>`<div class="it ${i===P.hi?"sel":""} ${i>P.hi?"fut":""}" data-h="${i}"><span class="n">${i+1}</span><span class="nm">${Xe(t.label)}</span></div>`).join("")}</div><div class="note">Touchez une \xE9tape pour y revenir. Les \xE9tapes gris\xE9es peuvent \xEAtre r\xE9tablies.</div>`;let e=n.querySelector(".it.sel");e&&e.scrollIntoView({block:"nearest"})}else I_(n)}F.renderSide=ei;me("#sideBody").addEventListener("click",async n=>{let e=n.target.closest(".it");if(e){if(e.dataset.h!=null){F.goto(+e.dataset.h);return}if(e.dataset.body){let t=e.dataset.body,i=P.doc.bodies[t];if(n.target.closest("[data-eye]")){i.visible=!i.visible,oe.setBodyVisible(t,i.visible),F.commit(i.visible?"Afficher "+i.name:"Masquer "+i.name);return}F.setSel([{kind:"body",body:t}]),P.tool.name!=="select"&&F.setTool("select");return}if(e.dataset.sketch){let t=F.sketch(e.dataset.sketch);if(n.target.closest("[data-eye]")){t.visible=!t.visible,F.renderSketch(t.id),F.commit(t.visible?"Afficher "+t.name:"Masquer "+t.name);return}if(n.target.closest("[data-del]")){P.doc.sketches=P.doc.sketches.filter(i=>i!==t),P.regions.delete(t.id),oe.removeSketch(t.id),F.commit("Supprimer "+t.name);return}F.setSel(t.ents.map(i=>({kind:"ent",sketch:t.id,ent:i.id})))}}});async function L_(n){if(P.meas.has(n))return P.meas.get(n);try{let e=await Lt.call("measure",{body:n});return P.meas.set(n,e),e}catch{return null}}function I_(n){let e=P.sel;if(!e.length){let i=P.doc.order.length,s=P.doc.sketches.length;n.innerHTML=`<div class="sec"><h4><span>Projet</span></h4><div class="big">${i} <small>corps</small> \xB7 ${s} <small>esquisses</small></div>
      <dl class="kv"><dt>Unit\xE9</dt><dd>${Xe(P.doc.unit)}</dd><dt>Plan d\u2019esquisse</dt><dd>${Xe(P.plane?P.plane.label:"Auto")}</dd><dt>Grille magn\xE9tique</dt><dd>${P.snapGrid?"Oui":"Non"}</dd></dl></div>
      <div class="note">Touchez une face, une ar\xEAte ou une r\xE9gion pour voir ses propri\xE9t\xE9s. Double-touchez un corps pour le s\xE9lectionner entier.</div>`;return}if(e.length>1){let i={};e.forEach(r=>{i[r.kind]=(i[r.kind]||0)+1});let s={face:"faces",edge:"ar\xEAtes",body:"corps",region:"r\xE9gions",ent:"\xE9l\xE9ments d\u2019esquisse"};n.innerHTML=`<div class="sec"><h4><span>S\xE9lection</span></h4><div class="big">${e.length} <small>\xE9l\xE9ments</small></div><dl class="kv">${Object.entries(i).map(([r,a])=>`<dt>${Xe(s[r]||r)}</dt><dd>${a}</dd>`).join("")}</dl></div>`;return}let t=e[0];if(t.kind==="body"){let i=P.doc.bodies[t.body];n.innerHTML=`<div class="sec"><h4><span>Corps</span></h4><input class="txt" id="pName" value="${Xe(i.name)}" aria-label="Nom du corps"><div class="sw">${fl.map(s=>`<button data-c="${s}" style="background:${s}" class="${s===i.color?"on":""}" aria-label="Couleur ${s}"></button>`).join("")}</div><div id="pMeas"><div class="note">Calcul des propri\xE9t\xE9s\u2026</div></div></div>`,n.querySelector("#pName").addEventListener("change",s=>{i.name=s.target.value.trim()||i.name,F.commit("Renommer "+i.name)}),n.querySelector("#pName").addEventListener("keydown",s=>s.stopPropagation()),n.querySelectorAll(".sw button").forEach(s=>s.addEventListener("click",()=>{i.color=s.dataset.c,oe.setBodyColor(t.body,i.color),F.commit("Couleur "+i.name)})),L_(t.body).then(s=>{let r=n.querySelector("#pMeas");if(!r||!s)return;let a=s.bbox,o=a[1][0]-a[0][0],c=a[1][1]-a[0][1],l=a[1][2]-a[0][2];r.innerHTML=`<div class="big">${Xe(F.fmtVol(s.volume))}</div><dl class="kv"><dt>Surface</dt><dd>${Xe(F.fmtArea(s.area))}</dd><dt>Encombrement X</dt><dd>${Xe(F.fmt(o))}</dd><dt>Encombrement Y</dt><dd>${Xe(F.fmt(c))}</dd><dt>Encombrement Z</dt><dd>${Xe(F.fmt(l))}</dd><dt>Faces / ar\xEAtes</dt><dd>${s.faces} / ${s.edges}</dd><dt>Solides</dt><dd>${s.solids}</dd></dl>${s.solids>1?'<button class="btn" id="pSplit" style="margin-top:8px">S\xE9parer en corps distincts</button>':""}`;let h=r.querySelector("#pSplit");h&&h.addEventListener("click",()=>{let u=Array.from({length:s.solids-1},()=>F.newId("b"));F.run("S\xE9parer "+i.name,{op:"split",body:t.body,newIds:u})})});return}if(t.kind==="face"||t.kind==="edge"){let i=P.doc.bodies[t.body];n.innerHTML=`<div class="sec"><h4><span>${t.kind==="face"?"Face":"Ar\xEAte"} \xB7 ${Xe(i.name)}</span></h4><div id="pEnt" class="note">Calcul\u2026</div></div>`,Lt.call("entityInfo",{body:t.body,kind:t.kind,index:t.index}).then(s=>{let r=n.querySelector("#pEnt");if(!r)return;let a={PLANE:"Plane",CYLINDRE:"Cylindrique",CONE:"Conique",SPHERE:"Sph\xE9rique",TORUS:"Torique",BSPLINE_SURFACE:"B-spline",LINE:"Droite",CIRCLE:"Cercle",ELLIPSE:"Ellipse",BSPLINE_CURVE:"B-spline",REVOLUTION_SURFACE:"R\xE9volution",EXTRUSION_SURFACE:"Extrusion",OFFSET_SURFACE:"D\xE9cal\xE9e"};r.className="",r.innerHTML=`<div class="big">${Xe(t.kind==="face"?F.fmtArea(s.area):F.fmt(s.length))}</div><dl class="kv"><dt>Type</dt><dd>${Xe(a[s.type]||s.type)}</dd><dt>Indice</dt><dd>${t.index}</dd></dl>`}).catch(()=>{});return}if(t.kind==="region"){let i=F.region(t.region);n.innerHTML=`<div class="sec"><h4><span>R\xE9gion d\u2019esquisse</span></h4><div class="big">${Xe(F.fmtArea(i.area))}</div><dl class="kv"><dt>Trous</dt><dd>${i.holes.length}</dd></dl><div class="note">Extrudez ou faites tourner cette r\xE9gion pour cr\xE9er un solide.</div></div>`;return}if(t.kind==="ent"){let i=F.sketch(t.sketch),s=i.ents.find(l=>l.id===t.ent),r={line:"Ligne",rect:"Rectangle",circle:"Cercle",arc:"Arc",poly:"Polygone"},a=Kh(s),o=[];s.t==="line"&&(o=[["length","Longueur","len",a.length],["angle","Angle","deg",a.angle],["ax","D\xE9but X","len",s.a[0]],["ay","D\xE9but Y","len",s.a[1]],["bx","Fin X","len",s.b[0]],["by","Fin Y","len",s.b[1]]]),s.t==="rect"&&(o=[["w","Largeur","len",a.w],["h","Hauteur","len",a.h],["x","Coin X","len",s.p[0]],["y","Coin Y","len",s.p[1]]]),s.t==="circle"&&(o=[["r","Rayon","len",s.r],["d","Diam\xE8tre","len",s.r*2],["cx","Centre X","len",s.c[0]],["cy","Centre Y","len",s.c[1]]]),s.t==="poly"&&(o=[["r","Rayon","len",s.r],["n","C\xF4t\xE9s","int",s.n],["cx","Centre X","len",s.c[0]],["cy","Centre Y","len",s.c[1]],["ang","Rotation","deg",s.ang*180/Math.PI]]),s.t==="arc"&&(o=[["r","Rayon","len",a.r]]);let c=l=>l==="len"?" ("+P.doc.unit+")":l==="deg"?" (\xB0)":"";n.innerHTML=`<div class="sec"><h4><span>${Xe(r[s.t])} \xB7 ${Xe(i.name)}</span></h4><div class="pf">${o.map(([l,h,u,d])=>`<label class="fld"><span>${Xe(h+c(u))}</span><input data-k="${l}" data-kind="${u}" inputmode="decimal" value="${Xe(u==="len"?F.toDisp(d):F.num(d,3))}"></label>`).join("")}</div>${s.t==="arc"?`<dl class="kv"><dt>Ouverture</dt><dd>${Xe(F.num(a.sweep,1))}\xB0</dd></dl>`:""}<div class="note">Les extr\xE9mit\xE9s confondues suivent la modification. Les corps d\xE9j\xE0 extrud\xE9s ne changent pas.</div></div>`,n.querySelectorAll("input[data-k]").forEach(l=>{l.addEventListener("keydown",h=>{h.stopPropagation(),h.key==="Enter"&&l.blur()}),l.addEventListener("change",()=>{let h=F.parse(l.value);if(!isFinite(h)){F.toast("Valeur invalide",!0),ei();return}l.dataset.kind==="len"&&(h*=F.U()),Qh(i,s,l.dataset.k,h)?(F.recompute(i.id),F.renderSketch(i.id),F.commit("Cote "+r[s.t].toLowerCase())):(F.toast("Cette valeur n\u2019est pas possible ici",!0),ei())})})}}var an=new Map,Et=null,du=null,Os=null,Bn=null,yo=n=>{let e=oe.canvas.getBoundingClientRect();return{x:n.clientX-e.left,y:n.clientY-e.top,type:n.pointerType,shift:n.shiftKey,alt:n.altKey,meta:n.metaKey||n.ctrlKey,button:n.button}},U_=n=>P.tool&&P.tool.dragStart&&!(P.tool.draw&&n.type==="touch"&&P.penSeen)&&P.tool.dragStart(n);oe.canvas.addEventListener("pointerdown",n=>{oe.canvas.setPointerCapture(n.pointerId),document.activeElement&&document.activeElement.blur&&document.activeElement!==document.body&&document.activeElement.blur();let e=yo(n);if(e.type==="pen"&&(P.penSeen=!0),an.set(n.pointerId,{x:e.x,y:e.y,sx:e.x,sy:e.y,type:e.type}),mo(),an.size===1){if(e.type==="mouse"&&n.button===2){Et="orbit";return}if(e.type==="mouse"&&(n.button===1||n.button===0&&n.shiftKey&&!(P.tool&&P.tool.draw))){Et="pan";return}Et="pending",du=e}else Et==="tool"&&P.tool&&P.tool.dragCancel&&P.tool.dragCancel(),Et=an.size===2?"nav2":"nav3",Bn=xl()});function xl(){let n=[...an.values()],e=n.reduce((s,r)=>s+r.x,0)/n.length,t=n.reduce((s,r)=>s+r.y,0)/n.length,i=n.length>=2?Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y):1;return{cx:e,cy:t,d:i}}var dl=0,su=null;oe.canvas.addEventListener("pointermove",n=>{let e=yo(n),t=an.get(n.pointerId);if(!t){su=e,dl||(dl=requestAnimationFrame(()=>{dl=0,P.tool&&P.tool.hover&&!P.busy&&P.tool.hover(su)}));return}let i=e.x-t.x,s=e.y-t.y;if(t.x=e.x,t.y=e.y,Et==="pending"){Math.hypot(e.x-t.sx,e.y-t.sy)>(e.type==="touch"?8:4)&&(U_(du)?(Et="tool",P.tool.dragMove&&P.tool.dragMove(e)):Et="orbit");return}if(Et==="tool"){P.tool.dragMove&&P.tool.dragMove(e);return}if(Et==="orbit"){oe.orbit(i,s);return}if(Et==="pan"){oe.pan(i,s);return}if(Et==="nav2"||Et==="nav3"){let r=xl();Et==="nav2"?(oe.pan(r.cx-Bn.cx,r.cy-Bn.cy),Bn.d>10&&r.d>10&&oe.zoom(Bn.d/r.d,r.cx,r.cy)):oe.orbit(r.cx-Bn.cx,r.cy-Bn.cy),Bn=r}});var fu=(n,e)=>{if(!an.get(n.pointerId))return;let i=yo(n);if(an.delete(n.pointerId),Et==="pending"&&!e&&an.size===0){let s=performance.now(),r=Os&&s-Os.t<320&&Math.hypot(i.x-Os.x,i.y-Os.y)<24;Os=r?null:{t:s,x:i.x,y:i.y},P.tool&&(r&&P.tool.doubleTap?P.tool.doubleTap(i):P.tool.tap&&P.tool.tap(i))}else Et==="tool"&&an.size===0&&(e?P.tool.dragCancel&&P.tool.dragCancel():P.tool.dragEnd&&P.tool.dragEnd(i));an.size===0?Et=null:an.size===1?Et="idle":Bn=xl()};oe.canvas.addEventListener("pointerup",n=>fu(n,!1));oe.canvas.addEventListener("pointercancel",n=>fu(n,!0));oe.canvas.addEventListener("pointerleave",()=>{!an.size&&P.tool&&P.tool.leave&&P.tool.leave()});oe.canvas.addEventListener("contextmenu",n=>n.preventDefault());oe.canvas.addEventListener("wheel",n=>{n.preventDefault();let e=yo(n);n.ctrlKey?oe.zoom(Math.exp(n.deltaY*.01),e.x,e.y):Math.abs(n.deltaX)>Math.abs(n.deltaY)*.6&&n.deltaMode===0&&!n.shiftKey&&Math.abs(n.deltaX)>2?oe.pan(-n.deltaX,-n.deltaY):oe.zoom(Math.exp(n.deltaY*.0015),e.x,e.y)},{passive:!1});document.addEventListener("gesturestart",n=>n.preventDefault());window.addEventListener("keydown",n=>{if(n.target.matches&&n.target.matches("input,textarea,select"))return;let e=n.key.toLowerCase();if((n.metaKey||n.ctrlKey)&&e==="z"){n.preventDefault(),n.shiftKey?F.redo():F.undo();return}if((n.metaKey||n.ctrlKey)&&e==="y"){n.preventDefault(),F.redo();return}if((n.metaKey||n.ctrlKey)&&e==="s"){n.preventDefault(),vl();return}if(n.metaKey||n.ctrlKey||n.altKey)return;if(P.tool&&P.tool.key&&P.tool.key(n)){n.preventDefault();return}if(e==="escape"){P.tool.name!=="select"?F.setTool("select"):F.clearSel();return}if(e==="enter"&&P.tool&&P.tool.validate){P.tool.validate();return}if(e==="delete"||e==="backspace"){F.deleteSelection();return}if(e==="f"){oe.fit();return}let t={v:"select",l:"line",r:"rect",c:"circle",a:"arc",p:"polygon",e:"extrude",t:"revolve",m:"move",g:"fillet",h:"chamfer",k:"shell",b:"box",d:"measure"};t[e]&&F.setTool(t[e]),e==="1"&&oe.setView("front"),e==="3"&&oe.setView("right"),e==="7"&&oe.setView("top"),e==="0"&&oe.setView("iso")});var D_=[["iso","Iso"],["top","Dessus"],["front","Face"],["right","Droite"],["bottom","Dessous"],["back","Arri\xE8re"],["left","Gauche"]];me("#vmenu").innerHTML=D_.map(([n,e])=>`<button data-v="${n}">${e}</button>`).join("");me("#vmenu").addEventListener("click",n=>{let e=n.target.closest("button");e&&(oe.setView(e.dataset.v),me("#vmenu").classList.remove("open"))});me("#vbViews").addEventListener("click",()=>me("#vmenu").classList.toggle("open"));me("#vbFit").addEventListener("click",()=>oe.fit());me("#vbProj").addEventListener("click",()=>{oe.useOrtho=!oe.useOrtho,me("#vbProj").classList.toggle("on",oe.useOrtho),F.toast(oe.useOrtho?"Vue orthographique":"Vue en perspective"),oe.request()});var fo=[["shaded-edges","Ombr\xE9 avec ar\xEAtes"],["shaded","Ombr\xE9"],["xray","Transparent"],["wire","Filaire"]];me("#vbMode").addEventListener("click",()=>{let n=(fo.findIndex(e=>e[0]===oe.displayMode)+1)%fo.length;oe.setDisplayMode(fo[n][0]),F.toast(fo[n][1])});me("#vbGrid").addEventListener("click",()=>{oe.gridVisible=!oe.gridVisible,me("#vbGrid").classList.toggle("on",!oe.gridVisible),oe.request()});function mo(){document.querySelectorAll(".menu.open").forEach(n=>n.classList.remove("open")),me("#vmenu").classList.remove("open")}function yl(n,e,t,i){let s=n.classList.contains("open");if(mo(),s)return;n.innerHTML=t,n.classList.add("open");let r=e.getBoundingClientRect(),a=n.offsetWidth;n.style.top=r.bottom+6+"px",n.style.left=Math.max(8,Math.min(window.innerWidth-a-8,r.left>window.innerWidth/2?r.right-a:r.left))+"px",r.left<200&&r.top>60&&(n.style.top=Math.min(window.innerHeight-n.offsetHeight-8,r.top)+"px",n.style.left=r.right+8+"px"),n.onclick=o=>{let c=o.target.closest("[data-a]");c&&(mo(),i(c.dataset.a,c))}}document.addEventListener("pointerdown",n=>{n.target.closest(".menu,#fileBtn,#exportBtn,#vmenu,#vbViews,[data-tool=plane]")||mo()});me("#fileBtn").addEventListener("click",n=>yl(me("#fileMenu"),n.currentTarget,`<button data-a="new">${mt("file")}Nouveau projet</button>
   <button data-a="open">${mt("open")}Ouvrir ou importer\u2026<small>JSON, STEP, STL</small></button>
   <button data-a="save">${mt("save")}Enregistrer le projet<small>.json</small></button>
   <hr><h5>Unit\xE9</h5><div class="seg">${Object.keys(ou).map(e=>`<button data-a="unit:${e}" class="${e===P.doc.unit?"on":""}">${e}</button>`).join("")}</div>
   <button data-a="snap">${mt("grid")}Grille magn\xE9tique<small>${P.snapGrid?"activ\xE9e":"d\xE9sactiv\xE9e"}</small></button>
   <button data-a="sample">${mt("box")}Charger l\u2019exemple</button>
   <hr><button data-a="help">${mt("help")}Gestes et raccourcis</button>`,e=>{e==="new"&&xu(),e==="open"&&me("#fileInput").click(),e==="save"&&vl(),e.startsWith("unit:")&&(P.doc.unit=e.slice(5),F.commit("Unit\xE9 "+P.doc.unit),P.tool&&F.setTool(P.tool.name)),e==="snap"&&(P.snapGrid=!P.snapGrid,F.toast(P.snapGrid?"Grille magn\xE9tique activ\xE9e":"Grille magn\xE9tique d\xE9sactiv\xE9e"),ei()),e==="sample"&&yu(!0),e==="help"&&O_()}));me("#exportBtn").addEventListener("click",n=>{let e=F.selBodies().length;yl(me("#exportMenu"),n.currentTarget,`<h5>${e?e+" corps s\xE9lectionn\xE9"+(e>1?"s":""):"Tous les corps visibles"}</h5>
     <button data-a="stl">${mt("box")}STL<small>impression 3D</small></button>
     <button data-a="step">${mt("box")}STEP<small>CAO, avec couleurs</small></button>
     <button data-a="obj">${mt("box")}OBJ${go?"<small>.zip avec MTL</small>":"<small>maillage</small>"}</button>
     <hr><button data-a="json">${mt("save")}Projet Gabarit 3D<small>.json</small></button>`,t=>{t==="json"?vl():B_(t)})});me("#panelBtn").addEventListener("click",()=>{me("#side").classList.toggle("closed"),me("#panelBtn").classList.toggle("on",!me("#side").classList.contains("closed")),setTimeout(()=>oe.resize(),0)});window.innerWidth<1e3?me("#side").classList.add("closed"):me("#panelBtn").classList.add("on");me("#undoBtn").addEventListener("click",()=>F.undo());me("#redoBtn").addEventListener("click",()=>F.redo());me("#docName").addEventListener("change",n=>{P.doc.name=n.target.value.trim()||"Sans titre",n.target.value=P.doc.name,F.commit("Renommer le projet")});me("#docName").addEventListener("keydown",n=>{n.stopPropagation(),n.key==="Enter"&&n.target.blur()});function N_(n){let e=P.sel.filter(t=>t.kind==="face"&&F.facePlane(t.body,t.index));yl(me("#planeMenu"),n,`<h5>Plan d\u2019esquisse</h5>
     <button data-a="auto">${mt("plane")}Auto<small>face touch\xE9e ou sol</small></button>
     <button data-a="XY">${mt("plane")}Sol (XY)</button><button data-a="XZ">${mt("plane")}Face (XZ)</button><button data-a="YZ">${mt("plane")}C\xF4t\xE9 (YZ)</button>
     ${e.length?`<button data-a="face">${mt("plane")}Face s\xE9lectionn\xE9e</button>`:""}
     <hr><h5>D\xE9caler le plan actif</h5><div class="seg" style="display:flex"><button data-a="off:-10">\u221210</button><button data-a="off:-1">\u22121</button><button data-a="off:1">+1</button><button data-a="off:10">+10</button></div>
     <button data-a="look">${mt("views")}Regarder le plan de face</button>`,t=>{if(t==="auto")P.plane=null;else if(Tn[t])P.plane={plane:{...Tn[t]},label:{XY:"Sol XY",XZ:"Face XZ",YZ:"C\xF4t\xE9 YZ"}[t]};else if(t==="face"){let i=e[0];P.plane={plane:F.facePlane(i.body,i.index,i.point),onBody:i.body,label:"Face"},F.clearSel()}else if(t.startsWith("off:")){let i={...F.activePlane()},s=+t.slice(4)*F.U();i.o=i.o.map((r,a)=>r+i.n[a]*s),P.plane={plane:i,label:"D\xE9cal\xE9 "+F.fmt(rn(i.o,i.n))}}else if(t==="look"){oe.viewAlongNormal(F.activePlane().n);return}oe.setGridPlane(F.activePlane()),F.toast("Plan d\u2019esquisse : "+(P.plane?P.plane.label:"Auto")),P.tool&&!P.tool.draw?F.setTool("line"):P.tool&&F.setTool(P.tool.name),ei()})}function O_(){let n=[["Un doigt ou Pencil","Toucher : s\xE9lectionner ou poser un point. Glisser sur le vide : tourner autour du mod\xE8le."],["Apple Pencil","D\xE8s que le Pencil est utilis\xE9, il dessine et le doigt fait tourner la vue."],["Deux doigts","Pincer pour zoomer, glisser pour d\xE9placer la vue."],["Trois doigts","Tourner la vue, m\xEAme pendant le dessin."],["Double-touche","S\xE9lectionner le corps entier."],["Pendant le dessin","Tapez une valeur dans le panneau du bas pour fixer une cote (10, 25/2, 3*8\u2026)."],["Clavier","L ligne \xB7 R rectangle \xB7 C cercle \xB7 A arc \xB7 P polygone \xB7 E extruder \xB7 T r\xE9volution \xB7 M d\xE9placer \xB7 G cong\xE9 \xB7 H chanfrein \xB7 K coque \xB7 D mesurer \xB7 F tout voir \xB7 \u2318Z annuler \xB7 Entr\xE9e valider \xB7 \xC9chap quitter."],["Souris / trackpad","Clic droit gliss\xE9 : tourner \xB7 Maj ou molette : d\xE9placer \xB7 d\xE9filement ou pincement : zoom."]];me("#modalCard").innerHTML=`<h2>Gestes et raccourcis</h2><table>${n.map(([e,t])=>`<tr><td>${Xe(e)}</td><td>${Xe(t)}</td></tr>`).join("")}</table><div class="acts"><button class="btn ok" id="mClose">Fermer</button></div>`,me("#modal").classList.add("open"),me("#mClose").onclick=()=>me("#modal").classList.remove("open")}me("#modal").addEventListener("click",n=>{n.target.id==="modal"&&me("#modal").classList.remove("open")});async function Fs(n,e){let t=e instanceof Blob?e:new Blob([e]);if(go){let s=P.downloads||await window.claude.use("downloads").catch(()=>null);if(!s)return F.toast("L\u2019enregistrement de fichiers n\u2019est pas disponible dans cette vue",!0),!1;try{return await s.save({filename:n,data:t}),F.toast("Fichier pr\xEAt : "+n),!0}catch(r){return r&&r.code==="declined"?F.toast("Enregistrement annul\xE9"):F.toast("Enregistrement impossible : "+(r&&(r.message||r.code)||"erreur"),!0),!1}}try{let s=new File([t],n,{type:t.type||"application/octet-stream"});if(navigator.canShare&&navigator.canShare({files:[s]})&&/iPad|iPhone|Macintosh/.test(navigator.userAgent)&&"ontouchend"in document)return await navigator.share({files:[s],title:n}),!0}catch(s){if(s&&s.name==="AbortError")return!1}let i=document.createElement("a");return i.href=URL.createObjectURL(t),i.download=n,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},2e3),!0}var po=()=>(P.doc.name||"projet").normalize("NFC").replace(/[^\p{L}\p{N} ._-]+/gu," ").replace(/\s+/g," ").trim()||"projet";function F_(){let n=F.selBodies();return n.length?n:P.doc.order.filter(e=>P.doc.bodies[e]&&P.doc.bodies[e].visible)}async function B_(n){if(!P.ready)return F.toast("Le noyau CAO se charge encore\u2026",!0);let e=F_();if(!e.length)return F.toast("Aucun corps visible \xE0 exporter",!0);F.toast("Pr\xE9paration de l\u2019export "+n.toUpperCase()+"\u2026");try{if(n==="stl"){let t=await Lt.call("exportSTL",{ids:e,tolerance:.01});await Fs(po()+".stl",new Blob([t.buf],{type:"model/stl"}))}if(n==="step"){let t=await Lt.call("exportSTEP",{items:e.map(i=>({id:i,name:P.doc.bodies[i].name,color:P.doc.bodies[i].color}))});await Fs(po()+".step",new Blob([t.buf],{type:"model/step"}))}if(n==="obj"){let t=await Lt.call("exportMesh",{ids:e,tolerance:.01}),i=po(),{obj:s,mtl:r}=nu(t.meshes.map(a=>({...a,name:P.doc.bodies[a.id].name,color:P.doc.bodies[a.id].color})),i+".mtl");go?await Fs(i+" OBJ.zip",iu([[i+".obj",s],[i+".mtl",r]])):await Fs(i+".obj",new Blob([s],{type:"text/plain"}))}}catch(t){F.toast("Export impossible : "+t.message,!0)}}async function pu(){let n=Object.keys(P.doc.bodies),e=await Lt.call("serialize",{ids:n});return{format:"gabarit3d",v:1,savedAt:new Date().toString(),doc:P.doc,breps:e.breps}}async function vl(){if(!P.ready)return F.toast("Le noyau CAO se charge encore\u2026",!0);try{let n=await pu();await Fs(po()+".json",new Blob([JSON.stringify(n)],{type:"application/json"}))}catch(n){F.toast("Enregistrement impossible : "+n.message,!0)}}async function mu(n,e="Ouverture du projet"){if(!n||n.format!=="gabarit3d"||!n.doc)throw new Error("Ce fichier n\u2019est pas un projet Gabarit 3D");let t=++P.vseq,i=await Lt.call("load",{breps:n.breps||{},version:t});for(let s of[...oe.bodies.keys()])oe.removeBody(s);P.doc=n.doc,P.version=t;for(let s of i.changed){let r=P.doc.bodies[s.id];r&&oe.setBody(s.id,s.mesh,r.color,r.visible)}for(let s of Object.keys(P.doc.bodies))i.changed.some(r=>r.id===s)||delete P.doc.bodies[s];P.doc.order=(P.doc.order||[]).filter(s=>P.doc.bodies[s]),P.hist=[],P.hi=-1,P.plane=null,P.meas.clear(),ml(),F.commit(e),oe.fit()}me("#fileInput").addEventListener("change",async n=>{let e=n.target.files[0];if(n.target.value="",!e)return;let t=e.name.split(".").pop().toLowerCase();try{if(t==="json")await mu(JSON.parse(await e.text())),F.toast("Projet ouvert");else if(["step","stp","stl"].includes(t)){if(!P.ready)return F.toast("Le noyau CAO se charge encore\u2026",!0);F.toast("Import de "+e.name+"\u2026");let i=await e.arrayBuffer(),s=Array.from({length:200},()=>F.newId("b")),r=e.name.replace(/\.[^.]+$/,""),a=await F.run("Import "+e.name,{format:t==="stl"?"stl":"step",buf:i,newIds:s},{cmd:"importFile",transfer:[i],names:Object.fromEntries(s.map((o,c)=>[o,c?r+" "+(c+1):r]))});a&&(F.toast(a.count+" corps import\xE9"+(a.count>1?"s":"")),oe.fit())}else F.toast("Format non pris en charge : ."+t,!0)}catch(i){F.toast(i.message,!0)}});var ru=0;function gu(){return new Promise((n,e)=>{try{let t=indexedDB.open("gabarit3d",1);t.onupgradeneeded=()=>t.result.createObjectStore("kv"),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)}catch(t){e(t)}})}async function k_(n,e){let t=await gu();return new Promise((i,s)=>{let r=t.transaction("kv","readwrite");r.objectStore("kv").put(e,n),r.oncomplete=i,r.onerror=()=>s(r.error)})}async function z_(n){let e=await gu();return new Promise((t,i)=>{let r=e.transaction("kv","readonly").objectStore("kv").get(n);r.onsuccess=()=>t(r.result),r.onerror=()=>i(r.error)})}function _u(){P.ready&&(clearTimeout(ru),ru=setTimeout(async()=>{try{await k_("autosave",JSON.stringify(await pu()))}catch{}},1500))}async function xu(){if(P.busy)return;let n=++P.vseq;await Lt.call("reset",{version:n});for(let e of[...oe.bodies.keys()])oe.removeBody(e);P.doc={name:"Sans titre",unit:P.doc.unit||"mm",bodies:{},order:[],sketches:[],seq:1,bodyCount:0,sketchCount:0},P.version=n,P.hist=[],P.hi=-1,P.plane=null,P.meas.clear(),ml(),F.commit("Nouveau projet"),oe.target.set(0,0,0),oe.dist=220,oe.setView("iso"),F.setTool("rect")}async function yu(n){n&&await xu();let e={o:[0,0,0],x:[1,0,0],n:[0,0,1]},t=(h,u,d,f)=>({kind:"path",segs:[{t:"l",a:[h,u],b:[h+d,u]},{t:"l",a:[h+d,u],b:[h+d,u+f]},{t:"l",a:[h+d,u+f],b:[h,u+f]},{t:"l",a:[h,u+f],b:[h,u]}]});P.doc.name="Exemple \u2014 support coud\xE9",P.doc.sample=!0,me("#docName").value=P.doc.name;let i=F.sketchForPlane({...e});i.name="Esquisse de base";let s=[{t:"rect",p:[-40,-25],w:80,h:50},{t:"circle",c:[-25,-10],r:4},{t:"circle",c:[25,-10],r:4}];for(let h of s)h.id=P.doc.seq++,i.ents.push(h);F.recompute(i.id);let r=F.newId("b"),a=F.regionsOf(i.id).filter(h=>h.holes.length===2);await F.run("Extrusion de la semelle",{op:"extrude",source:{kind:"regions",plane:e,regions:a.map(h=>({outer:h.outer,holes:h.holes}))},distance:8,mode:"new",newId:r},{names:{[r]:"Support"},colors:{[r]:"#d9e2ec"}});let o={o:[0,25,0],x:[1,0,0],n:[0,-1,0]};await F.run("Extrusion de l\u2019aile",{op:"extrude",source:{kind:"regions",plane:{o:[0,25,0],x:[1,0,0],n:[0,-1,0]},regions:[{outer:{kind:"path",segs:[{t:"l",a:[-40,8],b:[40,8]},{t:"l",a:[40,8],b:[40,34]},{t:"a",a:[40,34],m:[0,58],b:[-40,34]},{t:"l",a:[-40,34],b:[-40,8]}]},holes:[{kind:"circle",c:[0,34],r:9}]}]},distance:10,mode:"add",targets:[r]});let c=oe.bodies.get(r);if(c){let h=[],u=c.data.lines;for(let d of c.data.eg){if(d[1]!==2)continue;let f=d[0]*3,_=Math.abs(u[f+5]-u[f+2]),v=u[f],m=u[f+1];_>7.9&&_<8.1&&Math.abs(Math.abs(v)-40)<.001&&m<-24.9&&h.push(d[2])}h.length&&await F.run("Cong\xE9 R6",{op:"fillet",body:r,edges:h,radius:6})}let l=F.newId("b");await F.run("Cylindre",{op:"primitive",kind:"cylinder",p:{o:[0,75,34],r:8.5,h:30},newId:l},{names:{[l]:"Axe \xD817"},colors:{[l]:"#8fd3ff"}}),await F.run("D\xE9placer Axe \xD817",{op:"transform",ids:[l],t:{rotate:{angle:90,axis:[1,0,0],origin:[0,75,34]},translate:[0,-40,0]},copy:!1}),P.hist=P.hist.slice(-1),P.hi=0,P.hist[0].label="Exemple : support coud\xE9",F.renderSketches(),xo(),F.setTool("select"),oe.fit(),oe.dist*=1.15,oe.request()}if(window.visualViewport){let n=()=>{let e=Math.max(0,window.innerHeight-visualViewport.height-visualViewport.offsetTop);me("#dock").style.bottom=12+(e>80?e:0)+"px"};visualViewport.addEventListener("resize",n),visualViewport.addEventListener("scroll",n)}P_();F.setTool("select");F.commit("Nouveau projet");oe.fit();Lt.onProgress=n=>{let e=Math.min(100,n.loaded/n.total*100);me("#lbar").style.width=e.toFixed(1)+"%",me("#ltext").textContent=F.num(n.loaded/1048576,1)+" / "+F.num(n.total/1048576,1)+" Mo"};Lt.onCompiling=()=>{me("#lbar").style.width="100%",me("#ltext").textContent="Compilation du moteur\u2026"};Lt.onFatal=n=>{me("#ltext").textContent="Erreur : "+n};(async()=>{try{await Lt.call("boot",{wasmUrl:new URL("replicad_single.wasm",au).href}),await Lt.call("reset",{version:0}),P.ready=!0,me("#ltext").textContent="Pr\xE9paration du mod\xE8le\u2026";let n=!1;try{let e=await z_("autosave");if(e){let t=JSON.parse(e);t&&t.doc&&(Object.keys(t.doc.bodies).length||t.doc.sketches.length)&&(await mu(t,"Reprise du dernier projet"),n=!0,F.toast("Dernier projet repris"))}}catch(e){console.warn(e)}n||await yu(!1),me("#loader").remove()}catch(n){me("#ltext").textContent="Le noyau CAO n\u2019a pas pu d\xE9marrer : "+n.message}})();if(go)window.claude.use("downloads").then(n=>{P.downloads=n}).catch(()=>{});else if("serviceWorker"in navigator&&location.protocol==="https:")try{navigator.serviceWorker.register("sw.js").catch(()=>{})}catch{}export{fl as PALETTE};
