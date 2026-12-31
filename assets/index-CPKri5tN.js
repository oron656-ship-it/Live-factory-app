(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var nr=1e3,hi=1001,wc=1002,Tc=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,ee=1030,k=1031,te=1033,ne=33776,A=33777,j=33778,re=33779,ie=35840,ae=35841,M=35842,oe=35843,se=36196,ce=37492,le=37496,ue=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2300,lt=2301,ut=2302,dt=2303,N=2400,ft=2401,pt=2402,mt=3200,ht=`srgb`,P=`srgb-linear`,gt=`linear`,F=`srgb`,_t=7680,vt=35044,yt=2e3;function bt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var xt={};function St(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function I(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function L(...e){e=Ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wt(...e){let t=e.join(` `);t in xt||(xt[t]=!0,I(...e))}var Tt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Et=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},en=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tn=Math.PI/180,nn=180/Math.PI;function rn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(en[e&255]+en[e>>8&255]+en[e>>16&255]+en[e>>24&255]+`-`+en[t&255]+en[t>>8&255]+`-`+en[t>>16&15|64]+en[t>>24&255]+`-`+en[n&63|128]+en[n>>8&255]+`-`+en[n>>16&255]+en[n>>24&255]+en[r&255]+en[r>>8&255]+en[r>>16&255]+en[r>>24&255]).toLowerCase()}function R(e,t,n){return Math.max(t,Math.min(n,e))}function an(e,t,n){return(1-n)*e+n*t}function on(e){return 2**Math.floor(Math.log2(e))}function sn(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var z=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},cn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:I(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(R(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(un.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(un.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ln.copy(this).projectOnVector(e),this.sub(ln)}reflect(e){return this.sub(ln.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(R(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ln=new B,un=new cn,V=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(dn.makeScale(e,t)),this}rotate(e){return wt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(dn.makeRotation(-e)),this}translate(e,t){return wt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(dn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},dn=new V,fn=new V().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pn=new V().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),mn=function(){let e={enabled:!0,workingColorSpace:P,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=hn(e.r),e.g=hn(e.g),e.b=hn(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=gn(e.r),e.g=gn(e.g),e.b=gn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[P]:{primaries:t,whitePoint:r,transfer:gt,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:t,whitePoint:r,transfer:F,toXYZ:fn,fromXYZ:pn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}}),e}();function hn(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function gn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var _n,vn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_n===void 0&&(_n=bt(`canvas`)),_n.width=e.width,_n.height=e.height;let t=_n.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=_n}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=bt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=hn(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(hn(t[e]/255)*255):t[e]=hn(t[e]);return{data:t,width:e.width,height:e.height}}return I(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},yn=0,bn=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=rn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(xn(r[t].image)):e.push(xn(r[t]))}else e=xn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function xn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?vn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(I(`Texture: Unable to serialize Texture.`),{})}var Sn=0,Cn=new B,wn=class e extends Et{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=hi,i=hi,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sn++}),this.uuid=rn(),this.name=``,this.source=new bn(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new z(0,0),this.repeat=new z(1,1),this.center=new z(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new V,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cn).x}get height(){return this.source.getSize(Cn).y}get depth(){return this.source.getSize(Cn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){I(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nr:e.x-=Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case wc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case nr:e.y-=Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case wc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null,wn.DEFAULT_MAPPING=300,wn.DEFAULT_ANISOTROPY=1;var Tn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=R(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=R(this.x,e.x,t.x),this.y=R(this.y,e.y,t.y),this.z=R(this.z,e.z,t.z),this.w=R(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=R(this.x,e,t),this.y=R(this.y,e,t),this.z=R(this.z,e,t),this.w=R(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(R(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},En=class extends Et{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tn(0,0,e,t),this.scissorTest=!1,this.viewport=new Tn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new wn({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new bn(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},er=class extends En{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tc,this.minFilter=Tc,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends wn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Tc,this.minFilter=Tc,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rr=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ir.setFromMatrixColumn(e,0).length(),i=1/ir.setFromMatrixColumn(e,1).length(),a=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(or,e,sr)}lookAt(e,t,n){let r=this.elements;return ur.subVectors(e,t),ur.lengthSq()===0&&(ur.z=1),ur.normalize(),cr.crossVectors(n,ur),cr.lengthSq()===0&&(Math.abs(n.z)===1?ur.x+=1e-4:ur.z+=1e-4,ur.normalize(),cr.crossVectors(n,ur)),cr.normalize(),lr.crossVectors(ur,cr),r[0]=cr.x,r[4]=lr.x,r[8]=ur.x,r[1]=cr.y,r[5]=lr.y,r[9]=ur.y,r[2]=cr.z,r[6]=lr.z,r[10]=ur.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],A=r[3],j=r[7],re=r[11],ie=r[15];return i[0]=a*x+o*T+s*ee+c*A,i[4]=a*S+o*E+s*k+c*j,i[8]=a*C+o*D+s*te+c*re,i[12]=a*w+o*O+s*ne+c*ie,i[1]=l*x+u*T+d*ee+f*A,i[5]=l*S+u*E+d*k+f*j,i[9]=l*C+u*D+d*te+f*re,i[13]=l*w+u*O+d*ne+f*ie,i[2]=p*x+m*T+h*ee+g*A,i[6]=p*S+m*E+h*k+g*j,i[10]=p*C+m*D+h*te+g*re,i[14]=p*w+m*O+h*ne+g*ie,i[3]=_*x+v*T+y*ee+b*A,i[7]=_*S+v*E+y*k+b*j,i[11]=_*C+v*D+y*te+b*re,i[15]=_*w+v*O+y*ne+b*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ir.set(r[0],r[1],r[2]).length(),o=ir.set(r[4],r[5],r[6]).length(),s=ir.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ar.copy(this);let c=1/a,l=1/o,u=1/s;return ar.elements[0]*=c,ar.elements[1]*=c,ar.elements[2]*=c,ar.elements[4]*=l,ar.elements[5]*=l,ar.elements[6]*=l,ar.elements[8]*=u,ar.elements[9]*=u,ar.elements[10]*=u,t.setFromRotationMatrix(ar),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=yt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ir=new B,ar=new rr,or=new B(0,0,0),sr=new B(1,1,1),cr=new B,lr=new B,ur=new B,dr=new rr,fr=new cn,pr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(R(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-R(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(R(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-R(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(R(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-R(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:I(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fr.setFromEuler(this),this.setFromQuaternion(fr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};pr.DEFAULT_ORDER=`XYZ`;var mr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},hr=0,gr=new B,_r=new cn,vr=new rr,yr=new B,br=new B,xr=new B,Sr=new cn,Cr=new B(1,0,0),wr=new B(0,1,0),Tr=new B(0,0,1),Er={type:`added`},ei={type:`removed`},ti={type:`childadded`,child:null},ni={type:`childremoved`,child:null},ri=!0,ii=!0,ai=class e extends Et{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=rn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new B,n=new pr,r=new cn,i=new B(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rr},normalMatrix:{value:new V}}),this.matrix=new rr,this.matrixWorld=new rr,this.matrixAutoUpdate=ri,this.matrixWorldAutoUpdate=ii,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(Cr,e)}rotateY(e){return this.rotateOnAxis(wr,e)}rotateZ(e){return this.rotateOnAxis(Tr,e)}translateOnAxis(e,t){return gr.copy(e).applyQuaternion(this.quaternion),this.position.add(gr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cr,e)}translateY(e){return this.translateOnAxis(wr,e)}translateZ(e){return this.translateOnAxis(Tr,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?yr.copy(e):yr.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(br,yr,this.up):vr.lookAt(yr,br,this.up),this.quaternion.setFromRotationMatrix(vr),r&&(vr.extractRotation(r.matrixWorld),_r.setFromRotationMatrix(vr),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?L(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Er),ti.child=e,this.dispatchEvent(ti),ti.child=null):L(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ei),ni.child=e,this.dispatchEvent(ni),ni.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Er),ti.child=e,this.dispatchEvent(ti),ti.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,xr),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Sr,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ri}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ri=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ii}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ii=e}};ai.DEFAULT_UP=new B(0,1,0);var oi=class extends ai{constructor(){super(),this.isGroup=!0,this.type=`Group`}},si={type:`move`},ci=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(si)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},li={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ui={h:0,s:0,l:0},di={h:0,s:0,l:0};function fi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var pi=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mn.workingColorSpace){return this.r=e,this.g=t,this.b=n,mn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mn.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=R(t,0,1),n=R(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=fi(i,r,e+1/3),this.g=fi(i,r,e),this.b=fi(i,r,e-1/3)}return mn.colorSpaceToWorking(this,r),this}setStyle(e,t=ht){function n(t){t!==void 0&&parseFloat(t)<1&&I(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:I(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);I(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){let n=li[e.toLowerCase()];return n===void 0?I(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hn(e.r),this.g=hn(e.g),this.b=hn(e.b),this}copyLinearToSRGB(e){return this.r=gn(e.r),this.g=gn(e.g),this.b=gn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return mn.workingToColorSpace(mi.copy(this),e),Math.round(R(mi.r*255,0,255))*65536+Math.round(R(mi.g*255,0,255))*256+Math.round(R(mi.b*255,0,255))}getHexString(e=ht){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mn.workingColorSpace){mn.workingToColorSpace(mi.copy(this),t);let n=mi.r,r=mi.g,i=mi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=mn.workingColorSpace){return mn.workingToColorSpace(mi.copy(this),t),e.r=mi.r,e.g=mi.g,e.b=mi.b,e}getStyle(e=ht){mn.workingToColorSpace(mi.copy(this),e);let t=mi.r,n=mi.g,r=mi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(di),ui.s===0&&(ui.h=di.h),di.s===0&&(di.h=ui.h);let n=an(ui.h,di.h,t),r=an(ui.s,di.s,t),i=an(ui.l,di.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mi=new pi;pi.NAMES=li;var t=class extends ai{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pr,this.environmentIntensity=1,this.environmentRotation=new pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},gi=new B,_i=new B,vi=new B,yi=new B,bi=new B,xi=new B,Si=new B,Ci=new B,wi=new B,Ti=new B,Ei=new Tn,ea=new Tn,ta=new Tn,na=class e{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),gi.subVectors(e,t),r.cross(gi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){gi.subVectors(r,t),_i.subVectors(n,t),vi.subVectors(e,t);let a=gi.dot(gi),o=gi.dot(_i),s=gi.dot(vi),c=_i.dot(_i),l=_i.dot(vi),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,yi)!==null&&yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,yi)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,yi.x),s.addScaledVector(a,yi.y),s.addScaledVector(o,yi.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Ei.setScalar(0),ea.setScalar(0),ta.setScalar(0),Ei.fromBufferAttribute(e,t),ea.fromBufferAttribute(e,n),ta.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ei,i.x),a.addScaledVector(ea,i.y),a.addScaledVector(ta,i.z),a}static isFrontFacing(e,t,n,r){return gi.subVectors(n,t),_i.subVectors(e,t),gi.cross(_i).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return gi.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),gi.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;bi.subVectors(r,n),xi.subVectors(i,n),Ci.subVectors(e,n);let s=bi.dot(Ci),c=xi.dot(Ci);if(s<=0&&c<=0)return t.copy(n);wi.subVectors(e,r);let l=bi.dot(wi),u=xi.dot(wi);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(bi,a);Ti.subVectors(e,i);let f=bi.dot(Ti),p=xi.dot(Ti);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(xi,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Si.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Si,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(bi,a).addScaledVector(xi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ra=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(aa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(aa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=aa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,aa):aa.fromBufferAttribute(r,t),aa.applyMatrix4(e.matrixWorld),this.expandByPoint(aa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),oa.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),oa.copy(e.boundingBox)),oa.applyMatrix4(e.matrixWorld),this.union(oa)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,aa),aa.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(pa),ma.subVectors(this.max,pa),sa.subVectors(e.a,pa),ca.subVectors(e.b,pa),la.subVectors(e.c,pa),!va(_a,sa,ca,la,ma)))return!1;ua.subVectors(ca,sa),da.subVectors(la,ca),fa.subVectors(sa,la);let t=[0,-ua.z,ua.y,0,-da.z,da.y,0,-fa.z,fa.y,ua.z,0,-ua.x,da.z,0,-da.x,fa.z,0,-fa.x,-ua.y,ua.x,0,-da.y,da.x,0,-fa.y,fa.x,0];return va(t,sa,ca,la,ma)?(ha.crossVectors(ua,da),t=[ha.x,ha.y,ha.z],va(t,sa,ca,la,ma)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,aa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(aa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ia[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ia[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ia[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ia[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ia[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ia[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ia[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ia[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ia)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ia=[new B,new B,new B,new B,new B,new B,new B,new B],aa=new B,oa=new ra,sa=new B,ca=new B,la=new B,ua=new B,da=new B,fa=new B,pa=new B,ma=new B,ha=new B,ga=new B,_a=[1,0,0,0,1,0,0,0,1];function va(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ga.fromArray(e,a);let o=i.x*Math.abs(ga.x)+i.y*Math.abs(ga.y)+i.z*Math.abs(ga.z),s=t.dot(ga),c=n.dot(ga),l=r.dot(ga);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var ya=new B,ba=new z,xa=0,Sa=class extends Et{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xa++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=vt,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:sn(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ba.fromBufferAttribute(this,t),ba.applyMatrix3(e),this.setXY(t,ba.x,ba.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix3(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyMatrix4(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.applyNormalMatrix(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ya.fromBufferAttribute(this,t),ya.transformDirection(e),this.setXYZ(t,ya.x,ya.y,ya.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=sn(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},Ca=class extends Sa{constructor(e,t,n){super(new Uint16Array(e),t,n)}},wa=class extends Sa{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ta=class extends Sa{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ea=new ra,eo=new B,to=new B,no=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Ea.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(eo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(to)),this.expandByPoint(eo.copy(e.center).sub(to)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ro=0,io=new rr,ao=new ai,oo=new B,so=new ra,co=new ra,lo=new B,uo=new B,fo=new B,po=class e extends Et{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ro++}),this.uuid=rn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?wa:Ca)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new V().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return io.makeRotationFromQuaternion(e),this.applyMatrix4(io),this}rotateX(e){return io.makeRotationX(e),this.applyMatrix4(io),this}rotateY(e){return io.makeRotationY(e),this.applyMatrix4(io),this}rotateZ(e){return io.makeRotationZ(e),this.applyMatrix4(io),this}translate(e,t,n){return io.makeTranslation(e,t,n),this.applyMatrix4(io),this}scale(e,t,n){return io.makeScale(e,t,n),this.applyMatrix4(io),this}lookAt(e){return ao.lookAt(e),ao.updateMatrix(),this.applyMatrix4(ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Ta(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&I(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ra);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];so.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,so.min),fo.addVectors(this.boundingBox.max,so.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(so.min),this.boundingBox.expandByPoint(so.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&L(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new no);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)L(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new B,1/0);else if(e){let n=this.boundingSphere.center;if(so.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];co.setFromBufferAttribute(n),this.morphTargetsRelative?(uo.addVectors(so.min,co.min),fo.addVectors(so.max,co.max),so.expandByPoint(uo),so.expandByPoint(fo)):(so.expandByPoint(co.min),so.expandByPoint(co.max))}so.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)lo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(lo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)lo.fromBufferAttribute(a,t),o&&(oo.fromBufferAttribute(e,t),lo.add(oo)),r=Math.max(r,n.distanceToSquared(lo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&L(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){L(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Sa(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new B,s[e]=new B;let l=new B,u=new B,d=new B,f=new z,p=new z,m=new z,h=new B,g=new B;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new B,b=new B,x=new B,S=new B;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Sa(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new B,i=new B,a=new B,o=new B,s=new B,c=new B,l=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)lo.fromBufferAttribute(e,t),lo.normalize(),e.setXYZ(t,lo.x,lo.y,lo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Sa(a,r,i)}if(this.index===null)return I(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},mo=new B,ho=new B,go=new V,_o=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=mo.subVectors(n,t).cross(ho.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(mo),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||go.getNormalMatrix(e),r=this.coplanarPoint(mo).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vo=0,yo=class extends Et{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vo++}),this.uuid=rn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pi(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_t,this.stencilZFail=_t,this.stencilZPass=_t,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){I(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?I(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new pi().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _o().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new z().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new z().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bo=new B,xo=new B,So=new B,Co=new B,wo=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bo)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bo.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bo.copy(this.origin).addScaledVector(this.direction,t),bo.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xo.copy(e).add(t).multiplyScalar(.5),So.copy(t).sub(e).normalize(),Co.copy(this.origin).sub(xo);let i=e.distanceTo(t)*.5,a=-this.direction.dot(So),o=Co.dot(this.direction),s=-Co.dot(So),c=Co.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xo).addScaledVector(So,d),f}intersectSphere(e,t){if(e.radius<0)return null;bo.subVectors(e.center,this.origin);let n=bo.dot(this.direction),r=bo.dot(bo)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bo)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,A;if(y>=b&&y>=x?(w=s,D=u,k=p,A=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,A=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,A=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let j=S/w,re=C/w,ie=1/w,ae=T-j*D,M=E-re*D,oe=O-j*k,se=ee-re*k,ce=te-j*A,le=ne-re*A,ue=ce*se-le*oe,de=ae*le-M*ce,fe=oe*M-se*ae;if(r){if(ue<0||de<0||fe<0)return null}else if((ue<0||de<0||fe<0)&&(ue>0||de>0||fe>0))return null;let pe=ue+de+fe;if(pe===0)return null;let me=ie*(ue*D+de*k+fe*A);return(pe>0?me<0:me>0)?null:this.at(me/pe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},To=class extends yo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new pi(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Eo=new rr,es=new wo,ts=new no,ns=new B,rs=new B,is=new B,as=new B,os=new B,ss=new B,cs=new B,ls=new z,us=new z,ds=new z,fs=new Tn,ps=new Tn,ms=new B,hs=new B,H=class extends ai{constructor(e=new po,t=new To){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ps.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(fs.fromBufferAttribute(a[e],t),o?ps.addScaledVector(fs,r):ps.addScaledVector(fs.sub(n),r))}n.add(ps)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(i),es.copy(e.ray).recast(e.near),ts.containsPoint(es.origin)===!1&&(es.intersectSphere(ts,ns)===null||es.origin.distanceToSquared(ns)>(e.far-e.near)**2)||(Eo.copy(i).invert(),es.copy(e.ray).applyMatrix4(Eo),(n.boundingBox===null||es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=gs(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=gs(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=gs(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=gs(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function gs(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,rs),e.getVertexAttribute(`position`,c,is),e.getVertexAttribute(`position`,l,as);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hs.copy(s),hs.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hs);return c<n.near||c>n.far?null:{distance:c,point:hs.clone(),object:e}}(e,t,n,r,rs,is,as,ms);if(u){let t=new B;na.getBarycoord(ms,rs,is,as,t),i&&(e.getVertexAttribute(`uv`,s,ls),e.getVertexAttribute(`uv`,c,us),e.getVertexAttribute(`uv`,l,ds),u.uv=new z().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z)),a&&(e.getVertexAttribute(`uv1`,s,ls),e.getVertexAttribute(`uv1`,c,us),e.getVertexAttribute(`uv1`,l,ds),u.uv1=new z().addScaledVector(ls,t.x).addScaledVector(us,t.y).addScaledVector(ds,t.z)),o&&(e.getVertexAttribute(`normal`,s,os),e.getVertexAttribute(`normal`,c,ss),e.getVertexAttribute(`normal`,l,cs),u.normal=new B().addScaledVector(os,t.x).addScaledVector(ss,t.y).addScaledVector(cs,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new B,materialIndex:0};na.getNormal(rs,is,as,n.normal),u.face=n,u.barycoord=t}return u}var _s=class extends wn{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Tc,l=Tc,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vs=new no,ys=new z(.5,.5),bs=new B,xs=class{constructor(e=new _o,t=new _o,n=new _o,r=new _o,i=new _o,a=new _o){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){return vs.center.set(0,0,0),vs.radius=.7071067811865476+ys.distanceTo(e.center),vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(bs.x=r.normal.x>0?e.max.x:e.min.x,bs.y=r.normal.y>0?e.max.y:e.min.y,bs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(bs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ss=new rr,Cs=class e{constructor(){this.coordinateSystem=yt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Ss.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new xs),n[e].setFromProjectionMatrix(Ss,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xs),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ws=class extends yo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new pi(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ts=new B,Es=new B,ec=new rr,tc=new wo,nc=new no,rc=new B,ic=new B,ac=class extends ai{constructor(e=new po,t=new ws){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Ts.fromBufferAttribute(t,e-1),Es.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Ts.distanceTo(Es);e.setAttribute(`lineDistance`,new Ta(n,1))}else I(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(r),nc.radius+=i,e.ray.intersectsSphere(nc)===!1)return;ec.copy(r).invert(),tc.copy(e.ray).applyMatrix4(ec);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=oc(this,e,tc,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=oc(this,e,tc,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=oc(this,e,tc,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=oc(this,e,tc,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function oc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Ts.fromBufferAttribute(s,i),Es.fromBufferAttribute(s,a),n.distanceSqToSegment(Ts,Es,rc,ic)>r)return;rc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(rc);if(!(c<t.near||c>t.far))return{distance:c,point:ic.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var sc=new B,cc=new B,lc=class extends ac{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)sc.fromBufferAttribute(t,e),cc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+sc.distanceTo(cc);e.setAttribute(`lineDistance`,new Ta(n,1))}else I(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},uc=class extends wn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dc=class extends wn{constructor(e,t,n=m,r,i,a,o=Tc,s=Tc,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new bn(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fc=class extends dc{constructor(e,t=m,n=301,r,i,a=Tc,o=Tc,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pc=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mc=class e extends po{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ta(c,3)),this.setAttribute(`normal`,new Ta(l,3)),this.setAttribute(`uv`,new Ta(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new B;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},hc=class e extends po{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new B,_=new B,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Ta(u,3)),this.setAttribute(`normal`,new Ta(d,3)),this.setAttribute(`uv`,new Ta(f,2));function _(n){let i=p,a=new z,m=new B,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gc=class e extends hc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_c=new B,vc=new B,yc=new B,bc=new na,xc=class extends po{constructor(e=null,t=1){if(super(),this.type=`EdgesGeometry`,this.parameters={geometry:e,thresholdAngle:t},e!==null){let n=Math.cos(tn*t),r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=[0,0,0],s=[`a`,`b`,`c`],c=[,,,],l=new Map,u=[];for(let e=0;e<a;e+=3){r?(o[0]=r.getX(e),o[1]=r.getX(e+1),o[2]=r.getX(e+2)):(o[0]=e,o[1]=e+1,o[2]=e+2);let{a:t,b:a,c:d}=bc;if(t.fromBufferAttribute(i,o[0]),a.fromBufferAttribute(i,o[1]),d.fromBufferAttribute(i,o[2]),bc.getNormal(yc),c[0]=`${Math.round(t.x*1e4)},${Math.round(t.y*1e4)},${Math.round(t.z*1e4)}`,c[1]=`${Math.round(a.x*1e4)},${Math.round(a.y*1e4)},${Math.round(a.z*1e4)}`,c[2]=`${Math.round(d.x*1e4)},${Math.round(d.y*1e4)},${Math.round(d.z*1e4)}`,c[0]!==c[1]&&c[1]!==c[2]&&c[2]!==c[0])for(let e=0;e<3;e++){let t=(e+1)%3,r=c[e],i=c[t],a=bc[s[e]],d=bc[s[t]],f=`${r}_${i}`,p=`${i}_${r}`,m=l.get(p);m?(yc.dot(m.normal)<=n&&(u.push(a.x,a.y,a.z),u.push(d.x,d.y,d.z)),l.set(p,null)):l.has(f)||l.set(f,{index0:o[e],index1:o[t],normal:yc.clone()})}}for(let e of l.values())if(e){let{index0:t,index1:n}=e;_c.fromBufferAttribute(i,t),vc.fromBufferAttribute(i,n),u.push(_c.x,_c.y,_c.z),u.push(vc.x,vc.y,vc.z)}this.setAttribute(`position`,new Ta(u,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Sc=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){I(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new z:new B);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],i=[],a=[],o=new B,s=new rr;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new B)}i[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(R(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(R(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cc=class extends Sc{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new z){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends Cc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ec=new B,el=new B,tl=new r,nl=new r,rl=new r,il=class extends Sc{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(el.subVectors(n[0],n[1]).add(n[0]),s=el);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Ec.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Ec),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),tl.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),nl.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),rl.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(tl.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),nl.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),rl.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(tl.calc(o),nl.calc(o),rl.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new B().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function al(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ol(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function sl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var cl=class extends Sc{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(sl(e,n.x,r.x,i.x,a.x),sl(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Sc{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(sl(e,n.x,r.x,i.x,a.x),sl(e,n.y,r.y,i.y,a.y),sl(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ul=class extends Sc{constructor(e=new z,t=new z){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dl=class extends Sc{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new B){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fl=class extends Sc{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(ol(e,n.x,r.x,i.x),ol(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Sc{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=this.v0,r=this.v1,i=this.v2;return t.set(ol(e,n.x,r.x,i.x),ol(e,n.y,r.y,i.y),ol(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Sc{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new z){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(al(a,o.x,s.x,c.x,l.x),al(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this}},hl=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:il,CubicBezierCurve:cl,CubicBezierCurve3:ll,EllipseCurve:Cc,LineCurve:ul,LineCurve3:dl,QuadraticBezierCurve:fl,QuadraticBezierCurve3:pl,SplineCurve:ml}),gl=class extends Sc{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new hl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new hl[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},_l=class extends gl{constructor(e){super(),this.type=`Path`,this.currentPoint=new z,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ul(this.currentPoint.clone(),new z(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new fl(this.currentPoint.clone(),new z(e,t),new z(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new cl(this.currentPoint.clone(),new z(e,t),new z(n,r),new z(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ml([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Cc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vl=class extends _l{constructor(e){super(e),this.uuid=rn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new _l().fromJSON(n))}return this}};function yl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=bl(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=bl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(iu(o))}i.sort(eu);for(let e=0;e<i.length;e++)n=tu(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Sl(a,o,n,s,c,l,0),o}function bl(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=hu(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=hu(i/r|0,e[i],e[i+1],a);return a&&lu(a,a.next)&&(gu(a),a=a.next),a}function xl(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(lu(n,n.next)||cu(n.prev,n,n.next)===0)){if(gu(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Sl(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=ru(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?wl(e,r,i,a):Cl(e))t.push(c.i,e.i,l.i),gu(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=Tl(xl(e),t),Sl(e,t,n,r,i,a,2)):o===2&&El(e,t,n,r,i,a):Sl(xl(e),t,n,r,i,a,1);break}}}function Cl(e){let t=e.prev,n=e.next;if(cu(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&ou(r,o,i,s,a,c,p.x,p.y)&&cu(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wl(e,t,n,r){let i=e.prev,a=e.next;if(cu(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=ru(f,p,t,n,r),_=ru(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ou(o,l,s,u,c,d,v.x,v.y)&&cu(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ou(o,l,s,u,c,d,y.x,y.y)&&cu(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&ou(o,l,s,u,c,d,v.x,v.y)&&cu(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&ou(o,l,s,u,c,d,y.x,y.y)&&cu(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!lu(r,i)&&uu(r,n,n.next,i)&&pu(r,i)&&pu(i,r)&&(t.push(r.i,n.i,i.i),gu(n),gu(n.next),n=e=i),n=n.next}while(n!==e);return xl(n)}function El(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&su(o,e)){let s=mu(o,e);o=xl(o,o.next),s=xl(s,s.next),Sl(o,t,n,r,i,a,0),Sl(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function eu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function tu(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(lu(e,n))return n;do{if(lu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&au(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);pu(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&nu(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=mu(n,e);return xl(r,r.next),xl(n,n.next)}function nu(e,t){return cu(e.prev,e,t.prev)<0&&cu(t.next,e,e.next)<0}function ru(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function iu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function au(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function ou(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&au(e,t,n,r,i,a,o,s)}function su(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&uu(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(pu(e,t)&&pu(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(cu(e.prev,e,t.prev)||cu(e,t.prev,t))||lu(e,t)&&cu(e.prev,e,e.next)>0&&cu(t.prev,t,t.next)>0)}function cu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function lu(e,t){return e.x===t.x&&e.y===t.y}function uu(e,t,n,r){let i=fu(cu(e,t,n)),a=fu(cu(e,t,r)),o=fu(cu(n,r,e)),s=fu(cu(n,r,t));return!!(i!==a&&o!==s||i===0&&du(e,n,t)||a===0&&du(e,r,t)||o===0&&du(n,e,r)||s===0&&du(n,t,r))}function du(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function fu(e){return e>0?1:e<0?-1:0}function pu(e,t){return cu(e.prev,e,e.next)<0?cu(e,t,e.next)>=0&&cu(e,e.prev,t)>=0:cu(e,t,e.prev)<0||cu(e,e.next,t)<0}function mu(e,t){let n=_u(e.i,e.x,e.y),r=_u(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function hu(e,t,n,r){let i=_u(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function gu(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function _u(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var vu=class{static triangulate(e,t,n=2){return yl(e,t,n)}},yu=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];bu(e),xu(n,e);let a=e.length;t.forEach(bu);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,xu(n,t[e]);let o=vu.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function bu(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function xu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Su=class e extends po{constructor(e=new vl([new z(.5,.5),new z(-.5,.5),new z(-.5,-.5),new z(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Ta(r,3)),this.setAttribute(`uv`,new Ta(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Cu:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new B,b=new B,x=new B}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;yu.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];yu.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||L(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let ee=C.length;function k(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new z(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new z(r/a,i/a)}let te=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),te[e]=k(D[e],D[n],D[r]);let ne=[],A,j=te.concat();for(let e=0,t=E;e<t;e++){let t=w[e];A=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),A[e]=k(t[e],t[r],t[i]);ne.push(A),j=j.concat(A)}let re;if(p===0)re=yu.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],te[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];A=ne[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],A[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}re=yu.triangulateShape(e,t)}let ie=re.length,ae=d+f;for(let e=0;e<ee;e++){let t=l?O(C[e],j[e],ae):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<ee;t++){let n=l?O(C[t],j[t],ae):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],te[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];A=ne[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],A[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=ee*e;for(let e=0;e<ie;e++){let n=re[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ie;e++){let t=re[e];se(t[2],t[1],t[0])}for(let e=0;e<ie;e++){let t=re[e];se(t[0]+ee*s,t[1]+ee*s,t[2]+ee*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;M(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];M(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function M(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=ee*e,a=ee*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ue(o[0]),ue(o[1]),ue(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ue(s[0]),ue(s[1]),ue(s[3]),ue(s[1]),ue(s[2]),ue(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ue(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new hl[i.type]().fromJSON(i)),new e(r,t.options)}},Cu={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new z(a,o),new z(s,c),new z(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new z(o,1-c),new z(l,1-d),new z(f,1-m),new z(h,1-_)]:[new z(s,1-c),new z(u,1-d),new z(p,1-m),new z(g,1-_)]}},wu=class e extends po{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ta(p,3)),this.setAttribute(`normal`,new Ta(m,3)),this.setAttribute(`uv`,new Ta(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Tu=class e extends po{constructor(e=new vl([new z(0,.5),new z(-.5,-.5),new z(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new Ta(r,3)),this.setAttribute(`normal`,new Ta(i,3)),this.setAttribute(`uv`,new Ta(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;yu.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];yu.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=yu.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},Eu=class e extends po{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new B,d=new B,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Ta(p,3)),this.setAttribute(`normal`,new Ta(m,3)),this.setAttribute(`uv`,new Ta(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ed(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nd(i))i.isRenderTargetTexture?(I(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function td(e){let t={};for(let n=0;n<e.length;n++){let r=ed(e[n]);for(let e in r)t[e]=r[e]}return t}function nd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:mn.workingColorSpace}var id={clone:ed,merge:td},ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sd=class extends yo{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ad,this.fragmentShader=od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ed(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new pi().setHex(r.value);break;case`v2`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new B().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Tn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new V().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new rr().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cd=class extends sd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ld=class extends yo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new pi(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pi(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new z(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ud=class extends yo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dd=class extends yo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},fd=class extends ws{constructor(e){super(),this.isLineDashedMaterial=!0,this.type=`LineDashedMaterial`,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function pd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function md(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gd=class extends hd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:N,endingEnd:N}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ft:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ft:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_d=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vd=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yd=class extends hd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sd(n,t,g,y,r);i[p]=bd(x,o,_,b,m)}return i}};function bd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xd(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xd(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pd(t,this.TimeBufferType),this.values=pd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pd(e.times,Array),values:pd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),md(e.settings)&&(n.settings={inTangents:pd(e.settings.inTangents,Array),outTangents:pd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _d(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ct:t=this.InterpolantFactoryMethodDiscrete;break;case lt:t=this.InterpolantFactoryMethodLinear;break;case ut:t=this.InterpolantFactoryMethodSmooth;break;case dt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return I(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ct;case this.InterpolantFactoryMethodLinear:return lt;case this.InterpolantFactoryMethodSmooth:return ut;case this.InterpolantFactoryMethodBezier:return dt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;md(this.settings)&&(wd(this.settings.inTangents,e),wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;md(this.settings)&&(Td(this.settings.inTangents,e),Td(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(L(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(L(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){L(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){L(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){L(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ut,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,md(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Td(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cd.prototype.ValueTypeName=``,Cd.prototype.TimeBufferType=Float32Array,Cd.prototype.ValueBufferType=Float32Array,Cd.prototype.DefaultInterpolation=lt;var Ed=class extends Cd{constructor(e,t,n){super(e,t,n)}};Ed.prototype.ValueTypeName=`bool`,Ed.prototype.ValueBufferType=Array,Ed.prototype.DefaultInterpolation=ct,Ed.prototype.InterpolantFactoryMethodLinear=void 0,Ed.prototype.InterpolantFactoryMethodSmooth=void 0;var ef=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}};ef.prototype.ValueTypeName=`color`;var tf=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}};tf.prototype.ValueTypeName=`number`;var nf=class extends hd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)cn.slerpFlat(i,0,a,c-o,a,c,s);return i}},rf=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nf(this.times,this.values,this.getValueSize(),e)}};rf.prototype.ValueTypeName=`quaternion`,rf.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends Cd{constructor(e,t,n){super(e,t,n)}};af.prototype.ValueTypeName=`string`,af.prototype.ValueBufferType=Array,af.prototype.DefaultInterpolation=ct,af.prototype.InterpolantFactoryMethodLinear=void 0,af.prototype.InterpolantFactoryMethodSmooth=void 0;var of=class extends Cd{constructor(e,t,n,r){super(e,t,n,r)}};of.prototype.ValueTypeName=`vector`;var sf=class extends ai{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new pi(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},cf=class extends sf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pi(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lf=new rr,uf=new B,df=new B,ff=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new z(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new rr,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xs,this._frameExtents=new z(1,1),this._viewportCount=1,this._viewports=[new Tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;uf.setFromMatrixPosition(e.matrixWorld),t.position.copy(uf),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){lf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(lf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pf=new B,mf=new cn,hf=new B,gf=class extends ai{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new rr,this.projectionMatrix=new rr,this.projectionMatrixInverse=new rr,this.coordinateSystem=yt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pf,mf,hf),hf.x===1&&hf.y===1&&hf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,hf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pf,mf,hf),hf.x===1&&hf.y===1&&hf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pf,mf,hf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_f=new B,vf=new z,yf=new z,bf=class extends gf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nn*2*Math.atan(Math.tan(tn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_f.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_f.x,_f.y).multiplyScalar(-e/_f.z),_f.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_f.x,_f.y).multiplyScalar(-e/_f.z)}getViewSize(e,t){return this.getViewBounds(e,vf,yf),t.subVectors(yf,vf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},xf=class extends gf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sf=class extends ff{constructor(){super(new xf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Cf=class extends sf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ai.DEFAULT_UP),this.updateMatrix(),this.target=new ai,this.shadow=new Sf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wf=-90,Tf=1,Ef=class extends ai{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bf(wf,Tf,e,t);r.layers=this.layers,this.add(r);let i=new bf(wf,Tf,e,t);i.layers=this.layers,this.add(i);let a=new bf(wf,Tf,e,t);a.layers=this.layers,this.add(a);let o=new bf(wf,Tf,e,t);o.layers=this.layers,this.add(o);let s=new bf(wf,Tf,e,t);s.layers=this.layers,this.add(s);let c=new bf(wf,Tf,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ep=class extends bf{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},tp=RegExp(`[\\[\\]\\.:\\/]`,`g`),np=`[^\\[\\]\\.:\\/]`,rp=`((?:WC+[\\/:])*)`.replace(`WC`,np),ip=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,np),ap=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,np),op=RegExp(`^`+rp+`([^\\[\\]:\\/]+)?`+ip+ap+`$`),sp=[`material`,`materials`,`bones`,`map`],cp=[`__proto__`,`constructor`,`prototype`],lp=class{constructor(e,t,n){let r=n||up.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},up=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(tp,``)}static parseTrackName(e){let t=op.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);sp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){I(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(cp.includes(r)||cp.includes(n.objectIndex)||cp.includes(i)||cp.includes(a)){L(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){L(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){L(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){L(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){L(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){L(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){L(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){L(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){L(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){L(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};up.Composite=lp,up.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},up.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},up.prototype.GetterByBindingType=[up.prototype._getValue_direct,up.prototype._getValue_array,up.prototype._getValue_arrayElement,up.prototype._getValue_toArray],up.prototype.SetterByBindingTypeAndVersioning=[[up.prototype._setValue_direct,up.prototype._setValue_direct_setNeedsUpdate,up.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[up.prototype._setValue_array,up.prototype._setValue_array_setNeedsUpdate,up.prototype._setValue_array_setMatrixWorldNeedsUpdate],[up.prototype._setValue_arrayElement,up.prototype._setValue_arrayElement_setNeedsUpdate,up.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[up.prototype._setValue_fromArray,up.prototype._setValue_fromArray_setNeedsUpdate,up.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dp=new rr,fp=class{constructor(e,t,n=0,r=1/0){this.ray=new wo(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):L(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return dp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(dp),this}intersectObject(e,t=!0,n=[]){return mp(e,this,n,t),n.sort(pp),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)mp(e[r],this,n,t);return n.sort(pp),n}};function pp(e,t){return e.distance-t.distance}function mp(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)mp(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var hp=new B,gp,_p,vp=class extends ai{constructor(e=new B(0,0,1),t=new B(0,0,0),n=1,r=0xffff00,i=n*.2,a=i*.2){super(),this.type=`ArrowHelper`,gp===void 0&&((gp=new po).setAttribute(`position`,new Ta([0,0,0,0,1,0],3)),(_p=new gc(.5,1,5,1)).translate(0,-.5,0)),this.position.copy(t),this.line=new ac(gp,new ws({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new H(_p,new To({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,i,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{hp.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(hp,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function yp(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case ee:case k:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case te:return e*t*4/i.components*i.byteLength;case ne:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case re:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case oe:return Math.max(e,16)*Math.max(t,8)/4;case ie:case M:return Math.max(e,8)*Math.max(t,8)/2;case se:case ce:case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?I(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function bp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function xp(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Sp={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Cp=class extends er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mc(5,5,5),i=new sd({name:`CubemapFromEquirect`,uniforms:ed(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Ef(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},wp=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ef(1,10,null),this._boxMesh=new H(new mc(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=em(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tp(e,t,n){return new Cp(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:P,depthBuffer:n})}function Ep(e,t,n){return new sd({name:e,uniforms:t,vertexShader:Sp.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function em(e){return Ep(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function tm(e){return Ep(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var nm=256,rm=256,im=512,am=class{constructor(e){this._cubeMapGenerator=new wp(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(on(6/i),16),nm),s=Math.min(2*a,rm),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Tp(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ep(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(on(n),rm),im);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tp(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},U={common:{diffuse:{value:new pi(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new V}},envmap:{envMap:{value:null},envMapRotation:{value:new V},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new V}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new V}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new V},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new V},normalScale:{value:new z(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new V},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new V}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new V}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new V}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pi(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pi(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0},uvTransform:{value:new V}},sprite:{diffuse:{value:new pi(0xffffff)},opacity:{value:1},center:{value:new z(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new V},alphaMap:{value:null},alphaMapTransform:{value:new V},alphaTest:{value:0}}},om={basic:{uniforms:td([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:Sp.meshbasic_vert,fragmentShader:Sp.meshbasic_frag},lambert:{uniforms:td([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new pi(0)},envMapIntensity:{value:1}}]),vertexShader:Sp.meshlambert_vert,fragmentShader:Sp.meshlambert_frag},phong:{uniforms:td([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new pi(0)},specular:{value:new pi(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Sp.meshphong_vert,fragmentShader:Sp.meshphong_frag},standard:{uniforms:td([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new pi(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Sp.meshphysical_vert,fragmentShader:Sp.meshphysical_frag},toon:{uniforms:td([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new pi(0)}}]),vertexShader:Sp.meshtoon_vert,fragmentShader:Sp.meshtoon_frag},matcap:{uniforms:td([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:Sp.meshmatcap_vert,fragmentShader:Sp.meshmatcap_frag},points:{uniforms:td([U.points,U.fog]),vertexShader:Sp.points_vert,fragmentShader:Sp.points_frag},dashed:{uniforms:td([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Sp.linedashed_vert,fragmentShader:Sp.linedashed_frag},depth:{uniforms:td([U.common,U.displacementmap]),vertexShader:Sp.depth_vert,fragmentShader:Sp.depth_frag},normal:{uniforms:td([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:Sp.meshnormal_vert,fragmentShader:Sp.meshnormal_frag},sprite:{uniforms:td([U.sprite,U.fog]),vertexShader:Sp.sprite_vert,fragmentShader:Sp.sprite_frag},background:{uniforms:{uvTransform:{value:new V},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Sp.background_vert,fragmentShader:Sp.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new V}},vertexShader:Sp.backgroundCube_vert,fragmentShader:Sp.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Sp.cube_vert,fragmentShader:Sp.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Sp.equirect_vert,fragmentShader:Sp.equirect_frag},distance:{uniforms:td([U.common,U.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Sp.distance_vert,fragmentShader:Sp.distance_frag},shadow:{uniforms:td([U.lights,U.fog,{color:{value:new pi(0)},opacity:{value:1}}]),vertexShader:Sp.shadow_vert,fragmentShader:Sp.shadow_frag}};om.physical={uniforms:td([om.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new V},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new V},clearcoatNormalScale:{value:new z(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new V},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new V},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new V},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new V},sheen:{value:0},sheenColor:{value:new pi(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new V},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new V},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new V},transmissionSamplerSize:{value:new z},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new V},attenuationDistance:{value:0},attenuationColor:{value:new pi(0)},specularColor:{value:new pi(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new V},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new V},anisotropyVector:{value:new z},anisotropyMap:{value:null},anisotropyMapTransform:{value:new V}}]),vertexShader:Sp.meshphysical_vert,fragmentShader:Sp.meshphysical_frag};var sm={r:0,b:0,g:0},cm=new rr,lm=new V;lm.set(-1,0,0,0,1,0,0,0,1);function um(e,t,n,r,i,a){let o=new pi(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new am(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(sm,rd(e)),n.buffers.color.setClear(sm.r,sm.g,sm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new mc(1,1,1),new sd({name:`BackgroundCubeMaterial`,uniforms:ed(om.backgroundCube.uniforms),vertexShader:om.backgroundCube.vertexShader,fragmentShader:om.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(lm),l.material.toneMapped=mn.getTransfer(i.colorSpace)!==F,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new wu(2,2),new sd({name:`BackgroundMaterial`,uniforms:ed(om.background.uniforms),vertexShader:om.background.vertexShader,fragmentShader:om.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=mn.getTransfer(i.colorSpace)!==F,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function dm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function fm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function pm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(I(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&I(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function mm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _o,s=new V,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hm=256,gm=3,_m=20,vm=256,ym=16,bm=3,xm=new B,Sm=new pi,Cm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new wp(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=xm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Sm));let h=new Ef(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hm,on(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?hm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tp(e,!1,!1),n=Math.log2(e)-gm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tp(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ep(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vm}u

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
	`),this._integrationMaterial=Ep(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ym}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ym);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-bm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(vm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ep(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_m}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function wm(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new Cm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new Cm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Cp(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function Tm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Em(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?wa:Ca)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function eh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function th(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:L(`WebGLInfo: Unknown draw mode:`,r)}}}}function nh(e,t,n){let r=new WeakMap,i=new Tn;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new tr(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new z(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function rh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ih={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ah(e,t,n,r,i,a){let o=new er(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new po;u.setAttribute(`position`,new Ta([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Ta([0,2,0,0,2,0],2));let d=new cd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new xf(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new er(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new er(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new dc(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},mn.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ih[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var oh=new wn,sh=new dc(1,1),ch=new fc(1),lh=new tr,uh=new e,dh=new uc,fh=[],ph=[],mh=new Float32Array(16),hh=new Float32Array(9),gh=new Float32Array(4);function _h(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=fh[i];if(a===void 0&&(a=new Float32Array(i),fh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function vh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function yh(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function bh(e,t){let n=ph[t];n===void 0&&(n=new Int32Array(t),ph[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function xh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Sh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vh(n,t))return;e.uniform2fv(this.addr,t),yh(n,t)}}function Ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(vh(n,t))return;e.uniform3fv(this.addr,t),yh(n,t)}}function wh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vh(n,t))return;e.uniform4fv(this.addr,t),yh(n,t)}}function Th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),yh(n,t)}else{if(vh(n,r))return;gh.set(r),e.uniformMatrix2fv(this.addr,!1,gh),yh(n,r)}}function Eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),yh(n,t)}else{if(vh(n,r))return;hh.set(r),e.uniformMatrix3fv(this.addr,!1,hh),yh(n,r)}}function eg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(vh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),yh(n,t)}else{if(vh(n,r))return;mh.set(r),e.uniformMatrix4fv(this.addr,!1,mh),yh(n,r)}}function tg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ng(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vh(n,t))return;e.uniform2iv(this.addr,t),yh(n,t)}}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vh(n,t))return;e.uniform3iv(this.addr,t),yh(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vh(n,t))return;e.uniform4iv(this.addr,t),yh(n,t)}}function ag(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function og(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(vh(n,t))return;e.uniform2uiv(this.addr,t),yh(n,t)}}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(vh(n,t))return;e.uniform3uiv(this.addr,t),yh(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(vh(n,t))return;e.uniform4uiv(this.addr,t),yh(n,t)}}function lg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ug(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?lg(sh):oh,n.setTexture2D(t||a,i)}function dg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||uh,i)}function fg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?lg(ch):dh,n.setTextureCube(t||a,i)}function pg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||lh,i)}function mg(e,t){e.uniform1fv(this.addr,t)}function hg(e,t){let n=_h(t,this.size,2);e.uniform2fv(this.addr,n)}function gg(e,t){let n=_h(t,this.size,3);e.uniform3fv(this.addr,n)}function _g(e,t){let n=_h(t,this.size,4);e.uniform4fv(this.addr,n)}function vg(e,t){let n=_h(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function yg(e,t){let n=_h(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function bg(e,t){let n=_h(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function xg(e,t){e.uniform1iv(this.addr,t)}function Sg(e,t){e.uniform2iv(this.addr,t)}function Cg(e,t){e.uniform3iv(this.addr,t)}function wg(e,t){e.uniform4iv(this.addr,t)}function Tg(e,t){e.uniform1uiv(this.addr,t)}function Eg(e,t){e.uniform2uiv(this.addr,t)}function e_(e,t){e.uniform3uiv(this.addr,t)}function t_(e,t){e.uniform4uiv(this.addr,t)}function n_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i),o;vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?lg(sh):oh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function r_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i);vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||uh,a[e])}function i_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i),o;vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?lg(ch):dh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function a_(e,t,n){let r=this.cache,i=t.length,a=bh(n,i);vh(r,a)||(e.uniform1iv(this.addr,a),yh(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||lh,a[e])}var o_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return xh;case 35664:return Sh;case 35665:return Ch;case 35666:return wh;case 35674:return Th;case 35675:return Eh;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return rg;case 35669:case 35673:return ig;case 5125:return ag;case 36294:return og;case 36295:return sg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}(t.type)}},s_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return mg;case 35664:return hg;case 35665:return gg;case 35666:return _g;case 35674:return vg;case 35675:return yg;case 35676:return bg;case 5124:case 35670:return xg;case 35667:case 35671:return Sg;case 35668:case 35672:return Cg;case 35669:case 35673:return wg;case 5125:return Tg;case 36294:return Eg;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return a_}}(t.type)}},c_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},l_=/(\w+)(\])?(\[|\.)?/g;function u_(e,t){e.seq.push(t),e.map[t.id]=t}function d_(e,t,n){let r=e.name,i=r.length;for(l_.lastIndex=0;;){let a=l_.exec(r),o=l_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){u_(n,l===void 0?new o_(s,e,t):new s_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new c_(s),u_(n,e)),n=e}}}var f_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);d_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function p_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var m_=37297,h_=0,g_=new V;function __(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var v_={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},y_=new B;function b_(e){return e!==``}function x_(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function S_(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C_=/^[ \t]*#include +<([\w\d./]+)>/gm;function w_(e){return e.replace(C_,T_)}function T_(e,t){let n=Sp[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return w_(n)}var E_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e1(e){return e.replace(E_,t1)}function t1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function n1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var r1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},i1={302:`ENVMAP_MODE_REFRACTION`},a1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function o1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return r1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:i1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:a1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(b_).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b_).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(b_).join(`
`)).length>0&&(g+=`
`)):(h=[n1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(b_).join(`
`),g=[n1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Sp.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=v_[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Sp.colorspace_pars_fragment,function(e,t){let n=function(e){mn._getMatrix(g_,mn.workingColorSpace,e);let t=`mat3( ${g_.elements.map(e=>e.toFixed(4))} )`;switch(mn.getTransfer(e)){case gt:return[t,`LinearTransferOETF`];case F:return[t,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(mn.getLuminanceCoefficients(y_),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${y_.x.toFixed(4)}, ${y_.y.toFixed(4)}, ${y_.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(b_).join(`
`)),o=w_(o),o=x_(o,n),o=S_(o,n),s=w_(s),s=x_(s,n),s=S_(s,n),o=e1(o),s=e1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=p_(i,i.VERTEX_SHADER,v),x=p_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=__(i,b,`vertex`),n=__(i,x,`fragment`);L(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new f_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,m_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var s1=0,c1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new l1(e),t.set(e,n)),n}},l1=class{constructor(e){this.id=s1++,this.code=e,this.usedTimes=0}};function u1(e,t,n,r,i,a){let o=new mr,s=new c1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&I(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=om[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),A=m.isInstancedMesh===!0,j=m.isBatchedMesh===!0,re=!!i.map,ie=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,de=!!i.emissiveMap,fe=!!i.metalnessMap,pe=!!i.roughnessMap,me=i.anisotropy>0,he=i.clearcoat>0,ge=i.diffuseRoughness>0,_e=i.dispersion>0,ve=i.retroreflectivity>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=me&&!!i.anisotropyMap,Ce=he&&!!i.clearcoatMap,we=he&&!!i.clearcoatNormalMap,Te=he&&!!i.clearcoatRoughnessMap,Ee=ge&&!!i.diffuseRoughnessMap,et=ye&&!!i.iridescenceMap,tt=ye&&!!i.iridescenceThicknessMap,nt=be&&!!i.sheenColorMap,rt=be&&!!i.sheenRoughnessMap,it=!!i.specularMap,at=!!i.specularColorMap,ot=!!i.specularIntensityMap,st=xe&&!!i.transmissionMap,ct=xe&&!!i.thicknessMap,lt=!!i.gradientMap,ut=!!i.alphaMap,dt=i.alphaTest>0,N=!!i.alphaHash,ft=!!i.extensions,pt=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(pt=e.toneMapping);let mt=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ht={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:j,batchingColor:j&&m._colorsTexture!==null,instancing:A,instancingColor:A&&m.instanceColor!==null,instancingMorph:A&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:mn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:re,matcap:ie,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?mt.length-1:null,envMapSize:M?mt[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:fe,roughnessMap:pe,anisotropy:me,anisotropyMap:Se,clearcoat:he,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,diffuseRoughness:ge,diffuseRoughnessMap:Ee,dispersion:_e,retroreflection:ve,iridescence:ye,iridescenceMap:et,iridescenceThicknessMap:tt,sheen:be,sheenColorMap:nt,sheenRoughnessMap:rt,specularMap:it,specularColorMap:at,specularIntensityMap:ot,transmission:xe,transmissionMap:st,thicknessMap:ct,gradientMap:lt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ut,alphaTest:dt,alphaHash:N,combine:i.combine,mapUv:re&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:de&&p(i.emissiveMap.channel),metalnessMapUv:fe&&p(i.metalnessMap.channel),roughnessMapUv:pe&&p(i.roughnessMap.channel),anisotropyMapUv:Se&&p(i.anisotropyMap.channel),clearcoatMapUv:Ce&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ee&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:et&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:nt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:rt&&p(i.sheenRoughnessMap.channel),specularMapUv:it&&p(i.specularMap.channel),specularColorMapUv:at&&p(i.specularColorMap.channel),specularIntensityMapUv:ot&&p(i.specularIntensityMap.channel),transmissionMapUv:st&&p(i.transmissionMap.channel),thicknessMapUv:ct&&p(i.thicknessMap.channel),alphaMapUv:ut&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||me),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(re||ut),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:pt,decodeVideoTexture:re&&i.map.isVideoTexture===!0&&mn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&i.emissiveMap.isVideoTexture===!0&&mn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ft&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ft&&i.extensions.multiDraw===!0||j)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ht.vertexUv1s=c.has(1),ht.vertexUv2s=c.has(2),ht.vertexUv3s=c.has(3),c.clear(),ht},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=om[t];n=id.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new o1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function d1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function f1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function p1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function m1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||f1),r.length>1&&r.sort(t||p1),i.length>1&&i.sort(t||p1)}}}function h1(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new m1,e.set(t,[i])):n>=r.length?(i=new m1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function g1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new B,color:new pi};break;case`SpotLight`:n={position:new B,direction:new B,color:new pi,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new B,color:new pi,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new B,skyColor:new pi,groundColor:new pi};break;case`RectAreaLight`:n={color:new pi,position:new B,halfWidth:new B,halfHeight:new B}}return e[t.id]=n,n}}}var _1=0;function v1(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function y1(e){let t=new g1,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new z,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,a=new rr,o=new rr;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(v1);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=_1++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function b1(e){let t=new y1(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function x1(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new b1(e),t.set(n,[a])):r>=i.length?(a=new b1(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var S1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C1=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,w1=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],T1=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],E1=new rr,e0=new B,t0=new B;function n0(e,t,n){let r=new xs,i=new z,a=new z,s=new Tn,c=new ud,l=new dd,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new sd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new z},radius:{value:4}},vertexShader:S1,fragmentShader:C1}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new po;v.setAttribute(`position`,new Sa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new H(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){I(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new er(i.x,i.y,{format:ee,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new dc(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Tc,f.map.depthTexture.magFilter=Tc}else u.isPointLight?(f.map=new Cp(i.x),f.map.depthTexture=new fc(i.x,m)):(f.map=new er(i.x,i.y),f.map.depthTexture=new dc(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=Tc,f.map.depthTexture.magFilter=Tc);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),e0.setFromMatrixPosition(u.matrixWorld),e.position.copy(e0),t0.copy(e.position),t0.add(w1[t]),e.up.copy(T1[t]),e.lookAt(t0),e.updateMatrixWorld(),n.makeTranslation(-e0.x,-e0.y,-e0.z),E1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(E1,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new er(i.x,i.y,{format:ee,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function r0(e,t){let n=new function(){let t=!1,n=new Tn,r=null,i=new Tn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Tt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let A=null,j={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Tn().fromArray(re),M=new Tn().fromArray(ie);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),pe(!1),me(1),ce(e.CULL_FACE),fe(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:L(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:L(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:L(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:L(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function pe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function me(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function he(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:fe,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),pe(o),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),he(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:pe,setCullFace:me,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:he,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),A!==t&&(e.activeTexture(t),A=t)},bindTexture:function(t,n,r){r===void 0&&(r=A===null?e.TEXTURE0+ee-1:A);let i=j[r];i===void 0&&(i={type:void 0,texture:void 0},j[r]=i),(i.type!==t||i.texture!==n)&&(A!==r&&(e.activeTexture(r),A=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=j[A];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){L(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){L(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},A=null,j={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new pi(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function i0(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new z,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):bt(`canvas`)}function C(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gt:mn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function k(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ne(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function A(e){re(e.target)}function j(e){ie(e.target)}function re(e){e.removeEventListener(`dispose`,A),ne(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ae(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ie(t){t.removeEventListener(`dispose`,j),ne(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&re(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function ae(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let M=0;function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=fe(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Se(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=k(i,h),D;if(de(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=ee(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ce={[nr]:e.REPEAT,[hi]:e.CLAMP_TO_EDGE,[wc]:e.MIRRORED_REPEAT},le={[Tc]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ue={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function de(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Tc,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:Tc),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ue[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function fe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),te(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=fe(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=mn.getPrimaries(mn.workingColorSpace),r=i.colorSpace===``?null:mn.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=Se(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);de(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=k(i,r);if(i.isDepthTexture)m=ee(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=pe(n.start,r.width,4),c=pe(t.start,r.width,4);n.start<=i+1&&a===c&&pe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=yp(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=yp(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Ce(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=Ce(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function he(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,be(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ge(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);xe(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,be(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _e(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?se(i.depthTexture,0):oe(i.depthTexture,0);let l=s.__webglTexture,u=be(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)xe(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ve(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)_e(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?_e(i.__webglFramebuffer[0],t,0):_e(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ge(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ge(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ye=[];function be(e){return Math.min(l.maxSamples,e.samples)}function xe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Se(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(mn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):L(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=M;return e>=l.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=se,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&he(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ve(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,j),te(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&xe(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=be(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ge(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),de(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)he(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),de(l,o),he(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),de(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)he(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else he(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ve(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(xe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(ye.length=0,ye.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ye.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ye))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=he,this.useMultisampledRTT=xe,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ie(t):re(t))}y.clear(),g.clear()}}function a0(e,t){return{convert:function(n,r=``){let i,a=mn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var o0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s0=`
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

}`,c0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sd({vertexShader:o0,fragmentShader:s0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new wu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},l0=class extends Et{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new c0,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new z,ee=null,k=null,te=new bf;te.viewport=new Tn;let ne=new bf;ne.viewport=new Tn;let A=[te,ne],j=new ep,re=null,ie=null;function ae(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}re=null,ie=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ci,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),b.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new er(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new dc(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new er(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),j.near=ne.near=te.near=t,j.far=ne.far=te.far=n,(re!==j.near||ie!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),re=j.near,ie=j.far),j.layers.mask=e.layers.mask|6,te.layers.mask=j.layers.mask&-5,ne.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;se(j,i);for(let e=0;e<a.length;e++)se(a[e],i);j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(j)},this.getCameraTexture=function(e){return v[e]};let ce=null,le=new bp;le.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=A[n];o===void 0&&(o=new bf,o.layers.enable(n),o.viewport=new Tn,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pc,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},u0=new rr,d0=new V;d0.set(-1,0,0,0,1,0,0,0,1);function f0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(u0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(d0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function p0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var m0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),h0=null,g0=class{constructor(e={}){let{canvas:t=function(){let e=bt(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([te,k,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ne={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,j=null,re=[],ie=[],ae=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,oe=!1,se=null,ce=null,le=null,ue=null;this._outputColorSpace=ht;let de=0,fe=0,pe=null,me=-1,he=null,ge=new Tn,_e=new Tn,ve=null,ye=new pi(0),be=0,xe=t.width,Se=t.height,Ce=1,we=null,Te=null,Ee=new Tn(0,0,xe,Se),et=new Tn(0,0,xe,Se),tt=!1,nt=new xs,rt=new Cs,it=!1,at=!1,ot=new rr,st=new B,ct=new Tn,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ut=!1;function dt(){return pe===null?Ce:1}let N=n;function ft(e,n){return t.getContext(e,n)}let pt,mt,P,gt,F,_t,vt,xt,Ct,wt,Tt,Et,en,tn,nn,rn,R,an,on,sn,z,cn,ln;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,dn,!1),t.addEventListener(`webglcontextrestored`,fn,!1),t.addEventListener(`webglcontextcreationerror`,pn,!1),N===null){let t=`webgl2`;if((N=ft(t,e))===null)throw ft(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}un()}catch(e){throw t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),L(`WebGLRenderer: `+e.message),e}function un(){pt=new Tm(N),pt.init(),z=new a0(N,pt),mt=new pm(N,pt,e,z),P=new r0(N,pt),mt.reversedDepthBuffer&&b&&P.buffers.depth.setReversed(!0),ce=N.createFramebuffer(),le=N.createFramebuffer(),ue=N.createFramebuffer(),gt=new th(N),F=new d1,_t=new i0(N,pt,P,F,mt,z,gt),vt=new wm(M),xt=new xp(N),cn=new dm(N,xt),Ct=new Em(N,xt,gt,cn),wt=new rh(N,Ct,xt,cn,gt),an=new nh(N,mt,_t),nn=new mm(F),Tt=new u1(M,vt,pt,mt,cn,nn),Et=new f0(M,F),en=new h1,tn=new x1(pt),R=new um(M,vt,P,wt,S,u),rn=new n0(M,wt,mt),ln=new p0(N,gt,mt,P),on=new fm(N,pt,gt),sn=new eh(N,pt,gt),gt.programs=Tt.programs,M.capabilities=mt,M.extensions=pt,M.properties=F,M.renderLists=en,M.shadowMap=rn,M.state=P,M.info=gt}C!==1009&&(ae=new ah(C,t.width,t.height,s,r,i));let V=new l0(M,N);function dn(e){e.preventDefault(),St(`WebGLRenderer: Context Lost.`),oe=!0}function fn(){St(`WebGLRenderer: Context Restored.`),oe=!1;let e=gt.autoReset,t=rn.enabled,n=rn.autoUpdate,r=rn.needsUpdate,i=rn.type;un(),gt.autoReset=e,rn.enabled=t,rn.autoUpdate=n,rn.needsUpdate=r,rn.type=i}function pn(e){L(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function hn(e){let t=e.target;t.removeEventListener(`dispose`,hn),function(e){(function(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Tt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Tt.releaseShaderCache(e)})(e),F.remove(e)}(t)}function gn(e,t,n,r){se!==null&&e.isNodeMaterial&&se.setObject(r,e),it===!0&&nn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nr(e,t,r),e.side=0,e.needsUpdate=!0,nr(e,t,r),e.side=2):nr(e,t,r)}this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=pt.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(e){e!==void 0&&e!==Ce&&(Ce=e,this.setSize(xe,Se,!1))},this.getSize=function(e){return e.set(xe,Se)},this.setSize=function(e,n,r=!0){V.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(xe=e,Se=n,t.width=Math.floor(e*Ce),t.height=Math.floor(n*Ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(xe*Ce,Se*Ce).floor()},this.setDrawingBufferSize=function(e,n,r){xe=e,Se=n,Ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ae!==null&&ae.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)L(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ae.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ge)},this.getViewport=function(e){return e.copy(Ee)},this.setViewport=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),P.viewport(ge.copy(Ee).multiplyScalar(dt()).round())},this.getScissor=function(e){return e.copy(et)},this.setScissor=function(e,t,n,r){e.isVector4?et.set(e.x,e.y,e.z,e.w):et.set(e,t,n,r),P.scissor(_e.copy(et).multiplyScalar(dt()).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(e){P.setScissorTest(tt=e)},this.setOpaqueSort=function(e){we=e},this.setTransparentSort=function(e){Te=e},this.getClearColor=function(e){return e.copy(R.getClearColor())},this.setClearColor=function(){R.setClearColor(...arguments)},this.getClearAlpha=function(){return R.getClearAlpha()},this.setClearAlpha=function(){R.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(pe!==null){let t=pe.texture.format;e=w.has(t)}if(e){let e=pe.texture.type,t=T.has(e),n=R.getClearColor(),r=R.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,N.clearBufferuiv(N.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,N.clearBufferiv(N.COLOR,0,D))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),se=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,dn,!1),t.removeEventListener(`webglcontextrestored`,fn,!1),t.removeEventListener(`webglcontextcreationerror`,pn,!1),ae!==null&&ae.dispose(),R.dispose(),en.dispose(),tn.dispose(),_t.dispose(),F.dispose(),vt.dispose(),wt.dispose(),Ct.dispose(),cn.dispose(),ln.dispose(),Tt.dispose(),V.dispose(),V.removeEventListener(`sessionstart`,vn),V.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=lt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=lt),_t.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=pe===null?M.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:mn.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=vt.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_=M.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=F.get(r),x=j.state.lights;if(it===!0&&(at===!0||e!==he)){let t=e===he&&r.id===me;nn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==nn.numPlanes||b.numIntersection!==nn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===tr(j.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=F.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nr(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):nr(r,t,i),se&&r.isNodeMaterial&&se.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),k=b.uniforms;if(P.useProgram(w.program)&&(D=E=T=!0),r.id!==me&&(me=r.id,E=!0),T||he!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(N,`projectionMatrix`,e.projectionMatrix),O.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(N,st.setFromMatrixPosition(e.matrixWorld)),mt.logarithmicDepthBuffer&&O.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),he!==e&&(he=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(N,`sunShadowMap`,x.state.sunShadowMap,_t),x.state.directionalShadowMap.length>0&&O.setValue(N,`directionalShadowMap`,x.state.directionalShadowMap,_t),x.state.spotShadowMap.length>0&&O.setValue(N,`spotShadowMap`,x.state.spotShadowMap,_t),x.state.pointShadowMap.length>0&&O.setValue(N,`pointShadowMap`,x.state.pointShadowMap,_t)),i.isSkinnedMesh){O.setOptional(N,i,`bindMatrix`),O.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(N,`boneTexture`,e.boneTexture,_t))}i.isBatchedMesh&&(O.setOptional(N,i,`batchingTexture`),O.setValue(N,`batchingTexture`,i._matricesTexture,_t),O.setOptional(N,i,`batchingIdTexture`),O.setValue(N,`batchingIdTexture`,i._indirectTexture,_t),O.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(N,`batchingColorTexture`,i._colorsTexture,_t));let te=n.morphAttributes;if((te.position!==void 0||te.normal!==void 0||te.color!==void 0)&&an.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(N,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=(h0===null&&(h0=new _s(m0,16,16,ee,g),h0.name=`DFG_LUT`,h0.minFilter=o,h0.magFilter=o,h0.wrapS=hi,h0.wrapT=hi,h0.generateMipmaps=!1,h0.needsUpdate=!0),h0)),E){if(O.setValue(N,`toneMappingExposure`,M.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(k,D),a&&r.fog===!0&&Et.refreshFogUniforms(k,a),Et.refreshMaterialUniforms(k,r,Ce,Se,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ne,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution,k.probesIntensity.value=e.intensity}f_.upload(N,ir(b),k,_t)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(f_.upload(N,ir(b),k,_t),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(N,`center`,i.center),O.setValue(N,`modelViewMatrix`,i.modelViewMatrix),O.setValue(N,`normalMatrix`,i.normalMatrix),O.setValue(N,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ln.update(n,w),ln.bind(n,w)}}return w}(e,t,n,r,i);P.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=Ct.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;cn.setup(i,r,c,n,l);let _,v=on;if(l!==null&&(_=xt.get(l),(v=sn).setIndex(_)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*dt()),v.setMode(N.LINES)):v.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*dt()),i.isLineSegments?v.setMode(N.LINES):i.isLineLoop?v.setMode(N.LINE_LOOP):v.setMode(N.LINE_STRIP)}else i.isPoints?v.setMode(N.POINTS):i.isSprite&&v.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(pt.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?xt.get(l).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),se!==null&&se.renderStart(e,t,n),j=tn.get(n),j.init(t),ie.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),se!==null&&se.updateLights(j.state.lightsArray),at=this.localClippingEnabled,(it=nn.init(this.clippingPlanes,at))===!0&&nn.setGlobalState(this.clippingPlanes,t),se!==null&&rn.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gn(o,n,t,e),r.add(o)}else gn(i,n,t,e),r.add(i)}}),j=ie.pop(),se!==null&&se.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=F.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}pt.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new bp;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ct.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ot);let i=wt.update(e),a=e.material;a.visible&&A.push(e,i,a,n,ct.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?rt:nt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=wt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ct.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ct.copy(e.boundingSphere.center)),ct.applyMatrix4(e.matrixWorld).applyMatrix4(ot)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,ct.z,s,t)}}else a.visible&&A.push(e,i,a,n,ct.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),it===!0&&nn.setGlobalState(M.clippingPlanes,n),r&&P.viewport(ge.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=pt.has(`EXT_color_buffer_half_float`)||pt.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new er(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,mt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||ge;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),u=M.getActiveCubeFace(),d=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(ye),(be=M.getClearAlpha())<1&&M.setClearColor(0xffffff,.5),M.clear(),ut&&R.render(n);let f=M.toneMapping;M.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),it===!0&&nn.setGlobalState(M.clippingPlanes,r),wn(e,n,r),_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a),pt.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,En(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(_t.updateMultisampleRenderTarget(a),_t.updateRenderTargetMipmap(a))}M.setRenderTarget(s,u,d),M.setClearColor(ye,be),p!==void 0&&(r.viewport=p),M.toneMapping=f}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&En(o,t,n,s,l,c)}}function En(e,t,n,r,i,a){se!==null&&i.isNodeMaterial&&se.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function tr(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nr(e,t,n){t.isScene!==!0&&(t=lt);let r=F.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=Tt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=Tt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=vt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,hn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ar(e,s),d}else s.uniforms=Tt.getUniforms(e),se!==null&&e.isNodeMaterial&&se.build(e,n,s),e.onBeforeCompile(s,M),d=Tt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=nn.uniform),ar(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tr(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ir(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=f_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ar(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function or(e){let t=F.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=mt.textureFormatReadable(e.format),t.__typeReadable=mt.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,V.setAnimationLoop(e),e===null?bn.stop():bn.start()},V.addEventListener(`sessionstart`,vn),V.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){L(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(oe===!0)return;se!==null&&se.renderStart(e,t);let n=V.enabled===!0&&V.isPresenting===!0,r=ae!==null&&(pe===null||n)&&ae.begin(M,pe);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(ae===null||ae.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(t),t=V.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,pe),j=tn.get(e,ie.length),j.init(t),j.state.textureUnits=_t.getTextureUnits(),ie.push(j),ot.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?rt.setFromArrayCamera(t):nt.setFromProjectionMatrix(ot,yt,t.reversedDepth),at=this.localClippingEnabled,it=nn.init(this.clippingPlanes,at),A=en.get(e,re.length),A.init(),re.push(A),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,M.sortObjects)}xn(e,t,0,M.sortObjects),A.finish(),se!==null&&se.updateLights(j.state.lightsArray),M.sortObjects===!0&&A.sort(we,Te),(ut=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1)&&R.addToRenderList(A,e),this.info.autoReset===!0&&this.info.reset(),it===!0&&nn.beginShadows();let i=j.state.shadowsArray;if(rn.render(i,e,t),it===!0&&nn.endShadows(),(r&&ae.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);ut&&R.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(A,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),ut&&R.render(e),Sn(A,e,t)}pe!==null&&fe===0&&(_t.updateMultisampleRenderTarget(pe),_t.updateRenderTargetMipmap(pe)),r&&ae.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),cn.resetDefaultState(),me=-1,he=null,ie.pop(),ie.length>0?(j=ie[ie.length-1],_t.setTextureUnits(j.state.textureUnits),it===!0&&nn.setGlobalState(M.clippingPlanes,j.state.camera)):j=null,re.pop(),A=re.length>0?re[re.length-1]:null,se!==null&&se.renderEnd()},this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return fe},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){pe=e,de=t,fe=n;let r=null,i=!1,a=!1;if(e){let o=F.get(e);if(o.__useDefaultFramebuffer!==void 0){P.bindFramebuffer(N.FRAMEBUFFER,o.__webglFramebuffer),ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest,P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),me=-1;return}if(o.__webglFramebuffer===void 0)_t.setupRenderTarget(e);else if(o.__hasExternalTextures)_t.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);_t.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&_t.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ge.copy(e.viewport),_e.copy(e.scissor),ve=e.scissorTest}else ge.copy(Ee).multiplyScalar(Ce).round(),_e.copy(et).multiplyScalar(Ce).round(),ve=tt;if(n!==0&&(r=ce),P.bindFramebuffer(N.FRAMEBUFFER,r)&&P.drawBuffers(e,r),P.viewport(ge),P.scissor(_e),P.setScissorTest(ve),i){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=F.get(e.textures[r]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}me=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let u=or(o);if(u.__formatReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){L(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&N.readPixels(t,n,r,i,z.convert(c),z.convert(l),a)}finally{P.bindFramebuffer(N.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=P.getBoundFramebuffer(N.READ_FRAMEBUFFER);P.bindFramebuffer(N.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s);let f=or(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),N.readPixels(t,n,r,i,z.convert(u),z.convert(d),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),P.bindFramebuffer(N.READ_FRAMEBUFFER,o);let m=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(N,m,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,p),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(p),N.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;_t.setTexture2D(e,0),P.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=z.convert(t.format),_=z.convert(t.type),v;t.isData3DTexture?(_t.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(_t.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(_t.setTexture2D(t,0),v=N.TEXTURE_2D),P.activeTexture(N.TEXTURE0),P.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),P.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),P.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=P.getParameter(N.UNPACK_ROW_LENGTH),b=P.getParameter(N.UNPACK_IMAGE_HEIGHT),x=P.getParameter(N.UNPACK_SKIP_PIXELS),S=P.getParameter(N.UNPACK_SKIP_ROWS),C=P.getParameter(N.UNPACK_SKIP_IMAGES);P.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),P.pixelStorei(N.UNPACK_SKIP_PIXELS,l),P.pixelStorei(N.UNPACK_SKIP_ROWS,u),P.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,le),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,ue);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);P.pixelStorei(N.UNPACK_ROW_LENGTH,y),P.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),P.pixelStorei(N.UNPACK_SKIP_PIXELS,x),P.pixelStorei(N.UNPACK_SKIP_ROWS,S),P.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&_t.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?_t.setTextureCube(e,0):e.isData3DTexture?_t.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?_t.setTexture2DArray(e,0):_t.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){de=0,fe=0,pe=null,P.reset(),cn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return yt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mn._getDrawingBufferColorSpace(e),t.unpackColorSpace=mn._getUnpackColorSpace()}},_0=(e,t)=>`${(t===`m`?e:t===`cm`?e*100:e*1e3).toFixed(t===`m`?2:0)} ${t===`m`?`מ׳`:t===`cm`?`ס״מ`:`מ״מ`}`;function v0(e){let t=0;for(let n=0;n<e.length;n++){let r=e[(n+1)%e.length];t+=e[n].x*r.y-r.x*e[n].y}return Math.abs(t/2)}var y0=(e,t)=>Math.hypot(t.x-e.x,t.y-e.y);function b0(e){let t=0;for(let n=0;n<e.length;n++)t+=y0(e[n],e[(n+1)%e.length]);return t}function x0(e,t,n,r){let i=(e,t,n)=>Math.sign((t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x));return i(e,t,n)*i(e,t,r)<0&&i(n,r,e)*i(n,r,t)<0}function S0(e,t,n){let r=Math.min(Math.max((t-e.origin.x)/e.dx,0),e.cols-1),i=Math.min(Math.max((n-e.origin.y)/e.dy,0),e.rows-1),a=Math.min(Math.floor(r),e.cols-2),o=Math.min(Math.floor(i),e.rows-2),s=r-a,c=i-o,l=(t,n)=>e.z[n*e.cols+t];return l(a,o)*(1-s)*(1-c)+l(a+1,o)*s*(1-c)+l(a,o+1)*(1-s)*c+l(a+1,o+1)*s*c}function C0(e){let t=Math.min(...e.z),n=Math.max(...e.z),r=e.z.reduce((e,t)=>e+t,0)/e.z.length,i=0;for(let t=0;t<e.rows;t++)for(let n=0;n<e.cols;n++)n+1<e.cols&&(i=Math.max(i,Math.abs(e.z[t*e.cols+n+1]-e.z[t*e.cols+n])/e.dx)),t+1<e.rows&&(i=Math.max(i,Math.abs(e.z[(t+1)*e.cols+n]-e.z[t*e.cols+n])/e.dy));return{min:t,max:n,avg:r,maxSlopePct:i*100,maxSlopeDeg:Math.atan(i)*180/Math.PI}}var w0=(e,t)=>{let n=y0(e,t),r=t.z-e.z;return{run:n,rise:r,pct:n?r/n*100:1/0,deg:Math.atan2(r,n)*180/Math.PI}},T0=()=>[{x:0,y:0},{x:200,y:0},{x:200,y:200},{x:0,y:200}],E0=()=>[{x:200,y:0},{x:300,y:0},{x:300,y:200},{x:200,y:200}],ev=[{x:0,y:0},{x:80,y:0},{x:80,y:60},{x:0,y:60}],tv=[{x:80,y:0},{x:120,y:0},{x:120,y:60},{x:80,y:60}],nv=(e,t)=>Array.isArray(e)&&e.length===t.length&&e.every((e,n)=>e.x===t[n].x&&e.y===t[n].y);function rv(){let e=[];for(let t=0;t<11;t++)for(let t=0;t<16;t++)e.push(0);return{schema:2,lotVersion:2,approved:!0,boundary:T0(),expansion:E0(),showExpansion:!0,grid:{origin:{x:0,y:0},dx:20,dy:20,cols:16,rows:11,z:e},layers:[`כבישים`,`שטחי שירות`,`אזורי תפעול`,`מבנים`].map((e,t)=>({id:`layer-${t}`,name:e,items:[],status:`ממתין לתוכנית מאושרת`}))}}function iv(e){let t=JSON.parse(e);if(t.schema!==1&&t.schema!==2||!Array.isArray(t.boundary)||!t.grid||t.grid.z.length!==t.grid.cols*t.grid.rows||t.expansion!==void 0&&!Array.isArray(t.expansion))throw Error(`קובץ שטח לא תקין`);if(t.schema===2&&t.lotVersion!==2&&nv(t.boundary,ev)&&nv(t.expansion,tv)){let e=rv().grid;return e.z=e.z.map((n,r)=>S0(t.grid,r%e.cols*e.dx,Math.floor(r/e.cols)*e.dy)),{...t,schema:2,lotVersion:2,approved:!0,boundary:T0(),expansion:E0(),grid:e,showExpansion:t.showExpansion??!0,layers:t.layers??rv().layers}}return{...t,schema:2,lotVersion:t.lotVersion??1,expansion:t.expansion??E0(),showExpansion:t.showExpansion??!0,layers:t.layers??rv().layers}}var av=()=>({unit:`m`,snapGrid:!0,floorAxes:!0,autoBackup:!0,zoomPercent:60}),ov={selectionFrame:`#ff7a1a`,boundary:`#2ee66b`,expansion:`#ffaa00`,ghost:`#ff8800`,panel:`#162233`,background:`#0e1622`},sv={info:`מידע`,warning:`אזהרה`,critical:`תקלה`};function cv(e,t,n){let r=n.trim();if(!r)throw Error(`כתוב תיאור קצר לאירוע.`);if(r.length>200)throw Error(`התיאור ארוך מדי (עד 200 תווים).`);let i={id:`ev-${Date.now()}-${e.length+1}`,date:new Date().toISOString(),severity:t,description:r,test:!0};return e.push(i),i}var lv=[[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`0`],[`ק`,`ר`,`א`,`ט`,`ו`,`ן`,`ם`,`פ`],[`ש`,`ד`,`ג`,`כ`,`ע`,`י`,`ח`,`ל`,`ך`,`ף`],[`ז`,`ס`,`ב`,`ה`,`נ`,`מ`,`צ`,`ת`,`ץ`]];function uv(e){let t=0x811c9dc5,n=16777619;for(let r=0;r<e.length;r++)t=Math.imul(t^e.charCodeAt(r),16777619)>>>0,n=Math.imul(n+e.charCodeAt(r),31)>>>0;return`${t.toString(16).padStart(8,`0`)}-${n.toString(16).padStart(8,`0`)}-${e.length}`}function dv(e,t){let n=Ty(e);return{id:`bk-${Date.now()}`,date:new Date().toISOString(),kind:t,checksum:uv(n),payload:n}}function fv(e,t,n=3){return[t,...e].slice(0,n)}function pv(e,t,n){let r=t.find(e=>e.id===n);if(!r)throw Error(`הגיבוי לא נמצא.`);return{state:function(e){if(uv(e.payload)!==e.checksum)throw Error(`הגיבוי פגום: בדיקת השלמות נכשלה. לא שוחזר דבר.`);return Ey(e.payload)}(r),backups:fv(t,dv(e,`pre-restore`))}}function mv(e,t,n,r,i=Date.now(),a=!1){return!e.autoBackup||a||i-n<6e5?!1:uv(Ty(t))!==r}var hv=e=>!e.locked;function gv(e){e.locked=!0}function _v(e,t,n){let r=e.objects.find(e=>e.id===t),i=e.objects.find(e=>e.id===n);if(!r||!i)throw Error(`אחד הפריטים לא נמצא.`);if(t===n)throw Error(`אי אפשר לחבר פריט לעצמו.`);let a=r.groupId??i.groupId??`grp-${t}-${n}`;return r.groupId=a,i.groupId=a,a}var vv=(e,t)=>t.groupId?e.objects.filter(e=>e.groupId===t.groupId):[t],yv=(e,t)=>t>e,bv=[{id:`areas`,name:`שטחים`},{id:`earthworks`,name:`קרקע ועבודות עפר`},{id:`structure`,name:`שלד ומבנה`},{id:`roads`,name:`כבישים`},{id:`buildings`,name:`מבנים`},{id:`levels`,name:`מפלסים`},{id:`outdoor`,name:`תשתיות חוץ`},{id:`infrastructure`,name:`תשתיות`},{id:`equipment`,name:`ציוד ורכיבים`}],xv=[`כללי`,`תפעול`,`חניה`,`פריקה וטעינה`,`ירוק`,`שירות`],Sv={earthworks:`קרקע ועבודות עפר`,structure:`שלד ומבנה`,outdoor:`תשתיות חוץ`,infrastructure:`תשתיות`,equipment:`ציוד ומכונות`},Cv=(e,t,n,r,i,a,o,s,c={})=>({type:e,name:t,category:n,shape:r,mode:i,width:a,depth:o,height:s,diameter:.2,thickness:.3,portNames:[],...c}),wv=[Cv(`excavation`,`חפירה`,`earthworks`,`excavation`,`rect`,10,8,2),Cv(`fill`,`מילוי`,`earthworks`,`fill`,`rect`,10,8,1),Cv(`level-pad`,`משטח מפלס`,`earthworks`,`slab`,`rect`,12,10,.3),Cv(`foundation`,`יסוד`,`structure`,`box`,`tap`,2,2,1),Cv(`floor`,`רצפה`,`structure`,`slab`,`rect`,12,10,.3),Cv(`wall`,`קיר`,`structure`,`wall`,`rect`,10,.3,4,{thickness:.3}),Cv(`column`,`עמוד`,`structure`,`box`,`tap`,.5,.5,6),Cv(`roof`,`גג`,`structure`,`slab`,`rect`,12,10,.3),Cv(`pipe`,`צנרת`,`infrastructure`,`line`,`line`,0,0,0,{diameter:.2,portNames:[`כניסה`,`יציאה`]}),Cv(`cable-tray`,`תעלת כבלים`,`infrastructure`,`line`,`line`,.4,0,.1,{portNames:[`כניסה`,`יציאה`]}),Cv(`electrical-panel`,`לוח חשמל`,`infrastructure`,`box`,`tap`,1.2,.5,2,{portNames:[`הזנה`,`יציאות`]}),Cv(`machine`,`מכונה`,`equipment`,`box`,`tap`,4,3,2.5,{portNames:[`כניסת חומר`,`יציאת מוצר`,`חשמל`]}),Cv(`robot`,`רובוט`,`equipment`,`robot`,`tap`,1.5,1.5,3,{portNames:[`בסיס`,`כלי קצה`,`חשמל`]}),Cv(`conveyor`,`מסוע`,`equipment`,`conveyor`,`rect`,8,1.2,1,{portNames:[`כניסה`,`יציאה`]}),Cv(`tank`,`מיכל`,`equipment`,`tank`,`tap`,4,4,6,{portNames:[`כניסה`,`יציאה`,`ניקוז`,`אוורור`]}),Cv(`pump`,`משאבה`,`equipment`,`box`,`tap`,1.5,1,1,{portNames:[`יניקה`,`סניקה`,`חשמל`]}),Cv(`valve`,`שסתום`,`equipment`,`cylinder`,`tap`,.6,.6,.8,{portNames:[`כניסה`,`יציאה`]}),Cv(`tank-vertical`,`מיכל אנכי`,`equipment`,`tank`,`tap`,4,4,7,{portNames:[`כניסה`,`יציאה`,`ניקוז`,`אוורור`]}),Cv(`tank-horizontal`,`מיכל אופקי`,`equipment`,`horizontal-tank`,`tap`,7,3,3,{portNames:[`כניסה`,`יציאה`,`ניקוז`]}),Cv(`heat-exchanger`,`מחליף חום`,`equipment`,`heat-exchanger`,`tap`,5,1.6,1.8,{portNames:[`חם כניסה`,`חם יציאה`,`קר כניסה`,`קר יציאה`]}),Cv(`compressor`,`מדחס`,`equipment`,`compressor`,`tap`,3.5,2,2.2,{portNames:[`יניקת אוויר`,`אוויר דחוס`,`חשמל`]}),Cv(`motor`,`מנוע חשמלי`,`equipment`,`motor`,`tap`,1.6,1,1.1,{portNames:[`ציר`,`חשמל`]}),Cv(`valve-ball`,`שסתום כדורי`,`equipment`,`cylinder`,`tap`,.6,.6,.7,{portNames:[`כניסה`,`יציאה`]}),Cv(`valve-gate`,`שסתום מגוף`,`equipment`,`cylinder`,`tap`,.7,.7,1.1,{portNames:[`כניסה`,`יציאה`]}),Cv(`valve-control`,`שסתום בקרה`,`equipment`,`cylinder`,`tap`,.8,.8,1.4,{portNames:[`כניסה`,`יציאה`,`אות בקרה`]}),Cv(`sensor`,`חיישן`,`equipment`,`sensor`,`tap`,.3,.3,.6,{portNames:[`מדידה`,`אות`]}),Cv(`silo`,`סילו`,`equipment`,`silo`,`tap`,5,5,11,{portNames:[`מילוי`,`פריקה`,`אוורור`]}),Cv(`mixer`,`מערבל`,`equipment`,`mixer`,`tap`,3.5,3.5,5,{portNames:[`כניסה`,`יציאה`,`חשמל`]}),Cv(`filter`,`מסנן`,`equipment`,`filter`,`tap`,1.6,1.6,3,{portNames:[`כניסה`,`יציאה`,`ניקוז`]}),Cv(`transformer`,`שנאי`,`infrastructure`,`transformer`,`tap`,3.5,2.5,3,{portNames:[`מתח גבוה`,`מתח נמוך`]}),Cv(`generator`,`גנרטור`,`infrastructure`,`generator`,`tap`,5,2.2,2.4,{portNames:[`דלק`,`חשמל`,`פליטה`]})];function Tv(e=``,t){let n=e.trim().toLowerCase();return wv.filter(e=>(!t||t===`all`||e.category===t)&&(!n||e.name.toLowerCase().includes(n)||e.type.toLowerCase().includes(n)))}var Ev=e=>wv.find(t=>t.type===e);function ey(e,t,n=[],r=e.name,i=`#3b82f6`){return{kind:`component`,layer:e.category,category:e.category,componentType:e.type,shape:e.shape,name:r,color:i,rotationDeg:0,center:t,points:n,width:e.width,depth:e.depth,height:e.height,diameter:e.diameter,thickness:e.thickness,ports:e.portNames.map((e,t)=>({id:`port-${t+1}`,name:e,type:``,offset:{x:0,y:0,z:0}})),engineering:{},behavior:{enabled:!1,simulation:null}}}var ty=e=>{let t=0;for(let n=1;n<e.length;n++)t+=y0(e[n-1],e[n]);return t},ny=`תכנון סימולטיבי אינו תחליף לאישור מהנדס מוסמך לפני ביצוע בנייה פיזית אמיתית.`;function ry(e=rv()){return{schema:9,terrain:e,objects:[],nextId:1,realComponentsSeed:0,importSources:[],importSourcesSeed:0,nextImportSourceId:1,engineeringFile:{entries:[]},library:[],nextLibraryId:1,settings:av(),events:[],layerVisible:{areas:!0,earthworks:!0,structure:!0,roads:!0,buildings:!0,levels:!0,outdoor:!0,infrastructure:!0,equipment:!0}}}var iy=e=>JSON.parse(JSON.stringify(e));function ay(e,t){let n={...iy(t),id:`obj-${e.nextId++}`};return e.objects.push(n),n}var oy=(e,t)=>e.objects.find(e=>e.id===t);function sy(e,t,n=2,r=2){let i=oy(e,t);if(!i)return null;let a=iy(i);return a.id=`obj-${e.nextId++}`,a.name=i.name+` (עותק)`,cy(a,n,r),e.objects.push(a),a}function cy(e,t,n){`points`in e&&e.points.length&&(e.points=e.points.map(e=>({x:e.x+t,y:e.y+n}))),`center`in e&&(e.center={x:e.center.x+t,y:e.center.y+n})}function ly(e,t){if(e.rotationDeg=((e.rotationDeg+t)%360+360)%360,`points`in e&&e.points.length){let n=uy(e.points),r=t*Math.PI/180,i=Math.cos(r),a=Math.sin(r);e.points=e.points.map(e=>({x:n.x+(e.x-n.x)*i-(e.y-n.y)*a,y:n.y+(e.x-n.x)*a+(e.y-n.y)*i}))}}var uy=e=>e.length?{x:e.reduce((e,t)=>e+t.x,0)/e.length,y:e.reduce((e,t)=>e+t.y,0)/e.length}:{x:0,y:0},dy=(e,t)=>[{x:e.x,y:e.y},{x:t.x,y:e.y},{x:t.x,y:t.y},{x:e.x,y:t.y}],fy=e=>v0(e.points);function py(e){let t=0;for(let n=1;n<e.points.length;n++)t+=y0(e.points[n-1],e.points[n]);return t}var my=e=>py(e)*e.width,hy=e=>e.width*e.depth,gy=e=>hy(e)*e.height,_y=e=>e.shape===`cylinder`?Math.PI*(e.width/2)**2:e.width*e.depth;function vy(e){if(e.kind===`area`||e.kind===`level`)return e.points;if(e.kind===`component`&&e.shape===`line`&&e.points.length){let t=e.points.map(e=>e.x),n=e.points.map(e=>e.y),r=Math.max(e.diameter,e.width)/2;return dy({x:Math.min(...t)-r,y:Math.min(...n)-r},{x:Math.max(...t)+r,y:Math.max(...n)+r})}if(e.kind===`road`){let t=e.points.map(e=>e.x),n=e.points.map(e=>e.y),r=e.width/2;return dy({x:Math.min(...t)-r,y:Math.min(...n)-r},{x:Math.max(...t)+r,y:Math.max(...n)+r})}let t=e.width/2,n=(e.kind===`equipment`&&e.shape===`cylinder`?e.width:e.depth)/2,r=e.rotationDeg*Math.PI/180,i=Math.cos(r),a=Math.sin(r);return[[-t,-n],[t,-n],[t,n],[-t,n]].map(([t,n])=>({x:e.center.x+t*i-n*a,y:e.center.y+t*a+n*i}))}function yy(e,t){let n=!1;for(let r=0,i=t.length-1;r<t.length;i=r++){let a=t[r],o=t[i];a.y>e.y!=o.y>e.y&&e.x<(o.x-a.x)*(e.y-a.y)/(o.y-a.y)+a.x&&(n=!n)}return n}function by(e,t,n,r){let i=(e,t,n)=>Math.sign((t.x-e.x)*(n.y-e.y)-(t.y-e.y)*(n.x-e.x));return i(e,t,n)*i(e,t,r)<0&&i(n,r,e)*i(n,r,t)<0}function xy(e,t){if(e.some(e=>yy(e,t))||t.some(t=>yy(t,e)))return!0;for(let n=0;n<e.length;n++)for(let r=0;r<t.length;r++)if(by(e[n],e[(n+1)%e.length],t[r],t[(r+1)%t.length]))return!0;return!1}function Sy(e,t){let n=vy(t),r=n.filter(t=>yy(t,e.terrain.boundary)).length,i=n.filter(t=>yy(t,e.terrain.expansion)).length;return r===n.length?`active`:i===n.length?`expansion`:r===0&&i===0?`outside`:`mixed`}var Cy=class{undoStack=[];redoStack=[];limit;constructor(e=100){this.limit=e}push(e){this.undoStack.push(Ty(e)),this.undoStack.length>this.limit&&this.undoStack.shift(),this.redoStack=[]}undo(e){let t=this.undoStack.pop();return t?(this.redoStack.push(Ty(e)),Ey(t)):null}redo(e){let t=this.redoStack.pop();return t?(this.undoStack.push(Ty(e)),Ey(t)):null}get canUndo(){return this.undoStack.length>0}get canRedo(){return this.redoStack.length>0}};function wy(e,t,n,r,i,a=new Date){let o={id:`eng-${e.engineeringFile.entries.length+1}-${a.getTime()}`,date:a.toISOString(),kind:t,title:n,detail:r,result:i};return e.engineeringFile.entries.push(o),o}var Ty=e=>JSON.stringify(e,null,2);function Ey(e){let t=JSON.parse(e);if(t.schema===3||t.schema===4||t.schema===5||t.schema===6||t.schema===7||t.schema===8||t.schema===9){if(!t.terrain||!Array.isArray(t.objects))throw Error(`קובץ בנייה לא תקין`);let e=ry(iv(JSON.stringify(t.terrain)));return{...e,realComponentsSeed:t.realComponentsSeed??0,importSources:Array.isArray(t.importSources)?t.importSources:[],importSourcesSeed:t.importSourcesSeed??0,nextImportSourceId:t.nextImportSourceId??(Array.isArray(t.importSources)?t.importSources.length+1:1),objects:t.objects,nextId:t.nextId??t.objects.length+1,library:Array.isArray(t.library)?t.library:[],nextLibraryId:t.nextLibraryId??(Array.isArray(t.library)?t.library.length+1:1),settings:{...av(),...t.settings??{}},events:Array.isArray(t.events)?t.events:[],engineeringFile:t.engineeringFile&&Array.isArray(t.engineeringFile.entries)?t.engineeringFile:{entries:[]},layerVisible:{...e.layerVisible,...t.layerVisible??{}}}}return ry(iv(e))}var e2=[{id:`architecture`,name:`אדריכלות תעשייתית`,simple:`איך המפעל מסודר: זרימת חומר ואנשים, כניסות, הפרדה בין אזורים ומקום להרחבה.`},{id:`civil`,name:`הנדסה אזרחית`,simple:`הקרקע, הכבישים, הניקוז והתשתיות שמתחת ומסביב למבנים.`},{id:`structural`,name:`קונסטרוקציה`,simple:`השלד שנושא את המבנה: עמודים, קורות, קירות וגג, והדרך שבה העומס יורד לקרקע.`},{id:`earthworks`,name:`עבודות עפר`,simple:`חפירה, מילוי והידוק קרקע כדי להגיע למפלס ישר ויציב.`},{id:`foundations`,name:`יסודות`,simple:`החלק שמעביר את משקל המבנה לקרקע ומונע שקיעה או נטייה.`},{id:`concrete`,name:`בטון`,simple:`חומר חזק בלחיצה; עם מוטות פלדה בתוכו (בטון מזוין) הוא חזק גם במתיחה.`},{id:`steel`,name:`פלדה`,simple:`חומר חזק וקל יחסית, טוב למפתחים גדולים ולמבני תעשייה; צריך הגנה מחלודה ואש.`},{id:`roofs`,name:`גגות`,simple:`כיסוי עליון: מפתח, שיפוע לניקוז גשם, עומס רוח ושלג וגישה לתחזוקה.`},{id:`floors`,name:`רצפות`,simple:`משטח העבודה: עובי, חוזק לעומסי מכונות ומלגזות, ושיפוע לניקוז.`},{id:`infrastructure`,name:`תשתיות`,simple:`צנרת, ניקוז, חשמל, תעלות כבלים וכבישים שמחברים את כל חלקי המפעל.`},{id:`industrial`,name:`בנייה תעשייתית`,simple:`שילוב המבנה עם מכונות, רובוטים וקווי ייצור: מרווחי בטיחות, תחזוקה והרחבה.`}],t2=[{term:`יסוד`,simple:`החלק התחתון של המבנה שמפזר את המשקל על הקרקע, כמו כף רגל רחבה שלא שוקעת בבוץ.`,example:`מבנה כבד על יסוד צר עלול לשקוע בצד אחד.`},{term:`עומס`,simple:`כל משקל או כוח שפועל על המבנה: משקל עצמי, מכונות, אנשים, רוח.`,example:`מיכל מלא מים הוא עומס גדול בהרבה ממיכל ריק.`},{term:`מפתח`,simple:`המרחק החופשי בין שני תומכים, למשל בין שני עמודים מתחת לגג.`,example:`מפתח גדול נותן אולם פתוח, אבל דורש קורה או גג חזקים יותר.`},{term:`קונסטרוקציה`,simple:`השלד הנושא של המבנה: עמודים, קורות, קירות וגג שמעבירים עומסים ליסודות.`,example:`בלי שלד מסודר, הגג אין לו על מה להישען.`},{term:`בטון מזוין`,simple:`בטון עם מוטות פלדה בתוכו. הבטון חזק בלחיצה והפלדה חזקה במתיחה, ביחד הם עובדים טוב.`,example:`רצפת מפעל למלגזות היא לרוב בטון מזוין.`},{term:`שיפוע ניקוז`,simple:`נטייה קטנה של משטח או צינור כדי שמים יזרמו לכיוון הרצוי ולא יעמדו.`,example:`שיפוע של 1% אומר ירידה של 1 ס״מ על כל מטר.`},{term:`מפלס`,simple:`גובה של משטח ביחס לנקודת ייחוס מוסכמת. כל הגבהים במפעל נמדדים מאותה נקודה.`,example:`רצפה במפלס +0.50 גבוהה בחצי מטר מנקודת הייחוס.`},{term:`חפירה ומילוי`,simple:`חפירה היא הוצאת קרקע, מילוי הוא הוספת קרקע והידוקה. מילוי לא מהודק שוקע עם הזמן.`,example:`מתחת לרצפה מהדקים מילוי בשכבות דקות.`},{term:`מרחקי בטיחות`,simple:`מרווחים שמשאירים בין מבנים, מכונות ודרכים כדי למנוע התנגשות, אש וגישה חסומה.`,example:`בין מכונה לקיר משאירים מקום לעבור ולתחזק.`},{term:`קיר נושא`,simple:`קיר שמחזיק גם את משקל הגג או הרצפה מעליו, לא רק מפריד בין חללים.`,example:`קיר נושא דק וגבוה עלול להתכופף תחת העומס.`},{term:`שקיעה`,simple:`ירידה איטית של מבנה לתוך הקרקע. שקיעה לא אחידה סודקת קירות ורצפות.`,example:`סדק אלכסוני בקיר יכול לרמז על שקיעה בצד אחד.`},{term:`תעלת כבלים`,simple:`מסלול מוגן לכבלי חשמל ובקרה, עם גישה לתחזוקה והפרדה ממים.`,example:`כבלים לא עוברים מעל צנרת מים בלי הפרדה.`}],n2=`בדיקה ראשונית בלבד מהנתונים במודל — לא חישוב מאומת.`,r2=0,W=(e,t,n,r,i,a,o={type:`none`})=>({id:`sol-${++r2}`,title:e,summary:t,pros:n,cons:r,scores:i,steps:a,action:o}),i2=(e,t,n,r,i,a,o,s)=>({id:`find-${e}-${++r2}`,code:e,domain:t,severity:n,title:r,detail:i,objectIds:a,assumptions:o,solutions:s}),a2=e=>{let t=vy(e),n=t.map(e=>e.x),r=t.map(e=>e.y);return{minX:Math.min(...n),maxX:Math.max(...n),minY:Math.min(...r),maxY:Math.max(...r)}},o2=e=>`center`in e?e.center:{x:(a2(e).minX+a2(e).maxX)/2,y:(a2(e).minY+a2(e).maxY)/2},s2=e=>{let t=a2(e);return{width:t.maxX-t.minX,depth:t.maxY-t.minY}},c2=e=>`height`in e?e.height:e.kind===`level`?Math.abs(e.elevation):0,l2=(e,...t)=>e.kind===`component`&&t.includes(e.componentType),u2=[`foundation`,`floor`,`level-pad`];function d2(e,t){let n=o2(t);return e.objects.some(e=>e.id!==t.id&&l2(e,...u2)&&(yy(n,vy(e))||xy(vy(t),vy(e))))}function f2(e,t){if(e.kind===`area`||t.kind===`area`||e.kind===`level`||t.kind===`level`)return!0;let n=(e,t)=>l2(e,...u2)||l2(e,`roof`)&&(t.kind===`building`||l2(t,`wall`,`column`))||l2(e,`wall`)&&l2(t,`column`)||l2(e,`excavation`,`fill`)||e.kind===`component`&&[`hall`,`room`,`mezzanine`].includes(e.hall?.role??``)&&(t.kind!==`component`||t.hall?.role!==e.hall?.role);return n(e,t)||n(t,e)}function p2(e,t={}){r2=0;let n=[],r=e.objects,i=r.filter(e=>e.kind===`component`);r.length||n.push(i2(`empty`,`architecture`,`info`,`המגרש ריק ומוכן`,`אין עדיין אובייקטים. אתה המתכנן: התחל בסימון שטחים וכביש גישה, אחר כך מבנים וציוד.`,[],[n2],[W(`להתחיל מכביש גישה`,`סמן כביש מהכניסה פנימה לפני מבנים.`,[`תנועה ברורה מההתחלה`],[`דורש החלטה על כניסה`],{safety:4,cost:4,performance:4,expansion:5},[`בחר כלי כביש`,`לחץ נקודות מהגבול פנימה`,`קבע רוחב וסיים שרטוט`]),W(`להתחיל מחלוקת שטחים`,`סמן אזורי תפעול, שירות וחניה לפני בנייה.`,[`תמונה כוללת לפני פרטים`],[`עוד לא פיזי`],{safety:4,cost:5,performance:3,expansion:5},[`בחר כלי סימון שטח`,`בחר סוג שטח`,`שרטט כל אזור בנפרד`])]));for(let e=0;e<r.length;e++)for(let t=e+1;t<r.length;t++){let i=r[e],a=r[t];if(f2(i,a)||!xy(vy(i),vy(a)))continue;let o=a2(i),s=a2(a),c=o.maxX-s.minX+1;n.push(i2(`overlap`,`industrial`,`critical`,`התנגשות: "${i.name}" ו"${a.name}" חופפים`,`שני גופים פיזיים תופסים אותו מקום. במציאות אי אפשר לבנות אותם ככה.`,[i.id,a.id],[n2,`הטביעה מחושבת מהמידות במודל.`],[W(`להזיז את "${a.name}" הצידה`,`הזזה של כ־${c.toFixed(1)} מ׳ מזרחה מפרידה ביניהם.`,[`פתרון מהיר`,`שומר מידות`],[`עלול לצמצם מעבר`],{safety:4,cost:5,performance:4,expansion:3},[`ראה תצוגה מקדימה`,`אם מתאים — אשר ביצוע, או גרור בעצמך בכלי בחירה`],{type:`move`,objectId:a.id,dx:c,dy:0}),W(`להקטין אחד מהם`,`צמצום מידות עד להפרדה.`,[`שומר מיקומים`],[`פחות שטח שימושי`],{safety:4,cost:4,performance:3,expansion:4},[`בחר את האובייקט`,`שנה רוחב/עומק בפאנל`,`בדוק שוב`]),W(`לשנות סידור כולל`,`לחשוב מחדש על מיקום האזור.`,[`סידור טוב יותר לטווח ארוך`],[`יותר עבודה`],{safety:5,cost:3,performance:5,expansion:5},[`סמן שטחים מחדש`,`הזז אובייקטים אחד אחד`,`בדוק שוב`])]))}for(let t of r){let r=Sy(e,t),i=o2(t),a=s2(t);if(r===`outside`){let r=e.terrain.boundary.map(e=>e.x),a=e.terrain.boundary.map(e=>e.y),o=(Math.min(...r)+Math.max(...r))/2-i.x,s=(Math.min(...a)+Math.max(...a))/2-i.y;n.push(i2(`outside`,`civil`,`critical`,`"${t.name}" מחוץ למגרש`,`האובייקט מחוץ לגבול המגרש הפעיל וגם מחוץ להרחבה השמורה.`,[t.id],[n2],[W(`להחזיר למרכז המגרש`,`הזזה למרכז ואז מיקום מדויק בגרירה.`,[`חוזר לשטח חוקי`],[`מיקום זמני`],{safety:5,cost:5,performance:3,expansion:3},[`ראה תצוגה מקדימה`,`אשר או גרור בעצמך`],{type:`move`,objectId:t.id,dx:o,dy:s}),W(`למחוק ולשרטט מחדש`,`אם זו טעות שרטוט.`,[`נקי`],[`מאבד את האובייקט`],{safety:5,cost:4,performance:3,expansion:4},[`בחר את האובייקט`,`מחק`,`שרטט מחדש בתוך המגרש`])]))}else if(r===`expansion`||r===`mixed`){let r=Math.min(0,Math.max(...e.terrain.boundary.map(e=>e.x))-a.width/2-1-i.x);n.push(i2(`expansion`,`architecture`,`warning`,`"${t.name}" באזור ההרחבה השמור`,`בנייה שם עכשיו חוסמת את ההרחבה העתידית השמורה.`,[t.id],[n2],[W(`להזיז למגרש הפעיל`,`הזזה מערבה לתוך המגרש הפעיל.`,[`ההרחבה נשארת פנויה`],[`צפוף יותר בפעיל`],{safety:4,cost:5,performance:4,expansion:5},[`ראה תצוגה מקדימה`,`אשר או גרור בעצמך`],{type:`move`,objectId:t.id,dx:r,dy:0}),W(`להשאיר במודע כהרחבה מוקדמת`,`לתעד החלטה בתיק ההנדסי.`,[`יותר מקום עכשיו`],[`אין הרחבה עתידית שם`],{safety:3,cost:3,performance:4,expansion:1},[`הוסף הערת החלטה בתיק ההנדסי`,`בדוק כבישים ותשתיות להרחבה`])]))}}let a=r.filter(e=>e.kind===`building`);for(let t of a)if(!d2(e,t)){let e=o2(t);n.push(i2(`no-foundation`,`foundations`,`warning`,`למבנה "${t.name}" אין יסוד/רצפה מתחתיו`,`מבנה בלי יסוד מעביר עומס ישירות לקרקע ועלול לשקוע לא אחיד.`,[t.id],[n2,`לא ידוע סוג קרקע ועומסים.`],[W(`להוסיף משטח יסוד/רצפה`,`משטח בגודל טביעת המבנה מתחתיו.`,[`פיזור עומס`,`בסיס לעבודה`],[`עלות בטון`],{safety:5,cost:3,performance:5,expansion:4},[`ראה תצוגה מקדימה`,`אשר ביצוע או הצב יסוד/רצפה מהקטלוג בעצמך`],{type:`add-foundation`,objectId:t.id,center:e,width:t.width+1,depth:t.depth+1,height:.6}),W(`יסודות נקודתיים מתחת לעמודים`,`יסוד נפרד לכל עמוד.`,[`פחות בטון`],[`צריך מיקומי עמודים מדויקים`],{safety:4,cost:4,performance:4,expansion:4},[`הצב עמודים`,`הצב יסוד מתחת לכל עמוד`,`בדוק חפיפה`]),W(`לבדוק קרקע קודם`,`בלי נתוני קרקע לא בוחרים יסוד סופי.`,[`החלטה נכונה`],[`לוקח זמן`],{safety:5,cost:2,performance:5,expansion:5},[`רשום בתיק ההנדסי שצריך בדיקת קרקע`,`המשך תכנון עקרוני בלבד`])]))}let o=a.reduce((e,t)=>e+hy(t),0)/v0(e.terrain.boundary)*100;o>60&&n.push(i2(`coverage`,`architecture`,`warning`,`כיסוי מבנים גבוה: ${o.toFixed(0)}% מהמגרש הפעיל`,`מעט מקום לכבישים, פריקה, בטיחות והרחבה.`,a.map(e=>e.id),[n2],[W(`להקטין מבנה`,`צמצום טביעה.`,[`מפנה שטח`],[`פחות שטח ייצור`],{safety:4,cost:4,performance:3,expansion:5},[`בחר מבנה`,`הקטן מידות`,`בדוק שוב`]),W(`לתכנן חלק בהרחבה`,`מבנה עתידי באזור ההרחבה.`,[`שומר שטח`],[`תלוי בהרחבה`],{safety:4,cost:3,performance:4,expansion:3},[`סמן אזור עתידי`,`אל תבנה שם עדיין`]),W(`מבנה דו־קומתי לחלקים קלים`,`משרדים/שירותים בקומה שנייה.`,[`חוסך קרקע`],[`מורכב ויקר`],{safety:3,cost:2,performance:4,expansion:4},[`הפרד שימושים כבדים וקלים`,`התייעץ על שלד`])]));for(let e=0;e<a.length;e++)for(let t=e+1;t<a.length;t++){let r=a2(a[e]),i=a2(a[t]),o=Math.max(0,Math.max(r.minX-i.maxX,i.minX-r.maxX)),s=Math.max(0,Math.max(r.minY-i.maxY,i.minY-r.maxY)),c=Math.hypot(o,s);c>0&&c<3&&n.push(i2(`clearance`,`industrial`,`warning`,`מרווח קטן בין "${a[e].name}" ל"${a[t].name}": ${c.toFixed(1)} מ׳`,`מרווח קטן מקשה על מעבר, תחזוקה ובטיחות אש.`,[a[e].id,a[t].id],[n2,`מרווח נדרש תלוי שימוש ותקנות.`],[W(`להרחיק מבנה אחד`,`הזזה עד מרווח נוח.`,[`גישה ובטיחות`],[`צורך מקום`],{safety:5,cost:5,performance:4,expansion:3},[`גרור מבנה אחד`,`מדוד מרווח`,`בדוק שוב`]),W(`לחבר כמבנה אחד`,`אם אין צורך בהפרדה.`,[`חוסך קירות`],[`סיכון אש משותף`],{safety:3,cost:4,performance:4,expansion:2},[`מחק אחד`,`הגדל את השני`,`תעד החלטה`])]))}let s=r.filter(e=>e.kind===`road`);r.length&&!s.length&&n.push(i2(`no-road`,`civil`,`info`,`אין כביש או כניסה`,`בלי כביש אין גישת רכב/מלגזה מסודרת למבנים.`,[],[n2],[W(`לסמן כביש גישה`,`מהגבול אל אזור התפעול.`,[`גישה ברורה`],[`תופס שטח`],{safety:5,cost:4,performance:5,expansion:4},[`כלי כביש`,`נקודות מהכניסה פנימה`,`רוחב מתאים לרכב`]),W(`לסמן קודם שטח פריקה`,`לקבוע איפה פורקים, אז לחבר כביש.`,[`סדר תפעולי`],[`שני שלבים`],{safety:4,cost:4,performance:4,expansion:4},[`סמן שטח פריקה וטעינה`,`חבר כביש אליו`])]));for(let e of s)e.width<3.5&&n.push(i2(`road-width`,`civil`,`warning`,`כביש "${e.name}" צר: ${e.width} מ׳`,`צר מדי לרכב תפעולי נוח; מלגזה או משאית צריכות יותר.`,[e.id],[n2,`רוחב נדרש תלוי רכב.`],[W(`להרחיב ל־6 מ׳`,`רוחב נוח לדו־כיווני קל.`,[`תנועה בטוחה`],[`יותר שטח`],{safety:5,cost:4,performance:5,expansion:3},[`ראה תצוגה`,`אשר או שנה רוחב בפאנל`],{type:`resize`,objectId:e.id,fields:{width:6}}),W(`להרחיב ל־4.5 מ׳ חד־כיווני`,`עם סימון כיוון תנועה.`,[`חוסך שטח`],[`תנועה מוגבלת`],{safety:3,cost:4,performance:3,expansion:4},[`שנה רוחב ל־4.5`,`סמן כיוון בתיק ההנדסי`],{type:`resize`,objectId:e.id,fields:{width:4.5}})])),e.points.some(e=>e.x<=3||e.y<=3||e.y>=57)||n.push(i2(`road-entrance`,`civil`,`info`,`כביש "${e.name}" לא מגיע לגבול`,`לא ברור איפה הכניסה מהרחוב.`,[e.id],[n2],[W(`להאריך עד הגבול`,`חיבור ברור לכניסה.`,[`גישה מובנת`],[`יותר כביש`],{safety:4,cost:4,performance:5,expansion:4},[`מחק ושרטט מחדש עד הגבול`,`או הוסף קטע כביש`]),W(`לסמן שטח כניסה`,`אזור כניסה/שער ליד הגבול.`,[`ברור תפעולית`],[`עוד אובייקט`],{safety:4,cost:5,performance:4,expansion:4},[`סמן שטח שירות בכניסה`,`חבר אליו כביש`])]));for(let t of i){let r=o2(t);if(t.componentType===`wall`){let e=t.height/Math.max(t.thickness,.01);e>15&&n.push(i2(`wall-ratio`,`structural`,e>25?`critical`:`warning`,`קיר "${t.name}" גבוה ודק: יחס גובה/עובי ${e.toFixed(0)}`,`קיר דק וגבוה עלול להתכופף או לקרוס בלי תמיכה צדית.`,[t.id],[n2,`תלוי חומר, עומס ותמיכות.`],[W(`לעבות את הקיר`,`עובי כ־${(t.height/15).toFixed(2)} מ׳.`,[`יציבות טובה יותר`],[`יותר חומר`],{safety:5,cost:3,performance:5,expansion:3},[`ראה תצוגה`,`אשר או שנה עובי בפאנל`],{type:`resize`,objectId:t.id,fields:{thickness:Math.round(t.height/15*100)/100,depth:Math.round(t.height/15*100)/100}}),W(`להוסיף עמודים תומכים`,`עמודים לאורך הקיר מקצרים מפתח.`,[`שומר עובי`],[`יותר רכיבים`],{safety:5,cost:3,performance:5,expansion:4},[`הצב עמודים מהקטלוג לאורך הקיר`,`בדוק מרווחים`]),W(`להנמיך את הקיר`,`גובה נמוך יותר ביחס לעובי.`,[`פשוט`],[`פחות גובה שימושי`],{safety:4,cost:5,performance:3,expansion:3},[`שנה גובה בפאנל`,`בדוק שוב`],{type:`resize`,objectId:t.id,fields:{height:Math.round(t.thickness*15*10)/10}})]))}if(t.componentType===`roof`){let e=Math.min(t.width,t.depth),i=e/Math.max(t.thickness,.01);(e>12||i>40)&&n.push(i2(`roof-span`,`roofs`,`warning`,`גג "${t.name}": מפתח ${e.toFixed(1)} מ׳, יחס מפתח/עובי ${i.toFixed(0)}`,`מפתח גדול דורש קורות/מסבכים או תמיכה באמצע, לא רק משטח דק.`,[t.id],[n2,`תלוי חומר ועומסי רוח/שלג.`],[W(`להוסיף עמוד תמיכה באמצע`,`מקצר את המפתח בחצי.`,[`יציבות`,`זול יחסית`],[`עמוד בתוך החלל`],{safety:5,cost:4,performance:4,expansion:3},[`ראה תצוגה`,`אשר או הצב עמוד בעצמך`],{type:`add-column`,center:r,height:Math.max(t.height,4)}),W(`לעבות/לחזק את הגג`,`משטח עבה או קורות פלדה.`,[`חלל פתוח`],[`יקר וכבד`],{safety:4,cost:2,performance:5,expansion:4},[`שנה עובי בפאנל`,`רשום חומר גג`],{type:`resize`,objectId:t.id,fields:{thickness:Math.round(e/30*100)/100}}),W(`לצמצם מפתח`,`גג צר יותר או שני גגות.`,[`פשוט`],[`פחות כיסוי`],{safety:4,cost:4,performance:3,expansion:3},[`שנה מידות גג`,`בדוק שוב`])]))}if(t.componentType===`column`){let e=t.height/Math.max(Math.min(t.width,t.depth),.01);e>25&&n.push(i2(`column-slender`,`structural`,`warning`,`עמוד "${t.name}" דק וגבוה: יחס ${e.toFixed(0)}`,`עמוד דק עלול להתכופף (קריסה) תחת עומס.`,[t.id],[n2,`תלוי חומר ועומס.`],[W(`לעבות עמוד`,`חתך גדול יותר.`,[`יציבות`],[`יותר חומר`],{safety:5,cost:3,performance:5,expansion:3},[`ראה תצוגה`,`אשר או שנה מידות`],{type:`resize`,objectId:t.id,fields:{width:Math.round(t.height/20*100)/100,depth:Math.round(t.height/20*100)/100}}),W(`להוסיף קשירה/קיר`,`חיבור צדי מקצר אורך חופשי.`,[`שומר חתך`],[`מורכב`],{safety:4,cost:3,performance:4,expansion:3},[`הצב קיר/קשירה ליד העמוד`,`תעד בתיק`])]))}if(t.componentType===`excavation`&&t.height>3&&n.push(i2(`excavation-deep`,`earthworks`,`warning`,`חפירה "${t.name}" עמוקה: ${t.height} מ׳`,`חפירה עמוקה מסוכנת בלי דיפון/שיפוע דפנות ובדיקת מי תהום.`,[t.id],[n2,`תלוי קרקע ומים.`],[W(`להקטין עומק`,`חפירה רדודה יותר.`,[`בטוח יותר`],[`פחות נפח`],{safety:5,cost:4,performance:3,expansion:3},[`שנה גובה/עומק בפאנל`],{type:`resize`,objectId:t.id,fields:{height:3}}),W(`דיפון או מדרגות דופן`,`תמיכת דפנות או חפירה במדרגות.`,[`שומר עומק`],[`יקר ומורכב`],{safety:5,cost:2,performance:5,expansion:3},[`רשום דרישת דיפון בתיק`,`התייעץ לפני ביצוע אמיתי`])])),t.componentType===`fill`&&t.height>2&&n.push(i2(`fill-high`,`earthworks`,`info`,`מילוי "${t.name}" גבוה: ${t.height} מ׳`,`מילוי גבוה חייב הידוק בשכבות, אחרת ישקע.`,[t.id],[n2],[W(`מילוי בשכבות מהודקות`,`שכבות דקות עם בדיקת הידוק.`,[`יציב`],[`זמן`],{safety:5,cost:3,performance:5,expansion:4},[`רשום מפרט הידוק בתיק`,`בנה בשלבים`]),W(`להקטין גובה מילוי`,`מפלס נמוך יותר.`,[`פשוט`],[`משנה מפלסים`],{safety:4,cost:4,performance:3,expansion:3},[`שנה גובה בפאנל`],{type:`resize`,objectId:t.id,fields:{height:2}})])),t.componentType===`pipe`&&t.points.length>=2){let r=t.points[0],i=t.points[t.points.length-1],a=Math.hypot(i.x-r.x,i.y-r.y),o=a?Math.abs(S0(e.terrain.grid,i.x,i.y)-S0(e.terrain.grid,r.x,r.y))/a*100:0;o<.5&&n.push(i2(`pipe-slope`,`infrastructure`,`info`,`צנרת "${t.name}": שיפוע קרקע כ־${o.toFixed(2)}%`,`אם זו צנרת ניקוז בכוח הכבידה, שיפוע כמעט אפס עלול לגרום לעמידת מים. צנרת לחץ פחות רגישה.`,[t.id],[n2,`לא ידוע אם ניקוז או לחץ; גבהי צינור לא הוגדרו.`],[W(`לתכנן שיפוע ניקוז 1–2%`,`הנמכת קצה היציאה.`,[`זרימה טובה`],[`חפירה עמוקה יותר`],{safety:4,cost:3,performance:5,expansion:4},[`קבע מפלסי כניסה/יציאה`,`רשום בתיק`,`בדוק גבהי קרקע`]),W(`משאבה במקום כבידה`,`אם אי אפשר שיפוע.`,[`גמיש`],[`תחזוקה וחשמל`],{safety:3,cost:2,performance:4,expansion:3},[`הצב משאבה מהקטלוג`,`חבר חיבורים`])])),t.diameter<.08&&n.push(i2(`pipe-diameter`,`infrastructure`,`info`,`צנרת "${t.name}": קוטר קטן ${(t.diameter*1e3).toFixed(0)} מ״מ`,`קוטר קטן עלול להגביל ספיקה ולהיסתם בניקוז.`,[t.id],[n2,`ספיקה נדרשת לא הוגדרה.`],[W(`להגדיל קוטר ל־150 מ״מ`,`מרווח ספיקה וניקוי.`,[`פחות סתימות`],[`יקר יותר`],{safety:4,cost:3,performance:5,expansion:4},[`ראה תצוגה`,`אשר או שנה קוטר`],{type:`resize`,objectId:t.id,fields:{diameter:.15}}),W(`להשאיר ולהגדיר ספיקה`,`אם הספיקה קטנה, הקוטר מספיק.`,[`חוסך`],[`סיכון אם הספיקה תגדל`],{safety:3,cost:5,performance:3,expansion:2},[`רשום ספיקה נדרשת במאפיינים/תיק`])]))}[`tank`,`machine`,`robot`].includes(t.componentType)&&t.height/Math.max(Math.min(t.width,t.depth),.01)>3&&n.push(i2(`stability`,`industrial`,`warning`,`"${t.name}" גבוה וצר: ${t.height} מ׳ על בסיס ${Math.min(t.width,t.depth)} מ׳`,`גוף גבוה וצר רגיש להתהפכות ולרעידות בלי עיגון ליסוד.`,[t.id],[n2,`תלוי מסה ומרכז כובד.`],[W(`להוסיף יסוד/משטח עיגון`,`בסיס רחב וכבד.`,[`יציבות`],[`עלות`],{safety:5,cost:3,performance:5,expansion:3},[`ראה תצוגה`,`אשר או הצב יסוד בעצמך`],{type:`add-foundation`,objectId:t.id,center:r,width:t.width+1.5,depth:t.depth+1.5,height:.6}),W(`להרחיב בסיס`,`טביעה רחבה יותר.`,[`יציב יותר`],[`תופס שטח`],{safety:4,cost:4,performance:4,expansion:3},[`שנה רוחב/עומק בפאנל`],{type:`resize`,objectId:t.id,fields:{width:t.width*1.5,depth:t.depth*1.5}})])),t.category===`equipment`&&([`machine`,`tank`,`robot`].includes(t.componentType)||(t.engineering.massKg??0)>=1e3)&&!d2(e,t)&&n.push(i2(`equip-foundation`,`foundations`,`info`,`לציוד "${t.name}" אין יסוד/רצפה מתחתיו`,`מכונות ומיכלים צריכים בסיס יציב ומפולס, במיוחד עם רעידות או משקל.`,[t.id],[n2,`מסה/עומס לא תמיד הוגדרו.`],[W(`להוסיף משטח יסוד`,`מתחת לציוד.`,[`יציבות ופילוס`],[`עלות`],{safety:5,cost:3,performance:5,expansion:4},[`ראה תצוגה`,`אשר או הצב יסוד בעצמך`],{type:`add-foundation`,objectId:t.id,center:r,width:t.width+1,depth:t.depth+1,height:.5}),W(`להציב על רצפת מבנה קיימת`,`אם הרצפה מתוכננת לעומס.`,[`חוסך`],[`צריך בדיקת רצפה`],{safety:3,cost:4,performance:4,expansion:3},[`הזז מעל רצפה`,`רשום עומס מותר בתיק`])]));let i=[];t.engineering.material||i.push(`חומר`),t.category===`equipment`&&t.engineering.massKg===void 0&&i.push(`מסה`),[`machine`,`robot`,`pump`,`electrical-panel`].includes(t.componentType)&&t.engineering.powerKw===void 0&&i.push(`הספק`),[`pipe`,`tank`,`pump`,`valve`].includes(t.componentType)&&t.engineering.pressureBar===void 0&&i.push(`לחץ עבודה`),i.length&&n.push(i2(`missing-props`,t.category===`infrastructure`?`infrastructure`:`industrial`,`info`,`ל"${t.name}" חסרים מאפיינים: ${i.join(`, `)}`,`בלי מאפיינים אי אפשר לבדוק עומסים, חיבורים ובטיחות ברצינות. היועץ לא ממציא ערכים.`,[t.id],[n2],[W(`למלא מאפיינים בפאנל`,`בחר את הרכיב ומלא חומר/מסה/הספק/לחץ.`,[`בדיקות מדויקות יותר`],[`דורש נתוני יצרן`],{safety:5,cost:5,performance:5,expansion:5},[`בחר את הרכיב`,`מלא מאפיינים הנדסיים`,`בדוק שוב`]),W(`לרשום כהנחה בתיק`,`ערך משוער מסומן כהנחה, לא כעובדה.`,[`ממשיכים לתכנן`],[`אי־ודאות`],{safety:3,cost:5,performance:3,expansion:4},[`הוסף הערת הנחה בתיק ההנדסי`])]))}let c=i.filter(e=>e.componentType===`column`);if(c.length>=2){let e=0,t=[];for(let n=0;n<c.length;n++)for(let r=n+1;r<c.length;r++){let i=Math.hypot(c[n].center.x-c[r].center.x,c[n].center.y-c[r].center.y);i>e&&(e=i,t[0]=c[n].id,t[1]=c[r].id)}if(e>12){let r=c.find(e=>e.id===t[0]),i=c.find(e=>e.id===t[1]);n.push(i2(`column-spacing`,`structural`,`info`,`מרווח עמודים גדול: ${e.toFixed(1)} מ׳`,`מפתח גדול בין עמודים דורש קורות/גג חזקים. לפעמים זה רצוי לאולם פתוח.`,t,[n2],[W(`להוסיף עמוד באמצע`,`מקצר מפתח.`,[`שלד קל יותר`],[`עמוד בחלל`],{safety:5,cost:4,performance:4,expansion:3},[`ראה תצוגה`,`אשר או הצב עמוד בעצמך`],{type:`add-column`,center:{x:(r.center.x+i.center.x)/2,y:(r.center.y+i.center.y)/2},height:Math.max(r.height,i.height)}),W(`להשאיר מפתח פתוח עם קורת פלדה`,`אולם פתוח לתנועת מלגזות.`,[`גמישות תפעולית`],[`פלדה יקרה`],{safety:4,cost:2,performance:5,expansion:5},[`רשום חומר פלדה והנחות בתיק`,`התייעץ על קורה`])]))}}let l=i.flatMap(e=>e.ports.map(t=>({obj:e,port:t,x:e.center.x+t.offset.x,y:e.center.y+t.offset.y})));for(let e of i)e.ports.length&&e.ports.filter(t=>!l.some(n=>n.obj.id!==e.id&&Math.hypot(n.x-(e.center.x+t.offset.x),n.y-(e.center.y+t.offset.y))<1.5)).length===e.ports.length&&n.push(i2(`ports-unconnected`,`infrastructure`,`info`,`כל החיבורים של "${e.name}" לא מחוברים (${e.ports.length})`,`נקודות חיבור בלי שותף קרוב: צנרת/חשמל/חומר לא זורמים לשום מקום.`,[e.id],[n2,`חיבור נחשב לפי קרבה במודל בלבד.`],[W(`לחבר בצנרת/תעלה`,`שרטט קו בין החיבורים.`,[`מערכת שלמה`],[`דורש תכנון מסלול`],{safety:4,cost:3,performance:5,expansion:4},[`בחר צנרת/תעלת כבלים מהקטלוג`,`שרטט בין הרכיבים`,`הגדר סוג חיבור`]),W(`לקרב רכיבים`,`מיקום קרוב מקצר חיבורים.`,[`פחות צנרת`],[`צפיפות ותחזוקה`],{safety:3,cost:4,performance:4,expansion:3},[`גרור רכיבים קרוב יותר`,`שמור מרווח תחזוקה`])]));let u=C0(e.terrain.grid);u.maxSlopePct>8&&n.push(i2(`terrain-slope`,`civil`,`warning`,`שיפוע קרקע מרבי ${u.maxSlopePct.toFixed(1)}%`,`שיפוע תלול מקשה על מבנים, כבישים וניקוז ועלול לגרום סחף.`,[],[n2,`טופוגרפיה כפי שהוגדרה במודל.`],[W(`ליצור משטחי מפלס מדורגים`,`טרסות שטוחות לכל אזור.`,[`מבנים על שטוח`],[`קירות תמך`],{safety:5,cost:3,performance:5,expansion:4},[`הצב משטחי מפלס`,`קבע גבהים`,`בדוק ניקוז`]),W(`למתן שיפוע בעבודות עפר`,`חפירה/מילוי לאיזון.`,[`שטח אחיד`],[`הרבה עפר`],{safety:4,cost:2,performance:5,expansion:5},[`סמן חפירה ומילוי`,`אזן כמויות`,`הדק מילוי`])]));for(let t of r.filter(e=>e.kind===`level`)){let r=o2(t),i=S0(e.terrain.grid,r.x,r.y);Math.abs(t.elevation-i)>2&&n.push(i2(`level-diff`,`earthworks`,`info`,`מפלס "${t.name}" בגובה ${t.elevation} מ׳, הקרקע שם כ־${i.toFixed(1)} מ׳`,`הפרש גדול דורש מילוי/חפירה וקירות תמך, וגישה בשיפוע מתאים.`,[t.id],[n2],[W(`להתקרב למפלס הקרקע`,`פחות עבודות עפר.`,[`זול ויציב`],[`אולי לא מתאים לתפעול`],{safety:4,cost:4,performance:4,expansion:4},[`שנה גובה מפלס בפאנל`,`בדוק גישת רכב`]),W(`קיר תמך ורמפה`,`לשמור מפלס עם תמיכה וגישה.`,[`שומר תכנון`],[`יקר`],{safety:4,cost:2,performance:5,expansion:3},[`סמן קיר תמך`,`תכנן רמפה בשיפוע נוח`,`תעד בתיק`])]))}for(let e of i.filter(e=>e.componentType===`floor`))e.thickness<.15&&n.push(i2(`floor-thin`,`floors`,`info`,`רצפה "${e.name}" דקה: ${(e.thickness*100).toFixed(0)} ס״מ`,`רצפת מפעל למכונות/מלגזות לרוב עבה יותר ומזוינת.`,[e.id],[n2,`עומס רצפה לא הוגדר.`],[W(`לעבות ל־20 ס״מ`,`בסיס סביר לבדיקה ראשונית.`,[`חוזק`],[`יותר בטון`],{safety:4,cost:3,performance:5,expansion:4},[`שנה עובי בפאנל`],{type:`resize`,objectId:e.id,fields:{thickness:.2}}),W(`להגדיר עומס רצפה קודם`,`מלגזה/מכונה קובעות עובי וזיון.`,[`תכנון נכון`],[`דורש נתונים`],{safety:5,cost:4,performance:5,expansion:5},[`רשום עומסים בתיק`,`מלא חומר רצפה`])]));for(let e of i.filter(e=>e.hall)){let t=e.hall.role,r=e.hall.openings??[];if(t===`hall`){let t=Math.min(e.width,e.depth),a=e.hall.columnSpacing??0;(t>36||a>12)&&n.push(i2(`hall-span`,`steel`,`warning`,`מפתח אולם גדול ב"${e.name}": ${t.toFixed(0)} מ׳, מרווח עמודים ${a||`פינות בלבד`} מ׳`,`מפתח גדול נותן אולם פתוח אבל דורש שלד פלדה/מסבכים חזקים ובדיקת מהנדס קונסטרוקציה.`,[e.id],[n2],[W(`להקטין מרווח עמודים`,`עמודים נוספים בהיקף מקלים על הגג.`,[`שלד קל יותר`],[`עמודים בתוך שטח עבודה`],{safety:5,cost:4,performance:4,expansion:4},[`בחר את האולם`,`הקטן מרווח עמודים בפאנל`,`בדוק שוב`]),W(`מסבכי פלדה למפתח מלא`,`לשמור אולם פתוח לגמרי עם מסבכים.`,[`אין עמודים בפנים`],[`יקר ודורש תכנון`],{safety:4,cost:2,performance:5,expansion:5},[`רשום דרישת מסבכים בתיק`,`התייעץ עם מהנדס`]),W(`לחלק לשני אולמות`,`שני מפתחים קטנים יותר.`,[`שלד פשוט`],[`קיר באמצע`],{safety:5,cost:3,performance:3,expansion:3},[`הוסף שורת עמודים/מחיצה באמצע`,`בדוק זרימה`])])),r.length||n.push(i2(`hall-no-gate`,`architecture`,`warning`,`לאולם "${e.name}" אין שער או דלת בקירות החוץ`,`בלי פתחים אי אפשר להכניס ציוד, אנשים ומלגזות, ואין מילוט.`,[e.id],[n2],[W(`להוסיף שער גלילה`,`פתח רחב לציוד ומלגזה בקיר חוץ.`,[`גישה מלאה`],[`דורש משקוף חזק`],{safety:5,cost:3,performance:5,expansion:4},[`בחר את האולם`,`בכלי דלת־מעבר לחץ על קיר חוץ`,`בחר שער גלילה`]),W(`דלתות רחבות בכמה צדדים`,`מילוט וגישה מכמה כיוונים.`,[`בטיחות`],[`יותר פתחים לאטום`],{safety:5,cost:3,performance:4,expansion:4},[`הוסף דלת רחבה בכל צד עבודה`,`בדוק מרחקי מילוט`])]));let o=i.filter(t=>!t.hall&&t.height>e.height-.5&&yy(o2(t),vy(e)));for(let t of o)n.push(i2(`hall-height`,`industrial`,`warning`,`"${t.name}" גבוה כמעט כמו האולם (${t.height} מ׳ מול ${e.height} מ׳)`,`אין מרווח לתאורה, תעלות, מנוף או תחזוקה מעל הציוד.`,[e.id,t.id],[n2],[W(`להגביה את האולם`,`מרווח שירות מעל הציוד.`,[`גישה ותחזוקה`],[`שלד גבוה יותר`],{safety:5,cost:3,performance:5,expansion:5},[`בחר את האולם`,`הגדל גובה בפאנל`]),W(`להוציא ציוד גבוה החוצה`,`מיכלים גבוהים בחצר עם גישה.`,[`אולם נמוך יותר`],[`חשוף למזג אוויר`],{safety:4,cost:4,performance:4,expansion:4},[`גרור את הציוד החוצה`,`בדוק יסוד וניקוז`])]))}if(t===`room`&&!r.length&&n.push(i2(`room-no-door`,`architecture`,`warning`,`לחדר "${e.name}" (${(e.width*e.depth).toFixed(0)} מ״ר) אין דלת או מעבר`,`חדר סגור לגמרי: אי אפשר להיכנס, לצאת במילוט או להכניס ציוד.`,[e.id],[n2],[W(`להוסיף דלת רגילה`,`כניסה לאנשים בקיר החדר.`,[`גישה ומילוט`],[`פתח בקיר`],{safety:5,cost:5,performance:4,expansion:4},[`בחר את החדר`,`בכלי דלת־מעבר לחץ על קיר`,`בחר דלת רגילה`]),W(`מעבר פתוח רחב`,`זרימה חופשית בין חדרים.`,[`תנועה קלה`],[`אין הפרדה/אטימה`],{safety:4,cost:5,performance:5,expansion:5},[`הוסף מעבר פתוח`,`בדוק הפרדת אש/רעש`]),W(`דלת רחבה לציוד`,`להכניס מכונות ועגלות.`,[`גישת ציוד`],[`דלת גדולה ויקרה`],{safety:5,cost:3,performance:5,expansion:4},[`הוסף דלת רחבה`,`בדוק רוחב מול הציוד`])])),t===`room`&&r.length&&r.every(e=>e.width<.9)&&n.push(i2(`room-egress`,`architecture`,`warning`,`הפתחים בחדר "${e.name}" צרים מ־0.9 מ׳`,`מעבר צר מקשה על מילוט, עגלה וציוד.`,[e.id],[n2],[W(`להרחיב פתח קיים`,`דלת רחבה יותר באותו קיר.`,[`מילוט נוח`],[`חיתוך גדול יותר`],{safety:5,cost:4,performance:5,expansion:4},[`בחר את החדר`,`הרחב את הפתח בפאנל`]),W(`להוסיף פתח שני`,`שני כיווני יציאה.`,[`בטיחות`],[`עוד פתח`],{safety:5,cost:4,performance:4,expansion:4},[`הוסף דלת בקיר נגדי`,`בדוק מסלול מילוט`])])),t===`mezzanine`){let t=e.hall.elevation??e.height;t<3.2&&n.push(i2(`mezzanine-clearance`,`industrial`,`warning`,`גובה חופשי מתחת למפלס "${e.name}" רק ${t.toFixed(1)} מ׳`,`מתחת למפלס צריך גובה לאנשים, מלגזה או ציוד, ומעליו גובה עבודה ומעקה.`,[e.id],[n2],[W(`להעלות את המפלס`,`גובה חופשי נוח למטה.`,[`עבודה בטוחה`],[`מדרגות ארוכות יותר`],{safety:5,cost:3,performance:5,expansion:4},[`בחר את המפלס`,`הגדל גובה בפאנל`]),W(`מפלס לאחסון קל בלבד`,`בלי שהיית אנשים ממושכת למטה.`,[`בלי שינוי שלד`],[`מגביל שימוש`],{safety:3,cost:5,performance:3,expansion:3},[`סמן שימוש בתיק`,`בדוק מעקה ומדרגות`])])),e.engineering.specs?.[`עומס רצפה`]||n.push(i2(`mezzanine-load`,`floors`,`info`,`עומס הרצפה של מפלס "${e.name}" לא הוגדר`,`בלי עומס מוגדר (ק״ג/מ״ר) אי אפשר לבדוק אם המפלס נושא ציוד או רק אנשים.`,[e.id],[n2],[W(`להגדיר עומס רצפה`,`לרשום עומס מתוכנן במאפיינים.`,[`בדיקה אפשרית`],[`דורש החלטה`],{safety:5,cost:5,performance:5,expansion:5},[`בחר את המפלס`,`מלא מאפיינים הנדסיים`,`רשום בתיק`]),W(`מפלס אנשים בלבד`,`משרדים/מעבר בלי ציוד כבד.`,[`שלד קל`],[`אין אחסון כבד`],{safety:4,cost:4,performance:3,expansion:3},[`סמן שימוש בתיק`,`אל תציב ציוד כבד עליו`])]))}t===`partition`&&e.height>0&&e.thickness>0&&e.height/e.thickness>40&&n.push(i2(`partition-slender`,`structural`,`warning`,`מחיצה "${e.name}" גבוהה ודקה: ${e.height} מ׳ על ${(e.thickness*100).toFixed(0)} ס״מ`,`מחיצה דקה וגבוהה עלולה להתנדנד; צריך חיזוק לתקרה או עמודי ביניים.`,[e.id],[n2],[W(`לעבות מחיצה`,`עובי גדול יותר יציב יותר.`,[`יציבות`],[`תופס מקום`],{safety:5,cost:4,performance:4,expansion:4},[`בחר את המחיצה`,`הגדל עובי בפאנל`]),W(`חיזוק לתקרה/שלד`,`קשירה עליונה בלי לעבות.`,[`שומר שטח`],[`תלוי בתקרה`],{safety:4,cost:4,performance:5,expansion:4},[`רשום חיזוק בתיק`,`בדוק גובה תקרה`])]))}for(let e of i.filter(e=>!e.hall&&(e.engineering.massKg??0)>0)){let t=Math.max(.1,e.width*e.depth),r=(e.engineering.massKg??0)/t;r>2e3&&n.push(i2(`floor-load`,`floors`,`warning`,`עומס רצפה גבוה מתחת ל"${e.name}": כ־${r.toFixed(0)} ק״ג/מ״ר`,`עומס מרוכז עלול לסדוק רצפה או לשקוע בלי יסוד/משטח פיזור מתאים.`,[e.id],[n2,`מסה מהמאפיינים במודל.`],[W(`משטח פיזור/יסוד מתחת`,`מפזר עומס על שטח גדול יותר.`,[`מגן על רצפה`],[`עלות`],{safety:5,cost:3,performance:5,expansion:4},[`הצב יסוד/רצפה מתחת לציוד`,`בדוק שוב`]),W(`להעביר לאזור רצפה מחוזקת`,`אזור כבד מתוכנן מראש.`,[`סידור נכון`],[`מגביל מיקום`],{safety:5,cost:4,performance:4,expansion:3},[`סמן אזור עומס כבד`,`גרור ציוד לשם`])]))}let d=n;t.scope===`selected`&&t.selectedId&&(d=d.filter(e=>e.objectIds.includes(t.selectedId))),t.domain&&t.domain!==`all`&&(d=d.filter(e=>e.domain===t.domain));let f={critical:0,warning:1,info:2};return d.sort((e,t)=>f[e.severity]-f[t.severity])}function m2(e,t){let n=t.action;if(n.type===`none`)return null;if(n.type===`add-foundation`)return{label:t.title,center:n.center,width:n.width,depth:n.depth,height:n.height,rotationDeg:0};if(n.type===`add-column`)return{label:t.title,center:n.center,width:.5,depth:.5,height:n.height,rotationDeg:0};let r=oy(e,n.objectId);if(!r)return null;let i=o2(r),a=s2(r);if(n.type===`move`)return{label:t.title,center:{x:i.x+n.dx,y:i.y+n.dy},width:a.width,depth:a.depth,height:Math.max(c2(r),.5),rotationDeg:r.rotationDeg};let o=n.fields.width??(`width`in r?r.width:a.width),s=n.fields.depth??(`depth`in r?r.depth:a.depth),c=n.fields.height??Math.max(c2(r),.5);return{label:t.title,center:i,width:o,depth:s,height:c,rotationDeg:r.rotationDeg}}function h2(e,t,n){if(!n)return!1;let r=t.action;if(r.type===`none`)return!1;if(r.type===`move`){let t=oy(e,r.objectId);if(!t)return!1;cy(t,r.dx,r.dy)}else if(r.type===`resize`){let t=oy(e,r.objectId);if(!t)return!1;for(let[e,n]of Object.entries(r.fields))e in t&&(t[e]=n)}else r.type===`add-foundation`?ay(e,{kind:`component`,layer:`structure`,category:`structure`,componentType:`foundation`,shape:`box`,name:`יסוד (באישור המשתמש)`,color:`#9ca3af`,rotationDeg:0,center:r.center,points:[],width:r.width,depth:r.depth,height:r.height,diameter:0,thickness:r.height,ports:[],engineering:{},behavior:{enabled:!1,simulation:null}}):r.type===`add-column`&&ay(e,{kind:`component`,layer:`structure`,category:`structure`,componentType:`column`,shape:`box`,name:`עמוד (באישור המשתמש)`,color:`#6b7280`,rotationDeg:0,center:r.center,points:[],width:.5,depth:.5,height:r.height,diameter:0,thickness:.5,ports:[],engineering:{},behavior:{enabled:!1,simulation:null}});return wy(e,`change`,t.title,t.summary,`בוצע לאחר אישור מפורש של המשתמש בממשק.`),!0}var g2=[{id:`construction`,name:`יועץ בנייה הנדסי`,expertise:`אדריכלות תעשייתית, אזרחית, קונסטרוקציה, עפר, יסודות, בטון, פלדה, גגות, רצפות, תשתיות`,simple:`מלווה אותך בבניית המבנים והקרקע: יציבות, מידות, מפלסים וחיבורים.`},{id:`mechanical`,name:`יועץ מכני ותהליך`,expertise:`מכונות, מיכלים, משאבות, מסועים, רובוטים, זרימת תהליך ותחזוקה`,simple:`בודק שהציוד נגיש לתחזוקה, מחובר נכון ושהתהליך זורם בלי צווארי בקבוק.`},{id:`electrical`,name:`יועץ חשמל ובקרה`,expertise:`לוחות חשמל, שנאים, גנרטורים, תעלות כבלים, הספקים ובקרה`,simple:`בודק הספקים, מרחקי בטיחות מחשמל והפרדה בין חשמל למים.`},{id:`safety`,name:`יועץ בטיחות`,expertise:`מרחקי בטיחות, יציאות, גישה, חומרים וציוד מסוכן, תנועת רכב ואנשים`,simple:`מחפש סיכונים: מרווחים קטנים מדי, יציאות חסומות וציוד מסוכן קרוב לאנשים.`},{id:`logistics`,name:`יועץ לוגיסטיקה ותפעול`,expertise:`כבישים, פריקה וטעינה, חניות, זרימת חומר, אחסון והרחבה`,simple:`בודק שמשאיות, מלגזות וחומר זזים במפעל בלי להיתקע ובלי לחסום הרחבה.`}],_2=`בדיקה ראשונית בלבד מהנתונים במודל — לא חישוב מאומת ולא תחליף לאיש מקצוע מוסמך בתחום.`,v2=0,G=(e,t,n,r,i,a,o={type:`none`})=>({id:`team-sol-${++v2}`,title:e,summary:t,pros:n,cons:r,scores:i,steps:a,action:o}),y2=(e,t,n,r,i,a,o)=>({id:`team-${e}-${++v2}`,code:e,domain:`industrial`,severity:t,title:n,detail:r,objectIds:i,assumptions:a,solutions:o}),b2=e=>{let t=vy(e),n=t.map(e=>e.x),r=t.map(e=>e.y);return{minX:Math.min(...n),maxX:Math.max(...n),minY:Math.min(...r),maxY:Math.max(...r)}},x2=e=>`center`in e?e.center:{x:(b2(e).minX+b2(e).maxX)/2,y:(b2(e).minY+b2(e).maxY)/2};function S2(e,t){let n=b2(e),r=b2(t),i=Math.max(0,Math.max(n.minX-r.maxX,r.minX-n.maxX)),a=Math.max(0,Math.max(n.minY-r.maxY,r.minY-n.maxY));return Math.hypot(i,a)}var C2=e=>e.objects.filter(e=>e.kind===`component`),w2=(e,...t)=>C2(e).filter(e=>t.includes(e.componentType)),T2=[`machine`,`robot`,`conveyor`,`tank`,`tank-vertical`,`tank-horizontal`,`pump`,`valve`,`valve-ball`,`valve-gate`,`valve-control`,`heat-exchanger`,`compressor`,`motor`,`silo`,`mixer`,`filter`,`custom`,`imported`];function E2(e){let t=[],n=C2(e).filter(e=>e.category===`equipment`||T2.includes(e.componentType));n.length||t.push(y2(`mech-empty`,`info`,`אין עדיין ציוד מכני במודל`,`הצב מכונות, מיכלים או מסועים מהקטלוג או מהספרייה, ואבדוק גישה, חיבורים וזרימה.`,[],[_2],[G(`להתחיל מציוד עיקרי`,`הצב את המכונה/מיכל המרכזיים קודם.`,[`סדר תהליך ברור`],[`דורש החלטת תהליך`],{safety:4,cost:5,performance:5,expansion:5},[`בחר רכיב מהקטלוג`,`הצב בעצמך`,`מלא מאפיינים`]),G(`לסמן קודם אזור תפעול`,`אזור לציוד לפני הצבה.`,[`מרווחים מתוכננים`],[`עוד לא פיזי`],{safety:4,cost:5,performance:4,expansion:5},[`סמן שטח תפעול`,`הצב ציוד בתוכו`])]));for(let e=0;e<n.length;e++)for(let r=e+1;r<n.length;r++){let i=n[e],a=n[r],o=S2(i,a);o>0&&o<1&&t.push(y2(`mech-clearance`,`warning`,`מרווח תחזוקה קטן בין "${i.name}" ל"${a.name}": ${o.toFixed(1)} מ׳`,`פחות ממטר בין מכונות מקשה על גישה, פירוק חלקים וניקוי, ומסוכן בזמן עבודה.`,[i.id,a.id],[_2,`מרווח נדרש תלוי יצרן וסוג תחזוקה.`],[G(`להרחיק את "${a.name}"`,`הזזה עד מרווח של כ־1.5 מ׳ לפחות.`,[`גישה נוחה`],[`תופס שטח`],{safety:5,cost:5,performance:5,expansion:3},[`ראה תצוגה מקדימה`,`אשר או גרור בעצמך`],{type:`move`,objectId:a.id,dx:1.5-o,dy:0}),G(`לסדר בשורה עם מעבר תחזוקה`,`כל הציוד בשורה אחת ומעבר חופשי מצד אחד.`,[`תחזוקה מסודרת`],[`סידור מחדש`],{safety:5,cost:4,performance:5,expansion:4},[`סמן שטח תפעול`,`סדר ציוד בשורה`,`השאר מעבר`])]))}for(let e of n){let n=[];if(e.engineering.powerKw===void 0&&[`machine`,`robot`,`pump`,`compressor`,`motor`,`mixer`,`conveyor`].includes(e.componentType)&&n.push(`הספק`),e.engineering.massKg===void 0&&n.push(`מסה`),n.length&&t.push(y2(`mech-props`,`info`,`ל"${e.name}" חסרים ${n.join(` ו`)}`,`בלי הספק ומסה אי אפשר לבדוק חשמל, יסודות והרמה. היועץ לא ממציא נתוני יצרן.`,[e.id],[_2],[G(`למלא מנתוני יצרן`,`בחר את הרכיב ומלא מאפיינים.`,[`בדיקות אמיתיות`],[`דורש מסמכים`],{safety:5,cost:5,performance:5,expansion:5},[`בחר רכיב`,`מלא הספק ומסה`,`בדוק שוב`]),G(`לרשום הנחה בתיק`,`ערך משוער מסומן כהנחה.`,[`ממשיכים`],[`אי־ודאות`],{safety:3,cost:5,performance:3,expansion:4},[`הוסף הערת הנחה בתיק ההנדסי`,`בדוק שוב עם היועץ`])])),[`tank`,`tank-vertical`,`tank-horizontal`,`silo`,`mixer`].includes(e.componentType)){let n=e.ports.map(e=>e.name).join(` `);/ניקוז|פריקה/.test(n)||t.push(y2(`mech-drain`,`warning`,`ל"${e.name}" אין חיבור ניקוז/פריקה`,`מיכל בלי ניקוז קשה לרוקן, לנקות ולתחזק בבטחה.`,[e.id],[_2],[G(`להוסיף נקודת חיבור ניקוז`,`בפאנל הרכיב, בתחתית.`,[`ריקון וניקוי`],[`צריך צנרת ניקוז`],{safety:5,cost:5,performance:5,expansion:4},[`בחר את המיכל`,`הוסף חיבור בשם ניקוז`,`שרטט צנרת ניקוז`]),G(`פריקה מלמעלה במשאבה`,`אם אין ניקוז תחתון.`,[`בלי שינוי מיכל`],[`שאריות בתחתית`],{safety:3,cost:3,performance:3,expansion:3},[`הצב משאבה`,`חבר צנרת יניקה`])])),!/אוורור/.test(n)&&e.componentType!==`silo`&&t.push(y2(`mech-vent`,`info`,`ל"${e.name}" אין חיבור אוורור`,`מיכל סגור בלי אוורור עלול ליצור לחץ/וואקום במילוי וריקון.`,[e.id],[_2,`תלוי תוכן ולחץ.`],[G(`להוסיף אוורור`,`חיבור אוורור בגג המיכל.`,[`בטיחות לחץ`],[`פליטה לאוויר`],{safety:5,cost:5,performance:5,expansion:4},[`הוסף חיבור אוורור`,`קבע קוטר לפי ספיקה`]),G(`שסתום שחרור לחץ`,`למיכל לחץ/חומר מסוכן.`,[`הגנה`],[`יקר ודורש כיול`],{safety:5,cost:2,performance:5,expansion:3},[`הצב שסתום`,`רשום לחץ פתיחה במאפיינים`])]))}}let r=w2(e,`conveyor`);for(let e of r)n.some(t=>t.id!==e.id&&S2(e,t)<2)||t.push(y2(`mech-conveyor-flow`,`info`,`מסוע "${e.name}" לא מחובר לציוד קרוב`,`מסוע צריך מקור ויעד: מכונה, מיכל או אזור פריקה במרחק סביר.`,[e.id],[_2],[G(`לקרב למכונה/מיכל`,`חיבור זרימה קצר.`,[`זרימה ברורה`],[`צפיפות`],{safety:4,cost:5,performance:5,expansion:3},[`גרור מסוע או ציוד`,`שמור מרווח תחזוקה`]),G(`להאריך מסוע`,`עד נקודת היעד.`,[`בלי להזיז מכונות`],[`עלות ותחזוקה`],{safety:4,cost:3,performance:4,expansion:4},[`שנה אורך מסוע בפאנל`,`בדוק גובהי כניסה/יציאה`])]));return t}function e4(e){let t=[],n=w2(e,`electrical-panel`),r=w2(e,`cable-tray`),i=w2(e,`tank`,`tank-vertical`,`tank-horizontal`,`pump`,`pipe`,`mixer`,`filter`,`heat-exchanger`),a=C2(e).filter(e=>(e.engineering.powerKw??0)>0||[`machine`,`robot`,`pump`,`compressor`,`motor`,`mixer`,`conveyor`,`generator`,`transformer`].includes(e.componentType)),o=C2(e).reduce((e,t)=>e+(t.engineering.powerKw??0),0);a.length&&!n.length&&t.push(y2(`elec-no-panel`,`warning`,`יש ציוד חשמלי אבל אין לוח חשמל`,`ציוד עם מנועים צריך הזנה מלוח חשמל עם הגנות וניתוק.`,a.map(e=>e.id),[_2],[G(`להציב לוח חשמל`,`במקום נגיש ויבש, עם מרווח עבודה מלפנים.`,[`הזנה מסודרת`],[`תופס קיר/שטח`],{safety:5,cost:3,performance:5,expansion:4},[`הצב לוח חשמל מהקטלוג`,`השאר מרווח גישה`,`מלא הספק`]),G(`חדר חשמל נפרד`,`למפעל גדול עם שנאי/גנרטור.`,[`בטיחות והרחבה`],[`יקר`],{safety:5,cost:2,performance:5,expansion:5},[`סמן שטח שירות`,`בנה מבנה/חדר`,`הצב לוחות בפנים`])])),o>0&&t.push(y2(`elec-load`,`info`,`סך הספק מוגדר במודל: ${o.toFixed(1)} kW`,`זה סכום ההספקים שמילאת בלבד. ציוד בלי הספק לא נספר, ואין כאן חישוב עומס/כבלים מאומת.`,[],[_2,`מקדם ביקוש והתנעות לא נכללו.`],[G(`למלא הספק לכל ציוד`,`תמונת עומס מלאה.`,[`תכנון חשמל נכון`],[`דורש נתונים`],{safety:5,cost:5,performance:5,expansion:5},[`עבור רכיב־רכיב`,`מלא הספק מנתוני יצרן`]),G(`להשאיר מרווח הרחבה בלוח`,`מקום למפסקים עתידיים.`,[`הרחבה קלה`],[`לוח גדול יותר`],{safety:4,cost:3,performance:4,expansion:5},[`רשום מרווח מתוכנן בתיק`,`בדוק שוב עם היועץ`])]));for(let r of n){r.engineering.powerKw===void 0&&t.push(y2(`elec-panel-rating`,`info`,`ללוח "${r.name}" לא הוגדר הספק/זרם`,`בלי דירוג אי אפשר לבדוק אם הלוח מספיק לציוד.`,[r.id],[_2],[G(`למלא דירוג לוח`,`הספק או זרם ראשי במאפיינים.`,[`בדיקה אמיתית`],[`דורש תכנון חשמל`],{safety:5,cost:5,performance:5,expansion:4},[`בחר את הלוח`,`מלא הספק kW`]),G(`לרשום הנחת עומס בתיק`,`עד שיהיה תכנון חשמל.`,[`ממשיכים`],[`אי־ודאות`],{safety:3,cost:5,performance:3,expansion:3},[`הוסף הערת הנחה`,`בדוק שוב עם היועץ`])]));for(let e of i){let n=S2(r,e);n<2&&t.push(y2(`elec-wet`,`critical`,`לוח חשמל "${r.name}" קרוב למים/צנרת "${e.name}": ${n.toFixed(1)} מ׳`,`חשמל ומים קרובים מדי: סיכון קצר, חלודה וסכנת התחשמלות בדליפה.`,[r.id,e.id],[_2,`מרחק נדרש תלוי תקנות וסוג ציוד.`],[G(`להרחיק את הלוח`,`לפחות כמה מטרים מאזור רטוב.`,[`בטיחות`],[`כבלים ארוכים יותר`],{safety:5,cost:4,performance:4,expansion:3},[`ראה תצוגה מקדימה`,`אשר או גרור בעצמך`],{type:`move`,objectId:r.id,dx:-(2.5-n),dy:0}),G(`מחיצה/חדר יבש`,`הפרדה פיזית עם ניקוז.`,[`שומר מיקום`],[`בנייה נוספת`],{safety:4,cost:2,performance:4,expansion:3},[`בנה קיר הפרדה`,`ודא ניקוז הרחק מהלוח`])]))}C2(e).some(e=>e.id!==r.id&&S2(r,e)===0&&!xy(vy(r),vy(e)))&&t.push(y2(`elec-access`,`warning`,`גישה ללוח "${r.name}" חסומה חלקית`,`מול לוח חשמל צריך מרווח עבודה פנוי לפתיחה ותחזוקה.`,[r.id],[_2],[G(`לפנות מרווח מול הלוח`,`אזור פנוי מסומן.`,[`עבודה בטוחה`],[`שטח שמור`],{safety:5,cost:5,performance:5,expansion:3},[`סמן שטח שירות מול הלוח`,`הזז חוסמים`]),G(`להזיז לוח לקיר פנוי`,`גישה חופשית.`,[`פתרון קבוע`],[`כבלים מחדש`],{safety:5,cost:3,performance:4,expansion:3},[`גרור לוח`,`בדוק תעלות כבלים`])]))}for(let n of r)for(let r of w2(e,`pipe`))xy(vy(n),vy(r))&&t.push(y2(`elec-tray-pipe`,`warning`,`תעלת כבלים "${n.name}" חוצה צנרת "${r.name}"`,`כבלים מעל/ליד צנרת מים: דליפה עלולה להגיע לחשמל. עדיף הפרדה או מעבר מוגן.`,[n.id,r.id],[_2,`גבהי מעבר לא הוגדרו.`],[G(`להסיט תעלה`,`מסלול נפרד מהצנרת.`,[`הפרדה בטוחה`],[`מסלול ארוך`],{safety:5,cost:4,performance:4,expansion:4},[`מחק ושרטט תעלה במסלול אחר`,`בדוק שוב עם היועץ`]),G(`מעבר בגובה שונה עם הגנה`,`תעלה מעל עם כיסוי וניקוז.`,[`שומר מסלול`],[`מורכב`],{safety:3,cost:3,performance:4,expansion:3},[`קבע גבהים`,`רשום הגנה בתיק`])]));for(let n of w2(e,`transformer`,`generator`)){let r=e.objects.filter(e=>e.kind===`building`&&S2(n,e)<3);r.length&&t.push(y2(`elec-heavy-near`,`warning`,`"${n.name}" קרוב למבנה "${r[0].name}"`,`שנאי/גנרטור צריכים מרווח אוורור, רעש, דלק ואש מהמבנה.`,[n.id,r[0].id],[_2],[G(`להרחיק מהמבנה`,`אזור שירות חיצוני עם גישה.`,[`בטיחות ואוורור`],[`כבלים ארוכים`],{safety:5,cost:4,performance:4,expansion:3},[`גרור לאזור שירות`,`סמן שטח שירות`]),G(`חדר/מבנה ייעודי עם אוורור`,`הפרדה ובידוד רעש.`,[`מסודר`],[`יקר`],{safety:4,cost:2,performance:5,expansion:3},[`בנה חדר שירות`,`תכנן אוורור ופליטה`])]))}return t}function t4(e){let t=[],n=e.objects.filter(e=>e.kind===`building`),r=e.objects.filter(e=>e.kind===`road`),i=e.objects.filter(e=>e.kind===`area`);for(let e of n){let n=r.some(t=>S2(e,t)<6),a=i.some(t=>S2(e,t)<6);!n&&!a&&t.push(y2(`safe-exit`,`warning`,`למבנה "${e.name}" אין כביש/שטח פתוח קרוב`,`יציאה מהמבנה צריכה להגיע לשטח פתוח בטוח, לא לתוך ציוד או קיר.`,[e.id],[_2,`מיקומי דלתות לא הוגדרו.`],[G(`לסמן כביש/שטח ליד המבנה`,`גישת חירום ורכב כיבוי.`,[`יציאה בטוחה`],[`שטח`],{safety:5,cost:4,performance:5,expansion:4},[`סמן כביש או שטח תפעול ליד המבנה`,`בדוק שוב עם היועץ`]),G(`לסמן שטח התכנסות`,`אזור פתוח בטוח בחוץ.`,[`חירום מסודר`],[`שטח שמור`],{safety:5,cost:5,performance:4,expansion:3},[`סמן שטח ירוק/כללי כהתכנסות`,`רשום בתיק`])]))}for(let r of w2(e,`tank`,`tank-vertical`,`tank-horizontal`,`silo`,`generator`))for(let e of n){let n=S2(r,e);n<5&&t.push(y2(`safe-hazard-distance`,`warning`,`"${r.name}" קרוב למבנה "${e.name}": ${n.toFixed(1)} מ׳`,`מיכל/סילו/גנרטור ליד מבנה: סיכון דליפה, אש או קריסה. מרחק נדרש תלוי חומר.`,[r.id,e.id],[_2,`תוכן המיכל לא הוגדר.`],[G(`להרחיק מהמבנה`,`אזור שירות נפרד עם מאצרה.`,[`בטיחות`],[`צנרת ארוכה`],{safety:5,cost:4,performance:4,expansion:3},[`גרור לאזור שירות`,`סמן מאצרה כשטח שירות`]),G(`מאצרה וקיר הפרדה`,`אם המרחק לא אפשרי.`,[`הגנה מקומית`],[`יקר`],{safety:4,cost:2,performance:4,expansion:2},[`בנה קיר הפרדה`,`סמן מאצרה`,`רשום חומר במיכל`])]))}for(let n of w2(e,`robot`))i.some(e=>S2(n,e)<3)||t.push(y2(`safe-robot`,`warning`,`לרובוט "${n.name}" אין אזור בטיחות מסומן`,`רובוט צריך אזור עבודה מוגדר, גידור/חיישנים ומרחק מאנשים.`,[n.id],[_2,`טווח הרובוט לא הוגדר.`],[G(`לסמן אזור בטיחות לרובוט`,`שטח תפעול סביב הרובוט.`,[`הפרדה מאנשים`],[`שטח שמור`],{safety:5,cost:5,performance:5,expansion:3},[`סמן שטח תפעול סביב הרובוט`,`השאר גישת תחזוקה`]),G(`גידור עם שער מבוקר`,`הגנה פיזית.`,[`בטיחות גבוהה`],[`עלות וגישה`],{safety:5,cost:2,performance:4,expansion:2},[`בנה קירות/גידור סביב`,`רשום בקרת שער בתיק`])]));let a=e.objects.filter(e=>e.kind===`building`||e.kind===`component`);for(let e=0;e<a.length;e++)for(let n=e+1;n<a.length;n++){let r=S2(a[e],a[n]);r>0&&r<.8&&t.push(y2(`safe-narrow-gap`,`info`,`מעבר צר בין "${a[e].name}" ל"${a[n].name}": ${r.toFixed(1)} מ׳`,`מעבר צר מדי לאדם, במיוחד בחירום או עם ציוד.`,[a[e].id,a[n].id],[_2],[G(`להרחיב מעבר`,`לפחות מטר פנוי.`,[`מעבר בטוח`],[`שטח`],{safety:5,cost:5,performance:4,expansion:3},[`גרור אחד מהם`,`מדוד שוב`]),G(`לסגור את המעבר לגמרי`,`למנוע כניסה למלכודת.`,[`אין מעבר מסוכן`],[`פחות גישה`],{safety:4,cost:4,performance:3,expansion:3},[`חבר/קרב עד סגירה`,`סמן בתיק`])]))}return n.length&&!i.some(e=>e.kind===`area`&&e.areaType===`ירוק`)&&t.push(y2(`safe-assembly`,`info`,`אין שטח התכנסות/ירוק מסומן`,`בחירום אנשים צריכים נקודת התכנסות פתוחה ובטוחה מחוץ למבנים.`,[],[_2],[G(`לסמן שטח התכנסות`,`שטח ירוק/כללי ליד כניסה.`,[`חירום מסודר`],[`שטח שמור`],{safety:5,cost:5,performance:4,expansion:3},[`סמן שטח ירוק`,`רשום כנקודת התכנסות בתיק`]),G(`להשתמש בחניה כהתכנסות`,`אם היא רחוקה ממבנים.`,[`בלי שטח נוסף`],[`רכבים מפריעים`],{safety:3,cost:5,performance:3,expansion:3},[`סמן חניה`,`רשום נוהל בתיק`])])),t}function n4(e){let t=[],n=e.objects.filter(e=>e.kind===`road`),r=e.objects.filter(e=>e.kind===`area`),i=r.filter(e=>e.kind===`area`&&e.areaType===`פריקה וטעינה`),a=r.filter(e=>e.kind===`area`&&e.areaType===`חניה`),o=e.objects.filter(e=>e.kind===`building`);n.length||t.push(y2(`log-no-road`,`warning`,`אין כביש גישה למגרש`,`בלי כביש אין כניסת משאית/מלגזה מסודרת.`,[],[_2],[G(`כביש מהכניסה לאזור פריקה`,`ציר תנועה ראשי אחד.`,[`זרימה ברורה`],[`שטח`],{safety:5,cost:4,performance:5,expansion:5},[`בחר כלי כביש`,`שרטט מהגבול פנימה`,`רוחב לפי רכב`]),G(`כביש היקפי`,`סביב המבנים לגישה מכל צד.`,[`גישה מלאה`],[`הרבה שטח`],{safety:5,cost:2,performance:5,expansion:4},[`שרטט היקף`,`שמור רדיוסי פנייה`])])),o.length&&!i.length&&t.push(y2(`log-no-loading`,`warning`,`אין אזור פריקה וטעינה`,`חומר נכנס ויוצא צריך שטח פריקה ליד מבנה/כביש, לא על הכביש עצמו.`,[],[_2],[G(`לסמן אזור פריקה ליד כביש`,`משטח למלגזה/משאית.`,[`תפעול מסודר`],[`שטח`],{safety:5,cost:5,performance:5,expansion:4},[`סמן שטח פריקה וטעינה`,`חבר לכביש`]),G(`רציף פריקה למבנה`,`רמפה בגובה משאית.`,[`פריקה מהירה`],[`בנייה`],{safety:4,cost:2,performance:5,expansion:3},[`בנה משטח מפלס ליד מבנה`,`קבע גובה רציף`])]));for(let e of i)n.length&&!n.some(t=>S2(e,t)<3)&&t.push(y2(`log-loading-road`,`warning`,`אזור פריקה "${e.name}" רחוק מכביש`,`משאית/מלגזה צריכה להגיע לפריקה בלי לחצות את כל המפעל.`,[e.id],[_2],[G(`לחבר כביש לפריקה`,`קטע כביש קצר.`,[`גישה ישירה`],[`שטח`],{safety:5,cost:4,performance:5,expansion:4},[`שרטט כביש עד האזור`,`בדוק שוב עם היועץ`]),G(`להזיז פריקה ליד כביש`,`מיקום תפעולי נכון.`,[`זרימה קצרה`],[`סידור מחדש`],{safety:4,cost:5,performance:5,expansion:3},[`גרור את שטח הפריקה`,`בדוק מרחק למבנה`])]));o.length&&!a.length&&t.push(y2(`log-no-parking`,`info`,`אין חניה מסומנת`,`רכבי עובדים/מבקרים צריכים חניה נפרדת מתנועת משאיות.`,[],[_2],[G(`לסמן חניה ליד כניסה`,`הפרדה ממשאיות.`,[`בטיחות`],[`שטח`],{safety:5,cost:5,performance:4,expansion:3},[`סמן שטח חניה`,`חבר לכניסה`]),G(`חניה בהרחבה בעתיד`,`לשמור מקום.`,[`שומר שטח פעיל`],[`תלוי הרחבה`],{safety:3,cost:4,performance:3,expansion:4},[`רשום בתיק`,`אל תבנה שם עדיין`])]));for(let e of n){if(e.kind!==`road`)continue;let n=py(e);e.width>=6&&n<15&&t.push(y2(`log-turning`,`info`,`כביש "${e.name}" קצר ורחב`,`בדוק שיש מקום פנייה למשאית בקצה, לא רק רוחב.`,[e.id],[_2,`סוג רכב לא הוגדר.`],[G(`לסמן שטח פנייה בקצה`,`משטח תמרון.`,[`פנייה בטוחה`],[`שטח`],{safety:5,cost:4,performance:5,expansion:3},[`סמן שטח תפעול בקצה הכביש`,`בדוק שוב עם היועץ`]),G(`כביש עובר במקום סגור`,`כניסה ויציאה נפרדות.`,[`בלי פניית פרסה`],[`שתי כניסות`],{safety:5,cost:3,performance:5,expansion:4},[`הארך כביש לגבול שני`,`בדוק שוב עם היועץ`])]))}let s=e.objects.filter(t=>Sy(e,t)!==`active`);s.length&&t.push(y2(`log-expansion`,`info`,`${s.length} אובייקטים חוסמים/מחוץ למגרש הפעיל`,`בנייה באזור ההרחבה או מחוץ למגרש פוגעת בהרחבה ובתנועה עתידית.`,s.map(e=>e.id),[_2],[G(`להחזיר למגרש הפעיל`,`ההרחבה נשארת נקייה.`,[`הרחבה חופשית`],[`צפיפות`],{safety:4,cost:5,performance:4,expansion:5},[`גרור אובייקטים פנימה`,`בדוק שוב`]),G(`לתעד כהרחבה מוקדמת`,`החלטה מודעת בתיק.`,[`יותר מקום עכשיו`],[`אין הרחבה`],{safety:3,cost:3,performance:4,expansion:1},[`רשום החלטה בתיק ההנדסי`,`בדוק שוב עם היועץ`])]));let c=[...w2(e,`machine`,`conveyor`,`tank`,`tank-vertical`,`silo`)];if(c.length>=3){let e=0;for(let t=1;t<c.length;t++)e+=Math.hypot(x2(c[t]).x-x2(c[t-1]).x,x2(c[t]).y-x2(c[t-1]).y);t.push(y2(`log-flow`,`info`,`אורך מסלול ציוד עיקרי כ־${e.toFixed(0)} מ׳ (לפי סדר ההצבה)`,`מסלול ארוך ומתפתל מבזבז זמן, אנרגיה ושטח. זרימה ישרה לרוב טובה יותר.`,c.map(e=>e.id),[_2,`סדר התהליך האמיתי לא הוגדר.`],[G(`לסדר ציוד בקו ישר`,`כניסה ← תהליך ← יציאה.`,[`זרימה קצרה`],[`סידור מחדש`],{safety:4,cost:4,performance:5,expansion:4},[`סמן שטח תפעול`,`סדר ציוד בשורה`]),G(`צורת U עם פריקה משותפת`,`כניסה ויציאה באותו צד.`,[`רציף אחד`],[`צפיפות ברציף`],{safety:4,cost:4,performance:4,expansion:3},[`סדר בצורת U`,`פריקה בקצה הפתוח`])]))}return t}function r4(e,t,n={}){v2=0;let r;switch(t){case`construction`:return p2(e,n);case`mechanical`:r=E2(e);break;case`electrical`:r=e4(e);break;case`safety`:r=t4(e);break;case`logistics`:r=n4(e)}n.scope===`selected`&&n.selectedId&&(r=r.filter(e=>e.objectIds.includes(n.selectedId)));let i={critical:0,warning:1,info:2};return r.sort((e,t)=>i[e.severity]-i[t.severity])}var i4=e=>JSON.parse(JSON.stringify(e)),a4={m:1,cm:.01,mm:.001,inch:.0254},o4=0;function s4(e=`box`){return{id:`part-${Date.now()}-${++o4}`,shape:e,width:2,depth:2,height:2,diameter:1,offset:{x:0,y:0,z:0},rotationDeg:0,color:`#3b82f6`}}function c4(e){let t=[];e.name?.trim()||t.push(`חסר שם לרכיב.`),e.source?.kind===`step-attachment`||e.mesh||e.parts&&e.parts.length||t.push(`רכיב צריך לפחות חלק יסוד אחד, או גאומטריה מיובאת.`);for(let n of e.parts??[]){for(let e of[`width`,`depth`,`height`,`diameter`])(!Number.isFinite(n[e])||n[e]<0)&&t.push(`מידה לא תקינה בחלק (${e}).`);n.shape===`box`&&(n.width<=0||n.depth<=0||n.height<=0)&&t.push(`תיבה צריכה רוחב, עומק וגובה גדולים מאפס.`),(n.shape===`cylinder`||n.shape===`sphere`||n.shape===`cone`||n.shape===`pipe`)&&(n.diameter<=0||n.height<=0)&&t.push(`גוף עגול צריך קוטר וגובה גדולים מאפס.`),[n.offset.x,n.offset.y,n.offset.z,n.rotationDeg].every(Number.isFinite)||t.push(`מיקום או סיבוב חלק לא תקינים.`)}for(let n of e.ports??[])n.name?.trim()||t.push(`לכל נקודת חיבור צריך שם.`);return[...new Set(t)]}function l4(e,t){let n=c4(t);if(n.length)throw Error(n.join(` `));let r=function(e,t){let n=new Date().toISOString();return{id:`lib-${e.nextLibraryId++}`,name:t.name.trim(),category:t.category,group:t.group,parts:i4(t.parts??[]),ports:i4(t.ports??[]),engineering:i4(t.engineering??{}),source:t.source??{kind:`user`},mesh:t.mesh?i4(t.mesh):void 0,dimensions:t.dimensions?i4(t.dimensions):void 0,createdAt:n,updatedAt:n}}(e,t);return e.library.push(r),wy(e,`change`,`רכיב חדש בספרייה: ${r.name}`,r.source.kind===`user`?`נבנה על ידי המשתמש מבונה הרכיבים.`:`יובא (${r.source.kind})${r.source.fileName?` מקובץ `+r.source.fileName:``}.`,`נשמר בספרייה. לא הוצב במפעל אוטומטית.`),r}var u4=(e,t)=>e.library.find(e=>e.id===t);function d4(e,t,n){let r=u4(e,t);if(!r)throw Error(`הרכיב לא נמצא בספרייה.`);let i=c4(n);if(i.length)throw Error(i.join(` `));return Object.assign(r,{name:n.name.trim(),category:n.category,parts:i4(n.parts??[]),ports:i4(n.ports??[]),engineering:i4(n.engineering??{}),updatedAt:new Date().toISOString()}),n.mesh&&(r.mesh=i4(n.mesh)),wy(e,`change`,`רכיב עודכן: ${r.name}`,`עריכה על ידי המשתמש בבונה הרכיבים.`,`מופעים קיימים במפעל לא שונו.`),r}function f4(e,t){let n=u4(e,t);if(!n)return null;let r=i4(n);return r.id=`lib-${e.nextLibraryId++}`,r.name=n.name+` (עותק)`,r.createdAt=r.updatedAt=new Date().toISOString(),e.library.push(r),r}function p4(e,t){let n=e.library.findIndex(e=>e.id===t);return n<0?!1:(e.library.splice(n,1),!0)}function m4(e,t=``,n,r=`all`){let i=t.trim().toLowerCase();return e.library.filter(e=>(!n||n===`all`||e.category===n)&&(r===`all`||(e.source.manufacturer??``)===r)&&(!i||e.name.toLowerCase().includes(i)||(e.group??``).toLowerCase().includes(i)||(e.source.manufacturer??``).toLowerCase().includes(i)||(e.source.model??``).toLowerCase().includes(i)))}var h4=e=>[...new Set(e.library.map(e=>e.source.manufacturer).filter(e=>!!e))].sort();function g4(e){if(e.dimensions)return{...e.dimensions};if(e.mesh){let t=e.mesh.bounds.size,n=a4[e.mesh.unit]*e.mesh.scale;return e.mesh.format===`glb`?{width:Math.max(t.x*n,.001),depth:Math.max(t.z*n,.001),height:Math.max(t.y*n,.001)}:{width:Math.max(t.x*n,.001),depth:Math.max(t.y*n,.001),height:Math.max(t.z*n,.001)}}if(!e.parts.length)return{width:2,depth:2,height:1};let t=1e9,n=-1e9,r=1e9,i=-1e9,a=0;for(let o of e.parts){let e=o.shape===`box`?o.width:o.diameter,s=o.shape===`box`?o.depth:o.diameter;t=Math.min(t,o.offset.x-e/2),n=Math.max(n,o.offset.x+e/2),r=Math.min(r,o.offset.y-s/2),i=Math.max(i,o.offset.y+s/2),a=Math.max(a,o.offset.z+o.height)}return{width:Math.max(n-t,.1),depth:Math.max(i-r,.1),height:Math.max(a,.1)}}function _4(e,t,n,r=`#3b82f6`){let i=u4(e,t);if(!i)throw Error(`הרכיב לא נמצא בספרייה.`);let a=g4(i);return ay(e,{kind:`component`,layer:i.category,category:i.category,componentType:i.mesh?`imported`:`custom`,shape:i.mesh?`imported`:`custom`,name:i.name,color:r,rotationDeg:0,center:n,points:[],width:a.width,depth:a.depth,height:a.height,diameter:0,thickness:0,ports:i4(i.ports),engineering:i4(i.engineering),behavior:{enabled:!1,simulation:null},customDefId:i.id,parts:i4(i.parts),mesh:i.mesh?i4(i.mesh):void 0,source:i4(i.source)})}var v4=e=>JSON.stringify({kind:`live-factory-component`,schema:1,component:e},null,2);function y4(e,t,n=``){let r;try{r=JSON.parse(t)}catch{throw Error(`הקובץ אינו JSON תקין.`)}let i=r.kind===`live-factory-component`?r.component:r;if(!i||typeof i.name!=`string`||!Array.isArray(i.parts))throw Error(`זה לא קובץ רכיב של LIVE-FACTORY. ייצא רכיב מהספרייה ונסה שוב.`);return l4(e,{name:i.name,category:i.category??`equipment`,group:i.group,parts:i.parts,ports:i.ports??[],engineering:i.engineering??{},mesh:i.mesh,source:{...i.source??{kind:`user`},kind:`imported-json`,fileName:n||i.source?.fileName}})}function b4(e,t){let n=e.toLowerCase().split(`.`).pop()??``;return[`json`,`stl`,`obj`,`glb`,`step`,`stp`].includes(n)?t>26214400?`הקובץ גדול מדי (${(t/1048576).toFixed(1)} MB). הגבול הוא 25 MB כדי לא להעמיס על האייפון.`:t===0?`הקובץ ריק.`:``:`סוג קובץ לא נתמך: .${n}. נתמכים JSON, STL, OBJ, GLB, STEP.`}function x4(e){if(!e.length)throw Error(`לא נמצאה גאומטריה בקובץ. בדוק שזה מודל תלת־ממדי תקין.`);if(e.length>6e5)throw Error(`המודל מפורט מדי לגרסה זו (יותר מדי משולשים). פשט את המודל ונסה שוב.`);if(!e.every(Number.isFinite))throw Error(`המודל מכיל ערכים לא תקינים.`);return e}function S4(e,t,n,r={}){let i=b4(t,n.byteLength);if(i)throw Error(i);let a=t.toLowerCase().split(`.`).pop()??``,o=r.name?.trim()||t.replace(/\.[^.]+$/,``),s={kind:`imported-model`,fileName:t,source:r.source,license:r.license,manufacturer:r.manufacturer,model:r.model};if(a===`json`)return y4(e,new TextDecoder().decode(n),t);if(a===`step`||a===`stp`)return l4(e,{name:o,category:r.category??`equipment`,parts:[],source:{...s,kind:`step-attachment`,note:`קובץ STEP נרשם כקובץ מקור מצורף בלבד. המרת גאומטריה מ־STEP טרם מומשה — לשלב הבא.`}});let c=a===`stl`?function(e){let t=new Uint8Array(e),n=new TextDecoder().decode(t.slice(0,Math.min(t.length,4096))),r=new DataView(e);if(e.byteLength>=84){let t=r.getUint32(80,!0);if(t>0&&84+t*50===e.byteLength){let e=[];for(let n=0;n<t;n++){let t=84+n*50+12;for(let n=0;n<3;n++)e.push(r.getFloat32(t+n*12,!0),r.getFloat32(t+n*12+4,!0),r.getFloat32(t+n*12+8,!0))}return x4(e)}}if(!/solid/i.test(n))throw Error(`קובץ STL לא תקין: לא בינארי ולא טקסטואלי.`);let i=[],a=/vertex\s+([-\d.eE+]+)\s+([-\d.eE+]+)\s+([-\d.eE+]+)/g,o=new TextDecoder().decode(t),s;for(;s=a.exec(o);)i.push(+s[1],+s[2],+s[3]);return x4(i)}(n):a===`obj`?function(e){let t=[],n=[];for(let r of e.split(/\r?\n/)){let e=r.trim().split(/\s+/);if(e[0]===`v`&&e.length>=4)t.push([+e[1],+e[2],+e[3]]);else if(e[0]===`f`&&e.length>=4){let r=e.slice(1).map(e=>{let n=parseInt(e.split(`/`)[0],10);return n>0?n-1:t.length+n});for(let e=1;e+1<r.length;e++)for(let i of[r[0],r[e],r[e+1]]){let e=t[i];if(!e)throw Error(`קובץ OBJ פגום: פנים מפנות לקודקוד שלא קיים.`);n.push(e[0],e[1],e[2])}}}return x4(n)}(new TextDecoder().decode(n)):function(e){let t=new DataView(e);if(e.byteLength<20||t.getUint32(0,!0)!==0x46546c67)throw Error(`קובץ GLB לא תקין: חסרה חתימת glTF.`);let n=12,r=null,i=null;for(;n+8<=e.byteLength;){let a=t.getUint32(n,!0),o=t.getUint32(n+4,!0),s=e.slice(n+8,n+8+a);o===0x4e4f534a?r=JSON.parse(new TextDecoder().decode(s)):o===5130562&&(i=s),n+=8+a}if(!r||!i)throw Error(`קובץ GLB חסר: לא נמצא JSON או נתונים בינאריים.`);let a=r,o=e=>{let t=a.accessors?.[e];if(!t)throw Error(`GLB פגום: accessor חסר.`);let n=a.bufferViews?.[t.bufferView];if(!n)throw Error(`GLB פגום: bufferView חסר.`);let r=t.componentType,o=t.count,s=t.type===`VEC3`?3:t.type===`VEC2`?2:1,c=(n.byteOffset??0)+(t.byteOffset??0),l=n.byteStride??0,u=new DataView(i),d=[],f=r===5126||r===5125?4:r===5123||r===5122?2:1;for(let e=0;e<o;e++)for(let t=0;t<s;t++){let n=c+e*(l||s*f)+t*f;d.push(r===5126?u.getFloat32(n,!0):r===5125?u.getUint32(n,!0):r===5123?u.getUint16(n,!0):r===5122?u.getInt16(n,!0):u.getUint8(n))}return d},s=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],c=(e,t)=>{let n=Array(16).fill(0);for(let r=0;r<4;r++)for(let i=0;i<4;i++)for(let a=0;a<4;a++)n[r*4+i]+=e[a*4+i]*t[r*4+a];return n},l=e=>{if(Array.isArray(e.matrix))return e.matrix;let t=e.translation??[0,0,0],n=e.scale??[1,1,1],[r,i,a,o]=e.rotation??[0,0,0,1],s=[1-2*(i*i+a*a),2*(r*i+a*o),2*(r*a-i*o),0,2*(r*i-a*o),1-2*(r*r+a*a),2*(i*a+r*o),0,2*(r*a+i*o),2*(i*a-r*o),1-2*(r*r+i*i),0,0,0,0,1],l=[n[0],0,0,0,0,n[1],0,0,0,0,n[2],0,0,0,0,1],u=[1,0,0,0,0,1,0,0,0,0,1,0,t[0],t[1],t[2],1];return c(u,c(s,l))},u=[],d=(e,t)=>{let n=a.nodes?.[e];if(!n)return;let r=c(t,l(n));if(typeof n.mesh==`number`)for(let e of a.meshes?.[n.mesh]?.primitives??[]){let t=e.attributes;if(t?.POSITION===void 0)continue;let n=o(t.POSITION),i=typeof e.indices==`number`?o(e.indices):Array.from({length:n.length/3},(e,t)=>t);for(let e of i){let t=n[e*3],i=n[e*3+1],a=n[e*3+2];u.push(r[0]*t+r[4]*i+r[8]*a+r[12],r[1]*t+r[5]*i+r[9]*a+r[13],r[2]*t+r[6]*i+r[10]*a+r[14])}}for(let e of n.children??[])d(e,r)},f=a.scenes?.[a.scene??0]?.nodes??(a.nodes??[]).map((e,t)=>t);for(let e of f)d(e,s());return x4(u)}(n),l={format:a,vertices:c,unit:r.unit??`m`,scale:r.scale&&r.scale>0?r.scale:1,origin:r.origin??{x:0,y:0,z:0},bounds:function(e){let t={x:1e18,y:1e18,z:1e18},n={x:-1e18,y:-1e18,z:-1e18};for(let r=0;r+2<e.length;r+=3)t.x=Math.min(t.x,e[r]),n.x=Math.max(n.x,e[r]),t.y=Math.min(t.y,e[r+1]),n.y=Math.max(n.y,e[r+1]),t.z=Math.min(t.z,e[r+2]),n.z=Math.max(n.z,e[r+2]);if(!e.length)throw Error(`לא נמצאה גאומטריה בקובץ.`);return{min:t,max:n,size:{x:n.x-t.x,y:n.y-t.y,z:n.z-t.z}}}(c)};return l4(e,{name:o,category:r.category??`equipment`,parts:[],mesh:l,source:s})}var C4=`2026-12-30`,w4=`דף נתונים/מפרט ציבורי. נלקחו עובדות ומידות מפורסמות בלבד, לגאומטריה פרמטרית מקורית. לא נלקח מודל CAD, שרטוט, לוגו או תמונה. זכויות היצרן/התקן נשמרות; יש לבדוק תנאים עדכניים באתר לפני הפצה מסחרית.`,T4=0,K=(e,t,n,r,i=0,a=0,o=0)=>({id:`rp-${++T4}`,shape:`box`,width:e,depth:t,height:n,diameter:0,offset:{x:i,y:a,z:o},rotationDeg:0,color:r}),E4=(e,t,n,r=0,i=0,a=0)=>({id:`rp-${++T4}`,shape:`cylinder`,width:e,depth:e,height:t,diameter:e,offset:{x:r,y:i,z:a},rotationDeg:0,color:n}),e3=(e,t,n,r=0,i=0,a=0)=>({id:`rp-${++T4}`,shape:`cone`,width:e,depth:e,height:t,diameter:e,offset:{x:r,y:i,z:a},rotationDeg:0,color:n}),t3=(e,t,n,r,i=0,a=0)=>({id:`rp-${++T4}`,shape:`pipe`,width:t,depth:e,height:t,diameter:e,offset:{x:i,y:a,z:r-t/2},rotationDeg:0,color:n}),q=(e,t,n=0,r=0,i=0)=>({id:`port-${e}`,name:e,type:t,offset:{x:n,y:r,z:i}}),J=e=>({name:e.name,category:e.category,group:e.group,parts:e.parts,ports:e.ports??[],engineering:e.engineering??{},dimensions:e.dimensions,source:{kind:`real-datasheet`,manufacturer:e.manufacturer,model:e.model,site:e.site,source:e.site,url:e.url,taken:e.taken,format:e.format??`דף נתונים ציבורי (HTML/PDF)`,checkedAt:C4,license:w4,note:e.note}}),n3=`#8a929c`,r3=`#3a4149`,i3=`#b8c0c8`,a3=`#2f6fb2`,o3=`#3d7a4a`,s3=[J({name:`כביש אספלט — נתיב 3.65 מ׳ עם שכבות`,category:`outdoor`,group:`כבישים`,manufacturer:`תקן/מפרט ציבורי (בריטניה)`,model:`נתיב 3.65 מ׳; מבנה כביש תעשייתי`,site:`North Yorkshire Council + SEMMMS (מפרט ציבורי)`,url:`https://edemocracy.northyorks.gov.uk/documents/s49918/NYC%20SPEC-NEW-SECTION%2007-00-Road%20Pavements.docx.html?CT=2`,taken:`רוחב נתיב 3.65 מ׳; שכבות: שחיקה 0.045, ביניים 0.090, בסיס 0.160, תת־בסיס 0.450, כיסוי ≥0.200 מ׳ (סה״כ ≥0.945 מ׳). אורך היחידה לבחירתך.`,dimensions:{width:10,depth:3.65,height:.945},parts:[K(10,3.65,.2,`#6b5a44`,0,0,-.945),K(10,3.65,.45,`#8a7a5f`,0,0,-.745),K(10,3.65,.16,`#5c5c5c`,0,0,-.295),K(10,3.65,.09,`#333333`,0,0,-.135),K(10,3.65,.045,`#222222`,0,0,-.045)],ports:[q(`המשך נתיב`,`חיבור קצה לקצה`,5,0,0),q(`שפה/ניקוז`,`קצה כביש`,0,1.825,0)],engineering:{specs:{"רוחב נתיב":`3.65 מ׳`,"עובי מבנה כולל":`≥0.945 מ׳`,משקל:`לא הוגדר`,"מקור רוחב נתיב":`http://www.semmms.info/wp-content/uploads/2016/06/Departures-Report-A6-MARR-PDF-84.9Kb.pdf`}},note:`גאומטריה פרמטרית לפי מפרט ציבורי בריטי. עובי שכבות/רוחב נתיב לפי תקן ישראלי: לא הוגדר במקור רשמי שנמצא — לא מוצג כתקן ישראלי. תנועה, CBR ושיפוע צדדי לפי תכנון הפרויקט.`}),J({name:`אבן שפה Marshalls Conservation X 145×255×915`,category:`outdoor`,group:`כבישים ומדרכות`,manufacturer:`Marshalls`,model:`Conservation X Kerb 145×255×915 (BS EN 1340:2003)`,site:`Marshalls (אתר יצרן)`,url:`https://media.marshalls.co.uk/image/upload/conservation_x_kerb_145x255_datasheet.pdf`,taken:`מידות עבודה 0.915×0.143×0.253 מ׳, משקל 83 ק״ג, בטון דחוס, צפיפות טיפוסית 2,300 ק״ג/מ״ק.`,dimensions:{width:.915,depth:.143,height:.253},parts:[K(.915,.143,.253,n3)],ports:[q(`קצה`,`חיבור קצה לקצה`,.457,0,.12),q(`פן כביש`,`מול אספלט`,0,-.07,.12)],engineering:{material:`בטון דחוס הידראולית`,massKg:83,specs:{שחיקה:`≤23 מ״מ`,"קפא־הפשר":`≤1.0 ק״ג/מ״ר ממוצע`,"בליטה מעל כביש":`לא הוגדר`,"מצע/חיזוק":`לא הוגדר`}}}),J({name:`תעלת ניקוז ACO Multiline V100 עם גריל D400`,category:`outdoor`,group:`ניקוז חוץ`,manufacturer:`ACO`,model:`ACO DRAIN Multiline V100 0.0 + גריל D400`,site:`ACO (אתר יצרן)`,url:`https://www.aco-malaysia.com/products/external-drainage/aco-drain-multiline`,taken:`יחידה 1.000×0.135×0.150 מ׳, 16.8 ק״ג; גריל 0.500×0.123 מ׳, 3.8 ק״ג, דרגת עומס D400.`,dimensions:{width:1,depth:.135,height:.15},parts:[K(1,.135,.13,`#7a7f85`),K(.5,.123,.02,r3,-.25,0,.13),K(.5,.123,.02,r3,.25,0,.13)],ports:[q(`כניסת גריל`,`מי גשם מלמעלה`,0,0,.15),q(`המשך תעלה`,`חיבור קצה לקצה`,.5,0,.07),q(`מוצא/בור איסוף`,`מידה ומיקום: לא הוגדר`,0,0,0)],engineering:{material:`בטון פולימרי, מסילה וגריל ברזל יצוק`,massKg:20.6,specs:{"דרגת עומס מערכת":`D400 (לפי הגריל)`,"ספיקה הידראולית":`לא הוגדר`,שיפוע:`לא הוגדר`}}}),J({name:`שוחה ומכסה Saint-Gobain PAM ULT-EMAX D400`,category:`outdoor`,group:`ניקוז חוץ`,manufacturer:`Saint-Gobain PAM`,model:`ULT-EMAX D400, מסגרת מרובעת, ref. 205763`,site:`Saint-Gobain PAM (אתר יצרן)`,url:`https://www.pamline.com/media/14066/download?inline`,taken:`פתח נקי 0.600×0.600 מ׳, מסגרת 0.806×0.806×0.100 מ׳, מכסה 27.3 ק״ג, סה״כ 80.0 ק״ג, EN 124 D400.`,dimensions:{width:.806,depth:.806,height:.1},parts:[K(.806,.806,.06,r3),K(.6,.6,.04,`#555b63`,0,0,.06)],ports:[q(`תא/צינור מתחת`,`עומק וחיבורי צנרת: לא הוגדר`,0,0,-.1),q(`מכסה`,`צירי, ניתן לנעילה`,0,0,.1)],engineering:{material:`ברזל רקיע 500/7 לפי EN 1563`,massKg:80,specs:{תקן:`EN 124 D400 — כבישים וחניה לכל רכב`,"עומק תא":`לא הוגדר`}},note:`שרטוט הדף מוגן בזכויות — נלקחו מידות בלבד, בלי שימוש בשרטוט.`}),J({name:`עמוד תאורה Valmont DS90 + גוף Philips ClearWay`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`Valmont + Philips/Signify`,model:`Round Tapered Steel DS90 (25 ft) + ClearWay gen2 BGP307 LED69-4S/740`,site:`Valmont ו־Signify (אתרי יצרנים)`,url:`https://webassets.valmont.com/valmontstaging/docs/default-source/vsna-specification-pages/rts-ds90-smthassembly-(spc7317).pdf`,taken:`גובה התקנה 7.620 מ׳, זרוע 2.108 מ׳, בסיס Ø0.163, קצה Ø0.061, עמוד 88.5 ק״ג; גוף 0.482×0.330×0.093 מ׳, 5.89 ק״ג, 40.5W, 6,160lm, 4000K, IP66.`,dimensions:{width:2.108,depth:.33,height:7.713},parts:[E4(.163,7.62,n3),K(2.108,.08,.08,n3,1.054,0,7.54),K(.482,.33,.093,r3,2,0,7.62)],ports:[q(`בסיס ברגי עיגון`,`יסוד: לא הוגדר`,0,0,0),q(`הזנת חשמל`,`גודל כבל: לא הוגדר`,0,0,.46),q(`חיבור גוף`,`Ø0.048–0.060 מ׳ מתכוונן`,2,0,7.62)],engineering:{material:`פלדה ASTM A595 Gr.A / A572 Gr.55; גוף אלומיניום יצוק`,massKg:94.4,powerKw:.0405,specs:{"שטף אור":`6,160 lm`,אטימות:`IP66, IK09`,"תכנון רוח/קרקע בישראל":`לא הוגדר`,"מקור גוף התאורה":`https://www.assets.signify.com/is/content/Signify/910925864590_EU.en_GB.PROF.FP`}}}),J({name:`גדר Betafence Nylofor 3D — פאנל 2.50×2.03`,category:`outdoor`,group:`גידור ושערים`,manufacturer:`Betafence`,model:`Nylofor 3D, פאנל 2.500×2.030 מ׳`,site:`Betafence (קטלוג יצרן, מאוחסן ב־SpecifiedBy)`,url:`https://www.specifiedby.com/betafence/nylofor-3d/Betafence_Nylofor-3D_Brochures_Betafence-Nylofor-3D-ENG.pdf`,taken:`פאנל 2.500×2.030 מ׳, רשת 0.200×0.050, חוט Ø0.005; עמוד 0.060×0.060, אורך 2.600 מ׳ לגדר 2.03.`,dimensions:{width:2.5,depth:.06,height:2.03},parts:[K(2.5,.02,2.03,o3,0,0,0),K(.06,.06,2.03,o3,-1.25,0,0),K(.06,.06,2.03,o3,1.25,0,0)],ports:[q(`עמוד/יסוד`,`גודל יסוד: לא הוגדר`,-1.25,0,0),q(`המשך פאנל`,`מחברים לעמוד`,1.25,0,1)],engineering:{material:`חוט פלדה מגולוון, ציפוי פוליאסטר ≥100µm; עמודים מגולוונים ≥275 גרם/מ״ר`,specs:{משקל:`לא הוגדר`,"דירוג רוח/ביטחון":`לא הוגדר לתצורה זו`}},note:`קטלוג היצרן נמצא מאוחסן אצל צד שלישי; לפני פרסום מסחרי לאמת מול אתר Betafence.`}),J({name:`שער הזזה Betafence Robusta + מנוע FAAC C851`,category:`outdoor`,group:`גידור ושערים`,manufacturer:`Betafence + FAAC`,model:`Robusta cantilever (פתח 3–12 מ׳) + FAAC C851`,site:`Betafence (קטלוג) ו־FAAC UK (אתר יצרן)`,url:`https://www.faac.co.uk/sliding-gates/c851-fast-sliding-gate-operator`,taken:`פתח שער 3–12 מ׳, גבהים 1.0–2.4 מ׳ (כאן דוגמה 6×2 מ׳ בתוך הטווח); מנוע 0.510×0.295×0.467 מ׳, 40 ק״ג, עלה עד 20 מ׳/1,800 ק״ג, 220–240V.`,dimensions:{width:6,depth:.51,height:2},parts:[K(6,.08,2,o3,0,0,.1),K(.51,.295,.467,r3,-3.4,0,0),K(.15,.15,2,o3,3.1,0,0)],ports:[q(`מסילת קונזולה/יסוד`,`מידות יסוד: לא הוגדר`,-3,0,0),q(`הזנה ובקרה`,`חיבורי בטיחות: לא הוגדר בדפים שנבדקו`,-3.4,0,.4)],engineering:{massKg:40,specs:{"מהירות פתיחה (Robusta)":`9 מ׳/דקה`,"משקל עלה לדוגמה":`לא הוגדר`,"מקור שער":`https://www.approvedbusiness.co.uk/storage/brochures/7429-access-control-solutions.pdf`}},note:`יש לבחור שער ומנוע כמערכת מותאמת; לא לערבב בהנחה. פרופיל עלה/בטיחות לגודל הנבחר: לא הוגדר.`}),J({name:`מעקה בטיחות פלדה W-beam (גובה מערכת 0.75)`,category:`outdoor`,group:`בטיחות דרכים`,manufacturer:`Omega Steel`,model:`W-beam guardrail, פרופיל EN`,site:`Omega Steel (דף נתונים יצרן)`,url:`https://omegasteelco.com/assets/pdf/highway-guardrail-w-beam.pdf`,taken:`קורה 4.320×0.310×0.081 מ׳, עובי 0.003, אורך אפקטיבי 4.000; גובה מערכת 0.750; עמוד סיגמה 0.100×0.055×0.003, מרווח דוגמה 2.000 מ׳.`,dimensions:{width:4.32,depth:.155,height:.75},parts:[K(4.32,.081,.31,i3,0,0,.44),K(.1,.055,.75,n3,-2,-.05,0),K(.1,.055,.75,n3,0,-.05,0),K(.1,.055,.75,n3,2,-.05,0)],ports:[q(`חיבור קורה`,`ברגי חפיפה`,2.16,0,.6),q(`קצה/טרמינל`,`טרמינל מדויק: לא נבחר`,-2.16,0,.6)],engineering:{material:`S235JR/S355JR, גלוון חם ≥550 גרם/מ״ר`,massKg:49,specs:{"משקל קורה":`כ־49 ק״ג`,עמוד:`12–15 ק״ג`,"ביצועי בלימה EN 1317":`לא הוגדר להרכבה זו בלי בדיקה/הסמכה`}},note:`גאומטריה בלבד — לא נטען דירוג בלימה.`}),J({name:`עמוד מחסום Marshalls Essentials Mitre Top Ø114`,category:`outdoor`,group:`בטיחות דרכים`,manufacturer:`Marshalls`,model:`Essentials Bollard Mitre Top, נירוסטה 304`,site:`Marshalls (אתר יצרן)`,url:`https://www.marshalls.co.uk/landscaping/landscape-protection/products/essentials-bollard-mitre-top`,taken:`Ø0.114 מ׳, גובה מעל קרקע 0.900, גובה כולל 1.200 (0.300 מתחת לקרקע בחיסור), 7 ק״ג.`,dimensions:{width:.114,depth:.114,height:.9},parts:[E4(.114,.9,i3)],ports:[q(`שורש ביסוד`,`מידות יסוד/זיון: לא הוגדר`,0,0,-.3)],engineering:{material:`נירוסטה 304 מוברשת`,massKg:7,specs:{"סרט מחזיר אור":`אין בגרסה זו`,"דירוג פגיעה/רכב":`לא הוגדר — לא מדורג רכב`}}}),J({name:`הידרנט AVK Series 84 P7 DN100 PN16`,category:`outdoor`,group:`מים וכיבוי`,manufacturer:`AVK`,model:`Above-ground hydrant Series 84, P7, Type C, DN100 PN16, ref. 84-100-25-211013/14`,site:`AVK (אתר יצרן)`,url:`https://files.avkvalves.com/updated-ftp/downloads/84-25-003_avkcms_en2628_432443.pdf`,taken:`כניסה DN100, כיסוי צינור 1.000 מ׳, גובה כולל 2.117 מ׳, 93 ק״ג, EN 14384, PN16, יציאות 2×B Storz + 1×A Storz.`,dimensions:{width:.35,depth:.35,height:1.117},parts:[E4(.22,1.117,`#c0392b`),E4(.3,.18,`#922b21`,0,0,.85)],ports:[q(`כניסת מים`,`אוגן DN100 PN16`,0,0,-1),q(`יציאה B`,`Storz B ×2`,.18,0,.9),q(`יציאה A`,`Storz A ×1`,-.18,0,.9)],engineering:{massKg:93,pressureBar:16,specs:{"Kv יציאה 65 אחת":`149 מ״ק/שעה`,"Kv שתי 65":`209 מ״ק/שעה`,"Kv יציאה 100":`270 מ״ק/שעה`,"התאמת חיבורים/אישור כבאות בישראל":`לא הוגדר — לבדוק לפני טענת התאמה מקומית`,"גובה חשוף מעל קרקע":`נגזר 2.117−1.000=1.117 מ׳; לאמת קו קרקע בשרטוט מלא`}}}),J({name:`מעבר חצייה — גאומטריית סימון (TSM פרק 5)`,category:`outdoor`,group:`סימון כביש`,manufacturer:`תקן/מדריך ציבורי (בריטניה)`,model:`Traffic Signs Manual Ch.5, zebra crossing`,site:`Traffic Signs Manual (מקור ציבורי)`,url:`https://en.wikisource.org/wiki/Traffic_Signs_Manual/Chapter_5/2009/15`,taken:`אורך מעבר 2.4–10.0 מ׳; פס 0.500–0.715 מ׳ (כאן 0.6 בתוך הטווח); קו עצירה 0.5/0.5 מ׳, רוחב 0.200.`,dimensions:{width:3.65,depth:3,height:.01},parts:[K(.6,3,.01,`#ffffff`,-1.2,0,0),K(.6,3,.01,`#ffffff`,0,0,0),K(.6,3,.01,`#ffffff`,1.2,0,0)],ports:[q(`בין שפות`,`נמתח לרוחב הכביש`,0,1.5,0)],engineering:{specs:{"חומר/עובי/מחזירות":`לא הוגדר`,"פריסה חוקית בישראל":`לא הוגדר — לא מוצג כתקן ישראלי`}}}),J({name:`ריצוף מדרכה Marshalls Saxon 600×600×50`,category:`outdoor`,group:`כבישים ומדרכות`,manufacturer:`Marshalls`,model:`Saxon Textured 600×600×50 (BS EN 1339:2003)`,site:`Marshalls (אתר יצרן)`,url:`https://media.marshalls.co.uk/image/upload/v1523956073/Saxon_600_x_600_x_50_Datasheet.pdf`,taken:`מידות עבודה 0.598×0.598×0.050 מ׳, 44 ק״ג/יחידה, בטון, צפיפות טיפוסית 2,300 ק״ג/מ״ק.`,dimensions:{width:.598,depth:.598,height:.05},parts:[K(.598,.598,.05,`#9aa0a6`)],ports:[q(`תפר`,`רוחב תפר: לא הוגדר`,.299,0,.025),q(`מצע מתחת`,`עובי מצע/תת־בסיס: לא הוגדר`,0,0,-.05)],engineering:{material:`בטון`,massKg:44,specs:{סבילות:`אורך/רוחב ±2 מ״מ, עובי ±3 מ״מ`,"רוחב מדרכה כולל/נגיש":`לפי תכנון — לא הוגדר`}}}),J({name:`עץ זית בוגר — מעטפת גודל (Olea europaea)`,category:`outdoor`,group:`גינון`,manufacturer:`Missouri Botanical Garden Plant Finder`,model:`Olea europaea (זית מצוי), גודל בוגר`,site:`Missouri Botanical Garden`,url:`https://plantfinder.mobot.org/PlantFinderDetails.aspx?taxonid=283004`,taken:`גובה בוגר 6.10–9.14 מ׳, פריסה 4.57–7.62 מ׳ (כאן אמצע טווח כמעטפת). קוטר גזע/בור שתילה: לא הוגדר.`,dimensions:{width:6.1,depth:6.1,height:7.6},parts:[E4(.35,2.2,`#6b4a2f`),e3(6.1,5.4,o3,0,0,2.2)],ports:[q(`בור שתילה/שורשים`,`מידות: לא הוגדר`,0,0,0),q(`השקיה`,`לא הוגדר`,.5,0,0)],engineering:{specs:{סוג:`ירוק־עד ים־תיכוני, כתר מעוגל`,"זן/גיזום/מחסום שורשים":`לבחירת תכנון — לא הוגדר`,משקל:`לא הוגדר`}},note:`מעטפת גודל בוגר משתנה, לא מוצר יצרן קבוע.`}),J({name:`משאבה Grundfos CR 64-1 A-F-A-E-HQQE`,category:`equipment`,group:`משאבות`,manufacturer:`Grundfos`,model:`CR 64-1 A-F-A-E-HQQE, מס׳ 93392778`,site:`Grundfos Product Selection (אתר יצרן)`,url:`http://product-selection.grundfos.com/products/cr-cre-cri-crie-crn-crne-crt-crte/cr/cr-64-1-93392778?frequency=50&pumpsystemid=3082331358&tab=variant-specifications`,taken:`ספיקה 64 מ״ק/שעה, עומד 21.1 מ׳ (מקס׳ 31.9), 5.5kW, PN16, כניסה/יציאה DN100 באותו מפלס, 113 ק״ג.`,dimensions:{width:.265,depth:.265,height:.1},parts:[K(.265,.265,.1,a3)],ports:[q(`יניקה`,`אוגן DIN DN100 PN16`,-.13,0,.05),q(`סניקה`,`אוגן DIN DN100 PN16, אותו מפלס`,.13,0,.05),q(`חשמל`,`מנוע 5.5kW`,0,0,.1)],engineering:{material:`בסיס ברזל יצוק EN-GJS-500-7; מאיץ/רטוב נירוסטה EN 1.4301/AISI 304`,massKg:113,powerKw:5.5,pressureBar:16,specs:{"ספיקה נקובה":`64 מ״ק/שעה`,"עומד נקוב":`21.1 מ׳`,טמפרטורה:`‎-30 עד 120°C`,"מידות חוץ":`לא הוגדר בדף שנבדק — הגאומטריה סכמטית לפי אוגן מנוע FF265 בלבד, לא מידת יצרן חיצונית`}}}),J({name:`מיכל אנכי GEA iStore 16,500 ליטר`,category:`equipment`,group:`מיכלים`,manufacturer:`GEA`,model:`iStore Vertical/Horizontal, nominal 16500`,site:`GEA (אתר יצרן)`,url:`https://www.gea.com/en/products/milking-farming-barn/milk-cooling/cooling-tanks/cooling-tanks-istore-vertical-horizontal/`,taken:`קיבולת נומינלית 16,500 ליטר, קוטר 3.000 מ׳, גובה מינימום 3.400 מ׳ (ערכי טבלה נקראו כמ״מ).`,dimensions:{width:3,depth:3,height:3.4},parts:[E4(3,3.4,i3)],ports:[q(`פתח אדם`,`כניסה קדמית; מידה: לא הוגדר`,0,-1.5,1),q(`כניסה/יציאה/CIP`,`מידות חיבור: לא הוגדר`,0,0,3.4)],engineering:{specs:{קיבולת:`16,500 ליטר נומינלי`,משקל:`לא הוגדר`,חומר:`לא הוגדר`,תכונות:`מערבל gull-wing, מעיל dimple מרותך לייזר, CIP זמין`}},note:`יחידות טבלת הדף לא סומנו; הערכים נקראו כמ״מ — לאמת מול GEA לפני תכנון סופי.`}),J({name:`מיכל אופקי Southern Tank 2,000 גלון UL`,category:`equipment`,group:`מיכלים`,manufacturer:`Southern Tank`,model:`Horizontal/Aboveground/Single Wall/U.L. 2000 gal`,site:`Southern Tank (אתר יצרן)`,url:`https://www.southerntank.net/horizontal-steel-tanks/`,taken:`קוטר 1.626 מ׳ (64in), אורך 3.658 מ׳ (12ft), משקל כ־898 ק״ג (1980lb), מעטפת/ראשים 10ga.`,dimensions:{width:3.658,depth:1.626,height:1.626},parts:[t3(1.626,3.658,i3,.813),K(.25,1.2,.4,n3,-1.2,0,0),K(.25,1.2,.4,n3,1.2,0,0)],ports:[q(`כניסה/יציאה`,`מידות חיבור: לא הוגדר`,0,0,1.626),q(`ניקוז`,`לא הוגדר`,1.6,0,.2)],engineering:{material:`פלדת פחמן או נירוסטה (אפשרויות); דופן יחיד/כפול`,massKg:898,specs:{קיבולת:`2,000 גלון`,"עובי מעטפת":`10 ga`}}}),J({name:`מחליף חום Alfa Laval TL6-BFM 60 לוחות DN50`,category:`equipment`,group:`מחליפי חום`,manufacturer:`Alfa Laval`,model:`TL6-BFM 60 plates DN50, מס׳ 8240123099`,site:`Alfa Laval Shop (אתר יצרן)`,url:`https://shop.alfalaval.com/en-nl/industrial-line--2244334/tl6-bfm-60-plates-dn50-connection-gasketed-plate-heat-exchanger--3049539-`,taken:`מידות 0.630×0.330×1.270 מ׳, 249.55 ק״ג, 60 לוחות, שטח 17.25 מ״ר, חיבור EN 1092-1 DN50 PN16.`,dimensions:{width:.63,depth:.33,height:1.27},parts:[K(.63,.33,1.27,a3)],ports:[q(`חם כניסה`,`DN50 PN16 (מספר חיבורים: לא הוגדר בדף)`,-.2,-.17,1.1),q(`חם יציאה`,`DN50 PN16`,-.2,-.17,.2),q(`קר כניסה`,`DN50 PN16`,.2,-.17,.2),q(`קר יציאה`,`DN50 PN16`,.2,-.17,1.1)],engineering:{material:`לוחות ALLOY 316 בעובי 0.5 מ״מ; אטם NBRP`,massKg:249.55,pressureBar:16,specs:{לוחות:`60`,"שטח חילוף":`17.25 מ״ר`,"לחץ תכנון":`לא הוגדר בדף (PN16 הוא דירוג האוגן)`}}}),J({name:`מדחס Atlas Copco GA15 125 PSI`,category:`equipment`,group:`מדחסים`,manufacturer:`Atlas Copco`,model:`GA15 tankless 125 PSI, מס׳ 8153653897`,site:`Atlas Copco Shop (אתר יצרן)`,url:`https://shopct.atlascopco.com/en-US/products/8153653897/ga15p-125-triv46060-fm-api`,taken:`מידות 1.295×0.838×1.219 מ׳ (51×33×48in), 20HP, 92 CFM ב־125 PSI, מקס׳ 132 PSI, בורגי מוזרק־שמן מקורר אוויר.`,dimensions:{width:1.295,depth:.838,height:1.219},parts:[K(1.295,.838,1.219,a3)],ports:[q(`אוויר דחוס`,`מידת חיבור: לא הוגדר`,.65,0,.8),q(`יניקת אוויר`,`לא הוגדר`,-.65,0,1),q(`חשמל`,`208-230/460V, 3ph, 60Hz`,0,.42,.5)],engineering:{powerKw:14.9,pressureBar:8.6,specs:{הספק:`20 HP (14.9 kW בהמרה)`,ספיקה:`92 CFM ב־125 PSI`,משקל:`לא הוגדר`}}}),J({name:`מסוע Interroll RM 8240 רוחב 620`,category:`equipment`,group:`מסועים`,manufacturer:`Interroll`,model:`RM 8240 Alignment conveyor, powered, BF 620`,site:`Interroll (אתר יצרן)`,url:`https://www.interroll.com/fileadmin/products/product_data/RM-8240/RM8240_EN.pdf`,taken:`רוחב נקוב BF 0.620 מ׳, רוחב מודול 0.700, אורך מודול מקס׳ 4.080, פסיעת גלילים 0.060, מוביל צד 0.068, עומס 50 ק״ג/מ׳.`,dimensions:{width:4.08,depth:.7,height:.068},parts:[K(4.08,.7,.068,n3),K(4.08,.03,.068,r3,0,-.335,.068),K(4.08,.03,.068,r3,0,.335,.068)],ports:[q(`כניסת חומר`,`קצה מודול`,-2.04,0,.07),q(`יציאת חומר`,`קצה מודול`,2.04,0,.07),q(`חשמל`,`הספק: לא הוגדר בקטע שנבדק`,0,.35,0)],engineering:{specs:{עומס:`50 ק״ג/מ׳`,"גובה תמיכה/מהירות/הספק/משקל":`לא הוגדר בקטע שנבדק — הגאומטריה היא מודול בלבד`}}}),J({name:`שסתום פרפר Bürkert Type 2671 DN100`,category:`equipment`,group:`שסתומים`,manufacturer:`Bürkert`,model:`Type 2671 Centric butterfly, wafer DN100`,site:`Bürkert (אתר יצרן)`,url:`https://www.burkert.com/en/Media/plm/DTS/DS/ds2671-centric-eu-en.pdf`,taken:`פנים־אל־פנים 0.052 מ׳, גוף Ø0.148, H1 0.107, H2 0.181, 5.3 ק״ג, מקס׳ 10 bar, אוגנים EN1092 PN10/16.`,dimensions:{width:.052,depth:.148,height:.181},parts:[t3(.148,.052,a3,.09),K(.06,.06,.09,r3,0,0,.09)],ports:[q(`כניסה`,`DN100, EN1092-1/-2 PN10/16`,-.026,0,.09),q(`יציאה`,`DN100, EN1092-1/-2 PN10/16`,.026,0,.09),q(`מפעיל`,`ממשק EN ISO 5211 F05/07`,0,0,.181)],engineering:{material:`גוף GG25; דיסק 1.4408/316; ציפוי FKM (שורת הזמנה DN100)`,massKg:5.3,pressureBar:10}}),J({name:`חיישן לחץ Endress+Hauser Cerabar PMC51B`,category:`equipment`,group:`חיישנים`,manufacturer:`Endress+Hauser`,model:`Cerabar PMC51B, G1/2`,site:`Endress+Hauser (אתר יצרן)`,url:`https://bdih-download.endress.com/file/03f151235b9e64fdf4dbcb66a9583051/TI01506PEN_0824-00.pdf`,taken:`מארז Ø0.101×0.127 מ׳, חיבור תהליך 0.028, טווח 100mbar–40bar, עומס יתר 60bar, 10.5–35VDC, 4–20mA/HART.`,dimensions:{width:.101,depth:.101,height:.155},parts:[E4(.101,.127,a3,0,0,.028),E4(.03,.028,i3)],ports:[q(`תהליך`,`הברגה ISO228 G1/2 A`,0,0,0),q(`אות`,`4–20mA / HART`,0,0,.155)],engineering:{material:`ממברנה קרמית Ceraphire; חיבור AISI316L; מארז אלומיניום`,pressureBar:40,specs:{"טווח מדידה":`100 mbar עד 40 bar`,"טמפרטורת תהליך":`‎-40 עד 100°C`,משקל:`מארז+אלקטרוניקה 1.1 ק״ג; חיבור תהליך 0.60 ק״ג (טבלאות שונות — לא לסכם)`}}}),J({name:`סילו אבקה GEA Powder Silo (תצורת דוגמה)`,category:`equipment`,group:`סילו ומערבלים`,manufacturer:`GEA`,model:`GEA Powder Silo, תצורת דוגמה בדף הנתונים`,site:`GEA (אתר יצרן)`,url:`https://www.gea.com/en/assets/315954/`,taken:`מידות מסומנות A 11.367, B 7.543, C 0.680, D 3.144, E 4.000 מ׳; פריקה 300–450 מ״מ; אוויר דחוס 6–7 barg; EN 1.4301/AISI304.`,dimensions:{width:4,depth:4,height:11.367},parts:[E4(4,7.543,i3,0,0,3.144),e3(4,3.144,n3,0,0,0),E4(4,.68,i3,0,0,10.687)],ports:[q(`כניסת חומר`,`כמות/מידה לפי תצורה — לא הוגדר`,0,0,11.367),q(`פריקה`,`300–450 מ״מ`,0,0,0),q(`פתח עליון`,`גישה עליונה`,1,0,11.367)],engineering:{material:`EN 1.4301 / AISI 304`,pressureBar:7,specs:{"נפח/קוטר/משקל":`לפי תצורה — לא הוגדר כערך קבוע`,"שיוך מידות A–E לצירים":`לא הוגדר בלי שרטוט הדף — הגאומטריה סכמטית לפי A כגובה כולל ו־E כקוטר, לעריכה שלך`}}}),J({name:`מערבל GEA BATCH FORMULA MIN 300L`,category:`equipment`,group:`סילו ומערבלים`,manufacturer:`GEA`,model:`BATCH FORMULA MIN High Shear Mixer 300L`,site:`GEA (אתר יצרן)`,url:`https://www.gea.com/en/assets/314939/`,taken:`מידות 1.100×1.300×1.750 מ׳, 360 ק״ג, נפח עבודה 300 ליטר, צמיגות מקס׳ 3000 cP.`,dimensions:{width:1.1,depth:1.3,height:1.75},parts:[K(1.1,1.3,1.75,i3)],ports:[q(`כניסת נוזל 1`,`שסתום ידני; מידה: לא הוגדר`,-.3,-.65,1.4),q(`כניסת נוזל 2`,`שסתום ידני; מידה: לא הוגדר`,.3,-.65,1.4),q(`מכסה עליון`,`הוספת אבקה ידנית`,0,0,1.75)],engineering:{material:`מגע מוצר EN 1.4404/AISI316L; אחר EN 1.4307/AISI304L`,massKg:360,specs:{"נפח עבודה":`300 ליטר`,"צמיגות מקס׳":`3,000 cP`,הספק:`לא הוגדר בדף שנבדק`}}}),J({name:`מסנן אבק Donaldson DFPRO 4`,category:`equipment`,group:`מסננים`,manufacturer:`Donaldson`,model:`DFPRO 4 Standard dust collector`,site:`Donaldson (אתר יצרן)`,url:`https://www.donaldson.com/content/dam/donaldson/dust-fume-mist/literature/emea/equipment/dust-collectors/cartridge/dfpro/data-sheet/dfpro-3-4-dust-collectors.pdf`,taken:`מידות 1.400×1.104×2.075 מ׳, גובה לכניסה 1.871, 650 ק״ג (בלי מאוורר), 4 אלמנטים, שטח סינון 70.6 מ״ר.`,dimensions:{width:1.104,depth:1.4,height:2.075},parts:[K(1.104,1.4,2.075,a3)],ports:[q(`כניסת אוויר מלוכלך`,`מידה: לא הוגדר (טבלה לא ברורה בחילוץ)`,0,-.7,1.871),q(`אוויר דחוס לניקוי`,`הברגה 1in BSP נקבה, 6–7 bar`,.55,0,1.8)],engineering:{massKg:650,pressureBar:.05,specs:{"שטח סינון":`70.6 מ״ר`,"לחץ עבודה מקס׳":`±5 kPa`,טמפרטורה:`‎-10 עד 65°C`,גימור:`RAL5019`}}}),J({name:`מנוע ABB M3BP 160MLA 4 (11kW)`,category:`equipment`,group:`מנועים ורובוטים`,manufacturer:`ABB`,model:`M3BP 160MLA 4, מס׳ 3GBP162410-BDK`,site:`ABB (אתר יצרן) + דף PRODUCT-DETAILS של ABB אצל מפיץ`,url:`https://www.abb.com/ie/en/products/3gbp162410-bdk`,taken:`מידות 0.681×0.310×0.421 מ׳, 188 ק״ג נטו, 11kW, 400V 50Hz, 1477 סל״ד, 21.10A, נצילות 91.40%, IP55, IE3, אוגן IMB5.`,dimensions:{width:.681,depth:.31,height:.421},parts:[t3(.31,.55,a3,.21,-.05),K(.25,.25,.15,r3,0,0,.36)],ports:[q(`ציר יציאה`,`קוטר ציר: לא הוגדר בדף שנבדק`,.34,0,.21),q(`הזנה תלת־פאזית`,`קופסת חיבורים עליונה`,0,0,.421),q(`אוגן הרכבה`,`IMB5/IM3001`,.3,0,.21)],engineering:{massKg:188,powerKw:11,specs:{זרם:`21.10A ב־400V`,מומנט:`71.30 N·m`,מיסבים:`6309/C3 + 6209/C3`,"מקור מידות/טבלה":`https://cdn.plc-trade.com/pub/1482840/abb-3gbp162410-bdk.pdf (עותק מפיץ של דף ABB — מסומן כצד שלישי)`}}}),J({name:`רובוט FANUC M-20iD/25`,category:`equipment`,group:`מנועים ורובוטים`,manufacturer:`FANUC`,model:`M-20iD/25, 6 צירים, בקר R-30iB Plus`,site:`FANUC America (אתר יצרן)`,url:`https://www.fanucamerica.com/products/robot/m-20id-25`,taken:`טווח הגעה 1.831 מ׳, טביעת בסיס 0.343×0.343 מ׳, 250 ק״ג, מטען מקס׳ 25 ק״ג, חזרתיות ±0.02 מ״מ.`,dimensions:{width:.343,depth:.343,height:.05},parts:[K(.343,.343,.05,`#e8b400`)],ports:[q(`בסיס הרכבה`,`תבנית ברגים: לא הוגדר`,0,0,0),q(`כלי קצה`,`אוגן שורש כף יד`,0,0,.05),q(`בקר ואותות`,`R-30iB Plus; 8 כניסות/8 יציאות, קו אוויר 1 (דף FANUC Europe אצל צד שלישי)`,.17,0,.03)],engineering:{massKg:250,powerKw:1,specs:{"טווח הגעה":`1.831 מ׳`,"מטען מקס׳":`25 ק״ג`,אטימות:`גוף IP54 (IP65 אופציונלי), שורש IP67`,"גובה כולל":`לא הוגדר במקורות שנבדקו — הגאומטריה היא טביעת בסיס בלבד`,"מקור משני מסומן":`https://robob2b.ru/upload/iblock/676/m0b73x42ydj12gnqp3uda5nrh121jy2z.pdf`}}}),J({name:`לוח חשמל Rittal VX25 800×2000×600`,category:`infrastructure`,group:`חשמל`,manufacturer:`Rittal`,model:`VX25 basic enclosure VX 8806.000 (8806000)`,site:`Rittal (אתר יצרן)`,url:`https://www.rittal.com/imf/none/3_8738/7993128_Produktdatenblatt_EN/`,taken:`מידות 0.800×0.600×2.000 מ׳ (רוחב×עומק×גובה), 130.5 ק״ג, פלדה RAL7035, IP55, IK10, פלטת הרכבה 0.699×1.896.`,dimensions:{width:.8,depth:.6,height:2},parts:[K(.8,.6,2,`#c8ccd0`)],ports:[q(`כניסת כבלים`,`פלטת בלוטות בתחתית, 3 חלקים`,0,0,0),q(`דלת קדמית`,`דלת אחת`,0,-.3,1),q(`צימוד צדדי`,`ניתן לצימוד בכל הצדדים`,.4,0,1),q(`הארקה`,`השוואת פוטנציאלים`,0,.3,.2)],engineering:{material:`פלדת גיליון, RAL 7035`,massKg:130.5,specs:{אטימות:`IP55 עם דפנות צד; UL 508A Type 12`,"עומס מקס׳ VX25":`15,000 N`,"דירוג חשמלי":`לא הוגדר — ארון ריק; הדירוג מהרכיבים שבתוכו`}}}),J({name:`שנאי Siemens Energy GEAFOL Neo 2000kVA`,category:`infrastructure`,group:`חשמל`,manufacturer:`Siemens Energy`,model:`GEAFOL Neo 4GY6364-1EC`,site:`Siemens Energy (אתר יצרן)`,url:`https://assets.siemens-energy.com/dam/21d60220-d7c1-473c-8eef-b3db0095a922/GEAFOL-Distribution-Transformer-Information-acc--to-EU-Regulation-548-2014-pdf_Original%20file.pdf`,taken:`מידות בקירוב 1.920×1.280×2.100 מ׳, 4,740 ק״ג, 2000kVA, 20kV→480V, Dyn11, עכבה 6%, IP00, AN.`,dimensions:{width:1.92,depth:1.28,height:2.1},parts:[K(1.92,1.28,2.1,n3)],ports:[q(`מתח גבוה`,`20kV, דרגות ±2.5%/±5%`,-.6,0,2.1),q(`מתח נמוך`,`480V (יחידת מיישר — לא 400V)`,.6,0,2.1),q(`חיישני טמפרטורה`,`PT100 + ממסר T154`,0,.64,1.5),q(`גלגלים`,`מרווח 1.070 מ׳`,0,0,0)],engineering:{massKg:4740,specs:{הספק:`2,000 kVA, 50Hz`,"הפסדי ריקם/עומס":`2,340W / 16,000W מובטחים`,אזהרה:`שנאי מיישר 480V לפנים, IP00; מידות בקירוב. לשנאי חלוקה 400V דרוש דגם אחר.`}}}),J({name:`גנרטור Caterpillar DE200 GC`,category:`infrastructure`,group:`חשמל`,manufacturer:`Caterpillar`,model:`Cat DE200 GC, מנוע C7.1 7.0L`,site:`Caterpillar (אתר יצרן)`,url:`https://emc.cat.com/pubdirect.ashx?media_string_id=LEHE2691-`,taken:`מידות 2.633×1.134×1.632 מ׳, משקל יבש 1,939 ק״ג כולל מיכל בסיס 325L; גיבוי 200kVA/160ekW, ראשי 180kVA/144ekW ב־50Hz.`,dimensions:{width:2.633,depth:1.134,height:1.632},parts:[K(2.633,1.134,1.632,`#e8b400`)],ports:[q(`יציאת חשמל`,`תלת־פאזי 380/400/415V; 289/260A ב־400V`,1.32,0,.8),q(`דלק`,`מיכל אינטגרלי 325 ליטר; 52 ליטר/שעה בעומס מלא`,-1.32,0,.3),q(`פליטה`,`מידה: לא הוגדר`,0,.57,1.63),q(`אוויר רדיאטור`,`כניסה/יציאה`,-1.32,0,1.2)],engineering:{massKg:1939,powerKw:160,specs:{"גיבוי 50Hz":`200 kVA / 160 ekW`,"ראשי 50Hz":`180 kVA / 144 ekW`,"התנעת מנוע":`603 skVA בירידת מתח 30%`,הערה:`מידות/משקל כוללים מיכל בסיס; גרסת חופה לא נלקחה. תצורה כללית — לא להתקנה לפי הדף.`}}}),J({name:`תעלת כבלים OBO MKSM 830 FS (300×85)`,category:`infrastructure`,group:`חשמל`,manufacturer:`OBO Bettermann`,model:`MKSM 830 FS, פריט 6059086`,site:`OBO Bettermann (אתר יצרן)`,url:`https://www.obo-bettermann.com/datasheet/en-xi/6059086/MKSM_830_FS-6059086-en_GB.pdf`,taken:`יחידה 3.050×0.300×0.085 מ׳, אורך שימושי 3.000, פח 1 מ״מ, חתך שימושי 253 סמ״ר, 292.131 ק״ג/100 מ׳.`,dimensions:{width:3.05,depth:.3,height:.085},parts:[K(3.05,.3,.01,i3),K(3.05,.01,.085,i3,0,-.145,0),K(3.05,.01,.085,i3,0,.145,0)],ports:[q(`קצה A`,`מחבר קליק מובנה`,-1.525,0,.04),q(`קצה B`,`מחבר קליק מובנה`,1.525,0,.04),q(`תמיכות`,`מרווח 1.5–2.5 מ׳`,0,0,0)],engineering:{material:`פלדה מגולוונת ברצועה, מחוררת`,massKg:8.91,specs:{"משקל יחידה":`8.91 ק״ג (מחושב מ־292.131 ק״ג/100 מ׳)`,עומס:`1.5kN/מ׳ בתמיכה 1.5 מ׳; 1.0kN/מ׳ ב־2.5 מ׳`,תקן:`IEC 61537 Type II; NEMA 8A`,מכסה:`אין`}}})],c3=[J({name:`תא חניה מסומן 2.5×5.0 מ׳`,category:`outdoor`,group:`כבישים וחניה`,manufacturer:`מדריך ציבורי (בריטניה)`,model:`Standard parking space 2.5×5.0 m`,site:`New Forest Council (מדריך ציבורי)`,url:`https://www.newforest.gov.uk/article/2871/5-Car-Parking-Space-Size-Guide-on-Private-Developments`,taken:`תא רגיל מומלץ 2.5×5.0 מ׳; מקביל 2.0×6.0; נגיש 3.6×5.0; תוספת 0.5 מ׳ ליד קיר/מכשול.`,dimensions:{width:2.5,depth:5,height:.01},parts:[K(2.5,5,.005,`#333333`),K(.1,5,.01,`#ffffff`,-1.2,0,0),K(.1,5,.01,`#ffffff`,1.2,0,0),K(2.5,.1,.01,`#ffffff`,0,2.45,0)],ports:[q(`כניסת רכב`,`צד פתוח לתמרון`,0,-2.5,0),q(`תא שכן`,`חיבור צד לצד`,1.25,0,0)],engineering:{specs:{מידה:`2.5×5.0 מ׳`,"רוחב קו סימון":`לא הוגדר במדריך — 0.1 מ׳ בגאומטריה בלבד`,"תקן ישראלי":`לא הוגדר — הנחיה בריטית מקומית, לא מוצג כתקן ישראלי`}}}),J({name:`מדרכה מריצוף Saxon — הרכבה 1.79×3.59 מ׳`,category:`outdoor`,group:`כבישים ומדרכות`,manufacturer:`Marshalls`,model:`Saxon Textured 600×600×50 — הרכבת 3×6 יחידות`,site:`Marshalls (אתר יצרן)`,url:`https://media.marshalls.co.uk/image/upload/v1523956073/Saxon_600_x_600_x_50_Datasheet.pdf`,taken:`יחידה 0.598×0.598×0.050 מ׳, 44 ק״ג; הרכבה לדוגמה 3 לרוחב × 6 לאורך = 1.794×3.588 מ׳, 18 יחידות.`,dimensions:{width:3.588,depth:1.794,height:.05},parts:[K(3.588,1.794,.05,`#9aa0a6`)],ports:[q(`שפת כביש`,`מול אבן שפה`,0,-.897,.025),q(`המשך מדרכה`,`חיבור קצה לקצה`,1.794,0,.025),q(`מצע מתחת`,`עובי מצע/תת־בסיס: לא הוגדר`,0,0,-.05)],engineering:{material:`בטון`,massKg:792,specs:{יחידות:`18 × 44 ק״ג = 792 ק״ג (מחושב)`,"רוחב מדרכה נדרש/נגיש":`לפי תכנון — לא הוגדר; הרוחב כאן דוגמת הרכבה בלבד`}}}),J({name:`משטח איזון רציף פריקה HTLV4 (2.10×3.50)`,category:`outdoor`,group:`רציפי פריקה`,manufacturer:`יצרן לא צוין בדף שנבדק`,model:`Dock leveller HTLV4 pit model P`,site:`דף נתונים אצל מפיץ ישראלי`,url:`https://hurigates.co.il/wp-content/uploads/2025/02/Data_sheet_HTLV4_pit_model_P.pdf`,taken:`רוחב הזמנה 2.000/2.100/2.250, אורך 3.000–4.500, גובה התקנה 0.795 מ׳ לאורך 3.500; עומס נקוב 60kN, שפה טלסקופית 0.500, מנוע 1.5kW.`,dimensions:{width:3.5,depth:2.1,height:.795},parts:[K(3.5,2.1,.1,i3,0,0,.695),K(.5,2.1,.05,n3,2,0,.72),K(3.5,.1,.695,r3,0,-1,0),K(3.5,.1,.695,r3,0,1,0)],ports:[q(`שפה למשאית`,`שפה טלסקופית 0.500 מ׳, חפיפה חופשית 0.300`,2.25,0,.75),q(`בור התקנה`,`מידות בור מלאות: לפי שרטוט יצרן — לא הוגדר כאן`,0,0,0),q(`הזנה ובקרה`,`מנוע 1.5kW; מתח: לא הוגדר בקטע שנבדק`,-1.75,0,.4)],engineering:{material:`פלדה נגד החלקה S235, פלטה 8/10 מ״מ, שפה 15/17 מ״מ`,powerKw:1.5,specs:{"עומס נקוב EN 1398":`60 kN משאית / 20 kN טרנזיט`,"שיפוע מקס׳":`12.5% לפי EN 1398`,"גובה רציף מעל חצר":`לפי תכנון המבנה — לא הוגדר בדף`,משקל:`לא הוגדר`}},note:`דף הנתונים מאוחסן אצל מפיץ; שם היצרן לא צוין בקטע שנבדק ולא הומצא.`}),J({name:`סימון כביש 3M Stamark A380ESD רוחב 150`,category:`outdoor`,group:`סימון כביש`,manufacturer:`3M`,model:`Stamark High Performance Tape Series A380ESD, רוחב 150 מ״מ`,site:`3M ישראל (אתר יצרן)`,url:`https://www.3misrael.co.il/3M/en_IL/p/d/b5005178007/`,taken:`רוחבים 100/150/250/300/500 מ״מ; אורכי גליל 25/30/50/75 מ׳; כאן מקטע 10 מ׳ ברוחב 0.150.`,dimensions:{width:10,depth:.15,height:.01},parts:[K(10,.15,.01,`#ffffff`)],ports:[q(`המשך קו`,`חיבור קצה לקצה`,5,0,0)],engineering:{specs:{יישום:`נתיבים, מעברי חצייה, כבישים`,"טמפרטורת יישום מינ׳":`4.44°C`,"עובי/מחזירות":`לא הוגדר בקטע שנבדק — עובי הגאומטריה סכמטי`,"תקן ישראלי":`לא הוגדר`}}}),J({name:`שלט דרך על עמוד Ø76 (Road Signs Direct)`,category:`outdoor`,group:`שילוט`,manufacturer:`Road Signs Direct`,model:`Permanent road sign, 3mm aluminium composite + galvanised post`,site:`Road Signs Direct (אתר יצרן)`,url:`https://roadsignsdirect.co.uk/compliance`,taken:`מצע קומפוזיט אלומיניום 3 מ״מ, 3.8 ק״ג/מ״ר; עמודים מגולוונים Ø50–140 מ״מ, דופן 3.0–3.6 מ״מ; כאן עמוד Ø76.`,dimensions:{width:.6,depth:.076,height:2.6},parts:[E4(.076,2.6,n3),K(.6,.003,.6,`#2f6fb2`,0,.05,2)],ports:[q(`יסוד עמוד`,`מידות יסוד: לא הוגדר`,0,0,0),q(`פן שלט`,`יריעה מחזירת אור 3M`,0,.06,2.3)],engineering:{material:`קומפוזיט אלומיניום 3 מ״מ; עמוד פלדה מגולוונת`,massKg:1.37,specs:{"משקל לוח":`0.36 מ״ר × 3.8 = 1.37 ק״ג (מחושב; בלי עמוד)`,"מידת לוח":`לא הוגדר במקור שנבדק — 0.6×0.6 בגאומטריה סכמטי בלבד, לעריכה שלך`,תקן:`BS EN 12899-1 (בריטי), לא תקן ישראלי`}}}),J({name:`עמוד תאורה קצר Valmont RNTA (עד 4.27 מ׳)`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`Valmont Structures`,model:`RNTA 4-bolt anchor base pole, 8–14 ft`,site:`Valmont Structures (אתר יצרן)`,url:`https://www.valmontstructures.com/product-catalog/us/poles-and-posts/aluminum/rnta-4-bolt-anchor-base-pole-8-14`,taken:`גובה 8–14 רגל (2.44–4.27 מ׳; כאן 4.27), פיר אלומיניום 6000, בסיס עיגון 4 ברגים, ברגי ASTM F1554 Gr.55.`,dimensions:{width:.15,depth:.15,height:4.27},parts:[E4(.15,4.27,n3),K(.3,.3,.05,r3)],ports:[q(`בסיס ברגי עיגון`,`יסוד: לא הוגדר`,0,0,0),q(`ראש עמוד/גוף`,`טנון עליון; מידת חיבור גוף: לא הוגדר`,0,0,4.27),q(`הזנת חשמל`,`גודל כבל: לא הוגדר`,0,0,.4)],engineering:{material:`אלומיניום סדרה 6000; בסיס יצוק 356 T6`,specs:{"קוטר בסיס/משקל/דירוג רוח":`לא הוגדר בקטע שנבדק — קוטר הגאומטריה סכמטי`}}}),J({name:`עמוד תאורת כביש זרוע כפולה (תצורת DS90)`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`Valmont + Philips/Signify`,model:`DS90 + 2× ClearWay gen2 — וריאציית תצורה, לא דגם נפרד`,site:`Valmont ו־Signify (אתרי יצרנים)`,url:`https://webassets.valmont.com/valmontstaging/docs/default-source/vsna-specification-pages/rts-ds90-smthassembly-(spc7317).pdf`,taken:`גובה 7.620 מ׳, שתי זרועות 2.108 מ׳ לשני צדדים, שני גופי ClearWay 40.5W/6,160lm כל אחד.`,dimensions:{width:4.216,depth:.33,height:7.713},parts:[E4(.163,7.62,n3),K(4.216,.08,.08,n3,0,0,7.54),K(.482,.33,.093,r3,2,0,7.62),K(.482,.33,.093,r3,-2,0,7.62)],ports:[q(`בסיס ברגי עיגון`,`יסוד ורוח לתצורה כפולה: לא הוגדר — לבדוק מול יצרן`,0,0,0),q(`הזנת חשמל`,`לשני גופים; גודל כבל: לא הוגדר`,0,0,.46)],engineering:{massKg:100.3,powerKw:.081,specs:{"שטף אור כולל":`12,320 lm (2×6,160, מחושב)`,משקל:`88.5 + 2×5.89 = 100.3 ק״ג (מחושב)`,אזהרה:`תצורה מורכבת ממידות DS90/ClearWay המפורסמות; אינה דגם יצרן נפרד ולא אומתה מבנית`}}}),J({name:`גוף תאורת כביש LED Signify UrbanStar BDS100`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`Signify`,model:`UrbanStar BDS100 LED43/740 I DW50, קוד 912300023991`,site:`Signify (אתר יצרן)`,url:`https://www.signify.com/en-eg/prof/outdoor-luminaires/urban/signify-urbanstar/912300023991_EU/product`,taken:`26.5W, 3,741lm, 4000K, CRI70, DALI, IP66, IK06, תושבת עמוד Ø76 מ״מ; הורדות CAD/IES/LDT/Revit בעמוד.`,dimensions:{width:.5,depth:.25,height:.1},parts:[K(.5,.25,.1,r3)],ports:[q(`תושבת עמוד`,`Ø76 מ״מ`,-.25,0,.05),q(`הזנה ובקרה`,`DALI; מתח: לא הוגדר בקטע שנבדק`,0,0,.1)],engineering:{powerKw:.0265,specs:{"שטף אור":`3,741 lm`,אטימות:`IP66, IK06`,"מידות חוץ ומשקל":`לא הוגדר בקטע שנבדק — הגאומטריה סכמטית בלבד`}}}),J({name:`גוף תאורת חצר/חניה Cree Noctura Area B`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`Cree Lighting`,model:`Noctura Area Series B, S11L`,site:`Cree Lighting (דף מפרט יצרן)`,url:`https://cree.widen.net/content/zoi7hgkn9o/original/Noctura-Series-B-LED-Area-Luminaire-Spec-Sheet.pdf`,taken:`שטף בחיר 11,475/10,250/9,000lm, הספק 75/65/55W, נצילות עד 164 lm/W, CRI≥70, 4000K, מארז 3.9 ק״ג.`,dimensions:{width:.6,depth:.3,height:.1},parts:[K(.6,.3,.1,r3)],ports:[q(`הרכבה על עמוד/זרוע`,`סוג תושבת: לפי תצורה — לא הוגדר כאן`,-.3,0,.05),q(`הזנת חשמל`,`מתח: לא הוגדר בקטע שנבדק`,0,0,.1)],engineering:{massKg:3.9,powerKw:.075,specs:{"שטף אור":`עד 11,475 lm (בחיר)`,יישום:`חניה, אבטחה, שבילים`,"מידות חוץ ו־IP":`לא הוגדר בקטע שנבדק — הגאומטריה סכמטית בלבד`}}}),J({name:`זרקור Philips ClearFlood Large BVP651`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`Philips/Signify`,model:`ClearFlood Large BVP651 LED750-4S/740, קוד 910771124264`,site:`Signify (דף נתונים יצרן)`,url:`https://www.assets.signify.com/is/content/PhilipsLighting/Assets/philips-lighting/hrvatska/20191114-bvp651-led750-4s-740-psd-ofa52-alu-d9.pdf`,taken:`מידות 0.817×0.597×0.080 מ׳, שטף 63,080lm, נצילות 127 lm/W, IP66, DALI, 220–240V.`,dimensions:{width:.817,depth:.597,height:.08},parts:[K(.817,.597,.08,r3),K(.1,.05,.3,n3,0,0,-.3)],ports:[q(`תושבת/מזלג`,`מידות תושבת: לא הוגדר בקטע שנבדק`,0,0,-.3),q(`הזנה ובקרה`,`220–240V, DALI`,0,.3,.04)],engineering:{specs:{"שטף אור":`63,080 lm`,אטימות:`IP66`,"שטח מוקרן":`0.41 מ״ר`,"הספק ומשקל":`לא הוגדר בקטע שנבדק — לא נגזר מהנצילות`,"תאריך דף":`2019-05-22; נתונים עשויים להשתנות`}}}),J({name:`גוף קיר לגדר/שער Thorn Piazza II LED`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`Thorn Lighting`,model:`Piazza II LED 2700-840 HF ANT, מק״ט 96666261`,site:`Thorn Lighting (אתר יצרן)`,url:`https://www.thornlighting.com.au/en-au/products/outdoor-lighting/wall-mounted-luminaires/Piazza_II_LED/piazza-ii-led/96666261`,taken:`מידות מפורסמות 381×196×305 מ״מ, 25W, 2,910lm, 116 lm/W, 2.8 ק״ג, IP65, IK10, 4000K.`,dimensions:{width:.381,depth:.305,height:.196},parts:[K(.381,.305,.196,r3)],ports:[q(`הרכבה על קיר/גדר`,`ברגי הרכבה: לא הוגדר`,0,.152,.1),q(`הזנת חשמל`,`מתח: לא הוגדר בקטע שנבדק`,0,.152,.02)],engineering:{massKg:2.8,powerKw:.025,specs:{"שטף אור":`2,910 lm`,אטימות:`IP65, IK10`,"שיוך מידות לצירים":`לפי סדר הדף 381×196×305; לאמת מול שרטוט יצרן`}}}),J({name:`עמודון תאורה BEGA 84 238`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`BEGA`,model:`System bollard 84 238`,site:`BEGA (דף נתונים אצל מפיץ ישראלי)`,url:`https://yairdoram.co.il/wp-content/uploads/2025/07/84238.db_.en_.pdf`,taken:`13.8W, 1,604lm ב־3000K, 116.2 lm/W, 5.8 ק״ג, IP65, IK07, פלטת הרכבה Ø70/Ø100, עיגון 70 895 באורך 0.400 מ׳.`,dimensions:{width:.15,depth:.15,height:.8},parts:[E4(.15,.8,r3),E4(.13,.15,`#ffe9a8`,0,0,.6)],ports:[q(`עיגון בקרקע`,`יחידת עיגון 70 895, אורך כולל 0.400 מ׳`,0,0,-.4),q(`הזנת חשמל`,`מתח: לא הוגדר בקטע שנבדק`,0,0,.1)],engineering:{massKg:5.8,powerKw:.0138,specs:{"שטף אור":`1,604 lm (3000K)`,אטימות:`IP65, IK07`,"מידות חוץ":`לא הוגדר בקטע שנבדק — הגאומטריה סכמטית בלבד`}},note:`דף הנתונים מאוחסן אצל מפיץ ישראלי, מסומן ככזה.`}),J({name:`זרקור גדר/שער BEGA 84 505`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`BEGA`,model:`Performance floodlight 84 505`,site:`BEGA (דף נתונים אצל מפיץ ישראלי)`,url:`https://yairdoram.co.il/wp-content/uploads/2025/07/84505.db_.en_.pdf`,taken:`40W, 3,884lm ב־4000K, 97.1 lm/W, 2.4 ק״ג, IP65, IK09, DALI, סיבוב 350°, הטיה ‎-30°/+90°.`,dimensions:{width:.25,depth:.15,height:.25},parts:[K(.25,.15,.25,r3),K(.05,.05,.2,n3,0,0,-.2)],ports:[q(`תושבת`,`סיבוב/הטיה לפי הדף`,0,0,-.2),q(`הזנה ובקרה`,`DALI; מתח: לא הוגדר בקטע שנבדק`,0,.08,.05)],engineering:{massKg:2.4,powerKw:.04,specs:{"שטף אור":`3,884 lm (4000K)`,אטימות:`IP65, IK09`,"מידות חוץ":`לא הוגדר בקטע שנבדק — הגאומטריה סכמטית בלבד`}},note:`דף הנתונים מאוחסן אצל מפיץ ישראלי, מסומן ככזה.`}),J({name:`זרקור קומפקטי LEDVANCE FL 100 P`,category:`outdoor`,group:`תאורת חוץ`,manufacturer:`LEDVANCE / OSRAM`,model:`FL 100 P 69W/53W`,site:`LEDVANCE (דף נתונים אצל מפיץ/CDN)`,url:`https://marchiol.b-cdn.net/media/SLIKE/OSRAM/PDF/4099854306167.pdf`,taken:`מידות 236×52×236 מ״מ, 1.712 ק״ג, 10,000/8,000lm, 145 lm/W, 4000K, IP66, כבל 1.000 מ׳, 220–240V.`,dimensions:{width:.236,depth:.052,height:.236},parts:[K(.236,.052,.236,r3)],ports:[q(`תושבת`,`סוג תושבת: לא הוגדר בקטע שנבדק`,0,.03,0),q(`הזנת חשמל`,`220–240V, כבל 1.000 מ׳`,0,.03,.05)],engineering:{massKg:1.712,powerKw:.069,specs:{"שטף אור":`10,000 / 8,000 lm (69W/53W)`,אטימות:`IP66`}},note:`דף הנתונים מאוחסן אצל מפיץ/CDN, מסומן ככזה; לאמת מול LEDVANCE.`})],l3=[...s3,...c3];function u3(e){let t=e.realComponentsSeed??0;if(t>=2)return 0;let n=t<1?l3:c3,r=new Date().toISOString(),i=0;for(let t of n)e.library.some(e=>e.source.kind===`real-datasheet`&&e.source.manufacturer===t.source.manufacturer&&e.source.model===t.source.model)||(e.library.push({...JSON.parse(JSON.stringify(t)),id:`lib-${e.nextLibraryId++}`,createdAt:r,updatedAt:r}),i++);return e.realComponentsSeed=2,i&&wy(e,`change`,`רכיבים אמיתיים נוספו לספרייה (${i})`,`תשתיות חוץ, כבישים, תאורת חוץ וציוד מפעל אמיתיים עם יצרן, דגם, קישור ישיר למקור, רישיון, מידות וחיבורים מדפי נתונים ציבוריים שנבדקו ב־2026-12-30. הגאומטריה פרמטרית מקורית לפי מידות מפורסמות; לא נלקח CAD/שרטוט/לוגו. רשימת האתרים המלאה בדוח real-components.`,`נוספו לספרייה בלבד. שום רכיב לא הוצב במפעל; השכבות ריקות. ההצבה ידנית שלך.`),i}var d3=`2026-12-30`,f3={sewage:`ביוב`,drainage:`ניקוז`,water:`מים`,electric:`חשמל`,roads:`כבישים`,crossings:`מעברים`,lighting:`תאורה`,general:`כללי`},p3=Object.keys(f3),m3=(e,t,n,r,i,a,o)=>({name:e,url:t,systems:n,what:r,formats:i,account:a,terms:o}),h3=[m3(`TraceParts`,`https://info.traceparts.com/designers/engineers-and-designers/download-free-cad-models/`,[`electric`,`water`,`general`],`קטלוגי יצרנים: שסתומים, אביזרי צנרת, חשמל, חלקי מכונה`,`STEP, STL, OBJ, DWG, DXF, Revit ועוד כ־70 פורמטים`,`חשבון חינם, עד 6 הורדות ב־24 שעות; PRO בתשלום`,`שימוש בתכנון; תנאים משתנים לפי קטלוג/יצרן, לא להפיץ מודל מחדש בלי בדיקה`),m3(`3Dfindit / CADENAS`,`https://www.3dfindit.com/en/cad-bim-library/manufacturer/rittal?path=rittal`,[`electric`,`water`,`general`],`קטלוגי יצרנים מאושרים: לוחות חשמל, שסתומים, צנרת, חשמל`,`STEP, פורמטים מקוריים, Revit/BIM בחלק מהקטלוגים`,`הרשמה חינם, מיועד לשימוש עסקי`,`נתוני היצרנים, זכויות צד שלישי נשמרות; שימוש הנדסי, לא הפצה מחדש`),m3(`BIMobject`,`https://www.bimobject.com/en-ca/ja/categories/landscaping`,[`drainage`,`roads`,`general`],`מוצרי בניין ותשתית של יצרנים: ניקוז, תאורה, ריצוף, גדרות`,`Revit, IFC, Archicad, SketchUp, AutoCAD/DWG לפי מוצר`,`חשבון חינם להורדה`,`היצרן מפרסם את האובייקט; לבדוק תנאי כל מוצר לפני הטמעה קבועה`),m3(`NBS Source`,`https://source.thenbs.com/en/gb/categories/bim`,[`sewage`,`drainage`,`roads`],`צנרת ביוב וניקוז, תעלות, ריצוף ואבני שפה, מוצרי חוץ בריטיים`,`Revit, IFC, דפי נתונים PDF`,`חשבון חינם להורדה`,`אובייקטי יצרנים לפי תקן NBS; שימוש בתכנון, בדיקת תנאים לכל מוצר`),m3(`McMaster-Carr`,`https://www.mcmaster.com/products/building-and-grounds/`,[`water`,`general`],`אביזרי צנרת, ברזים, מחברים, חלקי בניין וחצר`,`STEP, SLDPRT, Parasolid, DWG/DXF בחלק מהמוצרים`,`הורדה חינם מהאתר`,`המודלים רק כדי להחליט אם לקנות מהם; אסור להפיץ או לייצר מהם למטרה אחרת`),m3(`MISUMI`,`https://th.misumi-ec.com/en/contents/terms/cad.html`,[`general`],`חלקי מכונה ואוטומציה, פחות לתשתיות חוץ`,`STEP, IGES, SAT, פורמטים מקוריים, PDF`,`חשבון חינם להורדת CAD`,`שימוש בתכנון עם מוצרי MISUMI בלבד; אסור להעביר/למכור/לשנות מעבר למטרה`),m3(`GrabCAD`,`https://help.grabcad.com/article/246-how-can-models-be-used-and-shared`,[`general`,`sewage`],`מודלים שהעלו משתמשים: שוחות, צינורות, ציוד — לא תמיד יצרן`,`STEP, STL, פורמטים מקוריים לפי מודל`,`חשבון חינם`,`שימוש פרטי בלבד; שימוש מסחרי רק באישור מפורש של המעלה + קרדיט`),m3(`ACO`,`https://www.acocan.ca/building-information-modeling`,[`drainage`,`roads`,`crossings`],`תעלות ניקוז וגרילים, קולטנים, מפרידי שומן, מכסים`,`Revit, IFC, Civil 3D בחלק מהמערכות`,`הורדה מהאתר, בחלק מהמדינות בלי חשבון`,`קבצי היצרן לתכנון; לא להפיץ מחדש`),m3(`HAURATON`,`https://www.hauraton.com/en-int/support/bim-finder/`,[`drainage`,`roads`,`crossings`],`תעלות ניקוז מי גשם בכל דרגות העומס, מכסים וחיבורים`,`Revit`,`חינם, בלי הרשמה`,`אובייקטי BIM חינם לתכנון מהאתר הרשמי`),m3(`Wavin`,`https://wavin.com/gb/tools-services/bim-centre`,[`sewage`,`drainage`,`water`,`crossings`],`צינורות ואביזרי ביוב תת־קרקעיים, שוחות ביקורת, ניקוז ומים`,`Revit, DWG (CAD), דפי נתונים`,`חבילות Revit חינם אחרי רישום; DWG מהאתר`,`הסכם רישיון הורדה של Wavin; שימוש בתכנון`),m3(`Uponor`,`https://www.uponor.com/en-en/planner-support/bim-platform`,[`sewage`,`drainage`,`water`,`crossings`],`צינורות ביוב וניקוז, שוחות, מיכלי מי גשם, צנרת מים`,`STEP, OBJ, DWG 2D/3D, DXF, IFC, FBX, Revit בחלק`,`פלטפורמת BIM של היצרן`,`מודלי יצרן לתכנון; לבדוק תנאי הפלטפורמה לפני הטמעה קבועה`),m3(`Geberit`,`https://www.geberit-global.com/service-support/download-center/?filter=filter2:EN%20-%20general&page=3`,[`sewage`,`drainage`,`water`],`צנרת ניקוז וביוב, HDPE, מערכות מים`,`DWG/DXF (ZIP), Revit דרך תוסף BIM חינם בחלקו`,`הורדה מהאתר; מודולים מסוימים בתוסף דורשים רישיון`,`תוכן יצרן לתכנון; מודול קטלוג חינם, מודולים אחרים ברישיון`),m3(`Polypipe`,`https://www.polypipebp.com/solutions/bp-bim/`,[`sewage`,`drainage`],`צנרת ניקוז וביוב, שוחות, מערכות מי גשם`,`Revit דרך BIMstore`,`חינם דרך BIMstore עם חשבון`,`אובייקטי יצרן מאושרים לתכנון`),m3(`Saint-Gobain PAM`,`https://www.saint-gobain.com/en/saint-gobain-shares-bim-objects`,[`sewage`,`roads`,`crossings`],`מכסי שוחות וגרילים D400/C250, צנרת ברזל יצוק`,`BIM, דפי נתונים PDF עם מידות`,`ספריית BIM של Saint-Gobain`,`שרטוטים הם רכוש היצרן; לא לשכפל/להפיץ בלי אישור כתוב`),m3(`AVK`,`https://files.avkvalves.com/updated-ftp/downloads/84-91-001_avkcms_en%202211_433142.pdf`,[`water`,`sewage`],`הידרנטים DN80/DN100 PN16, שסתומי מים וביוב`,`דפי נתונים PDF עם מידות ומשקל`,`הורדה חופשית מהאתר`,`נתוני יצרן לעיון ותכנון; מידות יכולות להשתנות, לבדוק גרסה אחרונה`),m3(`Marshalls`,`https://www.marshalls.co.uk/landscaping/tools-and-support/product-visualiser`,[`roads`,`drainage`],`ריצוף, אבני שפה, תעלות, עמודי מחסום`,`Revit (.rvt), טקסטורות PBR, דפי נתונים ו־EPD`,`מילוי פרטים לקבלת חבילת העיצוב`,`כלי יצרן לתכנון; לבדוק תנאים לפני הטמעה קבועה`),m3(`Betafence`,`https://betafencespecs.com/doc/upgrade-commercial-single-swing-gate-rfa`,[`roads`,`general`],`גדרות ושערים תעשייתיים`,`Revit (.rfa), DWG, IFC/GLB בחלק מהמסמכים, PDF`,`חינם; בפתיחה ראשונה מבקשים שם/חברה/אימייל`,`חינם לשימוש במסמכי פרויקט; שרטוטים טיפוסיים לעיון תכנוני`),m3(`OBO Bettermann`,`https://www.obo-bettermann.com/en-xi/service/bim/how-to-bim-library`,[`electric`],`תעלות כבלים, סולמות כבלים, תומכים, מערכות חשמל`,`Revit, IFC, STEP (STP), OBJ, DWG, FBX, SAT, PDF`,`רישום חינם לסל ההורדות; תוסף Revit חינם`,`ספריית BIM של היצרן לתכנון חשמל`),m3(`Rittal`,`https://www.3dfindit.com/en/cad-bim-library/manufacturer/rittal?path=rittal`,[`electric`],`לוחות וארונות חשמל, קירור, אביזרים`,`STEP ופורמטים מקוריים/ניטרליים רבים`,`הורדה חינם דרך 3Dfindit עם הרשמה`,`מודלי יצרן מאושרים לתכנון; לא להפיץ מחדש`),m3(`Siemens`,`https://www.siemens.com/en-us/products/low-voltage/alpha/`,[`electric`],`לוחות חלוקה וציוד חשמל, נתוני 3D`,`STEP, BIM, דרך SIMARIS`,`כלי תכנון של Siemens, חלקם עם חשבון`,`נתוני יצרן לתכנון; לבדוק תנאי הכלי`)],g3=[m3(`Signify / Philips Lighting — תאורת כביש`,`https://www.lighting.philips.com/content/signify-multibrand/aa/en/category/product-category-page.SMC_nroadlum_ca.html`,[`lighting`,`roads`],`גופי תאורת כביש ורחוב (Iridium, ClearWay, DigiStreet ועוד), דפי נתונים וקבצים פוטומטריים`,`PDF, IES/LDT, BIM/Revit, CAD בחלק מהמוצרים`,`לא נמצא צורך בחשבון בעמוד שנבדק`,`קבצי יצרן לתכנון/מפרט; לבדוק תנאי Signify עדכניים לפני הטמעה קבועה או הפצה`),m3(`Schréder — SHUFFLE smart pole`,`https://us.schreder.com/en-us/products/shuffle-smart-pole`,[`lighting`,`roads`],`עמוד חכם לתאורת חוץ וגופי תאורה, הורדות בעמוד המוצר`,`STEP, DWG, DXF, 3DS (ZIP), הוראות התקנה PDF`,`לא נמצא צורך בחשבון בעמוד שנבדק`,`קבצי יצרן לתכנון; לא להפיץ מחדש בלי בדיקת תנאים`),m3(`Thorn Lighting — Piazza II LED`,`https://www.thornlighting.com.au/en-au/products/outdoor-lighting/wall-mounted-luminaires/Piazza_II_LED/piazza-ii-led/96666261`,[`lighting`],`גופי תאורת חוץ לקיר/גדר/שער, דפי נתונים והורדות טכניות`,`PDF, LDT/IES, DWG 2D/3D, BIM Revit (.rfa) לפי דף הנתונים`,`לא נמצא צורך בחשבון בעמוד שנבדק`,`קבצי יצרן לתכנון; לבדוק תנאים לפני הטמעה קבועה`),m3(`Valmont Structures — עמודי תאורה`,`https://www.valmontstructures.com/product-catalog/us/poles-and-posts/aluminum/rnta-4-bolt-anchor-base-pole-8-14`,[`lighting`,`roads`],`עמודי תאורה מאלומיניום ופלדה, דפי מפרט להורדה בעמוד המוצר`,`דף מפרט PDF`,`לא נמצא צורך בחשבון בעמוד שנבדק`,`נתוני יצרן לתכנון; יסוד/רוח לפי תכנון הפרויקט, לא להפיץ מחדש`),m3(`Cree Lighting — Noctura Flood`,`https://www.creelighting.com/noctura-flood/`,[`lighting`],`זרקורים וגופי תאורת שטח/חניה/קיר, דפי מפרט וקבצים פוטומטריים`,`PDF, IES, מדריכי התקנה`,`לא נמצא צורך בחשבון בעמוד שנבדק`,`קבצי יצרן לתכנון; לבדוק תנאים לפני הטמעה קבועה`),m3(`Hubbell Outdoor Lighting — FLL LED`,`https://hubbellcdn.com/specsheet/fll_led_spec_sheet.pdf`,[`lighting`],`זרקורי LED לחצר/חניה/שער — דף מפרט ישיר של היצרן`,`דף מפרט PDF`,`הורדה ישירה מהקישור, בלי חשבון שנמצא`,`דף נתונים יצרן לעיון ותכנון; לא לשכפל שרטוטים`),m3(`Acuity Brands — תאורת חוץ`,`https://www.acuitybrands.com/resources/programs/contractor-select/outdoor`,[`lighting`],`גופי שטח/חניה, wall-pack וחופה; הורדת פוטומטריה ו־BIM מהעמוד`,`IES, BIM/Revit, דפי מפרט PDF`,`לא נמצא צורך בחשבון בעמוד שנבדק; חלק מהמודלים בבקשה`,`קבצי יצרן לתכנון; לבדוק תנאים לפני הטמעה קבועה`),m3(`Lumenpulse — Lumenblade Medium`,`https://www.lumenpulse.com/products/5627/lumenblade-medium?region=sa`,[`lighting`],`גופי תאורת חוץ ליניאריים וזרקורי חזית, הורדות בעמוד המוצר`,`PDF, DWG, IES, Revit/BIM (ZIP)`,`לא נמצא צורך בחשבון בעמוד שנבדק`,`קבצי יצרן לתכנון; שים לב לגודל קבצי IES/BIM לפני הורדה לאייפון`),m3(`BEGA — דרך Relux`,`https://reluxnet.relux.com/en/search/luminaires/bega/bga___systempollerleuchten_outdoor/aq/`,[`lighting`],`עמודוני תאורה וגופי חוץ של BEGA עם נתוני תכנון Relux/Revit`,`דפי נתונים, נתוני Relux, Revit`,`לפי תנאי Relux; לא נבדק חשבון`,`נתוני יצרן דרך פלטפורמת תכנון; לבדוק תנאים לפני הטמעה קבועה`),m3(`iGuzzini — דרך BIMobject (ארכיון)`,`https://www.bimobject.com/en/iguzzini/product/bu90_floor`,[`lighting`],`זרקורי חוץ iGuzzini; הדוגמה שנמצאה מסומנת בארכיון — לבדוק עדכניות`,`BIM/CAD לפי מוצר`,`חשבון BIMobject חינם להורדה`,`אובייקט יצרן בארכיון; לא להסתמך בלי אימות מול היצרן`),m3(`LEDVANCE / OSRAM — דף נתונים`,`https://www.ledvance.com/en/product-datasheet/424670/408606`,[`lighting`],`זרקורי חוץ ודפי נתונים של היצרן`,`דף נתונים PDF/HTML`,`לא נמצא צורך בחשבון בעמוד שנבדק`,`דפי נתונים לעיון ותכנון; CAD/BIM לא אומתו ליצרן זה`),m3(`Omega Steel — מעקות W-beam`,`https://omegasteelco.com/assets/pdf/highway-guardrail-w-beam.pdf`,[`roads`],`מעקות בטיחות פלדה W-beam/thrie-beam, עמודים ומידות — דף נתונים ישיר`,`דף נתונים PDF`,`הורדה ישירה מהקישור`,`נתוני יצרן לתכנון; דירוג בלימה רק למערכת בדוקה/מוסמכת בתצורה המדויקת`),m3(`3M ישראל — סימון כביש Stamark`,`https://www.3misrael.co.il/3M/en_IL/p/d/b5005178007/`,[`roads`],`סרטי סימון כביש A380ESD ברוחבים 100–500 מ״מ, דפי נתונים`,`דפי נתונים PDF`,`לא נמצא צורך בחשבון בעמוד שנבדק`,`נתוני יצרן לתכנון; התאמה לתקן ישראלי לא אומתה כאן`),m3(`Road Signs Direct — שילוט ומפרטים`,`https://roadsignsdirect.co.uk/compliance`,[`roads`],`שלטי דרך קבועים, עמודים ודפי מפרט/תאימות להורדה`,`דפי מפרט ותעודות PDF`,`הורדה מהאתר`,`מפרטי יצרן בריטיים (BS EN 12899-1); לא תקן ישראלי`),m3(`רציף פריקה HTLV4 — דף נתונים`,`https://hurigates.co.il/wp-content/uploads/2025/02/Data_sheet_HTLV4_pit_model_P.pdf`,[`roads`,`general`],`משטחי איזון לרציף פריקה: מידות, עומס 60kN, שפה טלסקופית (מארח: מפיץ ישראלי)`,`דף נתונים PDF`,`הורדה ישירה מהקישור`,`דף נתונים מוגן בזכויות; מידות בלבד, בלי שכפול שרטוט`),m3(`ACO UK — BIM לניקוז כביש`,`https://www.aco.co.uk/aco-bim-models?app=4&fam=24&type=2`,[`drainage`,`roads`,`crossings`],`אובייקטי BIM של תעלות ניקוז כביש להורדה חינם`,`IFC, Revit`,`הורדה חינם מהעמוד שנבדק`,`חומר BIM הוא רכוש ACO; שימוש בתכנון בלבד`),m3(`NBS Source — אבני שפה`,`https://source.theNBS.com/en/category/bim/coverings-coatings-and-finishes/paving-supplies/kerb-units/g17ae8gwf98CTuhJMhMP8`,[`roads`],`אובייקטי BIM של אבני שפה (Marshalls, Durakerb ועוד)`,`Revit/BIM, דפי נתונים`,`חשבון חינם להורדה`,`אובייקטי יצרנים; לבדוק תנאי כל מוצר`),m3(`New Forest Council — מידות חניה`,`https://www.newforest.gov.uk/article/2871/5-Car-Parking-Space-Size-Guide-on-Private-Developments`,[`roads`],`מדריך ציבורי למידות תאי חניה: רגיל 2.5×5.0, מקביל 2.0×6.0, נגיש 3.6×5.0 מ׳`,`מדריך HTML/PDF`,`חינם, בלי חשבון`,`הנחיה בריטית מקומית, לא תקן ישראלי; מידות לתכנון ראשוני בלבד`)],_3=[...h3,...g3];function v3(e){let t=e.importSourcesSeed??0;if(t>=2)return 0;let n=t<1?_3:g3,r=0;for(let t of n)e.importSources.some(e=>e.name===t.name&&e.url===t.url)||(e.importSources.push({...t,systems:[...t.systems],id:`src-${e.nextImportSourceId++}`,builtin:!0,checkedAt:d3,specs:[]}),r++);return e.importSourcesSeed=2,r&&wy(e,`change`,`מקורות ייבוא נשמרו באפליקציה (${r})`,`אתרי ייבוא לתשתיות חוץ, כבישים ותאורת חוץ (פורטלים ויצרנים) עם קישור ישיר לעמוד ייבוא/הורדה/מפרט, מערכות, פורמטים, חשבון/תשלום ותנאי שימוש, נבדקו ב־2026-12-30. נשמרים קישורים ועובדות בלבד, לא תוכן אתרים. הורדה ידנית שלך ואז ייבוא קובץ לאפליקציה.`,`המקורות בספרייה, בגיבוי ובייצוא. שום דבר לא הורד או הוצב אוטומטית.`),r}function y3(e){let t=e.name.trim(),n=e.url.trim();if(!t)throw Error(`צריך שם לאתר.`);if(!function(e){try{let t=new URL(e);return t.protocol===`http:`||t.protocol===`https:`}catch{return!1}}(n))throw Error(`הקישור חייב להתחיל ב־https:// או http://`);let r=[...new Set(e.systems.filter(e=>p3.includes(e)))];return{name:t,url:n,systems:r.length?r:[`general`],what:(e.what??``).trim(),formats:(e.formats??``).trim(),account:(e.account??``).trim(),terms:(e.terms??``).trim()}}function b3(e,t){let n={...y3(t),id:`src-${e.nextImportSourceId++}`,builtin:!1,checkedAt:new Date().toISOString().slice(0,10),specs:[]};return e.importSources.push(n),wy(e,`change`,`מקור ייבוא נוסף: ${n.name}`,n.url,`נשמר בספרייה ובגיבוי.`),n}function x3(e,t,n){let r=e.importSources.find(e=>e.id===t);if(!r)throw Error(`המקור לא נמצא.`);return Object.assign(r,y3(n)),wy(e,`change`,`מקור ייבוא עודכן: ${r.name}`,r.url,`נשמר בספרייה ובגיבוי.`),r}function S3(e,t){let n=e.importSources.findIndex(e=>e.id===t);if(n<0)return!1;let[r]=e.importSources.splice(n,1);return wy(e,`change`,`מקור ייבוא נמחק: ${r.name}`,r.url,`נמחק מהספרייה. מקור ברירת מחדל שנמחק לא יחזור מעצמו.`),!0}function C3(e,t=``,n=`all`){let r=t.trim().toLowerCase();return e.importSources.filter(e=>(n===`all`||e.systems.includes(n))&&(!r||[e.name,e.what,e.formats,e.terms,...e.systems.map(e=>f3[e]),...e.specs.flatMap(e=>[e.manufacturer,e.model,e.fileName??``])].join(` `).toLowerCase().includes(r)))}function w3(e,t,n){let r=e.importSources.find(e=>e.id===t);if(!r)throw Error(`המקור לא נמצא.`);if(!n.manufacturer.trim()&&!n.model.trim())throw Error(`צריך יצרן או דגם למפרט.`);let i={...n,id:`spec-${r.id}-${r.specs.length+1}-${Date.now()}`};return r.specs.push(i),wy(e,`change`,`מפרט רכיב נוסף: ${i.manufacturer} ${i.model}`.trim(),`מקור: ${r.name} (${r.url})${i.fileName?` · קובץ: `+i.fileName:``}`,`המפרט נשמר עם המקור, בגיבוי ובייצוא.`),i}function T3(e,t,n){let r=e.importSources.find(e=>e.id===t);if(!r)return!1;let i=r.specs.findIndex(e=>e.id===n);return i<0?!1:(r.specs.splice(i,1),!0)}var E3={door:`דלת רגילה`,"wide-door":`דלת רחבה לציוד`,passage:`מעבר פתוח`,"roller-gate":`שער גלילה`},e6={door:{width:1,height:2.1},"wide-door":{width:2.4,height:2.6},passage:{width:2,height:2.6},"roller-gate":{width:4,height:4}},t6=0,n6=(e,t)=>({kind:`component`,name:e,color:t,rotationDeg:0,points:[],diameter:0,ports:[],engineering:{},behavior:{enabled:!1,simulation:null}});function r6(e,t,n,r,i,a={}){return ay(e,{...n6(a.name??`אולם פתוח`,a.color??`#7aa2c9`),layer:`buildings`,category:`structure`,componentType:`open-hall`,shape:`hall`,center:t,width:Math.max(4,n),depth:Math.max(4,r),height:Math.max(2.5,i),thickness:.25,hall:{role:`hall`,roofMode:a.roofMode??`transparent`,columnSpacing:a.columnSpacing??12,bays:1,openings:[]}})}function i6(e){let t=e.width/2,n=e.depth/2,r=e.hall?.columnSpacing??0,i=[{x:-t,y:-n},{x:t,y:-n},{x:t,y:n},{x:-t,y:n}];if(r>0){for(let e=-t+r;e<t-.01;e+=r)i.push({x:e,y:-n},{x:e,y:n});for(let e=-n+r;e<n-.01;e+=r)i.push({x:-t,y:e},{x:t,y:e})}return i}function a6(e,t,n,r=3,i=.12,a={}){let o=Math.max(.5,Math.hypot(n.x-t.x,n.y-t.y));return ay(e,{...n6(a.name??`מחיצה`,a.color??`#d8c9a3`),layer:`structure`,category:`structure`,componentType:`partition`,shape:`partition`,center:{x:(t.x+n.x)/2,y:(t.y+n.y)/2},points:[t,n],width:o,depth:i,height:Math.max(.5,r),thickness:i,rotationDeg:Math.atan2(n.y-t.y,n.x-t.x)*180/Math.PI,hall:{role:`partition`,openings:[]}})}function o6(e,t,n,r=3){let i={x:t.x,y:t.y},a={x:n.x,y:t.y},o={x:n.x,y:n.y},s={x:t.x,y:n.y};return[a6(e,i,a,r),a6(e,a,o,r),a6(e,o,s,r),a6(e,s,i,r)]}function s6(e,t,n,r,i=3,a={}){return ay(e,{...n6(a.name??`חדר`,a.color??`#a8c8a0`),layer:`buildings`,category:`structure`,componentType:`room`,shape:`room`,center:t,width:Math.max(1,n),depth:Math.max(1,r),height:Math.max(2,i),thickness:.15,hall:{role:`room`,openings:[]}})}var c6=e=>e.width*e.depth,l6=(e,t)=>{let n=t.x-e.center.x,r=t.y-e.center.y;return Math.abs(n)/(e.width/2)>Math.abs(r)/(e.depth/2)?n>=0?`east`:`west`:r>=0?`north`:`south`};function u6(e,t,n,r={}){e.hall||={role:`partition`,openings:[]};let i=e6[t],a=function(e,t){return e.hall?.role===`partition`?e.width:t===`east`||t===`west`?e.depth:e.width}(e,r.side),o={id:`op-${++t6}-${Date.now()}`,kind:t,side:r.side,offset:Math.min(Math.max(n,.3),Math.max(.3,a-.3)),width:Math.min(r.width??i.width,Math.max(.6,a-.4)),height:Math.min(r.height??i.height,e.height)};return(e.hall.openings??=[]).push(o),o}function d6(e,t,n){let r=n.map(t=>({...t,a:Math.max(0,t.offset-t.width/2),b:Math.min(e,t.offset+t.width/2)})).filter(e=>e.b>e.a).sort((e,t)=>e.a-t.a),i=[],a=0;for(let e of r)e.a>a&&i.push({from:a,to:e.a,zBottom:0,zTop:t}),e.height<t&&i.push({from:e.a,to:e.b,zBottom:e.height,zTop:t}),a=Math.max(a,e.b);return a<e&&i.push({from:a,to:e,zBottom:0,zTop:t}),i.filter(e=>e.to-e.from>.001&&e.zTop-e.zBottom>.001)}var f6=(e,t)=>(e.hall?.openings??[]).filter(e=>(e.side??`south`)===(t??`south`));function p6(e,t,n,r,i=4,a={}){return ay(e,{...n6(a.name??`מפלס`,a.color??`#b8a8d8`),layer:`levels`,category:`structure`,componentType:`mezzanine`,shape:`mezzanine`,center:t,width:Math.max(2,n),depth:Math.max(2,r),height:Math.max(2,i),thickness:.3,hall:{role:`mezzanine`,elevation:i,hiddenFloor:!1,slabOpenings:[],openings:[]}})}var m6=e=>e.width*e.depth-(e.hall?.slabOpenings??[]).reduce((e,t)=>e+t.width*t.depth,0);function h6(e,t=2,n=2){e.hall&&(e.hall.slabOpenings??=[]).push({id:`slab-${++t6}-${Date.now()}`,dx:0,dy:0,width:Math.min(t,e.width-.5),depth:Math.min(n,e.depth-.5)})}function g6(e){let t=e.hall?.slabOpenings??[];if(!t.length)return[{x:0,y:0,width:e.width,depth:e.depth}];let n=[{x:0,y:0,width:e.width,depth:e.depth}];for(let e of t){let t=e.dx,r=e.dy,i=e.width/2,a=e.depth/2,o=[];for(let e of n){let n=e.x-e.width/2,s=e.x+e.width/2,c=e.y-e.depth/2,l=e.y+e.depth/2,u=Math.max(n,t-i),d=Math.min(s,t+i),f=Math.max(c,r-a),p=Math.min(l,r+a);if(d<=u||p<=f){o.push(e);continue}let m=(e,t,n,r)=>{t-e>.001&&r-n>.001&&o.push({x:(e+t)/2,y:(n+r)/2,width:t-e,depth:r-n})};m(n,u,c,l),m(d,s,c,l),m(u,d,c,f),m(u,d,p,l)}n=o}return n}var _6={minX:0,minY:0,maxX:200,maxY:200},v6={x:100,y:60},y6=.75;function b6(e,t,n=50,r=0,i=y6,a=.97,o={x:(e.minX+e.maxX)/2,y:(e.minY+e.maxY)/2}){let s=[[e.minX,e.minY],[e.maxX,e.minY],[e.minX,e.maxY],[e.maxX,e.maxY]].map(([e,t])=>[e-o.x,t-o.y,0]),c=[-Math.sin(i)*Math.sin(r),Math.sin(i)*Math.cos(r),-Math.cos(i)],l=[c[1],-c[0],0];l=[+c[1]-c[2]*0,c[2]*0-c[0],0];let u=Math.hypot(l[0],l[1])||1;l=[l[0]/u,l[1]/u,0];let d=[l[1]*c[2]-l[2]*c[1],l[2]*c[0]-l[0]*c[2],l[0]*c[1]-l[1]*c[0]],f=Math.tan(n*Math.PI/360),p=f*Math.max(t,.2),m=0;for(let e of s){let t=e[0]*l[0]+e[1]*l[1]+e[2]*l[2],n=e[0]*d[0]+e[1]*d[1]+e[2]*d[2],r=-(e[0]*c[0]+e[1]*c[1]+e[2]*c[2]);m=Math.max(m,Math.abs(t)/(a*p)+r,Math.abs(n)/(a*f)+r)}return m}var x6=(e,t)=>e*60/Math.min(150,Math.max(20,t)),S6=[`panel`,`settingsDrawer`,`kb`],C6={panel:[`menuBtn`],settingsDrawer:[`settingsBtn`,`eventsBtn`],kb:[`evDesc`]};function w6(e,t,n,r){return!(!t||n||r&&C6[e].includes(r))}var T6=`live-factory-rebuild-builder-v5`,E6=`live-factory-rebuild-builder-v4`,eb=`live-factory-rebuild-builder-v3`,tb=`live-factory-rebuild-terrain-v2`,Y=(()=>{try{let e=localStorage.getItem(T6)??localStorage.getItem(E6)??localStorage.getItem(eb)??localStorage.getItem(tb);return e?Ey(e):ry()}catch{return ry()}})();u3(Y),v3(Y),Y.settings.zoomPercent=60;var nb=new Cy,rb=Y.settings.unit,ib=`select`,ab=null,ob=[],sb=`dist`,cb=null,lb=[],ub=[],db=null,fb=!1,pb=[s4(`box`)],mb=[],hb=null,gb=!1,_b=`info`,vb=!1,yb=null,bb=``,xb=null,Sb=null,X=e=>document.getElementById(e),Z=e=>X(e),Cb=e=>X(e),Q=e=>{X(`out`).textContent=e},wb=X(`view`),Tb=new g0({canvas:wb,antialias:!0}),Eb=new t;Eb.background=null;var e8=new bf(50,1,.1,1e3),t8=0,n8=y6,r8=new B(v6.x,v6.y,0),i8=b6(_6,16/9,50,0,y6,2,v6),a8=x6(i8,Y.settings.zoomPercent);function o8(){let e=wb.clientWidth,t=wb.clientHeight;e&&t&&(Tb.setSize(e,t,!1),e8.aspect=Math.max(e,t)/Math.min(e,t),e8.updateProjectionMatrix(),i8=b6(_6,e8.aspect,e8.fov,t8,n8,2,v6),a8=x6(i8,Y.settings.zoomPercent),e8.position.set(r8.x+a8*Math.sin(n8)*Math.sin(t8),r8.y-a8*Math.sin(n8)*Math.cos(t8),a8*Math.cos(n8)),e8.up.set(0,0,1),e8.lookAt(r8),Tb.render(Eb,e8))}matchMedia(`(prefers-reduced-motion: reduce)`).matches,Eb.add(new cf(0xffffff,5596740,1.1));var s8=new Cf(0xffffff,1.6);s8.position.set(150,-100,200),Eb.add(s8);var c8=null,l8=[],u8=(e,t)=>S0(Y.terrain.grid,e,t);function d8(e){let t=new ld({color:new pi(e.color)}),n;return e.shape===`box`?n=new H(new mc(e.width,e.depth,e.height),t):e.shape===`sphere`?(n=new H(new Eu(e.diameter/2,24,16),t),n.scale.z=e.height/Math.max(e.diameter,.01)):e.shape===`cone`?(n=new H(new gc(e.diameter/2,e.height,24),t),n.rotation.x=Math.PI/2):(n=new H(new hc(e.diameter/2,e.diameter/2,e.height,24),t),n.rotation.x=e.shape===`pipe`?0:Math.PI/2,e.shape===`pipe`&&(n.rotation.z=Math.PI/2)),n.position.set(e.offset.x,e.offset.y,e.offset.z+e.height/2),n.rotation.z+=e.rotationDeg*Math.PI/180,n}function f8(e){let t=a4[e.unit]*e.scale,n=e.vertices,r=new Float32Array(n.length);for(let i=0;i+2<n.length;i+=3){let a=n[i]-e.origin.x,o=n[i+1]-e.origin.y,s=n[i+2]-e.origin.z;e.format===`glb`?(r[i]=a*t,r[i+1]=-s*t,r[i+2]=o*t):(r[i]=a*t,r[i+1]=o*t,r[i+2]=s*t)}let i=new po;return i.setAttribute(`position`,new Sa(r,3)),i.computeVertexNormals(),i}function p8(e,t,n,r,i){let a=new oi,o=new ld({color:i});for(let i of d6(e,t,r)){let t=new H(new mc(i.to-i.from,n,i.zTop-i.zBottom),o);t.position.set(-e/2+(i.from+i.to)/2,0,(i.zBottom+i.zTop)/2),a.add(t)}for(let t of r){let n=-e/2+t.offset;if(t.kind===`door`||t.kind===`wide-door`){let e=new H(new mc(t.width,.06,t.height),new ld({color:9067051}));e.position.set(n-t.width/2+Math.cos(.7)*t.width/2,Math.sin(.7)*t.width/2,t.height/2),e.rotation.z=.7,a.add(e)}else if(t.kind===`roller-gate`)for(let e=0;e<4;e++){let r=new H(new mc(t.width,.08,.16),new ld({color:0x9aa5b1}));r.position.set(n,0,t.height-.1-e*.18),a.add(r)}}return a}function m8(e,t,n,r){let i=new pi(e.color),a=e.hall.role,o=new oi;o.position.set(e.center.x,e.center.y,r),o.rotation.z=e.rotationDeg*Math.PI/180;let s=e=>{e.traverse(e=>{e.isMesh&&n(e)}),o.add(e)},c=(e,t,n,r,i,a,o,s=1)=>{let c=new H(new mc(e,t,n),new ld({color:o,transparent:s<1,opacity:s}));return c.position.set(r,i,a),c},l=(t,n)=>{let r=[[e.width,0,-e.depth/2,0,`south`],[e.width,0,e.depth/2,0,`north`],[e.depth,-e.width/2,0,Math.PI/2,`west`],[e.depth,e.width/2,0,Math.PI/2,`east`]];for(let[a,o,c,l,u]of r){let r=p8(a,t,n,f6(e,u),i);r.position.set(o,c,0),r.rotation.z=l,s(r)}};if(a===`partition`)s(p8(e.width,e.height,Math.max(e.thickness,.08),e.hall.openings??[],i));else if(a===`room`)s(c(e.width,e.depth,.12,0,0,.06,i.clone().multiplyScalar(.8))),l(e.height,Math.max(e.thickness,.1));else if(a===`hall`){s(c(e.width,e.depth,.3,0,0,.15,new pi(0xb9c0c7))),l(e.height,Math.max(e.thickness,.15));let t=new pi(5991290);for(let n of i6(e))s(c(.45,.45,e.height,n.x,n.y,e.height/2,t));s(c(e.width,.35,.4,0,-e.depth/2,e.height,t)),s(c(e.width,.35,.4,0,e.depth/2,e.height,t));let n=e.hall.roofMode??`transparent`;if(n!==`hidden`){s(c(e.width*1.01,e.depth*1.01,.18,0,0,e.height+.25,new pi(9414847),n===`transparent`?.28:1));let r=Math.max(e.hall.columnSpacing||12,4);for(let n=-e.width/2+r;n<e.width/2;n+=r)s(c(.25,e.depth,.3,n,0,e.height+.05,t))}}else if(a===`mezzanine`){let t=e.hall.elevation??e.height,n=new pi(5991290);for(let[r,i]of[[-1,-1],[1,-1],[1,1],[-1,1]])s(c(.35,.35,t,r*(e.width/2-.3),i*(e.depth/2-.3),t/2,n));if(e.hall.hiddenFloor){let n=[[-e.width/2,-e.depth/2],[e.width/2,-e.depth/2],[e.width/2,e.depth/2],[-e.width/2,e.depth/2]].map(([e,n])=>new B(e,n,t));n.push(n[0].clone());let r=new ac(new po().setFromPoints(n),new fd({color:0xb8a8d8,dashSize:1,gapSize:.7}));r.computeLineDistances(),o.add(r)}else{for(let n of g6(e))s(c(n.width,n.depth,.3,n.x,n.y,t,i));let r=(e,t,r,i,a)=>s(c(e,t,.07,r,i,a,n));r(e.width,.07,0,e.depth/2,t+1.05),r(e.width,.07,0,e.depth/2,t+.55),r(.07,e.depth,-e.width/2,0,t+1.05),r(.07,e.depth,e.width/2,0,t+1.05),r(e.width*.7,.07,-e.width*.15,-e.depth/2,t+1.05);for(let r=-e.width/2;r<=e.width/2;r+=2)s(c(.08,.08,1.05,r,e.depth/2,t+.52,n));let a=Math.max(4,Math.round(t/.35));for(let r=0;r<a;r++){let i=t*(1-(r+.5)/a);s(c(1.4,.32,.12,e.width/2-1,-e.depth/2-.2-r*.32,i,n))}}}t.add(o)}function h8(){c8&&(Eb.remove(c8),c8.traverse(e=>{e.geometry?.dispose?.();if(Array.isArray(e.material))e.material.forEach(t=>t?.dispose?.());else e.material?.dispose?.()})),l8.length=0;let e=new oi,t=Y.terrain,n=t.grid,r=new wu((n.cols-1)*n.dx,(n.rows-1)*n.dy,n.cols-1,n.rows-1),i=r.attributes.position;for(let e=0;e<i.count;e++){let t=i.getX(e)+n.origin.x+(n.cols-1)*n.dx/2,r=i.getY(e)+n.origin.y+(n.rows-1)*n.dy/2;i.setXYZ(e,t,r,S0(n,t,r))}r.computeVertexNormals(),e.add(new H(r,new ld({color:9083498,flatShading:!1})));let a=(e,t,n=.15,r=!1)=>{let i=e.map(e=>new B(e.x,e.y,u8(e.x,e.y)+n));i.push(i[0].clone());let a=new ac(new po().setFromPoints(i),r?new fd({color:t,dashSize:2,gapSize:1.2}):new ws({color:t}));return r&&a.computeLineDistances(),a};if(e.add(a(t.boundary,3073643)),t.showExpansion){let n=new H(new Tu(new vl(t.expansion.map(e=>new z(e.x,e.y)))),new To({color:0xffaa00,transparent:!0,opacity:.2,side:2}));n.position.z=.2,e.add(n),e.add(a(t.expansion,0xffaa00,.18,!0))}if(Y.settings.floorAxes){let t=[];for(let e=0;e<=200;e+=20)t.push(new B(e,0,.3),new B(e,200,.3));for(let e=0;e<=200;e+=20)t.push(new B(0,e,.3),new B(200,e,.3));e.add(new lc(new po().setFromPoints(t),new ws({color:0xffffff,transparent:!0,opacity:.6})));let n=(t,n)=>e.add(new vp(t,new B(0,0,.1),30,n,3.6,1.8));n(new B(1,0,0),0xff4444),n(new B(0,1,0),4508774),n(new B(0,0,1),4491519)}let o=new H(new Eu(.5),new To({color:0xffffff}));o.position.set(0,0,u8(0,0)+.2),e.add(o);for(let t of Y.objects){if(!Y.layerVisible[t.layer])continue;let n=new pi(t.color),r=new oi;r.userData.id=t.id;let i=e=>{e.userData.id=t.id,l8.push(e),r.add(e)};if(t.kind===`area`||t.kind===`level`){let e=new vl(t.points.map(e=>new z(e.x,e.y))),o=t.kind===`level`?t.elevation:.07,s=t.kind===`level`?new H(new Su(e,{depth:.3,bevelEnabled:!1}),new ld({color:n,transparent:!0,opacity:.85})):new H(new Tu(e),new To({color:n,transparent:!0,opacity:.45,side:2}));s.position.z=t.kind===`level`?o-.3:o,i(s),r.add(a(t.points,n.getHex(),o+.05))}else if(t.kind===`road`){for(let e=1;e<t.points.length;e++){let r=t.points[e-1],a=t.points[e],o=new H(new mc(y0(r,a)+t.width*.6,t.width,.14),new ld({color:n}));o.position.set((r.x+a.x)/2,(r.y+a.y)/2,u8((r.x+a.x)/2,(r.y+a.y)/2)+.09),o.rotation.z=Math.atan2(a.y-r.y,a.x-r.x),i(o)}t.points.forEach(e=>{let t=new H(new Eu(.35),new To({color:n}));t.position.set(e.x,e.y,u8(e.x,e.y)+.25),r.add(t)})}else if(t.kind===`building`){let e=new H(new mc(t.width,t.depth,t.height),new ld({color:n}));e.position.set(t.center.x,t.center.y,u8(t.center.x,t.center.y)+t.height/2),e.rotation.z=t.rotationDeg*Math.PI/180,i(e);let r=new H(new mc(t.width*1.02,t.depth*1.02,.25),new ld({color:n.clone().multiplyScalar(.7)}));r.position.set(t.center.x,t.center.y,u8(t.center.x,t.center.y)+t.height+.12),r.rotation.z=e.rotation.z,i(r)}else{let e=t.shape===`cylinder`?new H(new hc(t.width/2,t.width/2,t.height,28),new ld({color:n})):new H(new mc(t.width,t.depth,t.height),new ld({color:n}));t.shape===`cylinder`&&(e.rotation.x=Math.PI/2),e.position.set(t.center.x,t.center.y,u8(t.center.x,t.center.y)+t.height/2),t.shape===`box`&&(e.rotation.z=t.rotationDeg*Math.PI/180),i(e)}if(t.kind===`component`){let e=new ld({color:n,transparent:t.shape===`excavation`,opacity:t.shape===`excavation`?.55:1}),a=u8(t.center.x,t.center.y);if(t.hall)m8(t,r,i,a);else if(t.shape===`line`)for(let n=1;n<t.points.length;n++){let r=t.points[n-1],a=t.points[n],o=y0(r,a),s=t.componentType===`pipe`?new H(new hc(t.diameter/2,t.diameter/2,o,14),e):new H(new mc(o,Math.max(t.width,.1),Math.max(t.height,.08)),e);s.position.set((r.x+a.x)/2,(r.y+a.y)/2,u8((r.x+a.x)/2,(r.y+a.y)/2)+Math.max(t.diameter,t.height)/2+.1),t.componentType===`pipe`?(s.rotation.z=Math.PI/2,s.rotation.y=-Math.atan2(a.y-r.y,a.x-r.x)):s.rotation.z=Math.atan2(a.y-r.y,a.x-r.x),i(s)}else if(t.shape===`robot`){let n=new H(new hc(t.width/2,t.width/2,t.height*.35,20),e);n.rotation.x=Math.PI/2,n.position.set(t.center.x,t.center.y,a+t.height*.18),i(n);let r=new H(new mc(t.width*1.6,.35,.35),e);r.position.set(t.center.x+t.width*.5,t.center.y,a+t.height*.75),r.rotation.z=t.rotationDeg*Math.PI/180,i(r);let o=new H(new mc(.4,.4,t.height*.7),e);o.position.set(t.center.x,t.center.y,a+t.height*.55),i(o)}else if(t.shape===`conveyor`){let n=new H(new mc(t.width,t.depth,.25),e);n.position.set(t.center.x,t.center.y,a+t.height),n.rotation.z=t.rotationDeg*Math.PI/180,i(n);for(let n of[-t.width/2+.4,t.width/2-.4]){let r=new H(new mc(.18,t.depth*.9,t.height),e),o=t.rotationDeg*Math.PI/180;r.position.set(t.center.x+n*Math.cos(o),t.center.y+n*Math.sin(o),a+t.height/2),i(r)}}else if(t.shape===`custom`&&t.parts?.length)for(let e of t.parts){let n=d8(e),r=t.rotationDeg*Math.PI/180,o=n.position.x,s=n.position.y;n.position.set(t.center.x+o*Math.cos(r)-s*Math.sin(r),t.center.y+o*Math.sin(r)+s*Math.cos(r),a+n.position.z),n.rotation.z+=r,i(n)}else if(t.shape===`imported`&&t.mesh){let n=new H(f8(t.mesh),e);n.position.set(t.center.x,t.center.y,a),n.rotation.z=t.rotationDeg*Math.PI/180,i(n)}else if(t.shape===`horizontal-tank`||t.shape===`heat-exchanger`){let n=new H(new hc(t.height/2,t.height/2,t.width,24),e);n.rotation.z=Math.PI/2+t.rotationDeg*Math.PI/180,n.position.set(t.center.x,t.center.y,a+t.height/2),i(n);for(let n of[-t.width/3,t.width/3]){let r=new H(new mc(.3,t.depth*.8,t.height/2),e);r.position.set(t.center.x+n,t.center.y,a+t.height/4),i(r)}}else if(t.shape===`silo`||t.shape===`mixer`||t.shape===`filter`){let n=t.height*.75,r=new H(new hc(t.width/2,t.width/2,n,24),e);r.rotation.x=Math.PI/2,r.position.set(t.center.x,t.center.y,a+t.height-n/2),i(r);let o=new H(new gc(t.width/2,t.height*.25,24),e);if(o.rotation.x=-Math.PI/2,o.position.set(t.center.x,t.center.y,a+t.height*.125),i(o),t.shape===`mixer`){let n=new H(new mc(t.width*.4,t.width*.4,t.height*.18),e);n.position.set(t.center.x,t.center.y,a+t.height+t.height*.09),i(n)}}else if(t.shape===`tank`||t.shape===`cylinder`){let n=new H(new hc(t.width/2,t.width/2,t.height,28),e);n.rotation.x=Math.PI/2,n.position.set(t.center.x,t.center.y,a+t.height/2),i(n)}else{let n=t.shape===`slab`?Math.max(t.thickness,.1):t.height,r=new H(new mc(t.width,t.depth,n),e),o=t.shape===`excavation`?a-n/2+.05:a+n/2;r.position.set(t.center.x,t.center.y,o),r.rotation.z=t.rotationDeg*Math.PI/180,i(r)}for(let e of t.hall?[]:t.ports){let n=new H(new Eu(.22),new To({color:0xffffff}));n.position.set(t.center.x+e.offset.x,t.center.y+e.offset.y,a+e.offset.z+.3),r.add(n)}}t.id===ab&&r.add(a(vy(t),new pi(ov.selectionFrame).getHex(),.35)),e.add(r)}if(yb){let t=yb.fp.map(e=>new B(e.x,e.y,u8(e.x,e.y)+.4));t.push(t[0].clone());let n=new ac(new po().setFromPoints(t),new fd({color:0xff8800,dashSize:1,gapSize:.6}));n.computeLineDistances(),e.add(n)}if(xb){let t=Ey(xb.snapshot).objects.find(e=>e.id===xb.id);if(t){let n=vy(t).map(e=>new B(e.x,e.y,u8(e.x,e.y)+.45));n.push(n[0].clone());let r=new ac(new po().setFromPoints(n),new fd({color:0xff3333,dashSize:1,gapSize:.6}));r.computeLineDistances(),e.add(r)}}if(ob.forEach(t=>{let n=new H(new Eu(.45),new To({color:0xff2266}));n.position.set(t.x,t.y,u8(t.x,t.y)+.3),e.add(n)}),ob.length>1){let t=ob.map(e=>new B(e.x,e.y,u8(e.x,e.y)+.3));e.add(new ac(new po().setFromPoints(t),new ws({color:0xff2266})))}if(ub.forEach(t=>{let n=new H(new Eu(.4),new To({color:0xff2266}));n.position.set(t.x,t.y,t.z+.2),e.add(n)}),gb)for(let t of pb){let n=d8(t);n.material=new To({color:0xff8800,transparent:!0,opacity:.45,depthWrite:!1}),n.position.x+=100,n.position.y+=100,n.position.z+=u8(100,100),e.add(n)}if(cb){let t=new H(new mc(cb.width,cb.depth,cb.height),new To({color:0xff8800,transparent:!0,opacity:.35,depthWrite:!1}));t.position.set(cb.center.x,cb.center.y,u8(cb.center.x,cb.center.y)+cb.height/2),t.rotation.z=cb.rotationDeg*Math.PI/180,e.add(t);let n=new lc(new xc(t.geometry),new ws({color:0xffaa00}));n.position.copy(t.position),n.rotation.copy(t.rotation),e.add(n)}Eb.add(e),c8=e,ix(),o8()}function g8(){try{localStorage.setItem(T6,Ty(Y));return!0}catch(e){Q(`שמירה מקומית נכשלה. ייתכן שאחסון המכשיר מלא. ייצא קובץ JSON לפני רענון.`);return!1}}function $(e){nb.push(Y),e(),g8(),h8()}function _8(e){let t=wb.getBoundingClientRect(),n=yv(innerWidth,innerHeight),r=function(e,t,n,r){return r?{x:t-n.top,y:n.right-e}:{x:e-n.left,y:t-n.top}}(e.clientX,e.clientY,t,n);return new z(r.x/wb.clientWidth*2-1,-(r.y/wb.clientHeight*2-1))}function v8(e){let t=_8(e),n=new fp;n.setFromCamera(t,e8);let r=new _o(new B(0,0,1),0),i=new B;if(!n.ray.intersectPlane(r,i))return null;let a=Y.settings.snapGrid?.5:.01;return{x:Math.round(i.x/a)*a,y:Math.round(i.y/a)*a}}function y8(e){let t=_8(e),n=new fp;n.setFromCamera(t,e8);let r=n.intersectObjects(l8,!1)[0];return r?r.object.userData.id:null}var b8=e=>Z(`objName`).value.trim()||`${e} ${Y.objects.filter(t=>t.name.startsWith(e)).length+1}`;function x8(){let e=Z(`objColor`).value,t=ob;if(ib===`area`){if(t.length<3)return Q(`שטח צריך לפחות 3 נקודות.`);$(()=>{ab=ay(Y,{kind:`area`,layer:`areas`,name:b8(`שטח`),color:e,rotationDeg:0,areaType:Cb(`areaType`).value,points:t}).id}),Q(`השטח נוצר: ${v0(t).toFixed(1)} מ״ר. אתה יכול לגרור, לסובב ולשנות שם.`)}else if(ib===`level`){if(t.length<3)return Q(`מפלס צריך לפחות 3 נקודות.`);let n=+Z(`elevation`).value||0;$(()=>{ab=ay(Y,{kind:`level`,layer:`levels`,name:b8(`מפלס`),color:e,rotationDeg:0,points:t,elevation:n}).id}),Q(`המפלס נוצר בגובה ${n} מ׳, שטח ${v0(t).toFixed(1)} מ״ר.`)}else if(ib===`road`){if(t.length<2)return Q(`כביש צריך לפחות 2 נקודות.`);let n=Math.max(.5,+Z(`roadWidth`).value||6);$(()=>{ab=ay(Y,{kind:`road`,layer:`roads`,name:b8(`כביש`),color:e,rotationDeg:0,points:t,width:n}).id});let r=oy(Y,ab);Q(`הכביש נוצר: אורך ${py(r).toFixed(1)} מ׳, שטח כ־${my(r).toFixed(0)} מ״ר.`)}else if(ib===`building`){if(t.length<2)return Q(`לחץ שתי פינות נגדיות למבנה.`);let[n,r]=t,i=Math.max(1,Math.abs(r.x-n.x)),a=Math.max(1,Math.abs(r.y-n.y)),o=Math.max(.2,+Z(`objHeight`).value||6);$(()=>{ab=ay(Y,{kind:`building`,layer:`buildings`,name:b8(`מבנה`),color:e,rotationDeg:0,center:{x:(n.x+r.x)/2,y:(n.y+r.y)/2},width:i,depth:a,height:o}).id}),Q(`המבנה נוצר: ${i}×${a} מ׳, גובה ${o} מ׳, טביעה ${(i*a).toFixed(0)} מ״ר, נפח ${(i*a*o).toFixed(0)} מ״ק.`)}else if(ib===`component`){let n=Ev(Cb(`catItem`).value);if(!n)return;if(n.mode===`line`){if(t.length<2)return Q(`קו צריך לפחות 2 נקודות.`);let r={x:t.reduce((e,t)=>e+t.x,0)/t.length,y:t.reduce((e,t)=>e+t.y,0)/t.length};$(()=>{ab=ay(Y,ey(n,r,t,b8(n.name),e)).id}),Q(`${n.name} נוצר: אורך ${ty(t).toFixed(1)} מ׳. ערוך קוטר/חיבורים בפאנל.`)}else if(n.mode===`rect`){if(t.length<2)return Q(`לחץ שתי פינות נגדיות.`);let[r,i]=t;$(()=>{let t=ey(n,{x:(r.x+i.x)/2,y:(r.y+i.y)/2},[],b8(n.name),e);t.width=Math.max(.3,Math.abs(i.x-r.x)),t.depth=Math.max(.3,Math.abs(i.y-r.y)),n.shape===`wall`&&(t.depth=n.thickness),ab=ay(Y,t).id}),Q(`${n.name} נוצר. ערוך מידות וגובה בפאנל.`)}}ob=[],h8()}var S8=()=>Math.round((t8*180/Math.PI+180)%360),C8=new Map,w8=null,T8=null,E8=0;wb.addEventListener(`pointerdown`,e=>{if(wb.setPointerCapture(e.pointerId),C8.set(e.pointerId,{x:e.clientX,y:e.clientY}),w8={x:e.clientX,y:e.clientY,moved:!1},ib===`expand`&&C8.size===1&&!xb){let t=y8(e),n=v8(e),r=t?oy(Y,t):null;r&&r.kind===`component`&&r.hall?.role===`room`&&n?(ab=r.id,Sb={id:r.id,side:l6(r,n),start:n,snapshot:Ty(Y),beforeArea:c6(r)},Q(`גורר קיר ${Sb.side===`east`?`מזרחי`:Sb.side===`west`?`מערבי`:Sb.side===`north`?`צפוני`:`דרומי`} של "${r.name}". שטח עכשיו ${c6(r).toFixed(0)} מ״ר.`),h8()):Q(`לחץ על חדר כדי לגרור את הקיר שלו.`)}if(ib===`select`&&C8.size===1){let t=y8(e),n=v8(e);if(t&&n){let e=ab===t;ab=t;let r=oy(Y,t);r&&e&&hv(r)&&vv(Y,r).every(e=>e.id===r.id||hv(e))?T8={id:t,last:n,started:!1}:r&&(gv(r),g8()),h8()}}}),wb.addEventListener(`pointermove`,e=>{if(!C8.has(e.pointerId))return;if(C8.set(e.pointerId,{x:e.clientX,y:e.clientY}),C8.size===2){let[e,t]=[...C8.values()],n=Math.hypot(e.x-t.x,e.y-t.y);E8&&(Y.settings.zoomPercent=Math.min(150,Math.max(20,Y.settings.zoomPercent*n/E8)),g8()),E8=n,w8&&(w8.moved=!0),T8=null,o8();return}if(!w8)return;let t=yv(innerWidth,innerHeight),n=t?e.clientY-w8.y:e.clientX-w8.x,r=t?-(e.clientX-w8.x):e.clientY-w8.y;if(Math.abs(n)+Math.abs(r)>4&&(w8.moved=!0),Sb&&w8.moved){let t=v8(e);if(t){let e=Ey(Sb.snapshot).objects.find(e=>e.id===Sb.id),n=Sb.side===`east`?t.x-Sb.start.x:Sb.side===`west`?Sb.start.x-t.x:Sb.side===`north`?t.y-Sb.start.y:Sb.start.y-t.y,r=function(e,t,n){let r=c6(e);if(t===`east`||t===`west`){let r=Math.max(1,e.width+n),i=r-e.width;e.center.x+=(t===`east`?1:-1)*i/2,e.width=r}else{let r=Math.max(1,e.depth+n),i=r-e.depth;e.center.y+=(t===`north`?1:-1)*i/2,e.depth=r}return{before:r,after:c6(e)}}(e,Sb.side,Math.round(n*2)/2),i=oy(Y,Sb.id);i.center={...e.center},i.width=e.width,i.depth=e.depth,Q(`שטח החדר: ${r.before.toFixed(0)} מ״ר ← ${r.after.toFixed(0)} מ״ר. שחרר ואשר או בטל.`),h8()}w8.x=e.clientX,w8.y=e.clientY}else if(T8&&w8.moved){let t=v8(e),n=oy(Y,T8.id);if(t&&n){T8.started||(nb.push(Y),T8.started=!0,yb={name:n.name,fp:vy(n)},T8.panelWasOpen=!X(`panel`).classList.contains(`hidden`),X(`panel`).classList.add(`hidden`));let e=function(e,t,n,r){let i=oy(e,t);if(!i)return{moved:[],updatedLines:[],disconnected:[]};let a=function(e,t){return t.groupId?e.objects.filter(e=>e.groupId===t.groupId):[t]}(e,i),o=[];for(let e of a)if(`center`in e&&o.push({...e.center}),e.kind===`component`)for(let t of e.ports)o.push({x:e.center.x+t.offset.x,y:e.center.y+t.offset.y});for(let e of a)cy(e,n,r);let s=[],c=[];for(let t of e.objects){if(t.kind!==`component`||t.shape!==`line`||a.some(e=>e.id===t.id))continue;let e=!1,i=!1;t.points=t.points.map((a,s)=>{if(s!==0&&s!==t.points.length-1)return a;let c=Math.min(...o.map(e=>Math.hypot(e.x-a.x,e.y-a.y)),1/0);return c<=2.5?(e=!0,{x:a.x+n,y:a.y+r}):(c<=8&&(i=!0),a)}),e?(s.push(t.id),t.engineering.specs={...t.engineering.specs??{},חיבור:`עודכן עם העברת הציוד`}):i&&(c.push(t.id),t.engineering.specs={...t.engineering.specs??{},חיבור:`⚠ מנותק — הציוד הועבר, חבר מחדש`})}return{moved:a.map(e=>e.id),updatedLines:s,disconnected:c}}(Y,n.id,t.x-T8.last.x,t.y-T8.last.y);bb=e.disconnected.length?`⚠ ${e.disconnected.length} קווי חיבור סומנו כמנותקים — חבר מחדש.`:e.updatedLines.length?`החיבורים עודכנו עם הציוד.`:``,T8.last=t,g8(),h8()}w8.x=e.clientX,w8.y=e.clientY}else(w8.moved&&ib===`select`&&!T8||w8.moved&&ib!==`select`)&&(t8-=n*.005,n8=Math.min(1.45,Math.max(.15,n8-r*.005)),o8()),w8.x=e.clientX,w8.y=e.clientY});var ex=e=>{if(C8.delete(e.pointerId),E8=0,Sb&&w8?.moved){let e=oy(Y,Sb.id);xb={id:Sb.id,snapshot:Sb.snapshot,beforeArea:Sb.beforeArea,afterArea:c6(e)},Sb=null,nx(),g8(),Q(`החדר ${xb.beforeArea.toFixed(0)} ← ${xb.afterArea.toFixed(0)} מ״ר. אשר או בטל בפאנל.`),h8()}else Sb=null;T8?.started&&(T8.panelWasOpen&&X(`panel`).classList.remove(`hidden`),bb&&Q(bb),bb=``,yb=null,h8()),w8&&!w8.moved&&e.type===`pointerup`&&function(e){let t=v8(e);if(t){if(ib===`select`){let t=y8(e);if(fb&&ab&&t&&t!==ab){try{$(()=>_v(Y,ab,t)),Q(`הפריטים חוברו. הם יזוזו ויסתובבו יחד.`)}catch(e){Q(`שגיאה: `+e.message)}fb=!1,h8();return}ab=t;let n=t?oy(Y,t):null;n&&(gv(n),g8(),Q(`"${n.name}" נבחר וננעל. שחרור רק מכפתור השחרור בתפריט הפריט.`)),h8()}else if(ib===`custom`){if(!db){Q(`בחר רכיב מהספרייה קודם.`);return}try{$(()=>{let e=_4(Y,db,t,Z(`objColor`).value);e.rotationDeg=S8(),ab=e.id}),ib=`select`,Q(`הרכיב הוצב מולך. נגיעה בו תנעל אותו; שחרור מתפריט הפריט.`)}catch(e){Q(`שגיאה: `+e.message)}}else if(ib===`measure`){if(ub.push({...t,z:u8(t.x,t.y)}),sb===`dist`&&ub.length>=2){let[e,t]=ub.slice(-2),n=w0(e,t);Q(`מרחק אופקי: ${_0(y0(e,t),rb)}
מרחק תלת־ממדי: ${_0(((e,t)=>Math.hypot(t.x-e.x,t.y-e.y,t.z-e.z))(e,t),rb)}
הפרש גובה: ${_0(n.rise,rb)}
שיפוע: ${n.pct.toFixed(2)}% (${n.deg.toFixed(2)}°)`)}else Q(sb===`area`?ub.length<3?`נקודות מדידה: ${ub.length}`:`שטח: ${v0(ub).toFixed(2)} מ״ר
היקף: ${_0(b0(ub),rb)}`:`נקודה: X ${t.x.toFixed(1)}, Y ${t.y.toFixed(1)}, גובה ${_0(u8(t.x,t.y),rb)}`);h8()}else if(ib===`equipment`){let e=Cb(`equipShape`).value;$(()=>{ab=ay(Y,{kind:`equipment`,layer:`equipment`,name:b8(`ציוד`),color:Z(`objColor`).value,rotationDeg:S8(),center:t,shape:e,width:Math.max(.2,+Z(`equipW`).value||4),depth:Math.max(.2,+Z(`equipD`).value||3),height:Math.max(.2,+Z(`objHeight`).value||6)}).id}),ib=`select`,Q(`הציוד הוצב. גרור אותו בכלי בחירה, או שנה מידות בפאנל.`)}else if(ib===`component`){let e=Ev(Cb(`catItem`).value);if(e&&e.mode===`tap`){$(()=>{let n=ay(Y,ey(e,t,[],b8(e.name),Z(`objColor`).value));n.rotationDeg=S8(),ab=n.id}),ib=`select`,Q(`${e.name} הוצב. ערוך מידות, חיבורים ומאפיינים בפאנל.`);return}if(ob.push(t),e&&e.mode===`rect`&&ob.length===2){x8();return}Q(`נקודות קו: ${ob.length}. סיים בכפתור "סיים שרטוט".`),h8()}else if(ib===`hall`||ib===`room`||ib===`mezzanine`||ib===`partition`){if(ob.push(t),ob.length<2){Q(`לחץ פינה שנייה.`),h8();return}let[e,n]=ob;ob=[];let r={x:(e.x+n.x)/2,y:(e.y+n.y)/2},i=Math.max(1,Math.abs(n.x-e.x)),a=Math.max(1,Math.abs(n.y-e.y));$(ib===`hall`?()=>{let e=r6(Y,r,i,a,+Z(`hallH`).value||8,{name:b8(`אולם פתוח`),color:Z(`objColor`).value,roofMode:Cb(`hallRoof`).value,columnSpacing:+Z(`hallCol`).value||0});ab=e.id,wy(Y,`change`,`נוצר אולם פתוח`,`${e.name}: ${i}×${a} מ׳, גובה ${e.height} מ׳.`)}:ib===`room`?()=>{let e=s6(Y,r,i,a,+Z(`roomH`).value||3,{name:b8(`חדר`),color:Z(`objColor`).value});ab=e.id,wy(Y,`change`,`נוצר חדר`,`${e.name}: ${c6(e).toFixed(0)} מ״ר.`)}:ib===`mezzanine`?()=>{let e=p6(Y,r,i,a,+Z(`mezzH`).value||4,{name:b8(`מפלס`),color:Z(`objColor`).value});ab=e.id,wy(Y,`change`,`נוצר מפלס`,`${e.name}: ${m6(e).toFixed(0)} מ״ר בגובה ${e.hall.elevation} מ׳.`)}:()=>{ab=(Cb(`partMode`).value===`rect`?o6(Y,e,n,+Z(`partH`).value||3):[a6(Y,e,n,+Z(`partH`).value||3,+Z(`partT`).value||.12,{name:b8(`מחיצה`),color:Z(`objColor`).value})])[0].id}),Q(ib===`hall`?`האולם נוצר. ערוך גג, עמודים ומידות בתפריט הפריט, והוסף שערים בכלי דלת־מעבר.`:ib===`room`?`החדר נוצר. הוסף דלת בכלי דלת־מעבר, הרחב בכלי הרחבה.`:ib===`mezzanine`?`המפלס נוצר עם מדרגות ומעקה. אפשר להסתיר אותו בתפריט הפריט כדי לעבוד למטה.`:`המחיצה נוצרה. גרור, סובב או פתח בה דלת.`)}else if(ib===`door`){let n=y8(e),r=n?oy(Y,n):null;if(!r||r.kind!==`component`||!r.hall){Q(`לחץ על קיר אולם, מחיצה או חדר כדי לפתוח בו פתח.`);return}let i=-r.rotationDeg*Math.PI/180,a=(t.x-r.center.x)*Math.cos(i)-(t.y-r.center.y)*Math.sin(i),o=(t.x-r.center.x)*Math.sin(i)+(t.y-r.center.y)*Math.cos(i),s,c;r.hall.role===`partition`?c=a+r.width/2:(s=Math.abs(o)/(r.depth/2)>Math.abs(a)/(r.width/2)?o>=0?`north`:`south`:a>=0?`east`:`west`,c=s===`north`||s===`south`?a+r.width/2:o+r.depth/2);let l=Cb(`opKind`).value;$(()=>{u6(r,l,c,{side:s,width:+Z(`opW`).value||void 0,height:+Z(`opH`).value||void 0}),ab=r.id,wy(Y,`change`,`נפתח פתח`,`${E3[l]} ב"${r.name}"${s?` בצד `+s:``}.`)}),Q(`${E3[l]} נחתך בקיר של "${r.name}". אפשר לערוך/למחוק פתחים בתפריט הפריט.`)}else ib===`expand`?Q(`לחץ על חדר וגרור את הקיר.`):(ob.push(t),Cb(`shapeMode`).value===`rect`&&(ib===`area`||ib===`level`)&&ob.length===2?(ob=dy(ob[0],ob[1]),x8()):ib===`building`&&ob.length===2?x8():(Q(`נקודות שרטוט: ${ob.length}. המשך ללחוץ, או "סיים שרטוט".`),h8()))}}(e),T8=w8=null};wb.addEventListener(`pointerup`,ex),wb.addEventListener(`pointercancel`,ex),wb.addEventListener(`wheel`,e=>{e.preventDefault(),Y.settings.zoomPercent=Math.min(150,Math.max(20,Y.settings.zoomPercent*(1-Math.sign(e.deltaY)*.1))),g8(),ix(),o8()},{passive:!1}),addEventListener(`resize`,o8);for(let e of[{id:`select`,label:`✋ בחירה והזזה`},{id:`area`,label:`▦ סימון שטח`},{id:`road`,label:`🛣 כביש`},{id:`building`,label:`🏭 מבנה`},{id:`level`,label:`⛰ מפלס`},{id:`equipment`,label:`⚙ ציוד ורכיבים`},{id:`component`,label:`🧩 רכיב מהקטלוג`},{id:`measure`,label:`📏 מדידה`},{id:`hall`,label:`🏭 אולם פתוח`},{id:`partition`,label:`🧱 מחיצה`},{id:`room`,label:`▦ חדר`},{id:`door`,label:`🚪 דלת־מעבר`},{id:`expand`,label:`↔ הרחבת חדר`},{id:`mezzanine`,label:`🪜 קומה/מפלס`}]){let t=document.createElement(`button`);t.textContent=e.label,t.dataset.tool=e.id,t.onclick=()=>{ib=e.id,ob=[],ib!==`measure`&&(ub.length=0),Q(e.id===`measure`?`מדידה: לחץ נקודות. לחיצה ארוכה על הכלי מחליפה מרחק/שטח.`:e.id===`select`?`לחץ על אובייקט לבחירה, גרור להזזה. גרירה בריק מסובבת מצלמה.`:e.id===`hall`?`אולם פתוח: לחץ שתי פינות נגדיות. מידות וגג בפאנל.`:e.id===`partition`?`מחיצה: לחץ שתי נקודות בכל מקום, בלי לגעת בשלד.`:e.id===`room`?`חדר: לחץ שתי פינות נגדיות. השטח מחושב חי.`:e.id===`door`?`דלת־מעבר: לחץ על קיר/מחיצה/חדר/אולם והפתח ייחתך שם.`:e.id===`expand`?`הרחבת חדר: לחץ על חדר וגרור את הקיר, אחר כך אשר או בטל.`:e.id===`mezzanine`?`מפלס: לחץ שתי פינות נגדיות. גובה בפאנל, עם מדרגות ומעקה.`:`לחץ על הקרקע לשרטוט. סיים בכפתור "סיים שרטוט".`),h8()},e.id===`measure`&&(t.ondblclick=()=>{sb=sb===`dist`?`area`:`dist`,ub.length=0,Q(sb===`dist`?`מדידת מרחק ושיפוע`:`מדידת שטח פוליגון`),h8()}),X(`tools`).append(t)}function tx(){let e=Cb(`catCategory`).value,t=document.getElementById(`catSearch`)?.value??``;Cb(`catItem`).innerHTML=``;for(let n of Tv(t,t.trim()?`all`:e)){let e=document.createElement(`option`);e.value=n.type,e.textContent=n.name,Cb(`catItem`).append(e)}}Cb(`catCategory`).onchange=tx,tx(),Z(`catSearch`).oninput=tx;for(let e of xv){let t=document.createElement(`option`);t.value=e,t.textContent=e,Cb(`areaType`).append(t)}function nx(){let e=!!xb;X(`expandConfirm`).style.display=e?``:`none`,X(`expandCancel`).style.display=e?``:`none`,X(`expandInfo`).textContent=xb?`הרחבת חדר: ${xb.beforeArea.toFixed(0)} מ״ר ← ${xb.afterArea.toFixed(0)} מ״ר. הגודל הישן מקווקו באדום. אשר או בטל.`:``}function rx(e,t,n,r){let i=document.createElement(`span`),a=document.createElement(`input`);return a.type=`number`,a.value=String(t),a.step=String(n),a.onchange=()=>{let e=+a.value;Number.isFinite(e)&&$(()=>r(e))},i.append(document.createTextNode(e+` `),a),i}function ix(){var e,t;X(`zoomLbl`).textContent=`זום ${Math.round(Y.settings.zoomPercent)}%`,wx(),Ex(),mx(),Sx(),xx(),Z(`snap`).checked=Y.settings.snapGrid,document.querySelectorAll(`#tools button`).forEach(e=>e.classList.toggle(`on`,e.dataset.tool===ib)),X(`undo`).disabled=!nb.canUndo,X(`redo`).disabled=!nb.canRedo;let n=X(`layers`);n.innerHTML=``;for(let e of bv){let t=document.createElement(`div`);t.className=`row`;let r=document.createElement(`input`);r.type=`checkbox`,r.checked=Y.layerVisible[e.id],r.style.width=`auto`,r.onchange=()=>{Y.layerVisible[e.id]=r.checked,g8(),h8()};let i=Y.objects.filter(t=>t.layer===e.id).length;t.append(r,document.createTextNode(`${e.name}: ${i} פריטים${i===0?` (ריקה ומוכנה)`:``}`)),n.append(t)}(function(){let e=X(`selected`);e.innerHTML=``;let t=ab?oy(Y,ab):null;if(!t){e.textContent=`לא נבחר אובייקט. בכלי בחירה לחץ על אובייקט, וגרור אותו על הקרקע.`;return}let n=document.createElement(`div`);n.innerHTML=`<b></b><br>${function(e){switch(e.kind){case`area`:return`שטח (${e.areaType}) · ${fy(e).toFixed(1)} מ״ר · היקף ${_0(b0(e.points),rb)}`;case`road`:return`כביש · אורך ${py(e).toFixed(1)} מ׳ · רוחב ${e.width} מ׳ · שטח כ־${my(e).toFixed(0)} מ״ר`;case`building`:return`מבנה · ${e.width}×${e.depth} מ׳ · גובה ${e.height} מ׳ · טביעה ${hy(e).toFixed(0)} מ״ר · נפח ${gy(e).toFixed(0)} מ״ק`;case`level`:return`מפלס · גובה ${e.elevation} מ׳ · שטח ${fy(e).toFixed(1)} מ״ר`;case`component`:return e.hall?.role===`hall`?`אולם פתוח · ${e.width}×${e.depth} מ׳ · גובה ${e.height} מ׳ · שטח ${(e.width*e.depth).toFixed(0)} מ״ר · מפתחים ${e.hall.bays??1} · גג ${e.hall.roofMode===`solid`?`מלא`:e.hall.roofMode===`hidden`?`מוסתר`:`שקוף`} · ${(e.hall.openings??[]).length} פתחים`:e.hall?.role===`room`?`חדר · ${e.width}×${e.depth} מ׳ · שטח ${c6(e).toFixed(0)} מ״ר · גובה ${e.height} מ׳ · ${(e.hall.openings??[]).length} פתחים`:e.hall?.role===`partition`?`מחיצה · אורך ${e.width.toFixed(1)} מ׳ · גובה ${e.height} מ׳ · עובי ${(e.thickness*100).toFixed(0)} ס״מ · ${(e.hall.openings??[]).length} פתחים`:e.hall?.role===`mezzanine`?`מפלס · ${e.width}×${e.depth} מ׳ · שטח ${m6(e).toFixed(0)} מ״ר · גובה ${e.hall.elevation} מ׳${e.hall.hiddenFloor?` · מוסתר`:``} · מדרגות ומעקה`:e.shape===`line`?`${e.name} · אורך ${ty(e.points).toFixed(1)} מ׳ · קוטר ${e.diameter} מ׳ · ${e.ports.length} חיבורים`:`${e.name} · ${e.width}×${e.depth} מ׳ · גובה ${e.height} מ׳ · ${e.ports.length} חיבורים · סימולציה כבויה`;case`equipment`:return`ציוד ${e.shape===`cylinder`?`גליל`:`תיבה`} · ${e.width}×${e.depth} מ׳ · גובה ${e.height} מ׳ · טביעה ${_y(e).toFixed(1)} מ״ר`}}(t)}`,n.querySelector(`b`).textContent=t.name,e.append(n);let r=document.createElement(`div`);r.className=`row`;let i=document.createElement(`input`);i.type=`text`,i.value=t.name,i.onchange=()=>$(()=>{t.name=i.value||t.name});let a=document.createElement(`input`);a.type=`color`,a.value=t.color,a.onchange=()=>$(()=>{t.color=a.value}),r.append(i,a),e.append(r);let o=document.createElement(`div`);if(o.className=`row`,t.kind===`road`&&o.append(rx(`רוחב`,t.width,.5,e=>{t.width=Math.max(.5,e)})),(t.kind===`building`||t.kind===`equipment`)&&o.append(rx(`רוחב`,t.width,.5,e=>{t.width=Math.max(.2,e)}),rx(`עומק`,t.depth,.5,e=>{t.depth=Math.max(.2,e)}),rx(`גובה`,t.height,.5,e=>{t.height=Math.max(.2,e)}),rx(`מרכז X`,t.center.x,.5,e=>{t.center.x=e}),rx(`מרכז Y`,t.center.y,.5,e=>{t.center.y=e})),t.kind===`level`&&o.append(rx(`גובה מפלס`,t.elevation,.1,e=>{t.elevation=e})),t.kind===`area`){let e=document.createElement(`select`);function n(){let e=Cb(`catCategory`).value,t=document.getElementById(`catSearch`)?.value??``;Cb(`catItem`).innerHTML=``;for(let n of Tv(t,t.trim()?`all`:e)){let e=document.createElement(`option`);e.value=n.type,e.textContent=n.name,Cb(`catItem`).append(e)}}Cb(`catCategory`).onchange=n,n();for(let t of xv){let n=document.createElement(`option`);n.value=t,n.textContent=t,e.append(n)}e.value=t.areaType,e.onchange=()=>$(()=>{t.areaType=e.value}),o.append(e)}t.kind===`component`&&o.append(rx(`רוחב`,t.width,.5,e=>{t.width=Math.max(.05,e),t.hall?.role===`partition`&&function(e){let t=e.rotationDeg*Math.PI/180,n=Math.cos(t)*e.width/2,r=Math.sin(t)*e.width/2;e.points=[{x:e.center.x-n,y:e.center.y-r},{x:e.center.x+n,y:e.center.y+r}],e.depth=e.thickness}(t)}),rx(`עומק`,t.depth,.5,e=>{t.depth=Math.max(.05,e)}),rx(`גובה`,t.height,.5,e=>{t.height=Math.max(.05,e),t.hall?.role===`mezzanine`&&(t.hall.elevation=t.height)}),rx(`קוטר`,t.diameter,.05,e=>{t.diameter=Math.max(.01,e)}),rx(`עובי`,t.thickness,.05,e=>{t.thickness=Math.max(.01,e)}),rx(`מרכז X`,t.center.x,.5,e=>{let n=e-t.center.x;cy(t,n,0)}),rx(`מרכז Y`,t.center.y,.5,e=>{let n=e-t.center.y;cy(t,0,n)})),o.append(rx(`סיבוב°`,t.rotationDeg,5,e=>ly(t,e-t.rotationDeg))),e.append(o);let s=document.createElement(`div`);s.className=`row`;let c=(e,t,n=``)=>{let r=document.createElement(`button`);return r.textContent=e,r.className=`big `+n,r.onclick=t,r},l=c(t.locked?`🔓 שחרר נעילה`:`🔒 נעל פריט`,()=>{t.locked?(function(e){e.locked=!1}(t),g8(),h8(),Q(`"${t.name}" שוחרר. עכשיו אפשר לגרור אותו.`)):(gv(t),g8(),h8(),Q(`"${t.name}" ננעל. התפריט נשאר פתוח.`))}),u=c(fb?`לחץ על הפריט השני…`:`🔗 חבר פריט`,()=>{fb=!0,Q(`לחץ עכשיו על הפריט השני לחיבור. המחוברים יזוזו ויסתובבו יחד.`),h8()});if(s.append(l,u),t.groupId&&s.append(c(`⛓ הפרד פריט`,()=>$(()=>{(function(e,t){let n=e.objects.find(e=>e.id===t);if(!n?.groupId)return!1;let r=n.groupId;n.groupId=void 0;let i=e.objects.filter(e=>e.groupId===r);return i.length===1&&(i[0].groupId=void 0),!0})(Y,t.id)}))),s.append(c(`⟲ סובב 15°`,()=>$(()=>{for(let e of vv(Y,t))ly(e,15)})),c(`⟳ סובב ‎-15°`,()=>$(()=>{for(let e of vv(Y,t))ly(e,-15)})),c(`⧉ שכפל`,()=>$(()=>{let e=sy(Y,t.id);e&&(ab=e.id)})),c(`🗑 מחק`,()=>$(()=>{(function(e,t){let n=e.objects.findIndex(e=>e.id===t);return n<0?!1:(e.objects.splice(n,1),!0)})(Y,t.id),ab=null}),`danger`)),e.append(s),t.kind===`component`){if(t.source||t.customDefId){let n=document.createElement(`div`);n.style.whiteSpace=`pre-wrap`,n.textContent=`מקור: ${t.source?.kind===`real-datasheet`?`רכיב אמיתי מדף נתונים`:t.source?.kind??`ספרייה`}${t.source?.fileName?` · `+t.source.fileName:``}${t.source?.manufacturer?`
יצרן: `+t.source.manufacturer:``}${t.source?.model?`
דגם: `+t.source.model:``}${t.source?.site?`
אתר: `+t.source.site:``}${t.source?.url?`
כתובת: `+t.source.url:``}${t.source?.taken?`
מה נלקח: `+t.source.taken:``}${t.source?.license?`
רישיון: `+t.source.license:``}${t.source?.note?`
`+t.source.note:``}${t.locked?`
🔒 נעול — שחרור רק מכאן.`:``}${t.groupId?`
מחובר לקבוצה.`:``}`,e.append(n)}if(t.hall){let n=document.createElement(`div`);n.innerHTML=`<b>אולם / חדר / מפלס</b><br>`;let r=document.createElement(`div`);if(r.className=`row`,t.hall.role===`hall`){let e=document.createElement(`select`);for(let[t,n]of[[`transparent`,`גג שקוף`],[`hidden`,`גג מוסתר`],[`solid`,`גג מלא`]]){let r=document.createElement(`option`);r.value=t,r.textContent=n,e.append(r)}e.value=t.hall.roofMode??`transparent`,e.onchange=()=>$(()=>{t.hall.roofMode=e.value});let n=document.createElement(`select`);for(let[e,t]of[[`east`,`מזרח`],[`west`,`מערב`],[`north`,`צפון`],[`south`,`דרום`]]){let r=document.createElement(`option`);r.value=e,r.textContent=`מפתח ל`+t,n.append(r)}let i=document.createElement(`button`);i.className=`big`,i.textContent=`＋ הוסף מפתח לאולם`,i.onclick=()=>$(()=>{(function(e,t,n){let r=Math.max(1,n);t===`east`&&(e.center.x+=r/2,e.width+=r),t===`west`&&(e.center.x-=r/2,e.width+=r),t===`north`&&(e.center.y+=r/2,e.depth+=r),t===`south`&&(e.center.y-=r/2,e.depth+=r),e.hall&&(e.hall.bays=(e.hall.bays??1)+1)})(t,n.value,Math.max(2,t.hall.columnSpacing||12)),wy(Y,`change`,`הורחב אולם במפתח`,`${t.name}: עכשיו ${t.width}×${t.depth} מ׳.`)}),r.append(e,rx(`מרווח עמודים`,t.hall.columnSpacing??12,1,e=>{t.hall.columnSpacing=Math.max(0,e)}),n,i)}if(t.hall.role===`mezzanine`){let e=document.createElement(`button`);e.className=`big`,e.textContent=t.hall.hiddenFloor?`👁 הצג מפלס`:`🙈 הסתר מפלס (לעבוד למטה)`,e.onclick=()=>$(()=>{t.hall.hiddenFloor=!t.hall.hiddenFloor});let n=document.createElement(`button`);n.className=`big`,n.textContent=`＋ פתח בתקרת המפלס`,n.onclick=()=>$(()=>h6(t,3,3));let i=document.createElement(`button`);i.className=`big`,i.textContent=`↔ הרחב מפלס מזרחה 4 מ׳`,i.onclick=()=>$(()=>{t.center.x+=2,t.width+=4}),r.append(e,n,i)}n.append(r);let i=t.hall.openings??[],a=document.createElement(`div`);a.innerHTML=`<b>פתחים ודלתות (${i.length})</b><br>`,i.forEach((e,n)=>{let r=document.createElement(`div`);r.className=`row`,r.append(document.createTextNode(`${E3[e.kind]}${e.side?` · `+e.side:``}`),rx(`מיקום`,e.offset,.5,t=>{e.offset=Math.max(.3,t)}),rx(`רוחב`,e.width,.1,t=>{e.width=Math.max(.6,t)}),rx(`גובה`,e.height,.1,n=>{e.height=Math.min(t.height,Math.max(.8,n))}));let i=document.createElement(`button`);i.textContent=`✕ מחק פתח`,i.onclick=()=>$(()=>{t.hall.openings.splice(n,1)}),r.append(i),a.append(r)});let o=document.createElement(`button`);o.className=`big`,o.textContent=`＋ הוסף פתח באמצע קיר דרומי`,o.onclick=()=>$(()=>u6(t,Cb(`opKind`).value,(t.hall.role,t.width/2),{side:t.hall.role===`partition`?void 0:`south`,width:+Z(`opW`).value||void 0,height:+Z(`opH`).value||void 0})),a.append(o),n.append(a),e.append(n)}let n=document.createElement(`div`);n.innerHTML=`<b>מאפיינים הנדסיים</b> (ריק = לא הוגדר)<br>`;let r=document.createElement(`div`);r.className=`row`;let i=document.createElement(`input`);i.type=`text`,i.placeholder=`חומר`,i.value=t.engineering.material??``,i.onchange=()=>$(()=>{t.engineering.material=i.value||void 0}),r.append(i,rx(`מסה ק״ג`,t.engineering.massKg??0,10,e=>{t.engineering.massKg=e||void 0}),rx(`הספק kW`,t.engineering.powerKw??0,1,e=>{t.engineering.powerKw=e||void 0}),rx(`לחץ bar`,t.engineering.pressureBar??0,.5,e=>{t.engineering.pressureBar=e||void 0})),n.append(r),e.append(n);let a=document.createElement(`div`);a.innerHTML=`<b>נקודות חיבור (${t.ports.length})</b><br>`,t.ports.forEach((e,n)=>{let r=document.createElement(`div`);r.className=`row`;let i=document.createElement(`input`);i.type=`text`,i.value=e.name,i.onchange=()=>$(()=>{e.name=i.value});let o=document.createElement(`input`);o.type=`text`,o.placeholder=`סוג חיבור`,o.value=e.type,o.onchange=()=>$(()=>{e.type=o.value});let s=document.createElement(`button`);s.textContent=`✕`,s.onclick=()=>$(()=>{t.ports.splice(n,1)}),r.append(i,o,s),a.append(r)});let o=document.createElement(`button`);o.textContent=`＋ הוסף חיבור`,o.className=`big`,o.onclick=()=>$(()=>{t.ports.push({id:`port-${Date.now()}`,name:`חיבור חדש`,type:``,offset:{x:0,y:0,z:0}})}),a.append(o),e.append(a)}})(),X(`units`).innerHTML=``,[`m`,`cm`,`mm`].forEach(e=>{let t=document.createElement(`button`);t.textContent=e===`m`?`מטר`:e===`cm`?`ס״מ`:`מ״מ`,t.className=e===rb?`on`:``,t.onclick=()=>{rb=e,Y.settings.unit=e,g8(),ix(),mx()},X(`units`).append(t)});let r=Y.terrain,i=(e=v0(r.boundary),t=v0(r.expansion),{active:e,expansion:t,total:e+t}),a=function(e){let t=[];e.length<3&&t.push(`גבול חייב לפחות 3 קודקודים`),e.some(e=>!Number.isFinite(e.x)||!Number.isFinite(e.y))&&t.push(`קואורדינטה לא תקינה`);for(let n=0;n<e.length;n++)y0(e[n],e[(n+1)%e.length])<1e-9&&t.push(`קודקוד ${n+1} כפול`);for(let n=0;n<e.length;n++)for(let r=n+2;r<e.length;r++)(n!==0||r!==e.length-1)&&x0(e[n],e[(n+1)%e.length],e[r],e[(r+1)%e.length])&&t.push(`חיתוך עצמי בין צלעות ${n+1} ו-${r+1}`);return e.length>=3&&v0(e)<1e-9&&t.push(`שטח אפס`),t}(r.boundary);X(`binfo`).textContent=`מגרש פעיל: ${i.active.toLocaleString(`he-IL`)} מ״ר · היקף ${_0(b0(r.boundary),rb)}
הרחבה: ${i.expansion.toLocaleString(`he-IL`)} מ״ר · כולל: ${i.total.toLocaleString(`he-IL`)} מ״ר`+(a.length?`
⚠ ${a.join(`; `)}`:``),Z(`showExp`).checked=r.showExpansion;let o=X(`verts`);o.innerHTML=``,r.boundary.forEach((e,t)=>{let n=document.createElement(`div`);n.className=`row`;let i=document.createElement(`input`);i.type=`number`,i.value=String(e.x);let a=document.createElement(`input`);a.type=`number`,a.value=String(e.y);let s=document.createElement(`button`);s.textContent=`✕`,i.onchange=()=>$(()=>{e.x=+i.value}),a.onchange=()=>$(()=>{e.y=+a.value}),s.onclick=()=>$(()=>{r.boundary.splice(t,1)}),n.append(document.createTextNode(`${t+1} X`),i,document.createTextNode(`Y`),a,s),o.append(n)});let s=C0(r.grid);X(`ginfo`).textContent=`טופוגרפיה: מינ׳ ${_0(s.min,rb)} · מקס׳ ${_0(s.max,rb)} · ממוצע ${_0(s.avg,rb)} · שיפוע מקס׳ ${s.maxSlopePct.toFixed(1)}%`}X(`finish`).onclick=()=>x8(),X(`hallCreate`).onclick=()=>{$(()=>{let e=r6(Y,{x:100,y:100},+Z(`hallW`).value||60,+Z(`hallD`).value||36,+Z(`hallH`).value||8,{name:b8(`אולם פתוח`),color:Z(`objColor`).value,roofMode:Cb(`hallRoof`).value,columnSpacing:+Z(`hallCol`).value||0});ab=e.id,wy(Y,`change`,`נוצר אולם פתוח`,`${e.name}: ${e.width}×${e.depth} מ׳, גובה ${e.height} מ׳.`)}),Q(`האולם נוצר במרכז המגרש. גרור אותו למקום שלך, או שנה מידות בתפריט הפריט.`)},X(`roomCreate`).onclick=()=>{$(()=>{ab=s6(Y,{x:100,y:100},+Z(`roomW`).value||14,+Z(`roomD`).value||12,+Z(`roomH`).value||3,{name:b8(`חדר`),color:Z(`objColor`).value}).id}),Q(`החדר נוצר. גרור למקום, הוסף דלת, הרחב בכלי הרחבה.`)},X(`mezzCreate`).onclick=()=>{$(()=>{ab=p6(Y,{x:100,y:100},+Z(`mezzW`).value||20,+Z(`mezzD`).value||12,+Z(`mezzH`).value||4,{name:b8(`מפלס`),color:Z(`objColor`).value}).id}),Q(`המפלס נוצר עם מדרגות ומעקה.`)},X(`expandConfirm`).onclick=()=>{xb&&(nb.push(Ey(xb.snapshot)),wy(Y,`change`,`הורחב חדר`,`שטח ${xb.beforeArea.toFixed(0)} ← ${xb.afterArea.toFixed(0)} מ״ר. שאר המבנה ללא שינוי.`),xb=null,nx(),g8(),h8(),Q(`הרחבת החדר אושרה ונרשמה בתיק ההנדסי.`))},X(`expandCancel`).onclick=()=>{xb&&(Y=Ey(xb.snapshot),u3(Y),v3(Y),xb=null,nx(),g8(),h8(),Q(`ההרחבה בוטלה, החדר חזר לגודלו.`))},X(`cancelDraw`).onclick=()=>{ob=[],ub.length=0,Q(`השרטוט בוטל.`),h8()},X(`undo`).onclick=()=>{let e=nb.undo(Y);e&&(u3(e),v3(e),Y=e,ab=null,ob=[],g8(),h8(),Q(`בוטל.`))},X(`redo`).onclick=()=>{let e=nb.redo(Y);e&&(u3(e),v3(e),Y=e,ab=null,g8(),h8(),Q(`שוחזר.`))},Z(`showExp`).onchange=()=>{Y.terrain.showExpansion=Z(`showExp`).checked,g8(),h8()},X(`addV`).onclick=()=>$(()=>{let e=Y.terrain.boundary;e.push({x:(e[0].x+e[e.length-1].x)/2,y:(e[0].y+e[e.length-1].y)/2})}),X(`setZ`).onclick=()=>{let e=+Z(`gi`).value;e>=0&&e<Y.terrain.grid.z.length&&$(()=>{Y.terrain.grid.z[e]=+Z(`gz`).value})},X(`exp`).onclick=()=>{let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([Ty(Y)],{type:`application/json`})),e.download=`live-factory-builder.json`,e.click()},X(`impB`).onclick=()=>Z(`imp`).click(),Z(`imp`).onchange=async()=>{let e=Z(`imp`).files?.[0];if(e)try{let t=Ey(await e.text());u3(t),v3(t),$(()=>{Y=t,ab=null}),Q(`הקובץ נטען.`)}catch(e){Q(`שגיאה: `+e.message)}},X(`reset`).onclick=()=>{confirm(`לאפס את כל מה שבנית? המגרש יחזור ריק.`)&&$(()=>{Y=ry(),u3(Y),v3(Y),ab=null,ob=[]})};for(let e of e2){let t=document.createElement(`option`);t.value=e.id,t.textContent=e.name,Cb(`advDomain`).append(t)}for(let e of t2){let t=document.createElement(`option`);t.value=e.term,t.textContent=e.term,Cb(`glossTerm`).append(t)}var ax={critical:`🔴 קריטי`,warning:`🟠 אזהרה`,info:`🔵 מידע`};function ox(){let e=X(`engList`),t=Y.engineeringFile.entries;e.textContent=t.length?t.slice(-12).reverse().map(e=>`${e.date.slice(0,10)} · ${e.title}${e.result?` — `+e.result:``}`).join(`
`):`אין רישומים עדיין. בדיקות יועץ, שינויים מאושרים והחלטות שלך יירשמו כאן.`}for(let e of g2){let t=document.createElement(`option`);t.value=e.id,t.textContent=e.name,Cb(`advTeam`).append(t)}function sx(e=!0){let t=Cb(`advScope`).value;t===`selected`&&!ab?X(`advisorOut`).textContent=`לא נבחר רכיב. לחץ על רכיב בתלת־ממד בכלי בחירה, או בחר היקף "כל המפעל".`:(lb=r4(Y,Cb(`advTeam`).value,{scope:t,selectedId:ab,domain:Cb(`advDomain`).value}),e&&(wy(Y,`check`,t===`selected`?`בדיקת יועץ על רכיב נבחר`:`בדיקת יועץ על כל המפעל`,`יועץ: ${Cb(`advTeam`).selectedOptions[0]?.textContent??``} · תחום: ${Cb(`advDomain`).selectedOptions[0]?.textContent??`כל התחומים`}.`,`${lb.length} ממצאים. לא בוצע שום שינוי.`),g8(),ox()),function(){let e=X(`advisorOut`);if(e.innerHTML=``,!lb.length){e.textContent=`לא נמצאו ממצאים בהיקף הזה. היועץ לא שינה דבר — אתה ממשיך לבנות בעצמך.`;return}let t=document.createElement(`div`);t.textContent=`נמצאו ${lb.length} ממצאים (בדיקה ראשונית בלבד). לכל ממצא פתרונות להשוואה. תצוגה מקדימה לא משנה את המודל.`,e.append(t);for(let t of lb){let n=document.createElement(`div`);n.className=`finding `+t.severity;let r=document.createElement(`b`);r.textContent=`${ax[t.severity]} · ${t.title}`;let i=document.createElement(`div`);i.textContent=t.detail;let a=document.createElement(`div`);a.textContent=`הנחות: `+t.assumptions.join(` `),n.append(r,i,a),t.solutions.forEach((e,t)=>{let r=document.createElement(`div`);r.className=`solution`;let i=document.createElement(`b`);i.textContent=`פתרון ${t+1}: ${e.title}`;let a=document.createElement(`div`);a.textContent=`${e.summary}
יתרונות: ${e.pros.join(`; `)}
חסרונות: ${e.cons.join(`; `)}
השוואה (1–5, גבוה=טוב): בטיחות ${e.scores.safety} · עלות ${e.scores.cost} · ביצועים ${e.scores.performance} · הרחבה ${e.scores.expansion}
צעדים לביצוע עצמי:
${e.steps.map((e,t)=>`${t+1}. ${e}`).join(`
`)}`,r.append(i,a);let o=document.createElement(`div`);if(o.className=`row`,e.action.type!==`none`){let t=document.createElement(`button`);t.textContent=`👁 תצוגה מקדימה 3D`,t.className=`big`,t.onclick=()=>{cb=m2(Y,e),h8(),Q(cb?`תצוגה מקדימה כתומה: ${e.title}. המודל לא שונה.`:`אין תצוגה גאומטרית לפתרון זה.`)};let n=document.createElement(`button`);n.textContent=`אשר ובצע שינוי זה בלבד`,n.className=`big finish`,n.onclick=()=>{if(!confirm(`אישור מפורש שלך נדרש.
לבצע רק את השינוי הזה?
"${e.title}"
${e.summary}
היועץ לא יבצע שום שינוי אחר.`))return;let t=!1;$(()=>{t=h2(Y,e,!0)}),cb=null,Q(t?`בוצע באישורך: ${e.title}. נרשם בתיק ההנדסי. אפשר לבטל ב־↩.`:`השינוי לא בוצע.`),sx(!1)},o.append(t,n)}else{let e=document.createElement(`span`);e.textContent=`פתרון לביצוע עצמי לפי הצעדים — היועץ לא מבצע אותו.`,o.append(e)}r.append(o),n.append(r)}),e.append(n)}}())}X(`advCheck`).onclick=()=>sx(!0),X(`advSelected`).onclick=()=>{Cb(`advScope`).value=`selected`,sx(!0)},X(`advExplain`).onclick=()=>{let e=Cb(`advTeam`).value;e===`construction`&&Cb(`advDomain`).value!==`all`?X(`advisorOut`).textContent=function(e,t,n){let r=e2.find(t=>t.id===e),i=[`${r.name}: ${r.simple}`],a=n?oy(t,n):null;return a?i.push(`הרכיב הנבחר: "${a.name}". שאל בדיקה עליו כדי לראות ממצאים ספציפיים.`):i.push(`במודל כרגע ${t.objects.length} אובייקטים. בחר רכיב בתלת־ממד או בדוק את כל המפעל.`),i.push(`היועץ ממליץ ובודק בלבד — אתה מחליט ומבצע.`,ny),i}(Cb(`advDomain`).value,Y,ab).join(`
`):X(`advisorOut`).textContent=function(e,t,n){let r=g2.find(t=>t.id===e),i=[`${r.name}: ${r.simple}`,`תחומי מומחיות: ${r.expertise}.`],a=n?t.objects.find(e=>e.id===n):null;return i.push(a?`הרכיב הנבחר: "${a.name}". בדוק אותו או את כל המפעל.`:`במודל כרגע ${t.objects.length} אובייקטים ו־${t.library.length} רכיבים בספרייה.`),i.push(`היועץ ממליץ ובודק בלבד — אתה מחליט ומבצע. שינוי רק באישור מפורש שלך.`,ny),i}(e,Y,ab).join(`
`)},X(`ghostClear`).onclick=()=>{cb=null,h8(),Q(`התצוגה המקדימה נוקתה. המודל לא שונה.`)},X(`glossBtn`).onclick=()=>{let e=(e=>t2.find(t=>t.term===e)??null)(Cb(`glossTerm`).value);X(`advice`).textContent=e?`${e.term}:
${e.simple}
דוגמה: ${e.example}`:`מושג לא נמצא.`},X(`engAdd`).onclick=()=>{let e=Z(`engNote`).value.trim();e&&(wy(Y,`decision`,e,`הערת החלטה ידנית של המשתמש המתכנן.`),Z(`engNote`).value=``,g8(),ox(),Q(`ההחלטה נרשמה בתיק ההנדסי.`))};var cx=(e,t,n)=>{let r=document.createElement(`a`);r.href=URL.createObjectURL(new Blob([t],{type:n})),r.download=e,r.click()};X(`engMd`).onclick=()=>cx(`live-factory-engineering-file.md`,function(e){let t={decision:`החלטה`,version:`גרסה`,change:`שינוי`,check:`בדיקת יועץ`,note:`הערה`},n=[`# תיק הנדסי — LIVE-FACTORY`,``,`> ${ny}`,``,`מגרש פעיל ${v0(e.terrain.boundary).toLocaleString(`he-IL`)} מ״ר, הרחבה שמורה ${v0(e.terrain.expansion).toLocaleString(`he-IL`)} מ״ר.`,``,`אובייקטים במודל: ${e.objects.length}`,``,`## מקורות ייבוא`,``,...e.importSources.length?e.importSources.map(e=>`- ${e.name} — ${e.url} (${e.systems.join(`, `)}) · ${e.formats} · ${e.account} · תנאים: ${e.terms} · נבדק ${e.checkedAt}`+(e.specs.length?`
`+e.specs.map(e=>`  - מפרט: ${e.manufacturer} ${e.model}${e.dimensions?` · מידות `+e.dimensions:``}${e.diameter?` · קוטר `+e.diameter:``}${e.pressure?` · לחץ `+e.pressure:``}${e.mass?` · משקל `+e.mass:``}${e.connections?` · חיבורים `+e.connections:``}${e.fileName?` · קובץ `+e.fileName:``}`).join(`
`):``)):[`אין מקורות ייבוא עדיין.`],``,`## רישום`];e.engineeringFile.entries.length||n.push(``,`אין רישומים עדיין.`);for(let r of e.engineeringFile.entries)n.push(``,`### ${r.date.slice(0,10)} · ${t[r.kind]} · ${r.title}`,``,r.detail,...r.result?[``,`תוצאה: ${r.result}`]:[]);return n.join(`
`)+`
`}(Y),`text/markdown`),X(`engJson`).onclick=()=>cx(`live-factory-engineering-file.json`,(e=>JSON.stringify({factory:`LIVE-FACTORY rebuild`,exportedAt:new Date().toISOString(),disclaimer:ny,lot:{activeAreaM2:v0(e.terrain.boundary),expansionAreaM2:v0(e.terrain.expansion)},objects:e.objects.map(e=>({id:e.id,name:e.name,kind:e.kind,layer:e.layer})),library:e.library.map(e=>({id:e.id,name:e.name,category:e.category,source:e.source})),importSources:e.importSources,entries:e.engineeringFile.entries},null,2))(Y),`application/json`);var lx=`live-factory-rebuild-backups-v1`,ux=(()=>{try{return JSON.parse(localStorage.getItem(lx)??`[]`)}catch{return[]}})(),dx=0,fx=``;function px(){try{localStorage.setItem(lx,JSON.stringify(ux));return!0}catch(e){Q(`שמירת הגיבוי נכשלה. ייתכן שאחסון המכשיר מלא. ייצא קובץ JSON.`);return!1}}function mx(){let e=Y.settings,t=(e,t)=>X(e).classList.toggle(`on`,t);t(`snapOn`,e.snapGrid),t(`snapOff`,!e.snapGrid),t(`axesOn`,e.floorAxes),t(`axesOff`,!e.floorAxes),t(`autoBkOn`,e.autoBackup),t(`autoBkOff`,!e.autoBackup);let n=X(`setUnits`);n.innerHTML=``,[`m`,`cm`,`mm`].forEach(t=>{let r=document.createElement(`button`);r.textContent=t===`m`?`מטר`:t===`cm`?`סנטימטר`:`מילימטר`,r.className=t===e.unit?`on`:``,r.onclick=()=>{e.unit=t,rb=t,g8(),h8()},n.append(r)}),document.querySelectorAll(`.sevBtn`).forEach(e=>e.classList.toggle(`on`,e.dataset.sev===_b))}var hx=e=>!!e.target.closest(`textarea,[contenteditable="true"],input:not([type="checkbox"]):not([type="radio"]):not([type="color"]):not([type="file"]):not([readonly])`);for(let e of[`contextmenu`,`selectstart`])document.addEventListener(e,e=>{hx(e)||e.preventDefault()});var gx=e=>e===`panel`?!X(`panel`).classList.contains(`hidden`):X(e).classList.contains(`open`),_x=e=>{e===`panel`?X(`panel`).classList.add(`hidden`):X(e).classList.remove(`open`)},vx=()=>S6.forEach(_x);X(`menuBtn`).onclick=()=>{let e=gx(`panel`);vx(),e||X(`panel`).classList.remove(`hidden`)},X(`panelClose`).onclick=()=>_x(`panel`),document.querySelectorAll(`#panel h2, #panel details summary`).forEach(e=>{let t=document.createElement(`button`);t.textContent=`✕`,t.className=`closeBtn`,t.setAttribute(`aria-label`,`סגירת תפריט`),t.onclick=e=>{e.preventDefault(),e.stopPropagation(),_x(`panel`)},e.append(t)});var yx=()=>{vx(),X(`settingsDrawer`).classList.add(`open`),mx()};X(`settingsBtn`).onclick=yx,X(`eventsBtn`).onclick=()=>{yx(),X(`evDesc`).scrollIntoView({block:`center`})},X(`settingsClose`).onclick=()=>_x(`settingsDrawer`),X(`kbClose`).onclick=()=>_x(`kb`),X(`alignBtn`).onclick=()=>{t8=0,n8=y6,Y.settings.zoomPercent=60,vx(),g8(),h8(),Q(`מרכוז: המגרש הפעיל 200×200 ממלא את המסך. ההרחבה בקצה המזרחי — הקטן זום כדי לראות אותה.`)},document.addEventListener(`pointerdown`,e=>{let t=e.target,n=t.closest(`button,input`)?.id||null;for(let e of S6){let r=!!t.closest(`#`+e);w6(e,gx(e),r,n)&&_x(e)}},!0),document.addEventListener(`keydown`,e=>{var t;if(e.key!==`Escape`)return;let n=(t={panel:gx(`panel`),settingsDrawer:gx(`settingsDrawer`),kb:gx(`kb`)}).kb?`kb`:t.settingsDrawer?`settingsDrawer`:t.panel?`panel`:null;n&&_x(n)});var bx=e=>{e(),g8(),h8()};function xx(){let e=X(`bkList`);if(e){if(e.innerHTML=``,!ux.length)e.textContent=`אין גיבויים עדיין. גיבוי מלא כולל מודל, ספרייה, הגדרות ותיק הנדסי.`;else for(let t of ux){let n=document.createElement(`div`);n.className=`row`;let r=document.createElement(`span`);r.textContent=`${t.date.slice(0,16).replace(`T`,` `)} · ${t.kind===`auto`?`אוטומטי`:t.kind===`pre-restore`?`לפני שחזור`:`ידני`}`;let i=document.createElement(`button`);i.textContent=`אמת ושחזר`,i.onclick=()=>{if(confirm(`לשחזר מגיבוי זה? ייווצר קודם גיבוי מלא של המצב הנוכחי. אין שחזור חלקי.`)){vb=!0;try{let e=pv(Y,ux,t.id),oldState=Y,oldBackups=ux;ux=e.backups;if(!px()){ux=oldBackups;throw Error(`השחזור בוטל: לא ניתן לשמור את גיבוי המצב הקודם.`)}Y=e.state,v3(Y);if(!g8()){Y=oldState,ux=oldBackups,g8(),px();throw Error(`השחזור בוטל: השמירה המקומית נכשלה.`)}nb.push(oldState),ab=null,rb=Y.settings.unit,h8(),Q(`השחזור הושלם ואומת. הגיבוי שלפני השחזור נשמר.`)}catch(e){Q(`שגיאת שחזור: `+e.message)}vb=!1}},n.append(r,i),e.append(n)}}}function Sx(){let e=X(`evList`);e&&(e.textContent=Y.events.length?Y.events.slice(-8).reverse().map(e=>`${e.date.slice(0,16).replace(`T`,` `)} · ${sv[e.severity]} · אירוע בדיקה: ${e.description}`).join(`
`):`אין אירועים עדיין.`)}function Cx(){try{let e=cv(Y.events,_b,Z(`evDesc`).value);if(g8(),!Ey(localStorage.getItem(T6)??``).events.some(t=>t.id===e.id))throw Error(`השמירה לא אומתה.`);Z(`evDesc`).value=``,X(`kb`).classList.remove(`open`),Sx(),wy(Y,`note`,`אירוע בדיקה (${sv[e.severity]})`,e.description,`נשמר ואומת.`),g8(),ox(),Q(`אירוע הבדיקה נוצר ונשמר.`)}catch(e){Q(`שגיאה ביצירת אירוע: `+e.message)}}X(`snapOn`).onclick=()=>bx(()=>{Y.settings.snapGrid=!0}),X(`snapOff`).onclick=()=>bx(()=>{Y.settings.snapGrid=!1}),X(`axesOn`).onclick=()=>bx(()=>{Y.settings.floorAxes=!0}),X(`axesOff`).onclick=()=>bx(()=>{Y.settings.floorAxes=!1}),X(`autoBkOn`).onclick=()=>bx(()=>{Y.settings.autoBackup=!0}),X(`autoBkOff`).onclick=()=>bx(()=>{Y.settings.autoBackup=!1}),Z(`snap`).onchange=()=>bx(()=>{Y.settings.snapGrid=Z(`snap`).checked}),X(`bkNow`).onclick=()=>{let e=ux;ux=fv(ux,dv(Y,`manual`));if(!px()){ux=e;return}dx=Date.now(),fx=uv(Ty(Y)),xx(),Q(`גיבוי מלא נוצר ונשמר מקומית (עד 3 גיבויים).`)},setInterval(()=>{mv(Y.settings,Y,dx,fx,Date.now(),vb)&&(()=>{let e=ux;ux=fv(ux,dv(Y,`auto`));if(px()){dx=Date.now(),fx=uv(Ty(Y)),xx()}else ux=e})()},6e4),X(`exp2`).onclick=()=>X(`exp`).click(),X(`impB2`).onclick=()=>X(`impB`).click(),document.querySelectorAll(`.sevBtn`).forEach(e=>{e.onclick=()=>{_b=e.dataset.sev,mx()}}),X(`evCreate`).onclick=Cx,X(`evCreateKb`).onclick=Cx,Z(`evDesc`).onclick=()=>{X(`kb`).classList.add(`open`),X(`kbTitle`).textContent=Z(`evDesc`).value||`תיאור אירוע`};{let e=X(`kbRows`);e.setAttribute(`dir`,`ltr`);for(let t of lv){let n=document.createElement(`div`);n.className=`kbrow`,n.style.gridTemplateColumns=`repeat(${t.length},1fr)`;for(let e of t){let t=document.createElement(`button`);t.textContent=e,t.onclick=()=>{Z(`evDesc`).value+=e,X(`kbTitle`).textContent=Z(`evDesc`).value},n.append(t)}e.append(n)}let t=document.createElement(`div`);t.className=`kbrow`,t.style.gridTemplateColumns=`3fr 1fr 1fr 1fr`;let n=document.createElement(`button`);n.textContent=`רווח`,n.onclick=()=>{Z(`evDesc`).value+=` `,X(`kbTitle`).textContent=Z(`evDesc`).value};let r=document.createElement(`button`);r.textContent=`⌫ מחק`,r.onclick=()=>{Z(`evDesc`).value=Z(`evDesc`).value.slice(0,-1),X(`kbTitle`).textContent=Z(`evDesc`).value||`תיאור אירוע`};let i=document.createElement(`button`);i.textContent=`נקה`,i.onclick=()=>{Z(`evDesc`).value=``,X(`kbTitle`).textContent=`תיאור אירוע`};let a=document.createElement(`button`);a.textContent=`סיום`,a.style.background=`#1c6dd9`,a.onclick=()=>X(`kb`).classList.remove(`open`),t.append(n,r,i,a),e.append(t)}function wx(){let e=document.getElementById(`libList`);if(!e)return;let t=document.getElementById(`libSearch`)?.value??``,n=document.getElementById(`libCategory`)?.value,r=document.getElementById(`libMaker`);if(r){let e=r.value;r.innerHTML=`<option value="all">כל היצרנים</option>`;for(let e of h4(Y)){let t=document.createElement(`option`);t.value=e,t.textContent=e,r.append(t)}r.value=[...r.options].some(t=>t.value===e)?e:`all`}let i=m4(Y,t,n??`all`,r?.value??`all`);if(e.innerHTML=``,!Y.library.length){e.textContent=`הספרייה ריקה. בנה רכיב חדש או ייבא קובץ.`;return}if(!i.length){e.textContent=`לא נמצא רכיב בחיפוש/סינון.`;return}let a=document.createElement(`div`);a.textContent=`${i.length} רכיבים · תשתיות חוץ קודם, אחר כך ציוד. לחץ "הצב במפעל" ואז על הקרקע — ההצבה שלך.`,e.append(a);let o=[...i].sort((e,t)=>(e.category===`outdoor`?0:1)-(t.category===`outdoor`?0:1));for(let t of o){let n=document.createElement(`div`);n.className=`librow`;let r=g4(t),i=t.source,a=document.createElement(`div`);if(a.textContent=`${i.kind===`real-datasheet`?`✅ אמיתי · `:``}${t.name}
${Sv[t.category]}${t.group?` · `+t.group:``} · מידות ${r.width.toFixed(3)}×${r.depth.toFixed(3)}×${r.height.toFixed(3)} מ׳${t.engineering.massKg?` · `+t.engineering.massKg+` ק״ג`:``}${t.engineering.powerKw?` · `+t.engineering.powerKw+` kW`:``}${t.engineering.pressureBar?` · `+t.engineering.pressureBar+` bar`:``}`,a.style.whiteSpace=`pre-wrap`,n.append(a),i.manufacturer||i.model||i.url||i.license){let e=document.createElement(`div`);if(e.style.whiteSpace=`pre-wrap`,e.textContent=`${i.manufacturer?`יצרן: `+i.manufacturer:``}${i.model?`
דגם: `+i.model:``}${i.site?`
אתר מקור: `+i.site:``}${i.taken?`
מה נלקח: `+i.taken:``}${i.format?`
פורמט: `+i.format:``}${i.checkedAt?` · נבדק `+i.checkedAt:``}${i.license?`
רישיון/תנאים: `+i.license:``}${i.note?`
הערה: `+i.note:``}`,n.append(e),i.url){let e=document.createElement(`a`);e.href=i.url,e.target=`_blank`,e.rel=`noopener`,e.textContent=`🔗 קישור ישיר ליצרן: `+i.url,e.style.color=`#7db8ff`,e.style.wordBreak=`break-all`,n.append(e)}}let o=t.engineering.specs;if(o&&Object.keys(o).length){let e=document.createElement(`div`);e.style.whiteSpace=`pre-wrap`,e.textContent=Object.entries(o).map(([e,t])=>`${e}: ${t}`).join(`
`),n.append(e)}if(t.ports.length){let e=document.createElement(`div`);e.style.whiteSpace=`pre-wrap`,e.textContent=`חיבורים: `+t.ports.map(e=>`${e.name} (${e.type||`לא הוגדר`})`).join(` · `),n.append(e)}let s=document.createElement(`div`);s.className=`row`;let c=(e,t)=>{let n=document.createElement(`button`);return n.textContent=e,n.className=`big`,n.onclick=t,n};s.append(c(`📍 הצב במפעל`,()=>{db=t.id,ib=`custom`,_x(`panel`),Q(`לחץ על הקרקע להצבת "${t.name}". ההצבה שלך בלבד.`),h8()}),c(`✏️ ערוך`,()=>{hb=t.id,Z(`cbName`).value=t.name,Cb(`cbCategory`).value=t.category,pb=JSON.parse(JSON.stringify(t.parts)),mb=JSON.parse(JSON.stringify(t.ports)),Z(`cbMaterial`).value=t.engineering.material??``,Z(`cbMass`).value=String(t.engineering.massKg??``),Z(`cbPower`).value=String(t.engineering.powerKw??``),Z(`cbPressure`).value=String(t.engineering.pressureBar??``),e5(),Q(`עורך את "${t.name}". שמור כדי לעדכן בספרייה.`)}),c(`⧉ שכפל`,()=>$(()=>{f4(Y,t.id)})),c(`⬇ ייצוא JSON`,()=>cx(`${t.name}.component.json`,v4(t),`application/json`)),c(`🗑 מחק`,()=>{confirm(`למחוק את "${t.name}" מהספרייה? מופעים במפעל יישארו.`)&&$(()=>{p4(Y,t.id)})})),n.append(s),e.append(n)}}var Tx=null;function Ex(){let e=document.getElementById(`srcList`);if(!e)return;let t=document.getElementById(`srcSearch`)?.value??``,n=document.getElementById(`srcSystem`)?.value??`all`,r=C3(Y,t,n),i=document.getElementById(`specSource`);if(i){let e=i.value;i.innerHTML=``;for(let e of Y.importSources){let t=document.createElement(`option`);t.value=e.id,t.textContent=e.name,i.append(t)}i.value=[...i.options].some(t=>t.value===e)?e:Y.importSources[0]?.id??``}e.innerHTML=``;let a=document.createElement(`div`);if(a.textContent=`${r.length} מקורות · נבדקו 2026-12-30 · הורדה ידנית שלך ואז ייבוא קובץ (STL/OBJ/GLB/JSON; STEP כמקור).`,e.append(a),!r.length){let t=document.createElement(`div`);t.textContent=`לא נמצא מקור בחיפוש/סינון.`,e.append(t)}else for(let t of r){let n=document.createElement(`div`);n.className=`librow`;let r=document.createElement(`div`);r.style.whiteSpace=`pre-wrap`,r.textContent=`${t.builtin?`🌐 `:`⭐ שלי · `}${t.name} · ${t.systems.map(e=>f3[e]).join(`, `)}
מה מייבאים: ${t.what||`לא הוגדר`}
פורמטים: ${t.formats||`לא הוגדר`}
חשבון/תשלום: ${t.account||`לא הוגדר`}
תנאי שימוש: ${t.terms||`לא הוגדר`} · נבדק ${t.checkedAt}`,n.append(r);let i=document.createElement(`a`);i.href=t.url,i.target=`_blank`,i.rel=`noopener`,i.textContent=`🔗 קישור ישיר לייבוא/הורדה: `+t.url,i.style.color=`#7db8ff`,i.style.wordBreak=`break-all`,n.append(i);for(let e of t.specs){let r=document.createElement(`div`);r.style.whiteSpace=`pre-wrap`,r.textContent=`📋 מפרט: ${e.manufacturer} ${e.model}${e.dimensions?` · מידות `+e.dimensions:``}${e.diameter?` · קוטר `+e.diameter:``}${e.pressure?` · לחץ `+e.pressure:``}${e.mass?` · משקל `+e.mass:``}${e.connections?` · חיבורים `+e.connections:``}${e.fileName?` · קובץ `+e.fileName:``}`;let i=document.createElement(`button`);i.textContent=`🗑 מפרט`,i.className=`big`,i.onclick=()=>$(()=>{T3(Y,t.id,e.id)});let a=document.createElement(`div`);a.className=`row`,a.append(r,i),n.append(a)}let a=document.createElement(`div`);a.className=`row`;let o=(e,t)=>{let n=document.createElement(`button`);return n.textContent=e,n.className=`big`,n.onclick=t,n};a.append(o(`✏️ ערוך`,()=>{Tx=t.id,Z(`srcName`).value=t.name,Z(`srcUrl`).value=t.url,Z(`srcWhat`).value=t.what,Z(`srcFormats`).value=t.formats,Z(`srcAccount`).value=t.account,Z(`srcTerms`).value=t.terms,document.querySelectorAll(`#srcSystems input`).forEach(e=>e.checked=t.systems.includes(e.value)),X(`srcOut`).textContent=`עורך את "${t.name}". שמור כדי לעדכן.`}),o(`📋 מפרט חדש`,()=>{Cb(`specSource`).value=t.id,X(`srcOut`).textContent=`מלא מפרט ל"${t.name}" למטה ושמור.`}),o(`🗑 מחק`,()=>{confirm(`למחוק את המקור "${t.name}"? הוא לא יחזור מעצמו.`)&&$(()=>{S3(Y,t.id)})})),n.append(a),e.append(n)}}function e5(){let e=X(`cbParts`);e.innerHTML=``,pb.forEach((t,n)=>{let r=document.createElement(`div`);r.className=`librow`;let i=document.createElement(`div`);i.textContent=`חלק ${n+1}: ${t.shape}`;let a=document.createElement(`div`);a.className=`row`;let o=(e,t,n)=>{let r=document.createElement(`span`),i=document.createElement(`input`);return i.type=`number`,i.step=`0.1`,i.value=String(t),i.onchange=()=>{let e=+i.value;Number.isFinite(e)&&(n(e),gb&&h8())},r.append(document.createTextNode(e+` `),i),r},s=document.createElement(`input`);s.type=`color`,s.value=t.color,s.onchange=()=>{t.color=s.value,gb&&h8()};let c=document.createElement(`button`);c.textContent=`✕ חלק`,c.onclick=()=>{pb.splice(n,1),e5(),gb&&h8()},a.append(o(`רוחב`,t.width,e=>t.width=e),o(`עומק`,t.depth,e=>t.depth=e),o(`גובה`,t.height,e=>t.height=e),o(`קוטר`,t.diameter,e=>t.diameter=e),o(`X`,t.offset.x,e=>t.offset.x=e),o(`Y`,t.offset.y,e=>t.offset.y=e),o(`Z`,t.offset.z,e=>t.offset.z=e),o(`סיבוב°`,t.rotationDeg,e=>t.rotationDeg=e),s,c),r.append(i,a),e.append(r)});let t=X(`cbPorts`);t.innerHTML=``,mb.forEach((e,n)=>{let r=document.createElement(`div`);r.className=`row`;let i=document.createElement(`input`);i.type=`text`,i.value=e.name,i.placeholder=`שם חיבור`,i.onchange=()=>{e.name=i.value};let a=document.createElement(`input`);a.type=`text`,a.value=e.type,a.placeholder=`סוג חיבור`,a.onchange=()=>{e.type=a.value};let o=document.createElement(`button`);o.textContent=`✕`,o.onclick=()=>{mb.splice(n,1),e5()},r.append(i,a,o),t.append(r)})}Z(`srcSearch`).oninput=Ex,Cb(`srcSystem`).onchange=Ex,X(`srcNew`).onclick=()=>{Tx=null;for(let e of[`srcName`,`srcUrl`,`srcWhat`,`srcFormats`,`srcAccount`,`srcTerms`])Z(e).value=``;document.querySelectorAll(`#srcSystems input`).forEach(e=>e.checked=!1),X(`srcOut`).textContent=`מקור חדש ריק.`},X(`srcSave`).onclick=()=>{let e=[...document.querySelectorAll(`#srcSystems input:checked`)].map(e=>e.value);try{$(()=>{let t={name:Z(`srcName`).value,url:Z(`srcUrl`).value,systems:e,what:Z(`srcWhat`).value,formats:Z(`srcFormats`).value,account:Z(`srcAccount`).value,terms:Z(`srcTerms`).value};Tx?x3(Y,Tx,t):Tx=b3(Y,t).id}),X(`srcOut`).textContent=`המקור נשמר באפליקציה, בגיבוי ובייצוא.`}catch(e){X(`srcOut`).textContent=`שגיאה: `+e.message}},X(`specSave`).onclick=()=>{try{$(()=>{w3(Y,Cb(`specSource`).value,{manufacturer:Z(`specMaker`).value,model:Z(`specModel`).value,dimensions:Z(`specDims`).value||void 0,diameter:Z(`specDiameter`).value||void 0,pressure:Z(`specPressure`).value||void 0,mass:Z(`specMass`).value||void 0,connections:Z(`specConn`).value||void 0,fileName:Z(`specFile`).value||void 0})}),X(`srcOut`).textContent=`המפרט נשמר עם המקור, בגיבוי ובייצוא.`}catch(e){X(`srcOut`).textContent=`שגיאה: `+e.message}},Z(`libSearch`).oninput=wx,Cb(`libCategory`).onchange=wx,Cb(`libMaker`).onchange=wx,X(`cbAddPart`).onclick=()=>{pb.push(s4(Cb(`cbShape`).value)),e5(),gb&&h8()},X(`cbAddPort`).onclick=()=>{mb.push({id:`port-${Date.now()}`,name:`חיבור חדש`,type:``,offset:{x:0,y:0,z:0}}),e5()},X(`cbPreview`).onclick=()=>{gb=!gb,Q(gb?`תצוגת רכיב כתומה במרכז המגרש (100,100). לא נשמר ולא הוצב.`:`התצוגה כובתה.`),h8()},X(`cbNew`).onclick=()=>{hb=null,Z(`cbName`).value=``,pb=[s4(`box`)],mb=[],gb=!1,e5(),h8(),Q(`בונה רכיב חדש ריק.`)},X(`cbSave`).onclick=()=>{let e={name:Z(`cbName`).value,category:Cb(`cbCategory`).value,parts:pb,ports:mb,engineering:{material:Z(`cbMaterial`).value||void 0,massKg:+Z(`cbMass`).value||void 0,powerKw:+Z(`cbPower`).value||void 0,pressureBar:+Z(`cbPressure`).value||void 0}};try{let t=hb;$(()=>{t=(hb?d4(Y,hb,e):l4(Y,e)).id}),hb=t,gb=!1,h8(),Q(`הרכיב נשמר בספרייה. להצבה: "הצב במפעל" ואז לחיצה על הקרקע.`)}catch(e){Q(`שגיאה: `+e.message)}},X(`impFileBtn`).onclick=()=>Z(`impFile`).click(),Z(`impFile`).onchange=async()=>{let e=Z(`impFile`).files?.[0];if(!e)return;let t=b4(e.name,e.size);if(t)X(`impOut`).textContent=`שגיאה: `+t;else{try{let t=await e.arrayBuffer(),n=``;$(()=>{n=S4(Y,e.name,t,{name:Z(`impName`).value||void 0,category:Cb(`impCategory`).value,unit:Cb(`impUnit`).value,scale:+Z(`impScale`).value||1,origin:{x:+Z(`impOx`).value||0,y:+Z(`impOy`).value||0,z:+Z(`impOz`).value||0},source:Z(`impSource`).value||void 0,license:Z(`impLicense`).value||void 0,manufacturer:Z(`impMaker`).value||void 0,model:Z(`impModel`).value||void 0}).name}),X(`impOut`).textContent=`יובא לספרייה: ${n}. לא הוצב במפעל — הצב בעצמך מהספרייה.`,Q(`הרכיב "${n}" יובא לספרייה.`)}catch(e){X(`impOut`).textContent=`שגיאת ייבוא: `+e.message}Z(`impFile`).value=``}},e5(),ox(),h8();