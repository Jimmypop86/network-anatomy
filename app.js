var Ft=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};function $0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Z0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function $a(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function am(){let n=$a("canvas");return n.style.display="block",n}function td(...n){let e="THREE."+n.shift();Gr?Gr("log",e,...n):console.log(e,...n)}function om(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function He(...n){n=om(n);let e="THREE."+n.shift();if(Gr)Gr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ke(...n){n=om(n);let e="THREE."+n.shift();if(Gr)Gr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Oi(...n){let e=n.join(" ");e in jf||(jf[e]=!0,He(...n))}function lm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function ia(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(an[n&255]+an[n>>8&255]+an[n>>16&255]+an[n>>24&255]+"-"+an[e&255]+an[e>>8&255]+"-"+an[e>>16&15|64]+an[e>>24&255]+"-"+an[t&63|128]+an[t>>8&255]+"-"+an[t>>16&255]+an[t>>24&255]+an[i&255]+an[i>>8&255]+an[i>>16&255]+an[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function nd(n,e){return(n%e+e)%e}function J0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function K0(n,e,t){return n!==e?(t-n)/(e-n):0}function Wa(n,e,t){return(1-t)*n+t*e}function j0(n,e,t,i){return Wa(n,e,1-Math.exp(-t*i))}function Q0(n,e=1){return e-Math.abs(nd(n,e*2)-e)}function ex(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function tx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function nx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function ix(n,e){return n+Math.random()*(e-n)}function sx(n){return n*(.5-Math.random())}function rx(n){n!==void 0&&(Qf=n);let e=Qf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ax(n){return n*Ga}function ox(n){return n*Wr}function lx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function cx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function vo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function hx(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),g=r((i-e)/2),f=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*h,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*h,o*c);break;case"XZX":n.set(o*h,l*f,l*g,o*c);break;case"YXY":n.set(l*g,o*h,l*f,o*c);break;case"ZYZ":n.set(l*f,l*g,o*h,o*c);break;default:He("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function id(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function um(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function ux(){let n={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===bi?qa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gi]:{primaries:e,whitePoint:i,transfer:qa,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Xt},outputColorSpaceConfig:{drawingBufferColorSpace:Xt}},[Xt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:tp,fromXYZ:np,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Xt}}}),n}function ts(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Br(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function tu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(He("Texture: Unable to serialize Texture."),{})}function au(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function pu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qs.fromArray(n,r);let o=s.x*Math.abs(Qs.x)+s.y*Math.abs(Qs.y)+s.z*Math.abs(Qs.z),l=e.dot(Qs),c=t.dot(Qs),h=i.dot(Qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Rx(n,e,t,i,s,r,a,o){let l;if(e.side===Mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===_i,o),l===null)return null;El.copy(o),El.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(El);return c<t.near||c>t.far?null:{distance:c,point:El.clone(),object:n}}function Al(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,vl),n.getVertexAttribute("position",l,yl),n.getVertexAttribute("position",c,Ml);let h=Rx(n,e,t,i,vl,yl,Ml,gp);if(h){let d=new N;Za.getBarycoord(gp,vl,yl,Ml,d),s&&(n.getVertexAttribute("uv",o,bl),n.getVertexAttribute("uv",l,Sl),n.getVertexAttribute("uv",c,wl),h.uv=new qe().addScaledVector(bl,d.x).addScaledVector(Sl,d.y).addScaledVector(wl,d.z)),r&&(n.getVertexAttribute("uv1",o,bl),n.getVertexAttribute("uv1",l,Sl),n.getVertexAttribute("uv1",c,wl),h.uv1=new qe().addScaledVector(bl,d.x).addScaledVector(Sl,d.y).addScaledVector(wl,d.z)),a&&(n.getVertexAttribute("normal",o,fp),n.getVertexAttribute("normal",l,pp),n.getVertexAttribute("normal",c,mp),h.normal=new N().addScaledVector(fp,d.x).addScaledVector(pp,d.y).addScaledVector(mp,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new N,materialIndex:0};Za.getNormal(vl,yl,Ml,u.normal),h.face=u,h.barycoord=d}return h}function or(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(_p(s))s.isRenderTargetTexture?(He("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(_p(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function hn(n){let e={};for(let t=0;t<n.length;t++){let i=or(n[t]);for(let s in i)e[s]=i[s]}return e}function _p(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Px(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}function Fr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Cl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function fm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Nx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Dx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=fm(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Nx(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function vp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function yp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function Ep(n,e){return n.distance-e.distance}function Au(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Au(r[a],e,t,!0)}}function ld(n,e,t,i){let s=Gx(i);switch(t){case Yu:return n*e;case Ju:return n*e/s.components*s.byteLength;case pc:return n*e/s.components*s.byteLength;case Ns:return n*e*2/s.components*s.byteLength;case mc:return n*e*2/s.components*s.byteLength;case Zu:return n*e*3/s.components*s.byteLength;case Mi:return n*e*4/s.components*s.byteLength;case gc:return n*e*4/s.components*s.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _c:case yc:return Math.max(n,16)*Math.max(e,8)/4;case xc:case vc:return Math.max(n,8)*Math.max(e,8)/2;case Mc:case bc:case wc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sc:case go:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Cc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case zc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vc:case Hc:case Gc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xo:case qc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gx(n){switch(n){case Rn:case Wu:return{byteLength:1,components:1};case na:case Xu:case yi:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case vi:case uc:case Cn:return{byteLength:4,components:1};case qu:case $u:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var Ap,Cu,Rp,ir,Cp,ea,_i,Mn,An,sr,ta,Pu,Iu,Lu,Pp,rr,Ip,Lp,Np,Dp,Up,Fp,Op,kp,Nu,Du,Bp,zp,Vp,Hp,Gp,Wp,Xp,qp,$p,Ul,Fl,Ol,As,kl,Bl,zr,zl,Uu,Yp,Zp,Vi,Fu,Ou,ku,Bu,lo,zu,Vu,Hu,rs,Ls,co,ho,Vr,Fi,Vl,Pt,hc,Gu,en,Jp,as,Rn,Wu,Xu,na,uc,vi,Cn,yi,dc,fc,ar,qu,$u,Yu,Zu,Mi,ki,Hi,Ju,pc,Ns,mc,gc,uo,fo,po,mo,xc,_c,vc,yc,Mc,bc,Sc,wc,Tc,go,Ec,Ac,Rc,Cc,Pc,Ic,Lc,Nc,Dc,Uc,Fc,Oc,kc,Bc,zc,Vc,Hc,Gc,Wc,Xc,xo,qc,Xa,Hl,Nl,Mu,bu,Su,wu,Kp,_o,jp,bi,Xt,gi,qa,ut,Dl,Qp,em,tm,nm,Ku,im,sm,ju,Qu,rm,ed,ti,Hr,Y0,jf,Gr,cm,Bi,an,Qf,Ga,Wr,sd,qe,wn,N,Qh,ep,We,eu,tp,np,rt,Er,Gl,dx,Xr,fx,nu,Tn,xt,Wl,vn,Ya,Xl,mt,Ar,di,px,mx,Ss,ll,kn,ip,sp,ns,qr,gx,rp,Rr,Ji,cl,Ba,xx,_x,ap,op,lp,cp,vx,Cr,iu,su,ru,Vn,ln,yx,$r,dm,fi,Ks,Ye,on,Yr,pi,Ki,ou,ji,Pr,Ir,hp,lu,cu,hu,uu,du,fu,Za,yn,Qi,mi,hl,Lr,Nr,Dr,ws,Ts,js,za,ul,dl,Qs,Mx,Vt,fl,bx,_n,Ja,Ka,Ht,Sx,Va,mu,Zr,wx,ei,gu,Ur,Bn,Ha,Di,pl,ml,En,xu,Tx,Ex,zn,Ax,zi,es,_u,gl,xl,ja,ql,up,er,_l,dp,vl,yl,Ml,fp,pp,mp,bl,Sl,wl,vu,Tl,gp,El,Ot,Jr,tr,Cx,Rl,Rs,xp,$l,Qa,xi,eo,to,Kr,no,is,io,$c,Ix,Lx,cn,Yl,jr,so,Zl,Jl,Cs,Kl,jl,Ql,ec,Hn,Ps,tc,nc,ic,ro,Is,sc,rc,pm,ac,oc,yu,Mp,bp,lc,Pl,Il,Ui,ao,Es,Sp,wp,xn,ss,Tu,nr,Or,kr,Qr,cc,ad,Ux,od,Fx,Ox,kx,Bx,zx,Vx,Hx,Ll,Eu,St,a1,Tp,oo,Ru,cd=Ft(()=>{Ap=0,Cu=1,Rp=2,ir=1,Cp=2,ea=3,_i=0,Mn=1,An=2,sr=0,ta=1,Pu=2,Iu=3,Lu=4,Pp=5,rr=100,Ip=101,Lp=102,Np=103,Dp=104,Up=200,Fp=201,Op=202,kp=203,Nu=204,Du=205,Bp=206,zp=207,Vp=208,Hp=209,Gp=210,Wp=211,Xp=212,qp=213,$p=214,Ul=0,Fl=1,Ol=2,As=3,kl=4,Bl=5,zr=6,zl=7,Uu=0,Yp=1,Zp=2,Vi=0,Fu=1,Ou=2,ku=3,Bu=4,lo=5,zu=6,Vu=7,Hu=300,rs=301,Ls=302,co=303,ho=304,Vr=1e3,Fi=1001,Vl=1002,Pt=1003,hc=1004,Gu=1005,en=1006,Jp=1007,as=1008,Rn=1009,Wu=1010,Xu=1011,na=1012,uc=1013,vi=1014,Cn=1015,yi=1016,dc=1017,fc=1018,ar=1020,qu=35902,$u=35899,Yu=1021,Zu=1022,Mi=1023,ki=1026,Hi=1027,Ju=1028,pc=1029,Ns=1030,mc=1031,gc=1033,uo=33776,fo=33777,po=33778,mo=33779,xc=35840,_c=35841,vc=35842,yc=35843,Mc=36196,bc=37492,Sc=37496,wc=37488,Tc=37489,go=37490,Ec=37491,Ac=37808,Rc=37809,Cc=37810,Pc=37811,Ic=37812,Lc=37813,Nc=37814,Dc=37815,Uc=37816,Fc=37817,Oc=37818,kc=37819,Bc=37820,zc=37821,Vc=36492,Hc=36494,Gc=36495,Wc=36283,Xc=36284,xo=36285,qc=36286,Xa=2300,Hl=2301,Nl=2302,Mu=2303,bu=2400,Su=2401,wu=2402,Kp=3200,_o=0,jp=1,bi="",Xt="srgb",gi="srgb-linear",qa="linear",ut="srgb",Dl=7680,Qp=519,em=512,tm=513,nm=514,Ku=515,im=516,sm=517,ju=518,Qu=519,rm=35044,ed="300 es",ti=2e3,Hr=2001;Y0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Y0.Float16Array=Float16Array);jf={},Gr=null;cm={[Ul]:Ul,[Ol]:zr,[kl]:kl,[As]:Bl,[Fl]:Fl,[zr]:Ol,[zl]:zl,[Bl]:As},Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},an=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qf=1234567,Ga=Math.PI/180,Wr=180/Math.PI;sd={DEG2RAD:Ga,RAD2DEG:Wr,generateUUID:ia,clamp:et,euclideanModulo:nd,mapLinear:J0,inverseLerp:K0,lerp:Wa,damp:j0,pingpong:Q0,smoothstep:ex,smootherstep:tx,randInt:nx,randFloat:ix,randFloatSpread:sx,seededRandom:rx,degToRad:ax,radToDeg:ox,isPowerOfTwo:lx,ceilPowerOfTwo:cx,floorPowerOfTwo:vo,setQuaternionFromProperEuler:hx,normalize:um,denormalize:hm},qe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],g=r[a+1],f=r[a+2],v=r[a+3];if(d!==v||l!==u||c!==g||h!==f){let p=l*u+c*g+h*f+d*v;p<0&&(u=-u,g=-g,f=-f,v=-v,p=-p);let m=1-o;if(p<.9995){let b=Math.acos(p),R=Math.sin(b);m=Math.sin(m*b)/R,o=Math.sin(o*b)/R,l=l*m+u*o,c=c*m+g*o,h=h*m+f*o,d=d*m+v*o}else{l=l*m+u*o,c=c*m+g*o,h=h*m+f*o,d=d*m+v*o;let b=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=b,c*=b,h*=b,d*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],g=r[a+2],f=r[a+3];return e[t]=o*f+h*d+l*g-c*u,e[t+1]=l*f+h*u+c*d-o*g,e[t+2]=c*f+h*g+o*u-l*d,e[t+3]=h*f-o*d-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),g=l(s/2),f=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*g*f,this._y=c*g*d-u*h*f,this._z=c*h*f+u*g*d,this._w=c*h*d-u*g*f;break;case"YXZ":this._x=u*h*d+c*g*f,this._y=c*g*d-u*h*f,this._z=c*h*f-u*g*d,this._w=c*h*d+u*g*f;break;case"ZXY":this._x=u*h*d-c*g*f,this._y=c*g*d+u*h*f,this._z=c*h*f+u*g*d,this._w=c*h*d-u*g*f;break;case"ZYX":this._x=u*h*d-c*g*f,this._y=c*g*d+u*h*f,this._z=c*h*f-u*g*d,this._w=c*h*d+u*g*f;break;case"YZX":this._x=u*h*d+c*g*f,this._y=c*g*d+u*h*f,this._z=c*h*f-u*g*d,this._w=c*h*d-u*g*f;break;case"XZY":this._x=u*h*d-c*g*f,this._y=c*g*d-u*h*f,this._z=c*h*f+u*g*d,this._w=c*h*d+u*g*f;break;default:He("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>o&&i>d){let g=2*Math.sqrt(1+i-o-d);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-i-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+d-i-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Qh.copy(this).projectOnVector(e),this.sub(Qh)}reflect(e){return this.sub(Qh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qh=new N,ep=new wn,We=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],g=i[5],f=i[8],v=s[0],p=s[3],m=s[6],b=s[1],R=s[4],T=s[7],C=s[2],w=s[5],_=s[8];return r[0]=a*v+o*b+l*C,r[3]=a*p+o*R+l*w,r[6]=a*m+o*T+l*_,r[1]=c*v+h*b+d*C,r[4]=c*p+h*R+d*w,r[7]=c*m+h*T+d*_,r[2]=u*v+g*b+f*C,r[5]=u*p+g*R+f*w,r[8]=u*m+g*T+f*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,g=c*r-a*l,f=t*d+i*u+s*g;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/f;return e[0]=d*v,e[1]=(s*c-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=g*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eu.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eu.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},eu=new We,tp=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),np=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt=ux();Gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Er===void 0&&(Er=$a("canvas")),Er.width=e.width,Er.height=e.height;let s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Er}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$a("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ts(t[i]/255)*255):t[i]=ts(t[i]);return{data:t,width:e.width,height:e.height}}else return He("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dx=0,Xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=ia(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(tu(s[a].image)):r.push(tu(s[a]))}else r=tu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};fx=0,nu=new N,Tn=class n extends Bi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Fi,s=Fi,r=en,a=as,o=Mi,l=Rn,c=n.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=ia(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nu).x}get height(){return this.source.getSize(nu).y}get depth(){return this.source.getSize(nu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){He(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vr:e.x=e.x-Math.floor(e.x);break;case Fi:e.x=e.x<0?0:1;break;case Vl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vr:e.y=e.y-Math.floor(e.y);break;case Fi:e.y=e.y<0?0:1;break;case Vl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Hu;Tn.DEFAULT_ANISOTROPY=1;xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],g=l[5],f=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(f-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(f+p)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(c+1)/2,T=(g+1)/2,C=(m+1)/2,w=(h+u)/4,_=(d+v)/4,E=(f+p)/4;return R>T&&R>C?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=w/i,r=_/i):T>C?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=w/s,r=E/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=_/r,s=E/r),this.set(i,s,r,t),this}let b=Math.sqrt((p-f)*(p-f)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(p-f)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wl=class extends Bi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Wl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ya=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xl=class extends Tn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,d,u,g,f,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,d,u,g,f,v,p)}set(e,t,i,s,r,a,o,l,c,h,d,u,g,f,v,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=g,m[7]=f,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ar.setFromMatrixColumn(e,0).length(),r=1/Ar.setFromMatrixColumn(e,1).length(),a=1/Ar.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,g=a*d,f=o*h,v=o*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=g+f*c,t[5]=u-v*c,t[9]=-o*l,t[2]=v-u*c,t[6]=f+g*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,g=l*d,f=c*h,v=c*d;t[0]=u+v*o,t[4]=f*o-g,t[8]=a*c,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=g*o-f,t[6]=v+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,g=l*d,f=c*h,v=c*d;t[0]=u-v*o,t[4]=-a*d,t[8]=f+g*o,t[1]=g+f*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,g=a*d,f=o*h,v=o*d;t[0]=l*h,t[4]=f*c-g,t[8]=u*c+v,t[1]=l*d,t[5]=v*c+u,t[9]=g*c-f,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,g=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=v-u*d,t[8]=f*d+g,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*d+f,t[10]=u-v*d}else if(e.order==="XZY"){let u=a*l,g=a*c,f=o*l,v=o*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=u*d+v,t[5]=a*h,t[9]=g*d-f,t[2]=f*d-g,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(px,e,mx)}lookAt(e,t,i){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Ss.crossVectors(i,kn),Ss.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Ss.crossVectors(i,kn)),Ss.normalize(),ll.crossVectors(kn,Ss),s[0]=Ss.x,s[4]=ll.x,s[8]=kn.x,s[1]=Ss.y,s[5]=ll.y,s[9]=kn.y,s[2]=Ss.z,s[6]=ll.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],g=i[13],f=i[2],v=i[6],p=i[10],m=i[14],b=i[3],R=i[7],T=i[11],C=i[15],w=s[0],_=s[4],E=s[8],F=s[12],I=s[1],O=s[5],z=s[9],D=s[13],V=s[2],q=s[6],Q=s[10],X=s[14],ne=s[3],Y=s[7],ie=s[11],Te=s[15];return r[0]=a*w+o*I+l*V+c*ne,r[4]=a*_+o*O+l*q+c*Y,r[8]=a*E+o*z+l*Q+c*ie,r[12]=a*F+o*D+l*X+c*Te,r[1]=h*w+d*I+u*V+g*ne,r[5]=h*_+d*O+u*q+g*Y,r[9]=h*E+d*z+u*Q+g*ie,r[13]=h*F+d*D+u*X+g*Te,r[2]=f*w+v*I+p*V+m*ne,r[6]=f*_+v*O+p*q+m*Y,r[10]=f*E+v*z+p*Q+m*ie,r[14]=f*F+v*D+p*X+m*Te,r[3]=b*w+R*I+T*V+C*ne,r[7]=b*_+R*O+T*q+C*Y,r[11]=b*E+R*z+T*Q+C*ie,r[15]=b*F+R*D+T*X+C*Te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],g=e[14],f=e[3],v=e[7],p=e[11],m=e[15],b=l*g-c*u,R=o*g-c*d,T=o*u-l*d,C=a*g-c*h,w=a*u-l*h,_=a*d-o*h;return t*(v*b-p*R+m*T)-i*(f*b-p*C+m*w)+s*(f*R-v*C+m*_)-r*(f*T-v*w+p*_)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],g=e[11],f=e[12],v=e[13],p=e[14],m=e[15],b=t*o-i*a,R=t*l-s*a,T=t*c-r*a,C=i*l-s*o,w=i*c-r*o,_=s*c-r*l,E=h*v-d*f,F=h*p-u*f,I=h*m-g*f,O=d*p-u*v,z=d*m-g*v,D=u*m-g*p,V=b*D-R*z+T*O+C*I-w*F+_*E;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/V;return e[0]=(o*D-l*z+c*O)*q,e[1]=(s*z-i*D-r*O)*q,e[2]=(v*_-p*w+m*C)*q,e[3]=(u*w-d*_-g*C)*q,e[4]=(l*I-a*D-c*F)*q,e[5]=(t*D-s*I+r*F)*q,e[6]=(p*T-f*_-m*R)*q,e[7]=(h*_-u*T+g*R)*q,e[8]=(a*z-o*I+c*E)*q,e[9]=(i*I-t*z-r*E)*q,e[10]=(f*w-v*T+m*b)*q,e[11]=(d*T-h*w-g*b)*q,e[12]=(o*F-a*O-l*E)*q,e[13]=(t*O-i*F+s*E)*q,e[14]=(v*R-f*C-p*b)*q,e[15]=(h*C-d*R+u*b)*q,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,d=o+o,u=r*c,g=r*h,f=r*d,v=a*h,p=a*d,m=o*d,b=l*c,R=l*h,T=l*d,C=i.x,w=i.y,_=i.z;return s[0]=(1-(v+m))*C,s[1]=(g+T)*C,s[2]=(f-R)*C,s[3]=0,s[4]=(g-T)*w,s[5]=(1-(u+m))*w,s[6]=(p+b)*w,s[7]=0,s[8]=(f+R)*_,s[9]=(p-b)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ar.set(s[0],s[1],s[2]).length(),o=Ar.set(s[4],s[5],s[6]).length(),l=Ar.set(s[8],s[9],s[10]).length();r<0&&(a=-a),di.copy(this);let c=1/a,h=1/o,d=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,t.setFromRotationMatrix(di),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),g=(i+s)/(i-s),f,v;if(l)f=r/(a-r),v=a*r/(a-r);else if(o===ti)f=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hr)f=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ti,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),g=-(i+s)/(i-s),f,v;if(l)f=1/(a-r),v=a/(a-r);else if(o===ti)f=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hr)f=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ar=new N,di=new mt,px=new N(0,0,0),mx=new N(1,1,1),Ss=new N,ll=new N,kn=new N,ip=new mt,sp=new wn,ns=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:He("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ip.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ip,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sp.setFromEuler(this),this.setFromQuaternion(sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ns.DEFAULT_ORDER="XYZ";qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gx=0,rp=new N,Rr=new wn,Ji=new mt,cl=new N,Ba=new N,xx=new N,_x=new wn,ap=new N(1,0,0),op=new N(0,1,0),lp=new N(0,0,1),cp={type:"added"},vx={type:"removed"},Cr={type:"childadded",child:null},iu={type:"childremoved",child:null},su=!0,ru=!0,Vn=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gx++}),this.uuid=ia(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new ns,i=new wn,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new We}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=su,this.matrixWorldAutoUpdate=ru,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.multiply(Rr),this}rotateOnWorldAxis(e,t){return Rr.setFromAxisAngle(e,t),this.quaternion.premultiply(Rr),this}rotateX(e){return this.rotateOnAxis(ap,e)}rotateY(e){return this.rotateOnAxis(op,e)}rotateZ(e){return this.rotateOnAxis(lp,e)}translateOnAxis(e,t){return rp.copy(e).applyQuaternion(this.quaternion),this.position.add(rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ap,e)}translateY(e){return this.translateOnAxis(op,e)}translateZ(e){return this.translateOnAxis(lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cl.copy(e):cl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ba.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Ba,cl,this.up):Ji.lookAt(cl,Ba,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Rr.setFromRotationMatrix(Ji),this.quaternion.premultiply(Rr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cp),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vx),iu.child=e,this.dispatchEvent(iu),iu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cp),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,e,xx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ba,_x,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),g=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),g.length>0&&(i.animations=g),f.length>0&&(i.nodes=f)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),su}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),su=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ru}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ru=e}};Vn.DEFAULT_UP=new N(0,1,0);ln=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},yx={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),g=.02,f=.005;c.inputState.pinching&&u>g+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ln;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},dm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ks={h:0,s:0,l:0};Ye=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=nd(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=au(a,r,e+1/3),this.g=au(a,r,e),this.b=au(a,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t=Xt){function i(r){r!==void 0&&parseFloat(r)<1&&He("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:He("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);He("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Xt){let i=dm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):He("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Xt){return rt.workingToColorSpace(on.copy(this),e),Math.round(et(on.r*255,0,255))*65536+Math.round(et(on.g*255,0,255))*256+Math.round(et(on.b*255,0,255))}getHexString(e=Xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(on.copy(this),t);let i=on.r,s=on.g,r=on.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Xt){rt.workingToColorSpace(on.copy(this),e);let t=on.r,i=on.g,s=on.b;return e!==Xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(fi),this.setHSL(fi.h+e,fi.s+t,fi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(fi),e.getHSL(Ks),fi.s===0&&(fi.h=Ks.h),Ks.s===0&&(Ks.h=fi.h);let i=Wa(fi.h,Ks.h,t),s=Wa(fi.s,Ks.s,t),r=Wa(fi.l,Ks.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ye;Ye.NAMES=dm;Yr=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},pi=new N,Ki=new N,ou=new N,ji=new N,Pr=new N,Ir=new N,hp=new N,lu=new N,cu=new N,hu=new N,uu=new xt,du=new xt,fu=new xt,Za=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),pi.subVectors(e,t),s.cross(pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){pi.subVectors(s,t),Ki.subVectors(i,t),ou.subVectors(e,t);let a=pi.dot(pi),o=pi.dot(Ki),l=pi.dot(ou),c=Ki.dot(Ki),h=Ki.dot(ou),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,g=(c*l-o*h)*u,f=(a*h-o*l)*u;return r.set(1-g-f,f,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return uu.setScalar(0),du.setScalar(0),fu.setScalar(0),uu.fromBufferAttribute(e,t),du.fromBufferAttribute(e,i),fu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uu,r.x),a.addScaledVector(du,r.y),a.addScaledVector(fu,r.z),a}static isFrontFacing(e,t,i,s){return pi.subVectors(i,t),Ki.subVectors(e,t),pi.cross(Ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),pi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Pr.subVectors(s,i),Ir.subVectors(r,i),lu.subVectors(e,i);let l=Pr.dot(lu),c=Ir.dot(lu);if(l<=0&&c<=0)return t.copy(i);cu.subVectors(e,s);let h=Pr.dot(cu),d=Ir.dot(cu);if(h>=0&&d<=h)return t.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Pr,a);hu.subVectors(e,r);let g=Pr.dot(hu),f=Ir.dot(hu);if(f>=0&&g<=f)return t.copy(r);let v=g*c-l*f;if(v<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(Ir,o);let p=h*f-g*d;if(p<=0&&d-h>=0&&g-f>=0)return hp.subVectors(r,s),o=(d-h)/(d-h+(g-f)),t.copy(s).addScaledVector(hp,o);let m=1/(p+v+u);return a=v*m,o=u*m,t.copy(i).addScaledVector(Pr,a).addScaledVector(Ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(r,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(za),ul.subVectors(this.max,za),Lr.subVectors(e.a,za),Nr.subVectors(e.b,za),Dr.subVectors(e.c,za),!pu(Mx,Lr,Nr,Dr,ul)))return!1;ws.subVectors(Nr,Lr),Ts.subVectors(Dr,Nr),js.subVectors(Lr,Dr);let t=[0,-ws.z,ws.y,0,-Ts.z,Ts.y,0,-js.z,js.y,ws.z,0,-ws.x,Ts.z,0,-Ts.x,js.z,0,-js.x,-ws.y,ws.x,0,-Ts.y,Ts.x,0,-js.y,js.x,0];return pu(t,Lr,Nr,Dr,ul)?(dl.crossVectors(ws,Ts),t=[dl.x,dl.y,dl.z],pu(t,Lr,Nr,Dr,ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qi=[new N,new N,new N,new N,new N,new N,new N,new N],mi=new N,hl=new yn,Lr=new N,Nr=new N,Dr=new N,ws=new N,Ts=new N,js=new N,za=new N,ul=new N,dl=new N,Qs=new N,Mx=[1,0,0,0,1,0,0,0,1];Vt=new N,fl=new qe,bx=0,_n=class extends Bi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rm,this.updateRanges=[],this.gpuType=Cn,this.version=0,this._normalizationScale=e!==void 0?id(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):um(e,this.array)}},Ja=class extends _n{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Ka=class extends _n{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ht=class extends _n{constructor(e,t,i){super(new Float32Array(e),t,i)}},Sx=new yn,Va=new N,mu=new N,Zr=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Sx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);let t=Va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Va,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(mu)),this.expandByPoint(Va.copy(e.center).sub(mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wx=0,ei=new mt,gu=new Vn,Ur=new N,Bn=new yn,Ha=new yn,Di=new N,pl=new N,ml=new N,En=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=ia(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($0(e)?Ka:Ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new We().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ei.makeRotationFromQuaternion(e),this.applyMatrix4(ei),this}rotateX(e){return ei.makeRotationX(e),this.applyMatrix4(ei),this}rotateY(e){return ei.makeRotationY(e),this.applyMatrix4(ei),this}rotateZ(e){return ei.makeRotationZ(e),this.applyMatrix4(ei),this}translate(e,t,i){return ei.makeTranslation(e,t,i),this.applyMatrix4(ei),this}scale(e,t,i){return ei.makeScale(e,t,i),this.applyMatrix4(ei),this}lookAt(e){return gu.lookAt(e),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&He("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(pl.addVectors(this.boundingBox.min,Bn.min),ml.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(pl),this.boundingBox.expandByPoint(ml)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ha.setFromBufferAttribute(o),this.morphTargetsRelative?(pl.addVectors(Bn.min,Ha.min),ml.addVectors(Bn.max,Ha.max),Bn.expandByPoint(pl),Bn.expandByPoint(ml)):(Bn.expandByPoint(Ha.min),Bn.expandByPoint(Ha.max))}Bn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Di.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Di));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Di.fromBufferAttribute(o,c),l&&(Ur.fromBufferAttribute(e,c),Di.add(Ur)),s=Math.max(s,i.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new _n(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let F=0;F<i.count;F++)o[F]=new N,l[F]=new N;let h=new N,d=new N,u=new N,g=new qe,f=new qe,v=new qe,p=new N,m=new N;function b(F,I,O){c[F]=c[I]=c[O]=1,h.fromBufferAttribute(i,F),d.fromBufferAttribute(i,I),u.fromBufferAttribute(i,O),g.fromBufferAttribute(r,F),f.fromBufferAttribute(r,I),v.fromBufferAttribute(r,O),d.sub(h),u.sub(h),f.sub(g),v.sub(g);let z=1/(f.x*v.y-v.x*f.y);isFinite(z)&&(p.copy(d).multiplyScalar(v.y).addScaledVector(u,-f.y).multiplyScalar(z),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-v.x).multiplyScalar(z),o[F].add(p),o[I].add(p),o[O].add(p),l[F].add(m),l[I].add(m),l[O].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let F=0,I=R.length;F<I;++F){let O=R[F],z=O.start,D=O.count;for(let V=z,q=Math.min(e.count,z+D);V<q;V+=3)b(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let T=new N,C=new N,w=new N,_=new N;function E(F){w.fromBufferAttribute(s,F),_.copy(w);let I=o[F];T.copy(I),T.sub(w.multiplyScalar(w.dot(I))).normalize(),T.lengthSq()===0&&(Math.abs(_.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(_,T).normalize()),C.crossVectors(_,I);let z=C.dot(l[F])<0?-1:1;a.setXYZW(F,T.x,T.y,T.z,z)}for(let F=0,I=i.count;F<I;++F)c[F]&&E(F);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new _n(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,g=i.count;u<g;u++)i.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(e)for(let u=0,g=e.count;u<g;u+=3){let f=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Di.fromBufferAttribute(e,t),Di.normalize(),e.setXYZ(t,Di.x,Di.y,Di.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),g=0,f=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*h;for(let m=0;m<h;m++)u[f++]=c[g++]}return new _n(u,h,d)}if(this.index===null)return He("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],g=e(u,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let g=c[d];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,g=d.length;u<g;u++)h.push(d[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xu=new N,Tx=new N,Ex=new We,zn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=xu.subVectors(i,t).cross(Tx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Ex.getNormalMatrix(e),s=this.coplanarPoint(xu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ax=0,zi=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=ia(),this.name="",this.type="Material",this.blending=ta,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nu,this.blendDst=Du,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Dl,this.stencilZFail=Dl,this.stencilZPass=Dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){He(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){He(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new zn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},es=new N,_u=new N,gl=new N,xl=new N,ja=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(es.copy(this.origin).addScaledVector(this.direction,t),es.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_u.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),xl.copy(this.origin).sub(_u);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=xl.dot(this.direction),l=-xl.dot(gl),c=xl.lengthSq(),h=Math.abs(1-a*a),d,u,g,f;if(h>0)if(d=a*l-o,u=a*o-l,f=r*h,d>=0)if(u>=-f)if(u<=f){let v=1/h;d*=v,u*=v,g=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;else u<=-f?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+u*(u+2*l)+c):u<=f?(d=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),g=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(_u).addScaledVector(gl,u),g}intersectSphere(e,t){if(e.radius<0)return null;es.subVectors(e.center,this.origin);let i=es.dot(this.direction),s=es.dot(es)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,es)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,g=e.z-a.z,f=t.x-a.x,v=t.y-a.y,p=t.z-a.z,m=i.x-a.x,b=i.y-a.y,R=i.z-a.z,T=Math.abs(l),C=Math.abs(c),w=Math.abs(h),_,E,F,I,O,z,D,V,q,Q,X,ne;if(T>=C&&T>=w?(F=l,z=d,q=f,ne=m,l>=0?(_=c,E=h,I=u,O=g,D=v,V=p,Q=b,X=R):(_=h,E=c,I=g,O=u,D=p,V=v,Q=R,X=b)):C>=w?(F=c,z=u,q=v,ne=b,c>=0?(_=h,E=l,I=g,O=d,D=p,V=f,Q=R,X=m):(_=l,E=h,I=d,O=g,D=f,V=p,Q=m,X=R)):(F=h,z=g,q=p,ne=R,h>=0?(_=l,E=c,I=d,O=u,D=f,V=v,Q=m,X=b):(_=c,E=l,I=u,O=d,D=v,V=f,Q=b,X=m)),F===0)return null;let Y=_/F,ie=E/F,Te=1/F,Ee=I-Y*z,Qe=O-ie*z,j=D-Y*q,be=V-ie*q,Ce=Q-Y*ne,Oe=X-ie*ne,Se=Ce*be-Oe*j,$e=Ee*Oe-Qe*Ce,Bt=j*Qe-be*Ee;if(s){if(Se<0||$e<0||Bt<0)return null}else if((Se<0||$e<0||Bt<0)&&(Se>0||$e>0||Bt>0))return null;let Be=Se+$e+Bt;if(Be===0)return null;let pt=Te*(Se*z+$e*q+Bt*ne);return(Be>0?pt<0:pt>0)?null:this.at(pt/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ql=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},up=new mt,er=new ja,_l=new Zr,dp=new N,vl=new N,yl=new N,Ml=new N,fp=new N,pp=new N,mp=new N,bl=new qe,Sl=new qe,wl=new qe,vu=new xt,Tl=new xt,gp=new N,El=new N,Ot=class extends Vn{constructor(e=new En,t=new ql){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Tl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(vu.fromBufferAttribute(a[c],t),o?Tl.addScaledVector(vu,d):Tl.addScaledVector(vu.sub(i),d))}i.add(Tl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),er.copy(e.ray).recast(e.near),!(_l.containsPoint(er.origin)===!1&&(er.intersectSphere(_l,dp)===null||er.origin.distanceToSquared(dp)>(e.far-e.near)**2))&&(up.copy(r).invert(),er.copy(e.ray).applyMatrix4(up),!(i.boundingBox!==null&&er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,er)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let p=u[f],m=a[p.materialIndex],b=Math.max(p.start,g.start),R=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let T=b,C=R;T<C;T+=3){let w=o.getX(T),_=o.getX(T+1),E=o.getX(T+2);s=Al(this,m,e,i,c,h,d,w,_,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let p=f,m=v;p<m;p+=3){let b=o.getX(p),R=o.getX(p+1),T=o.getX(p+2);s=Al(this,a,e,i,c,h,d,b,R,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=u.length;f<v;f++){let p=u[f],m=a[p.materialIndex],b=Math.max(p.start,g.start),R=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let T=b,C=R;T<C;T+=3){let w=T,_=T+1,E=T+2;s=Al(this,m,e,i,c,h,d,w,_,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let p=f,m=v;p<m;p+=3){let b=p,R=p+1,T=p+2;s=Al(this,a,e,i,c,h,d,b,R,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};Jr=class extends Tn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Pt,h=Pt,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tr=new Zr,Cx=new qe(.5,.5),Rl=new N,Rs=class{constructor(e=new zn,t=new zn,i=new zn,s=new zn,r=new zn,a=new zn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ti,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],g=r[7],f=r[8],v=r[9],p=r[10],m=r[11],b=r[12],R=r[13],T=r[14],C=r[15];if(s[0].setComponents(c-a,g-h,m-f,C-b).normalize(),s[1].setComponents(c+a,g+h,m+f,C+b).normalize(),s[2].setComponents(c+o,g+d,m+v,C+R).normalize(),s[3].setComponents(c-o,g-d,m-v,C-R).normalize(),i)s[4].setComponents(l,u,p,T).normalize(),s[5].setComponents(c-l,g-u,m-p,C-T).normalize();else if(s[4].setComponents(c-l,g-u,m-p,C-T).normalize(),t===ti)s[5].setComponents(c+l,g+u,m+p,C+T).normalize();else if(t===Hr)s[5].setComponents(l,u,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(tr)}intersectsSprite(e){tr.center.set(0,0,0);let t=Cx.distanceTo(e.center);return tr.radius=.7071067811865476+t,tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(tr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Rl.x=s.normal.x>0?e.max.x:e.min.x,Rl.y=s.normal.y>0?e.max.y:e.min.y,Rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xp=new mt,$l=class n{constructor(){this.coordinateSystem=ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rs),i[s].setFromProjectionMatrix(xp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},Qa=class extends Tn{constructor(e=[],t=rs,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xi=class extends Tn{constructor(e,t,i=vi,s,r,a,o=Pt,l=Pt,c,h=ki,d=1){if(h!==ki&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eo=class extends xi{constructor(e,t=vi,i=rs,s,r,a=Pt,o=Pt,l,c=ki){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},to=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Kr=class n extends En{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,g=0;f("z","y","x",-1,-1,i,t,e,a,r,0),f("z","y","x",1,-1,i,t,-e,a,r,1),f("x","z","y",1,1,e,i,t,s,a,2),f("x","z","y",1,-1,e,i,-t,s,a,3),f("x","y","z",1,-1,e,t,i,s,r,4),f("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function f(v,p,m,b,R,T,C,w,_,E,F){let I=T/_,O=C/E,z=T/2,D=C/2,V=w/2,q=_+1,Q=E+1,X=0,ne=0,Y=new N;for(let ie=0;ie<Q;ie++){let Te=ie*O-D;for(let Ee=0;Ee<q;Ee++){let Qe=Ee*I-z;Y[v]=Qe*b,Y[p]=Te*R,Y[m]=V,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[p]=0,Y[m]=w>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(Ee/_),d.push(1-ie/E),X+=1}}for(let ie=0;ie<E;ie++)for(let Te=0;Te<_;Te++){let Ee=u+Te+q*ie,Qe=u+Te+q*(ie+1),j=u+(Te+1)+q*(ie+1),be=u+(Te+1)+q*ie;l.push(Ee,Qe,be),l.push(Qe,j,be),ne+=6}o.addGroup(g,ne,F),g+=ne,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},no=class n extends En{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],g=[],f=0,v=[],p=i/2,m=0;b(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(g,2));function b(){let T=new N,C=new N,w=0,_=(t-e)/i;for(let E=0;E<=r;E++){let F=[],I=E/r,O=I*(t-e)+e;for(let z=0;z<=s;z++){let D=z/s,V=D*l+o,q=Math.sin(V),Q=Math.cos(V);C.x=O*q,C.y=-I*i+p,C.z=O*Q,d.push(C.x,C.y,C.z),T.set(q,_,Q).normalize(),u.push(T.x,T.y,T.z),g.push(D,1-I),F.push(f++)}v.push(F)}for(let E=0;E<s;E++)for(let F=0;F<r;F++){let I=v[F][E],O=v[F+1][E],z=v[F+1][E+1],D=v[F][E+1];(e>0||F!==0)&&(h.push(I,O,D),w+=3),(t>0||F!==r-1)&&(h.push(O,z,D),w+=3)}c.addGroup(m,w,0),m+=w}function R(T){let C=f,w=new qe,_=new N,E=0,F=T===!0?e:t,I=T===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,p*I,0),u.push(0,I,0),g.push(.5,.5),f++;let O=f;for(let z=0;z<=s;z++){let V=z/s*l+o,q=Math.cos(V),Q=Math.sin(V);_.x=F*Q,_.y=p*I,_.z=F*q,d.push(_.x,_.y,_.z),u.push(0,I,0),w.x=q*.5+.5,w.y=Q*.5*I+.5,g.push(w.x,w.y),f++}for(let z=0;z<s;z++){let D=C+z,V=O+z;T===!0?h.push(V,V+1,D):h.push(V+1,V,D),E+=3}c.addGroup(m,E,T===!0?1:2),m+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},is=class n extends En{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=t/l,g=[],f=[],v=[],p=[];for(let m=0;m<h;m++){let b=m*u-a;for(let R=0;R<c;R++){let T=R*d-r;f.push(T,-b,0),v.push(0,0,1),p.push(R/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let b=0;b<o;b++){let R=b+c*m,T=b+c*(m+1),C=b+1+c*(m+1),w=b+1+c*m;g.push(R,T,w),g.push(T,C,w)}this.setIndex(g),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},io=class extends zi{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Ye(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};$c={clone:or,merge:hn},Ix=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ix,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Px(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new We().fromArray(s.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yl=class extends cn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jr=class extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},so=class extends zi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_o,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Zl=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Su:r=e,o=2*t-i;break;case wu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Su:a=e,l=2*i-t;break;case wu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,g=this._weightNext,f=(i-t)/(s-t),v=f*f,p=v*f,m=-u*p+2*u*v-u*f,b=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*f+1,R=(-1-g)*p+(1.5+g)*v+.5*f,T=g*p-g*v;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+b*a[c+C]+R*a[l+C]+T*a[d+C];return r}},jl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(i-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Ql=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ec=class extends Cs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(i-t)/(s-t),v=1-f;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*f;return r}let u=o*2,g=e-1;for(let f=0;f!==o;++f){let v=a[c+f],p=a[l+f],m=g*u+f*2,b=d[m],R=d[m+1],T=e*u+f*2,C=h[T],w=h[T+1],_=Dx(i,t,b,C,s);r[f]=fm(_,v,R,w,p)}return r}};Hn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Fr(t,this.TimeBufferType),this.values=Fr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Fr(e.times,Array),values:Fr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Cl(e.settings)&&(i.settings={inTangents:Fr(e.settings.inTangents,Array),outTangents:Fr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ec(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Xa:t=this.InterpolantFactoryMethodDiscrete;break;case Hl:t=this.InterpolantFactoryMethodLinear;break;case Nl:t=this.InterpolantFactoryMethodSmooth;break;case Mu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return He("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xa;case this.InterpolantFactoryMethodLinear:return Hl;case this.InterpolantFactoryMethodSmooth:return Nl;case this.InterpolantFactoryMethodBezier:return Mu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Cl(this.settings)&&(vp(this.settings.inTangents,e),vp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Cl(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ke("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Z0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Nl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,g=d+i;for(let f=0;f!==i;++f){let v=t[d+f];if(v!==t[u+f]||v!==t[g+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let g=0;g!==i;++g)t[u+g]=t[d+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Cl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Hl;Ps=class extends Hn{constructor(e,t,i){super(e,t,i)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Xa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;tc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};tc.prototype.ValueTypeName="color";nc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};nc.prototype.ValueTypeName="number";ic=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)wn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ro=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}};ro.prototype.ValueTypeName="quaternion";ro.prototype.InterpolantFactoryMethodSmooth=void 0;Is=class extends Hn{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=Xa;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;sc=class extends Hn{constructor(e,t,i,s){super(e,t,i,s)}};sc.prototype.ValueTypeName="vector";rc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let g=c[d],f=c[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},pm=new rc,ac=class{constructor(e){this.manager=e!==void 0?e:pm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ac.DEFAULT_MATERIAL_NAME="__DEFAULT";oc=class extends Vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yu=new mt,Mp=new N,bp=new N,lc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Mp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Mp),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){yu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(yu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Pl=new N,Il=new wn,Ui=new N,ao=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Il,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Pl,Il,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Il,Ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Es=new N,Sp=new qe,wp=new qe,xn=class extends ao{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Es.x,Es.y).multiplyScalar(-e/Es.z),Es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Es.x,Es.y).multiplyScalar(-e/Es.z)}getViewSize(e,t){return this.getViewBounds(e,Sp,wp),t.subVectors(wp,Sp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ga*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ss=class extends ao{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tu=class extends lc{constructor(){super(new ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends oc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new Tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Or=-90,kr=1,Qr=class extends Vn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xn(Or,kr,e,t);s.layers=this.layers,this.add(s);let r=new xn(Or,kr,e,t);r.layers=this.layers,this.add(r);let a=new xn(Or,kr,e,t);a.layers=this.layers,this.add(a);let o=new xn(Or,kr,e,t);o.layers=this.layers,this.add(o);let l=new xn(Or,kr,e,t);l.layers=this.layers,this.add(l);let c=new xn(Or,kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,g),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},cc=class extends xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ad="\\[\\]\\.:\\/",Ux=new RegExp("["+ad+"]","g"),od="[^"+ad+"]",Fx="[^"+ad.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",od),kx=/(WCOD+)?/.source.replace("WCOD",Fx),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",od),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",od),Vx=new RegExp("^"+Ox+kx+Bx+zx+"$"),Hx=["material","materials","bones","map"],Ll=["__proto__","constructor","prototype"],Eu=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(e){let t=Vx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){He("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ll.includes(i)||Ll.includes(t.objectIndex)||Ll.includes(s)||Ll.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=Eu;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];a1=new Float32Array(1),Tp=new mt,oo=class{constructor(e,t,i=0,s=1/0){this.ray=new ja(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tp),this}intersectObject(e,t=!0,i=[]){return Au(e,this,i,t),i.sort(Ep),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Au(e[s],this,i,t);return i.sort(Ep),i}};Ru=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?He("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Fm(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Xx(n){let e=new WeakMap;function t(l,c){let h=l.array,d=l.usage,u=h.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,l),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let f=1;f<u.length;f++){let v=u[g],p=u[f];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++g,u[g]=p)}u.length=g+1;for(let f=0,v=u.length;f<v;f++){let p=u[f];n.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Kc(n,e,t){return new bo(n,{minFilter:as,generateMipmaps:e,type:yi,colorSpace:gi,depthBuffer:t})}function ra(n,e,t){return new cn({name:n,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:Mn,blending:sr,depthTest:!1,depthWrite:!1})}function mm(n){return ra(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gm(n){return ra(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ay(){return ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Cy(n,e,t,i,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,f=null;function v(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let _=w.mapping;(_===rs||_===Ls||_===co||_===ho)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(C):w=e.get(w)}return w}function p(C){let w=C.background,_=g.get(C);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},g.set(C,_));let E=C.backgroundBlurriness;if(_.texture!==w||_.version!==w.pmremVersion||_.blurriness!==E){let F=w.image;if(!(F&&(w.isCubeTexture===!0?F.length===6&&F.includes(void 0)===!1:F.height>0)))return null;f===null&&(f=new dd(n)),_.renderTarget=f.fromTexture(w,E,_.renderTarget),_.texture!==w&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),w.addEventListener("dispose",_.onTextureDispose),_.texture=w),_.version=w.pmremVersion,_.blurriness=E}return _.renderTarget.texture}function m(C){let w=!1,_=v(C);_===null?R(a,o):_&&_.isColor&&(R(_,1),w=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(C,w){let _=v(w);_&&_.isCubeTexture?(c===void 0&&(c=new Ot(new Kr(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:or(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Om),c.material.toneMapped=rt.getTransfer(_.colorSpace)!==ut,(h!==_||d!==_.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Ot(new is(2,2),new cn({name:"BackgroundMaterial",uniforms:or(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=rt.getTransfer(_.colorSpace)!==ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,u=n.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function R(C,w){C.getRGB(Yc,rd(n)),t.buffers.color.setClear(Yc.r,Yc.g,Yc.b,w,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return a},setClearColor:function(C,w=1){a.set(C),o=w,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,R(a,o)},render:m,addToRenderList:b,dispose:T}}function Py(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(O,z,D,V,q){let Q=!1,X=d(O,V,D,z);r!==X&&(r=X,c(r.object)),Q=g(O,V,D,q),Q&&f(O,V,D,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,T(O,z,D,V),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(O){return n.bindVertexArray(O)}function h(O){return n.deleteVertexArray(O)}function d(O,z,D,V){let q=V.wireframe===!0,Q=i[z.id];Q===void 0&&(Q={},i[z.id]=Q);let X=O.isInstancedMesh===!0?O.id:0,ne=Q[X];ne===void 0&&(ne={},Q[X]=ne);let Y=ne[D.id];Y===void 0&&(Y={},ne[D.id]=Y);let ie=Y[q];return ie===void 0&&(ie=u(l()),Y[q]=ie),ie}function u(O){let z=[],D=[],V=[];for(let q=0;q<t;q++)z[q]=0,D[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:D,attributeDivisors:V,object:O,attributes:{},index:null}}function g(O,z,D,V){let q=r.attributes,Q=z.attributes,X=0,ne=D.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let Te=q[Y],Ee=Q[Y];if(Ee===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(Ee=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(Ee=O.instanceColor)),Te===void 0||Te.attribute!==Ee||Ee&&Te.data!==Ee.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function f(O,z,D,V){let q={},Q=z.attributes,X=0,ne=D.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let Te=Q[Y];Te===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(Te=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(Te=O.instanceColor));let Ee={};Ee.attribute=Te,Te&&Te.data&&(Ee.data=Te.data),q[Y]=Ee,X++}r.attributes=q,r.attributesNum=X,r.index=V}function v(){let O=r.newAttributes;for(let z=0,D=O.length;z<D;z++)O[z]=0}function p(O){m(O,0)}function m(O,z){let D=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;D[O]=1,V[O]===0&&(n.enableVertexAttribArray(O),V[O]=1),q[O]!==z&&(n.vertexAttribDivisor(O,z),q[O]=z)}function b(){let O=r.newAttributes,z=r.enabledAttributes;for(let D=0,V=z.length;D<V;D++)z[D]!==O[D]&&(n.disableVertexAttribArray(D),z[D]=0)}function R(O,z,D,V,q,Q,X){X===!0?n.vertexAttribIPointer(O,z,D,q,Q):n.vertexAttribPointer(O,z,D,V,q,Q)}function T(O,z,D,V){v();let q=V.attributes,Q=D.getAttributes(),X=z.defaultAttributeValues;for(let ne in Q){let Y=Q[ne];if(Y.location>=0){let ie=q[ne];if(ie===void 0&&(ne==="instanceMatrix"&&O.instanceMatrix&&(ie=O.instanceMatrix),ne==="instanceColor"&&O.instanceColor&&(ie=O.instanceColor)),ie!==void 0){let Te=ie.normalized,Ee=ie.itemSize,Qe=e.get(ie);if(Qe===void 0)continue;let j=Qe.buffer,be=Qe.type,Ce=Qe.bytesPerElement,Oe=be===n.INT||be===n.UNSIGNED_INT||ie.gpuType===uc;if(ie.isInterleavedBufferAttribute){let Se=ie.data,$e=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Bt=ie.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Be=0;Be<Y.locationSize;Be++)m(Y.location+Be,Se.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Be=0;Be<Y.locationSize;Be++)p(Y.location+Be);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Be=0;Be<Y.locationSize;Be++)R(Y.location+Be,Ee/Y.locationSize,be,Te,$e*Ce,(Bt+Ee/Y.locationSize*Be)*Ce,Oe)}else{if(ie.isInstancedBufferAttribute){for(let Se=0;Se<Y.locationSize;Se++)m(Y.location+Se,ie.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Se=0;Se<Y.locationSize;Se++)p(Y.location+Se);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Se=0;Se<Y.locationSize;Se++)R(Y.location+Se,Ee/Y.locationSize,be,Te,Ee*Ce,Ee/Y.locationSize*Se*Ce,Oe)}}else if(X!==void 0){let Te=X[ne];if(Te!==void 0)switch(Te.length){case 2:n.vertexAttrib2fv(Y.location,Te);break;case 3:n.vertexAttrib3fv(Y.location,Te);break;case 4:n.vertexAttrib4fv(Y.location,Te);break;default:n.vertexAttrib1fv(Y.location,Te)}}}}b()}function C(){F();for(let O in i){let z=i[O];for(let D in z){let V=z[D];for(let q in V){let Q=V[q];for(let X in Q)h(Q[X].object),delete Q[X];delete V[q]}}delete i[O]}}function w(O){if(i[O.id]===void 0)return;let z=i[O.id];for(let D in z){let V=z[D];for(let q in V){let Q=V[q];for(let X in Q)h(Q[X].object),delete Q[X];delete V[q]}}delete i[O.id]}function _(O){for(let z in i){let D=i[z];for(let V in D){let q=D[V];if(q[O.id]===void 0)continue;let Q=q[O.id];for(let X in Q)h(Q[X].object),delete Q[X];delete q[O.id]}}}function E(O){for(let z in i){let D=i[z],V=O.isInstancedMesh===!0?O.id:0,q=D[V];if(q!==void 0){for(let Q in q){let X=q[Q];for(let ne in X)h(X[ne].object),delete X[ne];delete q[Q]}delete D[V],Object.keys(D).length===0&&delete i[z]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:E,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:b}}function Iy(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ly(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Mi&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let E=_===yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Rn&&_!==Cn&&!E&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(He("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&He("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&He("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:T,maxSamples:C,samples:w}}function Ny(n){let e=this,t=null,i=0,s=!1,r=!1,a=new zn,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||i!==0||s;return s=u,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,g){let f=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,m=n.get(d);if(!s||f===null||f.length===0||r&&!p)r?h(null):c();else{let b=r?0:i,R=b*4,T=m.clippingState||null;l.value=T,T=h(f,u,R,g);for(let C=0;C!==R;++C)T[C]=t[C];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,g,f){let v=d!==null?d.length:0,p=null;if(v!==0){if(p=l.value,f!==!0||p===null){let m=g+v*4,b=u.matrixWorldInverse;o.getNormalMatrix(b),(p===null||p.length<m)&&(p=new Float32Array(m));for(let R=0,T=g;R!==v;++R,T+=4)a.copy(d[R]).applyMatrix4(b,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function By(){return ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${km}u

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
	`)}function zy(){return ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bm}},`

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
	`)}function Vy(){return ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Uy}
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
	`)}function Hy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===co||g===ho)if(e.has(u)){let f=e.get(u).texture;return o(f,u.mapping)}else{let f=u.image;if(f&&f.height>0){let v=new bo(f.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",c),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,f=g===co||g===ho,v=g===rs||g===Ls;if(f||v){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new jc(n)),p=f?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let b=u.image;return f&&b&&b.height>0||v&&b&&l(b)?(i===null&&(i=new jc(n)),p=f?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,g){return g===co?u.mapping=rs:g===ho&&(u.mapping=Ls),u}function l(u){let g=0,f=6;for(let v=0;v<f;v++)u[v]!==void 0&&g++;return g===f}function c(u){let g=u.target;g.removeEventListener("dispose",c);let f=e.get(g);f!==void 0&&(e.delete(g),f.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let f=t.get(g);f!==void 0&&(t.delete(g),f.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Gy(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Oi("WebGLRenderer: "+i+" extension not supported."),s}}}function Wy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(f=>delete s[f]);function o(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",o),delete s[f.id],a.unregister(f);let v=r.get(f);v&&(e.remove(v),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function c(f,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(f){let v=f.attributes;for(let p in v)e.update(v[p],n.ARRAY_BUFFER)}function d(f){let v=f.index,p=f.attributes.position,m=0;if(p===void 0)return;let b=v!==null?v.count:p.count-1,R=p.count>=65535?Ka:Ja,T=new R(Math.ceil(b/3)*6,1),C=T.array;if(v!==null){let _=v.array;m=v.version;for(let E=0,F=0;E<b;E+=3){let I=_[E+0],O=_[E+1],z=_[E+2];C[F++]=I,C[F++]=O,C[F++]=O,C[F++]=z,C[F++]=z,C[F++]=I}}else{m=p.version;for(let _=0,E=0;_<b;_+=3){let F=_+0,I=_+1,O=_+2;C[E++]=F,C[E++]=I,C[E++]=I,C[E++]=O,C[E++]=O,C[E++]=F}}T.version=m;let w=r.get(f);w&&e.remove(w),r.set(f,T)}function u(f){let v=r.get(f);if(v){let p=f.index;p!==null&&v.version<p.version&&d(f)}else d(f);return r.get(f)}function g(){for(let f in s){let v=s[f].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Xy(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,g){g!==0&&(n.drawElementsInstanced(i,u,r,d*a,g),t.update(u,i,g))}function h(d,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let v=0;for(let p=0;p<g;p++)v+=u[p];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $y(n,e,t){let i=new WeakMap,s=new xt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let F=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",F)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],R=0;g===!0&&(R=1),f===!0&&(R=2),v===!0&&(R=3);let T=o.attributes.position.count*R,C=1;T>e.maxTextureSize&&(C=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let w=new Float32Array(T*C*4*d),_=new Ya(w,T,C,d);_.type=Cn,_.needsUpdate=!0;let E=R*4;for(let I=0;I<d;I++){let O=p[I],z=m[I],D=b[I],V=T*C*4*I;for(let q=0;q<O.count;q++){let Q=q*E;g===!0&&(s.fromBufferAttribute(O,q),w[V+Q+0]=s.x,w[V+Q+1]=s.y,w[V+Q+2]=s.z,w[V+Q+3]=0),f===!0&&(s.fromBufferAttribute(z,q),w[V+Q+4]=s.x,w[V+Q+5]=s.y,w[V+Q+6]=s.z,w[V+Q+7]=0),v===!0&&(s.fromBufferAttribute(D,q),w[V+Q+8]=s.x,w[V+Q+9]=s.y,w[V+Q+10]=s.z,w[V+Q+11]=D.itemSize===4?s.w:1)}}u={count:d,texture:_,size:new qe(T,C)},i.set(o,u),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];let f=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Yy(n,e,t,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}function Jy(n,e,t,i,s,r){let a=new vn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new En;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let d=new Yl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ot(h,d),g=new ss(-1,1,1,-1,0,1),f=null,v=null,p=!1,m,b=null,R=[],T=!1,C=performance.now();this.setSize=function(w,_){a.setSize(w,_),o!==null&&o.setSize(w,_),l!==null&&l.setSize(w,_);for(let E=0;E<R.length;E++){let F=R[E];F.setSize&&F.setSize(w,_)}},this.setEffects=function(w){R=w,T=R.length>0&&R[0].isRenderPass===!0;let _=a.width,E=a.height;R.length>0&&o===null&&(o=new vn(_,E,{type:yi,depthBuffer:!1,stencilBuffer:!1}),l=new vn(_,E,{type:yi,depthBuffer:!1,stencilBuffer:!1}));let F=s===!0&&R.some(I=>I.needsDepthTexture===!0);F!==(a.depthTexture!==null)&&(F===!0&&c===null&&(c=new xi(_,E),r===!0&&(c.format=Hi,c.type=ar)),a.dispose(),a.depthTexture=F?c:null,a.resolveDepthBuffer=F,a.storeMultisampledDepthBuffer=F);for(let I=0;I<R.length;I++){let O=R[I];O.setSize&&O.setSize(_,E),F&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(w,_){if(p||w.toneMapping===Vi&&R.length===0)return!1;if(b=_,_!==null){let E=_.width,F=_.height;(a.width!==E||a.height!==F)&&this.setSize(E,F)}return T===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Vi,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=m,p=!0;let _=performance.now(),E=(_-C)/1e3;C=_;let F=a,I=o;for(let O=0;O<R.length;O++){let z=R[O];z.enabled!==!1&&(z.render(w,I,F,E),z.needsSwap!==!1&&(F=I,I=I===o?l:o))}if(f!==w.outputColorSpace||v!==w.toneMapping){f=w.outputColorSpace,v=w.toneMapping,d.defines={},rt.getTransfer(f)===ut&&(d.defines.SRGB_TRANSFER="");let O=Zy[v];O&&(d.defines[O]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=F.texture,w.setRenderTarget(b),w.render(u,g),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function aa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=vm[s];if(r===void 0&&(r=new Float32Array(s),vm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function eh(n,e){let t=ym[e];t===void 0&&(t=new Int32Array(e),ym[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ky(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function Qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(qt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function eM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function tM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,i))return;Sm.set(i),n.uniformMatrix2fv(this.addr,!1,Sm),$t(t,i)}}function nM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,i))return;bm.set(i),n.uniformMatrix3fv(this.addr,!1,bm),$t(t,i)}}function iM(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(qt(t,i))return;Mm.set(i),n.uniformMatrix4fv(this.addr,!1,Mm),$t(t,i)}}function sM(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function rM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function aM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function oM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function lM(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(qt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function hM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(qt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function uM(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(qt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function th(n){return n.version===0&&(n.compareFunction=Qu,n.needsUpdate=!0),n}function dM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=th(Vm):r=zm,t.setTexture2D(e||r,s)}function fM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Wm,s)}function pM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=th(Hm):r=Xm,t.setTextureCube(e||r,s)}function mM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Gm,s)}function gM(n){switch(n){case 5126:return Ky;case 35664:return jy;case 35665:return Qy;case 35666:return eM;case 35674:return tM;case 35675:return nM;case 35676:return iM;case 5124:case 35670:return sM;case 35667:case 35671:return rM;case 35668:case 35672:return aM;case 35669:case 35673:return oM;case 5125:return lM;case 36294:return cM;case 36295:return hM;case 36296:return uM;case 35678:case 36198:case 36298:case 36306:case 35682:return dM;case 35679:case 36299:case 36307:return fM;case 35680:case 36300:case 36308:case 36293:return pM;case 36289:case 36303:case 36311:case 36292:return mM}}function xM(n,e){n.uniform1fv(this.addr,e)}function _M(n,e){let t=aa(e,this.size,2);n.uniform2fv(this.addr,t)}function vM(n,e){let t=aa(e,this.size,3);n.uniform3fv(this.addr,t)}function yM(n,e){let t=aa(e,this.size,4);n.uniform4fv(this.addr,t)}function MM(n,e){let t=aa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function bM(n,e){let t=aa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function SM(n,e){let t=aa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wM(n,e){n.uniform1iv(this.addr,e)}function TM(n,e){n.uniform2iv(this.addr,e)}function EM(n,e){n.uniform3iv(this.addr,e)}function AM(n,e){n.uniform4iv(this.addr,e)}function RM(n,e){n.uniform1uiv(this.addr,e)}function CM(n,e){n.uniform2uiv(this.addr,e)}function PM(n,e){n.uniform3uiv(this.addr,e)}function IM(n,e){n.uniform4uiv(this.addr,e)}function LM(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=th(Vm):a=zm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function NM(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Wm,r[a])}function DM(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=th(Hm):a=Xm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function UM(n,e,t){let i=this.cache,s=e.length,r=eh(t,s);qt(i,r)||(n.uniform1iv(this.addr,r),$t(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gm,r[a])}function FM(n){switch(n){case 5126:return xM;case 35664:return _M;case 35665:return vM;case 35666:return yM;case 35674:return MM;case 35675:return bM;case 35676:return SM;case 5124:case 35670:return wM;case 35667:case 35671:return TM;case 35668:case 35672:return EM;case 35669:case 35673:return AM;case 5125:return RM;case 36294:return CM;case 36295:return PM;case 36296:return IM;case 35678:case 36198:case 36298:case 36306:case 35682:return LM;case 35679:case 36299:case 36307:return NM;case 35680:case 36300:case 36308:case 36293:return DM;case 36289:case 36303:case 36311:case 36292:return UM}}function wm(n,e){n.seq.push(e),n.map[e.id]=e}function OM(n,e,t){let i=n.name,s=i.length;for(hd.lastIndex=0;;){let r=hd.exec(i),a=hd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wm(t,c===void 0?new fd(o,n,e):new pd(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new md(o),wm(t,d)),t=d}}}function Tm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function zM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function VM(n){rt._getMatrix(Em,rt.workingColorSpace,n);let e=`mat3( ${Em.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case qa:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return He("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Am(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+zM(n.getShaderSource(e),o)}else return r}function HM(n,e){let t=VM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function WM(n,e){let t=GM[e];return t===void 0?(He("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function XM(){rt.getLuminanceCoefficients(Zc);let n=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function $M(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function YM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Mo(n){return n!==""}function Rm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Cm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function gd(n){return n.replace(ZM,JM)}function JM(n,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gd(t)}function Pm(n){return n.replace(KM,jM)}function jM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Im(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function eb(n){return QM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function nb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function sb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":ib[n.combine]||"ENVMAP_BLENDING_NONE"}function rb(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=eb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nb(t),d=sb(t),u=qM(t),g=$M(r),f=s.createProgram(),v,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Mo).join(`
`),p.length>0&&(p+=`
`)):(v=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),p=[Im(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Vi?WM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,HM("linearToOutputTexel",t.outputColorSpace),XM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),a=gd(a),a=Rm(a,t),a=Cm(a,t),o=gd(o),o=Rm(o,t),o=Cm(o,t),a=Pm(a),o=Pm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===ed?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ed?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let b=m+v+a,R=m+p+o,T=Tm(s,s.VERTEX_SHADER,b),C=Tm(s,s.FRAGMENT_SHADER,R);s.attachShader(f,T),s.attachShader(f,C),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function w(I){if(n.debug.checkShaderErrors){let O=s.getProgramInfoLog(f)||"",z=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(C)||"",V=O.trim(),q=z.trim(),Q=D.trim(),X=!0,ne=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,T,C);else{let Y=Am(s,T,"vertex"),ie=Am(s,C,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+Y+`
`+ie)}else V!==""?He("WebGLProgram: Program Info Log:",V):(q===""||Q==="")&&(ne=!1);ne&&(I.diagnostics={runnable:X,programLog:V,vertexShader:{log:q,prefix:v},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(T),s.deleteShader(C),_=new sa(s,f),E=YM(s,f)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(f,kM)),F},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BM++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=T,this.fragmentShader=C,this}function ob(n){return n===Ns||n===go||n===xo}function lb(n,e,t,i,s,r){let a=new qr,o=new xd,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function f(_,E,F,I,O,z){let D=I.fog,V=O.geometry,q=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,Q=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,X=e.get(_.envMap||q,Q),ne=u[_.type],Y=i.precision;_.precision!==null&&(Y=i.getMaxPrecision(_.precision),Y!==_.precision&&He("WebGLProgram.getParameters:",_.precision,"not supported, using",Y,"instead."));let ie=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Te=ie!==void 0?ie.length:0,Ee=0;V.morphAttributes.position!==void 0&&(Ee=1),V.morphAttributes.normal!==void 0&&(Ee=2),V.morphAttributes.color!==void 0&&(Ee=3);let Qe,j,be,Ce;if(ne){let ye=Wi[ne];Qe=ye.vertexShader,j=ye.fragmentShader}else{Qe=_.vertexShader,j=_.fragmentShader;let ye=o.getVertexShaderStage(_),Ke=o.getFragmentShaderStage(_);o.update(_,ye,Ke),be=ye.id,Ce=Ke.id}let Oe=n.getRenderTarget(),Se=n.state.buffers.depth.getReversed(),$e=O.isInstancedMesh===!0,Bt=O.isBatchedMesh===!0,Be=!!_.map,pt=!!_.matcap,Et=!!X,it=Et&&X.isPMREMTexture===!0,jt=!!_.aoMap,It=!!_.lightMap,Jn=!!_.bumpMap&&_.wireframe===!1,At=!!_.normalMap,ci=!!_.displacementMap,Qt=!!_.emissiveMap,On=!!_.metalnessMap,Kn=!!_.roughnessMap,jn=_.anisotropy>0,U=_.clearcoat>0,Qn=_.diffuseRoughness>0,Rt=_.dispersion>0,Ct=_.retroreflectivity>0,de=_.iridescence>0,Gt=_.sheen>0,ze=_.transmission>0,Xe=jn&&!!_.anisotropyMap,A=U&&!!_.clearcoatMap,M=U&&!!_.clearcoatNormalMap,k=U&&!!_.clearcoatRoughnessMap,se=Qn&&!!_.diffuseRoughnessMap,ee=de&&!!_.iridescenceMap,he=de&&!!_.iridescenceThicknessMap,fe=Gt&&!!_.sheenColorMap,J=Gt&&!!_.sheenRoughnessMap,K=!!_.specularMap,ue=!!_.specularColorMap,Ae=!!_.specularIntensityMap,P=ze&&!!_.transmissionMap,Z=ze&&!!_.thicknessMap,re=!!_.gradientMap,le=!!_.alphaMap,xe=_.alphaTest>0,ve=!!_.alphaHash,Ve=!!_.extensions,ae=Vi;_.toneMapped&&(Oe===null||Oe.isXRRenderTarget===!0)&&(ae=n.toneMapping);let Je=it?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Ne={shaderID:ne,shaderType:_.type,shaderName:_.name,vertexShader:Qe,fragmentShader:j,defines:_.defines,customVertexShaderID:be,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Y,batching:Bt,batchingColor:Bt&&O._colorsTexture!==null,instancing:$e,instancingColor:$e&&O.instanceColor!==null,instancingMorph:$e&&O.morphTexture!==null,outputColorSpace:Oe===null?n.outputColorSpace:Oe.isXRRenderTarget===!0?Oe.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Be,matcap:pt,envMap:Et,envMapMode:Et&&X.mapping,envMapPMREM:it,envMapMaxLod:it?Je.length-1:null,envMapSize:it?Je[0].width:null,aoMap:jt,lightMap:It,bumpMap:Jn,normalMap:At,displacementMap:ci,emissiveMap:Qt,normalMapObjectSpace:At&&_.normalMapType===jp,normalMapTangentSpace:At&&_.normalMapType===_o,packedNormalMap:At&&_.normalMapType===_o&&ob(_.normalMap.format),metalnessMap:On,roughnessMap:Kn,anisotropy:jn,anisotropyMap:Xe,clearcoat:U,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:Qn,diffuseRoughnessMap:se,dispersion:Rt,retroreflection:Ct,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:he,sheen:Gt,sheenColorMap:fe,sheenRoughnessMap:J,specularMap:K,specularColorMap:ue,specularIntensityMap:Ae,transmission:ze,transmissionMap:P,thicknessMap:Z,gradientMap:re,opaque:_.transparent===!1&&_.blending===ta&&_.alphaToCoverage===!1,alphaMap:le,alphaTest:xe,alphaHash:ve,combine:_.combine,mapUv:Be&&g(_.map.channel),aoMapUv:jt&&g(_.aoMap.channel),lightMapUv:It&&g(_.lightMap.channel),bumpMapUv:Jn&&g(_.bumpMap.channel),normalMapUv:At&&g(_.normalMap.channel),displacementMapUv:ci&&g(_.displacementMap.channel),emissiveMapUv:Qt&&g(_.emissiveMap.channel),metalnessMapUv:On&&g(_.metalnessMap.channel),roughnessMapUv:Kn&&g(_.roughnessMap.channel),anisotropyMapUv:Xe&&g(_.anisotropyMap.channel),clearcoatMapUv:A&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&g(_.sheenRoughnessMap.channel),specularMapUv:K&&g(_.specularMap.channel),specularColorMapUv:ue&&g(_.specularColorMap.channel),specularIntensityMapUv:Ae&&g(_.specularIntensityMap.channel),transmissionMapUv:P&&g(_.transmissionMap.channel),thicknessMapUv:Z&&g(_.thicknessMap.channel),alphaMapUv:le&&g(_.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(At||jn),vertexNormals:!!V.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(Be||le),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||V.attributes.normal===void 0&&At===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Se,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ee,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Be&&_.map.isVideoTexture===!0&&rt.getTransfer(_.map.colorSpace)===ut,decodeVideoTextureEmissive:Qt&&_.emissiveMap.isVideoTexture===!0&&rt.getTransfer(_.emissiveMap.colorSpace)===ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===An,flipSided:_.side===Mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ve&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&_.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function v(_){let E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)E.push(F),E.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(p(E,_),m(E,_)),E.push(_.customProgramCacheKey),E.join()}function p(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapPMREM),_.push(E.envMapMaxLod),_.push(E.envMapSize),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.diffuseRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.numSunLights),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numSunLightShadows),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbeGrids),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function m(_,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function b(_){let E=u[_.type],F;if(E){let I=Wi[E];F=$c.clone(I.uniforms)}else F=_.uniforms;return F}function R(_,E){let F=h.get(E);return F!==void 0?++F.usedTimes:(F=new rb(n,E,_,s),c.push(F),h.set(E,F)),F}function T(_){if(--_.usedTimes===0){let E=c.indexOf(_);c[E]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function C(_){o.remove(_)}function w(){o.dispose()}return{getParameters:f,getProgramCacheKey:v,getUniforms:b,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:c,dispose:w}}function cb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function hb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Lm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Nm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,f,v,p,m){let b=n[e];return b===void 0?(b={id:u.id,object:u,geometry:g,material:f,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},n[e]=b):(b.id=u.id,b.object=u,b.geometry=g,b.material=f,b.materialVariant=a(u),b.groupOrder=v,b.renderOrder=u.renderOrder,b.z=p,b.group=m),e++,b}function l(u,g,f,v,p,m,b){b.reversedDepth===!0&&(p=-p);let R=o(u,g,f,v,p,m);f.transmission>0?i.push(R):f.transparent===!0?s.push(R):t.push(R)}function c(u,g,f,v,p,m){let b=o(u,g,f,v,p,m);f.transmission>0?i.unshift(b):f.transparent===!0?s.unshift(b):t.unshift(b)}function h(u,g){t.length>1&&t.sort(u||hb),i.length>1&&i.sort(g||Lm),s.length>1&&s.sort(g||Lm)}function d(){for(let u=e,g=n.length;u<g;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function ub(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Nm,n.set(i,[a])):s>=r.length?(a=new Nm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function db(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new Ye};break;case"SpotLight":t={position:new N,direction:new N,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function fb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function mb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gb(n){let e=new db,t=fb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new mt,a=new mt;function o(c){let h=0,d=0,u=0,g=0,f=0,v=0,p=0,m=0,b=0,R=0,T=0,C=0,w=0,_=0,E=0,F=0;c.sort(mb);for(let O=0,z=c.length;O<z;O++){let D=c[O],V=D.color,q=D.intensity,Q=D.distance,X=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ns?X=D.shadow.map.texture:X=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*q,d+=V.g*q,u+=V.b*q;else if(D.isSunLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,ie=t.get(D);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[f]=ie,i.sunShadowMap[f]=X;let Te=Y.getViewportCount();for(let Ee=0;Ee<Te;Ee++)i.sunShadowMatrix[v+Ee]=Y.getMatrix(Ee),i.sunShadowCascade[v+Ee]=Y._cascadeData[Ee];v+=Te,f++}i.sun[g]=ne,g++}else if(D.isDirectionalLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let Y=D.shadow,ie=t.get(D);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=X,i.directionalShadowMatrix[p]=D.shadow.matrix,C++}i.directional[p]=ne,p++}else if(D.isSpotLight){let ne=e.get(D);ne.position.setFromMatrixPosition(D.matrixWorld),ne.color.copy(V).multiplyScalar(q),ne.distance=Q,ne.coneCos=Math.cos(D.angle),ne.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ne.decay=D.decay,i.spot[b]=ne;let Y=D.shadow;if(D.map&&(i.spotLightMap[E]=D.map,E++,Y.updateMatrices(D),D.castShadow&&F++),i.spotLightMatrix[b]=Y.matrix,D.castShadow){let ie=t.get(D);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,i.spotShadow[b]=ie,i.spotShadowMap[b]=X,_++}b++}else if(D.isRectAreaLight){let ne=e.get(D);ne.color.copy(V).multiplyScalar(q),ne.halfWidth.set(D.width*.5,0,0),ne.halfHeight.set(0,D.height*.5,0),i.rectArea[R]=ne,R++}else if(D.isPointLight){let ne=e.get(D);if(ne.color.copy(D.color).multiplyScalar(D.intensity),ne.distance=D.distance,ne.decay=D.decay,D.castShadow){let Y=D.shadow,ie=t.get(D);ie.shadowIntensity=Y.intensity,ie.shadowBias=Y.bias,ie.shadowNormalBias=Y.normalBias,ie.shadowRadius=Y.radius,ie.shadowMapSize=Y.mapSize,ie.shadowCameraNear=Y.camera.near,ie.shadowCameraFar=Y.camera.far,i.pointShadow[m]=ie,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=D.shadow.matrix,w++}i.point[m]=ne,m++}else if(D.isHemisphereLight){let ne=e.get(D);ne.skyColor.copy(D.color).multiplyScalar(q),ne.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[T]=ne,T++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let I=i.hash;(I.sunLength!==g||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==b||I.rectAreaLength!==R||I.hemiLength!==T||I.numSunShadows!==f||I.numDirectionalShadows!==C||I.numPointShadows!==w||I.numSpotShadows!==_||I.numSpotMaps!==E)&&(i.sun.length=g,i.directional.length=p,i.spot.length=b,i.rectArea.length=R,i.point.length=m,i.hemi.length=T,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.directionalShadowMatrix.length=C,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+E-F,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=F,I.sunLength=g,I.directionalLength=p,I.pointLength=m,I.spotLength=b,I.rectAreaLength=R,I.hemiLength=T,I.numSunShadows=f,I.numDirectionalShadows=C,I.numPointShadows=w,I.numSpotShadows=_,I.numSpotMaps=E,i.version=pb++)}function l(c,h){let d=0,u=0,g=0,f=0,v=0,p=0,m=h.matrixWorldInverse;for(let b=0,R=c.length;b<R;b++){let T=c[b];if(T.isSunLight){let C=i.sun[d];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(m),d++}else if(T.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(T.isSpotLight){let C=i.spot[f];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),f++}else if(T.isRectAreaLight){let C=i.rectArea[v];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(T.isPointLight){let C=i.point[g];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(m),g++}else if(T.isHemisphereLight){let C=i.hemi[p];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Dm(n){let e=new gb(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Dm(n),e.set(s,[o])):r>=a.length?(o=new Dm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function bb(n,e,t){let i=new Rs,s=new qe,r=new qe,a=new xt,o=new Zl,l=new Jl,c={},h=t.maxTextureSize,d={[_i]:Mn,[Mn]:_i,[An]:An},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:_b,fragmentShader:vb}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let f=new En;f.setAttribute("position",new _n(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ot(f,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ir;let m=this.type;this.render=function(w,_,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Cp&&(He("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ir);let F=n.getRenderTarget(),I=n.getActiveCubeFace(),O=n.getActiveMipmapLevel(),z=n.state;z.setBlending(sr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let D=m!==this.type;D&&_.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(q=>q.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,q=w.length;V<q;V++){let Q=w[V],X=Q.shadow;if(X===void 0){He("WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ne=X.getFrameExtents();s.multiply(ne),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,X.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||D===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ea){if(Q.isPointLight){He("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new vn(s.x,s.y,{format:Ns,type:yi,minFilter:en,magFilter:en,generateMipmaps:!1}),X.map.texture.name=Q.name+".shadowMap",X.map.depthTexture=new xi(s.x,s.y,Cn),X.map.depthTexture.name=Q.name+".shadowMapDepth",X.map.depthTexture.format=ki,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pt,X.map.depthTexture.magFilter=Pt}else Q.isPointLight?(X.map=new bo(s.x),X.map.depthTexture=new eo(s.x,vi)):(X.map=new vn(s.x,s.y),X.map.depthTexture=new xi(s.x,s.y,vi)),X.map.depthTexture.name=Q.name+".shadowMap",X.map.depthTexture.format=ki,this.type===ir?(X.map.depthTexture.compareFunction=Y?ju:Ku,X.map.depthTexture.minFilter=en,X.map.depthTexture.magFilter=en):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Pt,X.map.depthTexture.magFilter=Pt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let ie=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Q.isPointLight!==!0&&X.updateMatrices(Q,E);let Te=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:E.layers;for(let Ee=0;Ee<ie;Ee++){let Qe=X.getCamera(Ee);if(Q.isPointLight){let j=X.camera,be=X.matrix,Ce=Q.distance||j.far;Ce!==j.far&&(j.far=Ce,j.updateProjectionMatrix()),yo.setFromMatrixPosition(Q.matrixWorld),j.position.copy(yo),ud.copy(j.position),ud.add(yb[Ee]),j.up.copy(Mb[Ee]),j.lookAt(ud),j.updateMatrixWorld(),be.makeTranslation(-yo.x,-yo.y,-yo.z),Um.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Um,j.coordinateSystem,j.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(X.map),n.clear());let j=X.getViewport(Ee);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),z.viewport(a)}i=X.getFrustum(Ee),T(_,E,Qe,Q,Te,this.type)}X.isPointLightShadow!==!0&&this.type===ea&&b(X,E),X.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(F,I,O)};function b(w,_){let E=e.update(v);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new vn(s.x,s.y,{format:Ns,type:yi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(_,null,E,u,v,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(_,null,E,g,v,null)}function R(w,_,E,F){let I=null,O=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)I=O;else if(I=E.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let z=I.uuid,D=_.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let q=V[D];q===void 0&&(q=I.clone(),V[D]=q,_.addEventListener("dispose",C)),I=q}if(I.visible=_.visible,I.wireframe=_.wireframe,F===ea?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:d[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let z=n.properties.get(I);z.light=E}return I}function T(w,_,E,F,I,O){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===ea)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);let V=e.update(w),q=w.material;if(Array.isArray(q)){let Q=V.groups;for(let X=0,ne=Q.length;X<ne;X++){let Y=Q[X],ie=q[Y.materialIndex];if(ie&&ie.visible){let Te=R(w,ie,F,O);w.onBeforeShadow(n,w,_,E,V,Te,Y),n.renderBufferDirect(E,null,V,Te,w,Y),w.onAfterShadow(n,w,_,E,V,Te,Y)}}}else if(q.visible){let Q=R(w,q,F,O);w.onBeforeShadow(n,w,_,E,V,Q,null),n.renderBufferDirect(E,null,V,Q,w,null),w.onAfterShadow(n,w,_,E,V,Q,null)}}let D=w.children;for(let V=0,q=D.length;V<q;V++)T(D[V],_,E,F,I,O)}function C(w){w.target.removeEventListener("dispose",C);for(let E in c){let F=c[E],I=w.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function Sb(n,e){function t(){let P=!1,Z=new xt,re=null,le=new xt(0,0,0,0);return{setMask:function(xe){re!==xe&&!P&&(n.colorMask(xe,xe,xe,xe),re=xe)},setLocked:function(xe){P=xe},setClear:function(xe,ve,Ve,ae,Je){Je===!0&&(xe*=ae,ve*=ae,Ve*=ae),Z.set(xe,ve,Ve,ae),le.equals(Z)===!1&&(n.clearColor(xe,ve,Ve,ae),le.copy(Z))},reset:function(){P=!1,re=null,le.set(-1,0,0,0)}}}function i(){let P=!1,Z=!1,re=null,le=null,xe=null;return{setReversed:function(ve){if(Z!==ve){let Ve=e.get("EXT_clip_control");ve?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Z=ve;let ae=xe;xe=null,this.setClear(ae)}},getReversed:function(){return Z},setTest:function(ve){ve?Se(n.DEPTH_TEST):$e(n.DEPTH_TEST)},setMask:function(ve){re!==ve&&!P&&(n.depthMask(ve),re=ve)},setFunc:function(ve){if(Z&&(ve=cm[ve]),le!==ve){switch(ve){case Ul:n.depthFunc(n.NEVER);break;case Fl:n.depthFunc(n.ALWAYS);break;case Ol:n.depthFunc(n.LESS);break;case As:n.depthFunc(n.LEQUAL);break;case kl:n.depthFunc(n.EQUAL);break;case Bl:n.depthFunc(n.GEQUAL);break;case zr:n.depthFunc(n.GREATER);break;case zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=ve}},setLocked:function(ve){P=ve},setClear:function(ve){xe!==ve&&(xe=ve,Z&&(ve=1-ve),n.clearDepth(ve))},reset:function(){P=!1,re=null,le=null,xe=null,Z=!1}}}function s(){let P=!1,Z=null,re=null,le=null,xe=null,ve=null,Ve=null,ae=null,Je=null;return{setTest:function(Ne){P||(Ne?Se(n.STENCIL_TEST):$e(n.STENCIL_TEST))},setMask:function(Ne){Z!==Ne&&!P&&(n.stencilMask(Ne),Z=Ne)},setFunc:function(Ne,ye,Ke){(re!==Ne||le!==ye||xe!==Ke)&&(n.stencilFunc(Ne,ye,Ke),re=Ne,le=ye,xe=Ke)},setOp:function(Ne,ye,Ke){(ve!==Ne||Ve!==ye||ae!==Ke)&&(n.stencilOp(Ne,ye,Ke),ve=Ne,Ve=ye,ae=Ke)},setLocked:function(Ne){P=Ne},setClear:function(Ne){Je!==Ne&&(n.clearStencil(Ne),Je=Ne)},reset:function(){P=!1,Z=null,re=null,le=null,xe=null,ve=null,Ve=null,ae=null,Je=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},g=new WeakMap,f=[],v=null,p=!1,m=null,b=null,R=null,T=null,C=null,w=null,_=null,E=new Ye(0,0,0),F=0,I=!1,O=null,z=null,D=null,V=null,q=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ne=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=ne>=2);let ie=null,Te={},Ee=n.getParameter(n.SCISSOR_BOX),Qe=n.getParameter(n.VIEWPORT),j=new xt().fromArray(Ee),be=new xt().fromArray(Qe);function Ce(P,Z,re,le){let xe=new Uint8Array(4),ve=n.createTexture();n.bindTexture(P,ve),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ve=0;Ve<re;Ve++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(Z,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,xe):n.texImage2D(Z+Ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xe);return ve}let Oe={};Oe[n.TEXTURE_2D]=Ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Oe[n.TEXTURE_CUBE_MAP]=Ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Oe[n.TEXTURE_2D_ARRAY]=Ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Oe[n.TEXTURE_3D]=Ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(n.DEPTH_TEST),a.setFunc(As),At(!1),ci(Cu),Se(n.CULL_FACE),It(sr);function Se(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function $e(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Bt(P,Z){return P===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Z&&u[n.READ_FRAMEBUFFER]===Z?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Z),u[n.DRAW_FRAMEBUFFER]=Z,u[n.READ_FRAMEBUFFER]=Z,!0):u[P]===Z?!1:(n.bindFramebuffer(P,Z),u[P]=Z,!0)}function Be(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),u[P]||null}function pt(P,Z){let re=f,le=!1;if(P){re=g.get(Z),re===void 0&&(re=[],g.set(Z,re));let xe=P.textures;if(re.length!==xe.length||re[0]!==n.COLOR_ATTACHMENT0){for(let ve=0,Ve=xe.length;ve<Ve;ve++)re[ve]=n.COLOR_ATTACHMENT0+ve;re.length=xe.length,le=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,le=!0);le&&n.drawBuffers(re)}function Et(P){return v!==P?(n.useProgram(P),v=P,!0):!1}let it={[rr]:n.FUNC_ADD,[Ip]:n.FUNC_SUBTRACT,[Lp]:n.FUNC_REVERSE_SUBTRACT};it[Np]=n.MIN,it[Dp]=n.MAX;let jt={[Up]:n.ZERO,[Fp]:n.ONE,[Op]:n.SRC_COLOR,[Nu]:n.SRC_ALPHA,[Gp]:n.SRC_ALPHA_SATURATE,[Vp]:n.DST_COLOR,[Bp]:n.DST_ALPHA,[kp]:n.ONE_MINUS_SRC_COLOR,[Du]:n.ONE_MINUS_SRC_ALPHA,[Hp]:n.ONE_MINUS_DST_COLOR,[zp]:n.ONE_MINUS_DST_ALPHA,[Wp]:n.CONSTANT_COLOR,[Xp]:n.ONE_MINUS_CONSTANT_COLOR,[qp]:n.CONSTANT_ALPHA,[$p]:n.ONE_MINUS_CONSTANT_ALPHA};function It(P,Z,re,le,xe,ve,Ve,ae,Je,Ne){if(P===sr){p===!0&&($e(n.BLEND),p=!1);return}if(p===!1&&(Se(n.BLEND),p=!0),P!==Pp){if(P!==m||Ne!==I){if((b!==rr||C!==rr)&&(n.blendEquation(n.FUNC_ADD),b=rr,C=rr),Ne)switch(P){case ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pu:n.blendFunc(n.ONE,n.ONE);break;case Iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ke("WebGLState: Invalid blending: ",P);break}else switch(P){case ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Pu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Iu:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",P);break}R=null,T=null,w=null,_=null,E.set(0,0,0),F=0,m=P,I=Ne}return}xe=xe||Z,ve=ve||re,Ve=Ve||le,(Z!==b||xe!==C)&&(n.blendEquationSeparate(it[Z],it[xe]),b=Z,C=xe),(re!==R||le!==T||ve!==w||Ve!==_)&&(n.blendFuncSeparate(jt[re],jt[le],jt[ve],jt[Ve]),R=re,T=le,w=ve,_=Ve),(ae.equals(E)===!1||Je!==F)&&(n.blendColor(ae.r,ae.g,ae.b,Je),E.copy(ae),F=Je),m=P,I=!1}function Jn(P,Z){P.side===An?$e(n.CULL_FACE):Se(n.CULL_FACE);let re=P.side===Mn;Z&&(re=!re),At(re),P.blending===ta&&P.transparent===!1?It(sr):It(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let le=P.stencilWrite;o.setTest(le),le&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),On(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?Se(n.SAMPLE_ALPHA_TO_COVERAGE):$e(n.SAMPLE_ALPHA_TO_COVERAGE)}function At(P){O!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),O=P)}function ci(P){P!==Ap?(Se(n.CULL_FACE),P!==z&&(P===Cu?n.cullFace(n.BACK):P===Rp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$e(n.CULL_FACE),z=P}function Qt(P){P!==D&&(X&&n.lineWidth(P),D=P)}function On(P,Z,re){P?(Se(n.POLYGON_OFFSET_FILL),(V!==Z||q!==re)&&(V=Z,q=re,a.getReversed()&&(Z=-Z,re=-re),n.polygonOffset(Z,re))):$e(n.POLYGON_OFFSET_FILL)}function Kn(P){P?Se(n.SCISSOR_TEST):$e(n.SCISSOR_TEST)}function jn(P){P===void 0&&(P=n.TEXTURE0+Q-1),ie!==P&&(n.activeTexture(P),ie=P)}function U(P,Z,re){re===void 0&&(ie===null?re=n.TEXTURE0+Q-1:re=ie);let le=Te[re];le===void 0&&(le={type:void 0,texture:void 0},Te[re]=le),(le.type!==P||le.texture!==Z)&&(ie!==re&&(n.activeTexture(re),ie=re),n.bindTexture(P,Z||Oe[P]),le.type=P,le.texture=Z)}function Qn(){let P=Te[ie];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Rt(){try{n.compressedTexImage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function de(){try{n.texSubImage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function Gt(){try{n.texSubImage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function ze(){try{n.compressedTexSubImage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function A(){try{n.texStorage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function M(){try{n.texStorage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function k(){try{n.texImage2D(...arguments)}catch(P){ke("WebGLState:",P)}}function se(){try{n.texImage3D(...arguments)}catch(P){ke("WebGLState:",P)}}function ee(P){return d[P]!==void 0?d[P]:n.getParameter(P)}function he(P,Z){d[P]!==Z&&(n.pixelStorei(P,Z),d[P]=Z)}function fe(P){j.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),j.copy(P))}function J(P){be.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),be.copy(P))}function K(P,Z){let re=c.get(Z);re===void 0&&(re=new WeakMap,c.set(Z,re));let le=re.get(P);le===void 0&&(le=n.getUniformBlockIndex(Z,P.name),n.uniformBlockBinding(Z,le,le),re.set(P,le))}function ue(P,Z,re){let xe=c.get(Z).get(P);l[xe]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,xe,re),l[xe]=re)}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},ie=null,Te={},u={},l={},g=new WeakMap,f=[],v=null,p=!1,m=null,b=null,R=null,T=null,C=null,w=null,_=null,E=new Ye(0,0,0),F=0,I=!1,O=null,z=null,D=null,V=null,q=null,j.set(0,0,n.canvas.width,n.canvas.height),be.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Se,disable:$e,bindFramebuffer:Bt,getBoundFramebuffer:Be,drawBuffers:pt,useProgram:Et,setBlending:It,setMaterial:Jn,setFlipSided:At,setCullFace:ci,setLineWidth:Qt,setPolygonOffset:On,setScissorTest:Kn,activeTexture:jn,bindTexture:U,unbindTexture:Qn,compressedTexImage2D:Rt,compressedTexImage3D:Ct,texImage2D:k,texImage3D:se,pixelStorei:he,getParameter:ee,updateUBOMapping:K,uniformBlockBinding:ue,texStorage2D:A,texStorage3D:M,texSubImage2D:de,texSubImage3D:Gt,compressedTexSubImage2D:ze,compressedTexSubImage3D:Xe,scissor:fe,viewport:J,reset:Ae}}function wb(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,h=new WeakMap,d=new Set,u,g=new WeakMap,f=new Set,v=new FinalizationRegistry(A=>f.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,M){return p?new OffscreenCanvas(A,M):$a("canvas")}function b(A,M,k){let se=1,ee=Xe(A);if((ee.width>k||ee.height>k)&&(se=k/Math.max(ee.width,ee.height)),se<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(se*ee.width),fe=Math.floor(se*ee.height);u===void 0&&(u=m(he,fe));let J=M?m(he,fe):u;return J.width=he,J.height=fe,J.getContext("2d").drawImage(A,0,0,he,fe),He("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+he+"x"+fe+")."),J}else return"data"in A&&He("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),A;return A}function R(A){return A.type===Cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){n.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,M,k,se,ee,he=!1){if(A!==null){if(n[A]!==void 0)return n[A];He("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;se&&(fe=e.get("EXT_texture_norm16"),fe||He("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=M;if(M===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8),k===n.UNSIGNED_SHORT&&fe&&(J=fe.R16_EXT),k===n.SHORT&&fe&&(J=fe.R16_SNORM_EXT)),M===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),M===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8),k===n.UNSIGNED_SHORT&&fe&&(J=fe.RG16_EXT),k===n.SHORT&&fe&&(J=fe.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),M===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),M===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),M===n.RGB&&(k===n.UNSIGNED_SHORT&&fe&&(J=fe.RGB16_EXT),k===n.SHORT&&fe&&(J=fe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),M===n.RGBA){let K=he?qa:rt.getTransfer(ee);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=K===ut?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&fe&&(J=fe.RGBA16_EXT),k===n.SHORT&&fe&&(J=fe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function _(A,M){let k;return A?M===null||M===vi||M===ar?k=n.DEPTH24_STENCIL8:M===Cn?k=n.DEPTH32F_STENCIL8:M===na&&(k=n.DEPTH24_STENCIL8,He("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===vi||M===ar?k=n.DEPTH_COMPONENT24:M===Cn?k=n.DEPTH_COMPONENT32F:M===na&&(k=n.DEPTH_COMPONENT16),k}function E(A,M){return R(A)===!0||A.isFramebufferTexture&&A.minFilter!==Pt&&A.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function F(A){let M=new WeakRef(A);i.get(A).__ref=M,f.add(M),v.register(A,M,M)}function I(A){let M=i.get(A).__ref;M!==void 0&&(f.delete(M),v.unregister(M))}function O(A){D(A.target)}function z(A){V(A.target)}function D(A){A.removeEventListener("dispose",O),I(A),Q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function V(A){A.removeEventListener("dispose",z),I(A),ne(A)}function q(){for(let A of f){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?V(M):D(M))}f.clear(),d.clear()}function Q(A){let M=i.get(A);if(M.__webglInit===void 0)return;let k=A.source,se=g.get(k);if(se){let ee=se[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&X(A),Object.keys(se).length===0&&g.delete(k)}i.remove(A)}function X(A){let M=i.get(A);n.deleteTexture(M.__webglTexture);let k=A.source,se=g.get(k);delete se[M.__cacheKey],a.memory.textures--}function ne(A){let M=i.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&D(k),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(M.__webglFramebuffer[ee]))for(let he=0;he<M.__webglFramebuffer[ee].length;he++)n.deleteFramebuffer(M.__webglFramebuffer[ee][he]);else n.deleteFramebuffer(M.__webglFramebuffer[ee]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[ee])}else{if(Array.isArray(M.__webglFramebuffer))for(let ee=0;ee<M.__webglFramebuffer.length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[ee]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let ee=0;ee<M.__webglColorRenderbuffer.length;ee++)M.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[ee]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let se=A.textures;for(let ee=0,he=se.length;ee<he;ee++){let fe=i.get(se[ee]);fe.__webglTexture&&(n.deleteTexture(fe.__webglTexture),a.memory.textures--),i.remove(se[ee])}i.remove(A)}let Y=0;function ie(){Y=0}function Te(){return Y}function Ee(A){Y=A}function Qe(){let A=Y;return A>=s.maxTextures&&He("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function j(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function be(A,M){let k=i.get(A);if(A.isVideoTexture&&Gt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let se=A.image;if(se===null)He("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)He("WebGLRenderer: Texture marked for update but image is incomplete");else{It(k,A,M);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+M)}function Ce(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){It(k,A,M);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+M)}function Oe(A,M){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){It(k,A,M);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+M)}function Se(A,M){let k=i.get(A);if(A.version>0&&k.__version!==A.version){Jn(k,A,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+M)}let $e={[Vr]:n.REPEAT,[Fi]:n.CLAMP_TO_EDGE,[Vl]:n.MIRRORED_REPEAT},Bt={[Pt]:n.NEAREST,[hc]:n.NEAREST_MIPMAP_NEAREST,[Gu]:n.NEAREST_MIPMAP_LINEAR,[en]:n.LINEAR,[Jp]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},Be={[em]:n.NEVER,[Qu]:n.ALWAYS,[tm]:n.LESS,[Ku]:n.LEQUAL,[nm]:n.EQUAL,[ju]:n.GEQUAL,[im]:n.GREATER,[sm]:n.NOTEQUAL};function pt(A,M){let k=M.magFilter,se=M.minFilter;if(M.type===Cn&&M.format!==ki&&M.format!==Hi&&e.has("OES_texture_float_linear")===!1&&((k!==Pt||se!==Pt&&se!==hc)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=Pt,se=se!==Pt&&se!==en&&M.mipmaps.length>0?hc:Pt),n.texParameteri(A,n.TEXTURE_WRAP_S,$e[M.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,$e[M.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,$e[M.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,Bt[k]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,Bt[se]),M.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Be[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Pt||M.minFilter!==Gu&&M.minFilter!==as||M.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Et(A,M){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",O),F(M));let se=M.source,ee=g.get(se);ee===void 0&&(ee={},g.set(se,ee));let he=j(M);if(he!==A.__cacheKey){ee[he]===void 0&&(ee[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),ee[he].usedTimes++;let fe=ee[A.__cacheKey];fe!==void 0&&(ee[A.__cacheKey].usedTimes--,fe.usedTimes===0&&X(M)),A.__cacheKey=he,A.__webglTexture=ee[he].texture}return k}function it(A,M,k){return Math.floor(Math.floor(A/k)/M)}function jt(A,M,k,se){let he=A.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,k,se,M.data);else{he.sort((Ae,P)=>Ae.start-P.start);let fe=0;for(let Ae=1;Ae<he.length;Ae++){let P=he[fe],Z=he[Ae],re=P.start+P.count,le=it(Z.start,M.width,4),xe=it(P.start,M.width,4);Z.start<=re+1&&le===xe&&it(Z.start+Z.count-1,M.width,4)===le?P.count=Math.max(P.count,Z.start+Z.count-P.start):(++fe,he[fe]=Z)}he.length=fe+1;let J=t.getParameter(n.UNPACK_ROW_LENGTH),K=t.getParameter(n.UNPACK_SKIP_PIXELS),ue=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Ae=0,P=he.length;Ae<P;Ae++){let Z=he[Ae],re=Math.floor(Z.start/4),le=Math.ceil(Z.count/4),xe=re%M.width,ve=Math.floor(re/M.width),Ve=le,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(n.TEXTURE_2D,0,xe,ve,Ve,ae,k,se,M.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,J),t.pixelStorei(n.UNPACK_SKIP_PIXELS,K),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue)}}function It(A,M,k){let se=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(se=n.TEXTURE_3D);let ee=Et(A,M),he=M.source;t.bindTexture(se,A.__webglTexture,n.TEXTURE0+k);let fe=i.get(he);if(he.version!==fe.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ae=rt.getPrimaries(rt.workingColorSpace),Je=M.colorSpace===bi?null:rt.getPrimaries(M.colorSpace),Ne=M.colorSpace===bi||ae===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let K=b(M.image,!1,s.maxTextureSize);K=ze(M,K);let ue=r.convert(M.format,M.colorSpace),Ae=r.convert(M.type),P=w(M.internalFormat,ue,Ae,M.normalized,M.colorSpace,M.isVideoTexture);pt(se,M);let Z,re=M.mipmaps,le=M.isVideoTexture!==!0,xe=fe.__version===void 0||ee===!0,ve=he.dataReady,Ve=E(M,K);if(M.isDepthTexture)P=_(M.format===Hi,M.type),xe&&(le?t.texStorage2D(n.TEXTURE_2D,1,P,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,P,K.width,K.height,0,ue,Ae,null));else if(M.isDataTexture)if(re.length>0){le&&xe&&t.texStorage2D(n.TEXTURE_2D,Ve,P,re[0].width,re[0].height);for(let ae=0,Je=re.length;ae<Je;ae++)Z=re[ae],le?ve&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,Ae,Z.data):t.texImage2D(n.TEXTURE_2D,ae,P,Z.width,Z.height,0,ue,Ae,Z.data);M.generateMipmaps=!1}else le?(xe&&t.texStorage2D(n.TEXTURE_2D,Ve,P,K.width,K.height),ve&&jt(M,K,ue,Ae)):t.texImage2D(n.TEXTURE_2D,0,P,K.width,K.height,0,ue,Ae,K.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){le&&xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,P,re[0].width,re[0].height,K.depth);for(let ae=0,Je=re.length;ae<Je;ae++)if(Z=re[ae],M.format!==Mi)if(ue!==null)if(le){if(ve)if(M.layerUpdates.size>0){let Ne=ld(Z.width,Z.height,M.format,M.type);for(let ye of M.layerUpdates){let Ke=Z.data.subarray(ye*Ne/Z.data.BYTES_PER_ELEMENT,(ye+1)*Ne/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,ye,Z.width,Z.height,1,ue,Ke)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,K.depth,ue,Z.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,P,Z.width,Z.height,K.depth,0,Z.data,0,0);else He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Z.width,Z.height,K.depth,ue,Ae,Z.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,P,Z.width,Z.height,K.depth,0,ue,Ae,Z.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{le&&xe&&t.texStorage2D(n.TEXTURE_2D,Ve,P,re[0].width,re[0].height);for(let ae=0,Je=re.length;ae<Je;ae++)Z=re[ae],M.format!==Mi?ue!==null?le?ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,Z.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,P,Z.width,Z.height,0,Z.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ve&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Z.width,Z.height,ue,Ae,Z.data):t.texImage2D(n.TEXTURE_2D,ae,P,Z.width,Z.height,0,ue,Ae,Z.data)}else if(M.isDataArrayTexture)if(le){if(xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ve,P,K.width,K.height,K.depth),ve)if(M.layerUpdates.size>0){let ae=ld(K.width,K.height,M.format,M.type);for(let Je of M.layerUpdates){let Ne=K.data.subarray(Je*ae/K.data.BYTES_PER_ELEMENT,(Je+1)*ae/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,K.width,K.height,1,ue,Ae,Ne)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ue,Ae,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,K.width,K.height,K.depth,0,ue,Ae,K.data);else if(M.isData3DTexture)le?(xe&&t.texStorage3D(n.TEXTURE_3D,Ve,P,K.width,K.height,K.depth),ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ue,Ae,K.data)):t.texImage3D(n.TEXTURE_3D,0,P,K.width,K.height,K.depth,0,ue,Ae,K.data);else if(M.isFramebufferTexture){if(xe)if(le)t.texStorage2D(n.TEXTURE_2D,Ve,P,K.width,K.height);else{let ae=K.width,Je=K.height;for(let Ne=0;Ne<Ve;Ne++)t.texImage2D(n.TEXTURE_2D,Ne,P,ae,Je,0,ue,Ae,null),ae>>=1,Je>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ae){ae.appendChild(K),d.add(M),ae.onpaint=Ke=>{let zt=Ke.changedElements;for(let hi of d)zt.includes(hi.image)&&(hi.needsUpdate=!0)},ae.requestPaint();return}let Je;try{Je=ae.getElementImageDefaultSize(K)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;ae.requestPaint();return}let Ne=Math.ceil(Je.width),ye=Math.ceil(Je.height);if(Ne===0||ye===0)return;(xe||A.__width!==Ne||A.__height!==ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ne,ye,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=Ne,A.__height=ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ne,height:ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(le&&xe){let ae=Xe(re[0]);t.texStorage2D(n.TEXTURE_2D,Ve,P,ae.width,ae.height)}for(let ae=0,Je=re.length;ae<Je;ae++)Z=re[ae],le?ve&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ue,Ae,Z):t.texImage2D(n.TEXTURE_2D,ae,P,ue,Ae,Z);M.generateMipmaps=!1}else if(le){if(xe){let ae=Xe(K);t.texStorage2D(n.TEXTURE_2D,Ve,P,ae.width,ae.height)}ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,Ae,K)}else t.texImage2D(n.TEXTURE_2D,0,P,ue,Ae,K);R(M)&&M.mipmapsAutoUpdate===!0&&T(se),fe.__version=he.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function Jn(A,M,k){if(M.image.length!==6)return;let se=Et(A,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let he=i.get(ee);if(ee.version!==he.__version||se===!0){t.activeTexture(n.TEXTURE0+k);let fe=rt.getPrimaries(rt.workingColorSpace),J=M.colorSpace===bi?null:rt.getPrimaries(M.colorSpace),K=M.colorSpace===bi||fe===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ue=M.isCompressedTexture||M.image[0].isCompressedTexture,Ae=M.image[0]&&M.image[0].isDataTexture,P=[];for(let ye=0;ye<6;ye++)!ue&&!Ae?P[ye]=b(M.image[ye],!0,s.maxCubemapSize):P[ye]=Ae?M.image[ye].image:M.image[ye],P[ye]=ze(M,P[ye]);let Z=P[0],re=r.convert(M.format,M.colorSpace),le=r.convert(M.type),xe=w(M.internalFormat,re,le,M.normalized,M.colorSpace),ve=M.isVideoTexture!==!0,Ve=he.__version===void 0||se===!0,ae=ee.dataReady,Je=E(M,Z);pt(n.TEXTURE_CUBE_MAP,M);let Ne;if(M.isDepthTexture){if(xe=_(M.format===Hi,M.type),Ve)if(ve)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,xe,Z.width,Z.height);else for(let ye=0;ye<6;ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,Z.width,Z.height,0,re,le,null)}else if(ue){ve&&Ve&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,xe,Z.width,Z.height);for(let ye=0;ye<6;ye++){Ne=P[ye].mipmaps;for(let Ke=0;Ke<Ne.length;Ke++){let zt=Ne[Ke];M.format!==Mi?re!==null?ve?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,zt.width,zt.height,re,zt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,xe,zt.width,zt.height,0,zt.data):He("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,zt.width,zt.height,re,le,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,xe,zt.width,zt.height,0,re,le,zt.data)}}}else{if(Ne=M.mipmaps,ve&&Ve){Ne.length>0&&Je++;let ye=Xe(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ae){ve?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,P[ye].width,P[ye].height,re,le,P[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,P[ye].width,P[ye].height,0,re,le,P[ye].data);for(let Ke=0;Ke<Ne.length;Ke++){let hi=Ne[Ke].image[ye].image;ve?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,hi.width,hi.height,re,le,hi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,xe,hi.width,hi.height,0,re,le,hi.data)}}else{ve?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,re,le,P[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,re,le,P[ye]);for(let Ke=0;Ke<Ne.length;Ke++){let zt=Ne[Ke];ve?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,re,le,zt.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,xe,re,le,zt.image[ye])}}}R(M)&&M.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),he.__version=ee.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function At(A,M,k,se,ee,he){let fe=r.convert(k.format,k.colorSpace),J=r.convert(k.type),K=w(k.internalFormat,fe,J,k.normalized,k.colorSpace),ue=i.get(M),Ae=i.get(k);if(Ae.__renderTarget=M,!ue.__hasExternalTextures){let P=Math.max(1,M.width>>he),Z=Math.max(1,M.height>>he);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,he,K,P,Z,M.depth,0,fe,J,null):t.texImage2D(ee,he,K,P,Z,0,fe,J,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,ee,Ae.__webglTexture,0,Ct(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,ee,Ae.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ci(A,M,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),M.depthBuffer){let se=M.depthTexture,ee=se&&se.isDepthTexture?se.type:null,he=_(M.stencilBuffer,ee),fe=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(M),he,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(M),he,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,A)}else{let se=M.textures;for(let ee=0;ee<se.length;ee++){let he=se[ee],fe=r.convert(he.format,he.colorSpace),J=r.convert(he.type),K=w(he.internalFormat,fe,J,he.normalized,he.colorSpace);de(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(M),K,M.width,M.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(M),K,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,K,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qt(A,M,k){let se=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ee=i.get(M.depthTexture);ee.__renderTarget=M;let he=se?M.depthTexture.image[0]:M.depthTexture.image;(!ee.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),se?Se(M.depthTexture,0):be(M.depthTexture,0);let fe=ee.__webglTexture,J=Ct(M),K=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ue=M.depthTexture.format===Hi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===ki)de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,fe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,fe,0);else if(M.depthTexture.format===Hi)de(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,K,fe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ue,K,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function On(A){let M=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let se=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),se){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,se.removeEventListener("dispose",ee)};se.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=se}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let se=0;se<6;se++)Qt(M.__webglFramebuffer[se],A,se);else A.texture.mipmaps.length>0?Qt(M.__webglFramebuffer[0],A,0):Qt(M.__webglFramebuffer,A,0);else if(k){M.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[se]),M.__webglDepthbuffer[se]===void 0)M.__webglDepthbuffer[se]=n.createRenderbuffer(),ci(M.__webglDepthbuffer[se],A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ci(M.__webglDepthbuffer,A,!1);else{let ee=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Kn(A,M,k){let se=i.get(A);M!==void 0&&At(se.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&On(A)}function jn(A){let M=A.texture,k=i.get(A),se=i.get(M);A.addEventListener("dispose",z),F(A);let ee=A.textures,he=A.isWebGLCubeRenderTarget===!0,fe=ee.length>1;if(fe||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=M.version,a.memory.textures++),he){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(M.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[J][K]=n.createFramebuffer()}else k.__webglFramebuffer[J]=n.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<M.mipmaps.length;J++)k.__webglFramebuffer[J]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(fe)for(let J=0,K=ee.length;J<K;J++){let ue=i.get(ee[J]);ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&de(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<ee.length;J++){let K=ee[J];k.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ue=r.convert(K.format,K.colorSpace),Ae=r.convert(K.type),P=w(K.internalFormat,ue,Ae,K.normalized,K.colorSpace,A.isXRRenderTarget===!0),Z=Ct(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Z,P,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,k.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ci(k.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),pt(n.TEXTURE_CUBE_MAP,M);for(let J=0;J<6;J++)if(M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)At(k.__webglFramebuffer[J][K],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else At(k.__webglFramebuffer[J],A,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);R(M)?T(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let J=0,K=ee.length;J<K;J++){let ue=ee[J],Ae=i.get(ue),P=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,Ae.__webglTexture),pt(P,ue),At(k.__webglFramebuffer,A,ue,n.COLOR_ATTACHMENT0+J,P,0),R(ue)&&T(P)}t.unbindTexture()}else{let J=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(J,se.__webglTexture),pt(J,M),M.mipmaps.length>0)for(let K=0;K<M.mipmaps.length;K++)At(k.__webglFramebuffer[K],A,M,n.COLOR_ATTACHMENT0,J,K);else At(k.__webglFramebuffer,A,M,n.COLOR_ATTACHMENT0,J,0);R(M)?T(J):M.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&On(A)}function U(A){let M=A.textures;for(let k=0,se=M.length;k<se;k++){let ee=M[k];if(R(ee)&&ee.mipmapsAutoUpdate===!0){let he=C(A),fe=i.get(ee).__webglTexture;t.bindTexture(he,fe),T(he),t.unbindTexture()}}}let Qn=[];function Rt(A){if(A.samples>0){if(de(A)===!1){let M=A.textures,k=A.width,se=A.height,ee=n.COLOR_BUFFER_BIT,he=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(A),J=M.length>1;if(J)for(let ue=0;ue<M.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let ue=0;ue<M.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ae=i.get(M[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ae,0)}n.blitFramebuffer(0,0,k,se,0,0,k,se,ee,n.NEAREST),l===!0&&(Qn.length=0,Qn.push(n.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Qn.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ue=0;ue<M.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,fe.__webglColorRenderbuffer[ue]);let Ae=i.get(M[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Ae,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let M=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ct(A){return Math.min(s.maxSamples,A.samples)}function de(A){let M=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function ze(A,M){let k=A.colorSpace,se=A.format,ee=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==gi&&k!==bi&&(rt.getTransfer(k)===ut?(se!==Mi||ee!==Rn)&&He("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",k)),M}function Xe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=ie,this.getTextureUnits=Te,this.setTextureUnits=Ee,this.setTexture2D=be,this.setTexture2DArray=Ce,this.setTexture3D=Oe,this.setTextureCube=Se,this.rebindTextures=Kn,this.setupRenderTarget=jn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=On,this.setupFrameBufferTexture=At,this.useMultisampledRTT=de,this.dispose=q}function Tb(n,e){function t(i,s=bi){let r,a=rt.getTransfer(s);if(i===Rn)return n.UNSIGNED_BYTE;if(i===dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===fc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$u)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wu)return n.BYTE;if(i===Xu)return n.SHORT;if(i===na)return n.UNSIGNED_SHORT;if(i===uc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===yi)return n.HALF_FLOAT;if(i===Yu)return n.ALPHA;if(i===Zu)return n.RGB;if(i===Mi)return n.RGBA;if(i===ki)return n.DEPTH_COMPONENT;if(i===Hi)return n.DEPTH_STENCIL;if(i===Ju)return n.RED;if(i===pc)return n.RED_INTEGER;if(i===Ns)return n.RG;if(i===mc)return n.RG_INTEGER;if(i===gc)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xc||i===_c||i===vc||i===yc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mc||i===bc||i===Sc||i===wc||i===Tc||i===go||i===Ec)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Mc||i===bc)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Sc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wc)return r.COMPRESSED_R11_EAC;if(i===Tc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===go)return r.COMPRESSED_RG11_EAC;if(i===Ec)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Nc||i===Dc||i===Uc||i===Fc||i===Oc||i===kc||i===Bc||i===zc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ic)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Dc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zc)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vc||i===Hc||i===Gc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vc)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wc||i===Xc||i===xo||i===qc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Xc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Cb(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,rd(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,b,R,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&g(p,m,T)):m.isMeshMatcapMaterial?(r(p,m),f(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,b,R):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let b=e.get(m),R=b.envMap,T=b.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(T)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,b,R){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*b,p.scale.value=R*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,b){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let b=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Pb(n,e,t,i){let s={},r={};function a(b,R){let T=R.program;i.uniformBlockBinding(b,T,s[b.id])}function o(b,R){let T=s[b.id];T===void 0&&(f(b),T=l(b),s[b.id]=T,b.addEventListener("dispose",p));let C=R.program;i.updateUBOMapping(b,C);let w=e.render.frame;r[b.id]!==w&&(c(b),r[b.id]=w)}function l(b){let R=n.createBuffer(),T=b.__size,C=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,T,C),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(b){let R=s[b.id],T=b.uniforms,C=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let w=0,_=T.length;w<_;w++){let E=T[w];if(Array.isArray(E))for(let F=0,I=E.length;F<I;F++)h(E[F],w,F,C);else h(E,w,0,C)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,R,T,C){if(u(b,R,T,C)===!0){let w=b.__offset,_=b.value;if(Array.isArray(_)){let E=0;for(let F=0;F<_.length;F++){let I=_[F],O=v(I,!0);d(I,b.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,b.__data)}}function d(b,R,T){typeof b=="number"||typeof b=="boolean"?R[T]=b:b.isMatrix3?(R[T]=b.elements[0],R[T+1]=b.elements[1],R[T+2]=b.elements[2],R[T+3]=0,R[T+4]=b.elements[3],R[T+5]=b.elements[4],R[T+6]=b.elements[5],R[T+7]=0,R[T+8]=b.elements[6],R[T+9]=b.elements[7],R[T+10]=b.elements[8],R[T+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-T),T):b.toArray(R,T)}function u(b,R,T,C){let w=b.value,_=R+"_"+T;if(Array.isArray(w)){C[_]===void 0&&(C[_]=[]);let E=C[_],F=!1;for(let I=0;I<w.length;I++)g(w[I],E,I)===!0&&(F=!0);return F}return g(w,C,_)}function g(b,R,T){if(R[T]===void 0)return typeof b=="number"||typeof b=="boolean"?R[T]=b:ArrayBuffer.isView(b)?R[T]=b.slice():R[T]=b.clone(),!0;{let C=R[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return R[T]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(C.equals(b)===!1)return C.copy(b),!0}}return!1}function f(b){let R=b.uniforms,T=0,C=16;for(let _=0,E=R.length;_<E;_++){let F=Array.isArray(R[_])?R[_]:[R[_]];for(let I=0,O=F.length;I<O;I++){let z=F[I],D=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(R[_])||Array.isArray(z.value),q=T;for(let X=0,ne=D.length;X<ne;X++){let Y=D[X],ie=v(Y,V),Te=T%C,Ee=Te%ie.boundary,Qe=Te+Ee;T+=Ee,Qe!==0&&C-Qe<ie.storage&&(T+=C-Qe),X===0&&(q=T),T+=ie.storage}let Q=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Q((T-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}let w=T%C;return w>0&&(T+=C-w),b.__size=T,b.__cache={},this}function v(b,R){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=16,T.storage=48):b.isMatrix4?(T.boundary=16,T.storage=64):b.isTexture?He("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(T.boundary=16,T.storage=b.byteLength):He("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(b){let R=b.target;R.removeEventListener("dispose",p),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:m}}function Lb(){return Gi===null&&(Gi=new Jr(Ib,16,16,Ns,yi),Gi.name="DFG_LUT",Gi.minFilter=en,Gi.magFilter=en,Gi.wrapS=Fi,Gi.wrapT=Fi,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var qx,$x,Yx,Zx,Jx,Kx,jx,Qx,e_,t_,n_,i_,s_,r_,a_,o_,l_,c_,h_,u_,d_,f_,p_,m_,g_,x_,__,v_,y_,M_,b_,S_,w_,T_,E_,A_,R_,C_,P_,I_,L_,N_,D_,U_,F_,O_,k_,B_,z_,V_,H_,G_,W_,X_,q_,$_,Y_,Z_,J_,K_,j_,Q_,ev,tv,nv,iv,sv,rv,av,ov,lv,cv,hv,uv,dv,fv,pv,mv,gv,xv,_v,vv,yv,Mv,bv,Sv,wv,Tv,Ev,Av,Rv,Cv,Pv,Iv,Lv,Nv,Dv,Uv,Fv,Ov,kv,Bv,zv,Vv,Hv,Gv,Wv,Xv,qv,$v,Yv,Zv,Jv,Kv,jv,Qv,ey,ty,ny,iy,sy,ry,ay,oy,ly,cy,hy,uy,dy,fy,py,my,gy,xy,_y,vy,yy,My,by,Sy,wy,Ze,bo,Jc,Ty,xm,Ey,dd,Me,Wi,Yc,Ry,Om,_m,Dy,Uy,km,Bm,Fy,Oy,ky,jc,Zy,zm,Vm,Hm,Gm,Wm,Xm,vm,ym,Mm,bm,Sm,fd,pd,md,hd,sa,kM,BM,Em,GM,Zc,ZM,KM,QM,tb,ib,ab,xd,_d,pb,_b,vb,yb,Mb,Um,yo,ud,Eb,Ab,vd,yd,Rb,qm,Ib,Gi,Qc,Pn=Ft(()=>{cd();cd();qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$x=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jx=`#ifdef USE_AOMAP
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
#endif`,Qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e_=`#ifdef USE_BATCHING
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
#endif`,t_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,i_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,r_=`#ifdef USE_IRIDESCENCE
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
#endif`,a_=`#ifdef USE_BUMPMAP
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,m_=`#define PI 3.141592653589793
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
} // validated`,g_=`vec3 transformedNormal = objectNormal;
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
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,__=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L_=`#ifdef USE_GRADIENTMAP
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
}`,N_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,O_=`#ifdef USE_ANISOTROPY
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
#endif`,k_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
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
#endif`,G_=`uniform sampler2D dfgLUT;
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
}`,W_=`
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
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
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,j_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Q_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ev=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tv=`#if defined( USE_POINTS_UV )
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
#endif`,nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,iv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rv=`#if defined( USE_MORPHCOLORS )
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
#endif`,av=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ov=`#ifdef USE_MORPHTARGETS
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
#endif`,lv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pv=`#ifdef USE_NORMALMAP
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
#endif`,mv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_v=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,vv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ev=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pv=`float getShadowMask() {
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
}`,Iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lv=`#ifdef USE_SKINNING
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
#endif`,Nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ov=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#ifdef USE_TRANSMISSION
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
#endif`,Vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,qv=`uniform sampler2D t2D;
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
}`,$v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yv=`uniform float backgroundBlurriness;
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
}`,Zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kv=`#include <common>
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
}`,jv=`#if DEPTH_PACKING == 3200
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
}`,Qv=`#define DISTANCE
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
}`,ey=`#define DISTANCE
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
}`,ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iy=`uniform float scale;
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
}`,sy=`uniform vec3 diffuse;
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
}`,ry=`#include <common>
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
}`,ay=`uniform vec3 diffuse;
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
}`,oy=`#define LAMBERT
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
}`,ly=`#define LAMBERT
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
}`,cy=`#define MATCAP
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
}`,hy=`#define MATCAP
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
}`,uy=`#define NORMAL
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
}`,dy=`#define NORMAL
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
}`,fy=`#define PHONG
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
}`,py=`#define PHONG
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
}`,my=`#define STANDARD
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
}`,gy=`#define STANDARD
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
}`,xy=`#define TOON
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
}`,_y=`#define TOON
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
}`,vy=`uniform float size;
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
}`,yy=`uniform vec3 diffuse;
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
}`,My=`#include <common>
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
}`,by=`uniform vec3 color;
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
}`,Sy=`uniform float rotation;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:qx,alphahash_pars_fragment:$x,alphamap_fragment:Yx,alphamap_pars_fragment:Zx,alphatest_fragment:Jx,alphatest_pars_fragment:Kx,aomap_fragment:jx,aomap_pars_fragment:Qx,batching_pars_vertex:e_,batching_vertex:t_,begin_vertex:n_,beginnormal_vertex:i_,bsdfs:s_,iridescence_fragment:r_,bumpmap_pars_fragment:a_,clipping_planes_fragment:o_,clipping_planes_pars_fragment:l_,clipping_planes_pars_vertex:c_,clipping_planes_vertex:h_,color_fragment:u_,color_pars_fragment:d_,color_pars_vertex:f_,color_vertex:p_,common:m_,defaultnormal_vertex:g_,displacementmap_pars_vertex:x_,displacementmap_vertex:__,emissivemap_fragment:v_,emissivemap_pars_fragment:y_,colorspace_fragment:M_,colorspace_pars_fragment:b_,envmap_fragment:S_,envmap_common_pars_fragment:w_,envmap_pars_fragment:T_,envmap_pars_vertex:E_,envmap_physical_pars_fragment:O_,envmap_vertex:A_,fog_vertex:R_,fog_pars_vertex:C_,fog_fragment:P_,fog_pars_fragment:I_,gradientmap_pars_fragment:L_,lightmap_pars_fragment:N_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:U_,lights_pars_begin:F_,lights_toon_fragment:k_,lights_toon_pars_fragment:B_,lights_phong_fragment:z_,lights_phong_pars_fragment:V_,lights_physical_fragment:H_,lights_physical_pars_fragment:G_,lights_fragment_begin:W_,lights_fragment_maps:X_,lights_fragment_end:q_,lightprobes_pars_fragment:$_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:Z_,logdepthbuf_pars_vertex:J_,logdepthbuf_vertex:K_,map_fragment:j_,map_pars_fragment:Q_,map_particle_fragment:ev,map_particle_pars_fragment:tv,metalnessmap_fragment:nv,metalnessmap_pars_fragment:iv,morphinstance_vertex:sv,morphcolor_vertex:rv,morphnormal_vertex:av,morphtarget_pars_vertex:ov,morphtarget_vertex:lv,normal_fragment_begin:cv,normal_fragment_maps:hv,normal_pars_fragment:uv,normal_pars_vertex:dv,normal_vertex:fv,normalmap_pars_fragment:pv,clearcoat_normal_fragment_begin:mv,clearcoat_normal_fragment_maps:gv,clearcoat_pars_fragment:xv,iridescence_pars_fragment:_v,opaque_fragment:vv,packing:yv,premultiplied_alpha_fragment:Mv,project_vertex:bv,dithering_fragment:Sv,dithering_pars_fragment:wv,roughnessmap_fragment:Tv,roughnessmap_pars_fragment:Ev,shadowmap_pars_fragment:Av,shadowmap_pars_vertex:Rv,shadowmap_vertex:Cv,shadowmask_pars_fragment:Pv,skinbase_vertex:Iv,skinning_pars_vertex:Lv,skinning_vertex:Nv,skinnormal_vertex:Dv,specularmap_fragment:Uv,specularmap_pars_fragment:Fv,tonemapping_fragment:Ov,tonemapping_pars_fragment:kv,transmission_fragment:Bv,transmission_pars_fragment:zv,uv_pars_fragment:Vv,uv_pars_vertex:Hv,uv_vertex:Gv,worldpos_vertex:Wv,background_vert:Xv,background_frag:qv,backgroundCube_vert:$v,backgroundCube_frag:Yv,cube_vert:Zv,cube_frag:Jv,depth_vert:Kv,depth_frag:jv,distance_vert:Qv,distance_frag:ey,equirect_vert:ty,equirect_frag:ny,linedashed_vert:iy,linedashed_frag:sy,meshbasic_vert:ry,meshbasic_frag:ay,meshlambert_vert:oy,meshlambert_frag:ly,meshmatcap_vert:cy,meshmatcap_frag:hy,meshnormal_vert:uy,meshnormal_frag:dy,meshphong_vert:fy,meshphong_frag:py,meshphysical_vert:my,meshphysical_frag:gy,meshtoon_vert:xy,meshtoon_frag:_y,points_vert:vy,points_frag:yy,shadow_vert:My,shadow_frag:by,sprite_vert:Sy,sprite_frag:wy},bo=class extends vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kr(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:sr});r.uniforms.tEquirect.value=t;let a=new Ot(s,r),o=t.minFilter;return t.minFilter===as&&(t.minFilter=en),new Qr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Jc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new Ot(new Kr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===rs||e.mapping===Ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Ty=256,xm=256,Ey=512,dd=class{constructor(e){this._cubeMapGenerator=new Jc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(vo(6/r),16),Ty),o=Math.min(2*a,xm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Kc(a,!1,!1),i.texture.minFilter=en);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ay());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===rs||e.mapping===Ls?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(vo(s),xm),Ey);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Kc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Me={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Wi={basic:{uniforms:hn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:hn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:hn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:hn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:hn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ye(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:hn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:hn([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:hn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:hn([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:hn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:hn([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:hn([Me.common,Me.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:hn([Me.lights,Me.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Wi.physical={uniforms:hn([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};Yc={r:0,b:0,g:0},Ry=new mt,Om=new We;Om.set(-1,0,0,0,1,0,0,0,1);_m=256,Dy=3,Uy=20,km=256,Bm=16,Fy=3,Oy=new N,ky=new Ye,jc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Jc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Oy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,f=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(ky));let p=new Qr(i,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=f,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(_m,vo(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Ls?this._setSize(e.image.length===0?_m:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Kc(e,!1,!1),i=Math.log2(e)-Dy;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=By(),this._integrationMaterial=zy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Fy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(km*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Vy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};Zy={[Fu]:"LINEAR_TONE_MAPPING",[Ou]:"REINHARD_TONE_MAPPING",[ku]:"CINEON_TONE_MAPPING",[Bu]:"ACES_FILMIC_TONE_MAPPING",[zu]:"AGX_TONE_MAPPING",[Vu]:"NEUTRAL_TONE_MAPPING",[lo]:"CUSTOM_TONE_MAPPING"};zm=new Tn,Vm=new xi(1,1),Hm=new eo(1),Gm=new Ya,Wm=new Xl,Xm=new Qa,vm=[],ym=[],Mm=new Float32Array(16),bm=new Float32Array(9),Sm=new Float32Array(4);fd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gM(t.type)}},pd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=FM(t.type)}},md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},hd=/(\w+)(\])?(\[|\.)?/g;sa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);OM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};kM=37297,BM=0;Em=new We;GM={[Fu]:"Linear",[Ou]:"Reinhard",[ku]:"Cineon",[Bu]:"ACESFilmic",[zu]:"AgX",[Vu]:"Neutral",[lo]:"Custom"};Zc=new N;ZM=/^[ \t]*#include +<([\w\d./]+)>/gm;KM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;QM={[ir]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};tb={[Ls]:"ENVMAP_MODE_REFRACTION"};ib={[Uu]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Zp]:"ENVMAP_BLENDING_ADD"};ab=0,xd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new _d(e),t.set(e,i)),i}},_d=class{constructor(e){this.id=ab++,this.code=e,this.usedTimes=0}};pb=0;_b=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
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
}`,yb=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Mb=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Um=new mt,yo=new N,ud=new N;Eb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ab=`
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

}`,vd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new to(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new cn({vertexShader:Eb,fragmentShader:Ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yd=class extends Bi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,g=null,f=null,v=typeof XRWebGLBinding<"u",p=new vd,m={},b=t.getContextAttributes(),R=null,T=null,C=[],w=[],_=new qe,E=null,F=null,I=new xn;I.viewport=new xt;let O=new xn;O.viewport=new xt;let z=[I,O],D=new cc,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let be=C[j];return be===void 0&&(be=new $r,C[j]=be),be.getTargetRaySpace()},this.getControllerGrip=function(j){let be=C[j];return be===void 0&&(be=new $r,C[j]=be),be.getGripSpace()},this.getHand=function(j){let be=C[j];return be===void 0&&(be=new $r,C[j]=be),be.getHandSpace()};function Q(j){let be=w.indexOf(j.inputSource);if(be===-1)return;let Ce=C[be];Ce!==void 0&&(Ce.update(j.inputSource,j.frame,c||a),Ce.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ne);for(let j=0;j<C.length;j++){let be=w[j];be!==null&&(w[j]=null,C[j].disconnect(be))}V=null,q=null,p.reset();for(let j in m)delete m[j];if(e.setRenderTarget(R),g=null,u=null,d=null,s=null,T=null,Qe.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),F!==null){let j=F.camera;j.fov=F.fov,j.zoom=F.zoom,j.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,i.isPresenting===!0&&He("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&He("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ne),b.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Oe=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=b.stencil?Hi:ki,Oe=b.stencil?ar:vi);let $e={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer($e),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new vn(u.textureWidth,u.textureHeight,{format:Mi,type:Rn,depthTexture:new xi(u.textureWidth,u.textureHeight,Oe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new vn(g.framebufferWidth,g.framebufferHeight,{format:Mi,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ne(j){for(let be=0;be<j.removed.length;be++){let Ce=j.removed[be],Oe=w.indexOf(Ce);Oe>=0&&(w[Oe]=null,C[Oe].disconnect(Ce))}for(let be=0;be<j.added.length;be++){let Ce=j.added[be],Oe=w.indexOf(Ce);if(Oe===-1){for(let $e=0;$e<C.length;$e++)if($e>=w.length){w.push(Ce),Oe=$e;break}else if(w[$e]===null){w[$e]=Ce,Oe=$e;break}if(Oe===-1)break}let Se=C[Oe];Se&&Se.connect(Ce)}}function Y(j,be){be===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(be.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let be=j.near,Ce=j.far;p.texture!==null&&(p.depthNear>0&&(be=p.depthNear),p.depthFar>0&&(Ce=p.depthFar)),D.near=O.near=I.near=be,D.far=O.far=I.far=Ce,(V!==D.near||q!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,q=D.far),D.layers.mask=j.layers.mask|6,I.layers.mask=D.layers.mask&-5,O.layers.mask=D.layers.mask&-3;let Oe=j.parent,Se=D.cameras;Y(D,Oe);for(let $e=0;$e<Se.length;$e++)Y(Se[$e],Oe);D.projectionMatrix.copy(I.projectionMatrix),D.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&j.isPerspectiveCamera&&(F={camera:j,fov:j.fov,zoom:j.zoom}),ie(j,D,Oe)};function ie(j,be,Ce){Ce===null?j.matrix.copy(be.matrixWorld):(j.matrix.copy(Ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(be.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(be.projectionMatrix),j.projectionMatrixInverse.copy(be.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Wr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(j){l=j,u!==null&&(u.fixedFoveation=j),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(j){return m[j]};let Te=null;function Ee(j,be){if(h=be.getViewerPose(c||a),f=be,h!==null){let Ce=h.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let Oe=!1;Ce.length!==D.cameras.length&&(D.cameras.length=0,Oe=!0);for(let Be=0;Be<Ce.length;Be++){let pt=Ce[Be],Et=null;if(g!==null)Et=g.getViewport(pt);else{let jt=d.getViewSubImage(u,pt);Et=jt.viewport,Be===0&&(e.setRenderTargetTextures(T,jt.colorTexture,jt.depthStencilTexture),e.setRenderTarget(T))}let it=z[Be];it===void 0&&(it=new xn,it.layers.enable(Be),it.viewport=new xt,z[Be]=it),it.matrix.fromArray(pt.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(pt.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Et.x,Et.y,Et.width,Et.height),Be===0&&(D.matrix.copy(it.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Oe===!0&&D.cameras.push(it)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();let Be=d.getDepthInformation(Ce[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,s.renderState)}if(Se&&Se.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let Be=0;Be<Ce.length;Be++){let pt=Ce[Be].camera;if(pt){let Et=m[pt];Et||(Et=new to,m[pt]=Et);let it=d.getCameraImage(pt);Et.sourceTexture=it}}}}for(let Ce=0;Ce<C.length;Ce++){let Oe=w[Ce],Se=C[Ce];Oe!==null&&Se!==void 0&&Se.update(Oe,be,c||a)}Te&&Te(j,be),be.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:be}),f=null}let Qe=new Fm;Qe.setAnimationLoop(Ee),this.setAnimationLoop=function(j){Te=j},this.dispose=function(){}}},Rb=new mt,qm=new We;qm.set(-1,0,0,0,1,0,0,0,1);Ib=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;Qc=class{constructor(e={}){let{canvas:t=am(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:g=Rn}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let v=g,p=new Set([gc,mc,pc]),m=new Set([Rn,vi,na,ar,dc,fc]),b=new Uint32Array(4),R=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,_=[],E=[],F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,O=!1,z=null,D=null,V=null,q=null;this._outputColorSpace=Xt;let Q=0,X=0,ne=null,Y=-1,ie=null,Te=new xt,Ee=new xt,Qe=null,j=new Ye(0),be=0,Ce=t.width,Oe=t.height,Se=1,$e=null,Bt=null,Be=new xt(0,0,Ce,Oe),pt=new xt(0,0,Ce,Oe),Et=!1,it=new Rs,jt=new $l,It=!1,Jn=!1,At=new mt,ci=new N,Qt=new xt,On={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Kn=!1;function jn(){return ne===null?Se:1}let U=i;function Qn(S,L){return t.getContext(S,L)}let Rt,Ct,de,Gt,ze,Xe,A,M,k,se,ee,he,fe,J,K,ue,Ae,P,Z,re,le,xe,ve;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ye,!1),U===null){let L="webgl2";if(U=Qn(L,S),U===null)throw Qn(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(S){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ke("WebGLRenderer: "+S.message),S}function Ve(){Rt=new Gy(U),Rt.init(),le=new Tb(U,Rt),Ct=new Ly(U,Rt,e,le),de=new Sb(U,Rt),Ct.reversedDepthBuffer&&u&&de.buffers.depth.setReversed(!0),D=U.createFramebuffer(),V=U.createFramebuffer(),q=U.createFramebuffer(),Gt=new qy(U),ze=new cb,Xe=new wb(U,Rt,de,ze,Ct,le,Gt),A=new Hy(I),M=new Xx(U),xe=new Py(U,M),k=new Wy(U,M,Gt,xe),se=new Yy(U,k,M,xe,Gt),P=new $y(U,Ct,Xe),K=new Ny(ze),ee=new lb(I,A,Rt,Ct,xe,K),he=new Cb(I,ze),fe=new ub,J=new xb(Rt),Ae=new Cy(I,A,de,se,f,l),ue=new bb(I,se,Ct),ve=new Pb(U,Gt,Ct,de),Z=new Iy(U,Rt,Gt),re=new Xy(U,Rt,Gt),Gt.programs=ee.programs,I.capabilities=Ct,I.extensions=Rt,I.properties=ze,I.renderLists=fe,I.shadowMap=ue,I.state=de,I.info=Gt}v!==Rn&&(F=new Jy(v,t.width,t.height,o,s,r));let ae=new yd(I,U);this.xr=ae,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let S=Rt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Rt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(S){S===void 0||S===Se||(Se=S,this.setSize(Ce,Oe,!1))},this.getSize=function(S){return S.set(Ce,Oe)},this.setSize=function(S,L,W=!0){if(ae.isPresenting){He("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=S,Oe=L,t.width=Math.floor(S*Se),t.height=Math.floor(L*Se),W===!0&&(t.style.width=S+"px",t.style.height=L+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.getDrawingBufferSize=function(S){return S.set(Ce*Se,Oe*Se).floor()},this.setDrawingBufferSize=function(S,L,W){Ce=S,Oe=L,Se=W,t.width=Math.floor(S*W),t.height=Math.floor(L*W),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,L)},this.setEffects=function(S){if(v===Rn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let L=0;L<S.length;L++)if(S[L].isOutputPass===!0){He("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Te)},this.getViewport=function(S){return S.copy(Be)},this.setViewport=function(S,L,W,B){S.isVector4?Be.set(S.x,S.y,S.z,S.w):Be.set(S,L,W,B),de.viewport(Te.copy(Be).multiplyScalar(jn()).round())},this.getScissor=function(S){return S.copy(pt)},this.setScissor=function(S,L,W,B){S.isVector4?pt.set(S.x,S.y,S.z,S.w):pt.set(S,L,W,B),de.scissor(Ee.copy(pt).multiplyScalar(jn()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(S){de.setScissorTest(Et=S)},this.setOpaqueSort=function(S){$e=S},this.setTransparentSort=function(S){Bt=S},this.getClearColor=function(S){return S.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(S=!0,L=!0,W=!0){let B=0;if(S){let H=!1;if(ne!==null){let pe=ne.texture.format;H=p.has(pe)}if(H){let pe=ne.texture.type,Pe=m.has(pe),me=Ae.getClearColor(),we=Ae.getClearAlpha(),Ue=me.r,Ge=me.g,st=me.b;Pe?(b[0]=Ue,b[1]=Ge,b[2]=st,b[3]=we,U.clearBufferuiv(U.COLOR,0,b)):(R[0]=Ue,R[1]=Ge,R[2]=st,R[3]=we,U.clearBufferiv(U.COLOR,0,R))}else B|=U.COLOR_BUFFER_BIT}L&&(B|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(B|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&U.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),z=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),F!==null&&F.dispose(),Ae.dispose(),fe.dispose(),J.dispose(),Xe.dispose(),ze.dispose(),A.dispose(),se.dispose(),k.dispose(),xe.dispose(),ve.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Hf),ae.removeEventListener("sessionend",Gf),Ys.stop()};function Je(S){S.preventDefault(),td("WebGLRenderer: Context Lost."),O=!0}function Ne(){td("WebGLRenderer: Context Restored."),O=!1;let S=Gt.autoReset,L=ue.enabled,W=ue.autoUpdate,B=ue.needsUpdate,H=ue.type;Ve(),Gt.autoReset=S,ue.enabled=L,ue.autoUpdate=W,ue.needsUpdate=B,ue.type=H}function ye(S){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ke(S){let L=S.target;L.removeEventListener("dispose",Ke),zt(L)}function zt(S){hi(S),ze.remove(S)}function hi(S){let L=ze.get(S).programs;L!==void 0&&(L.forEach(function(W){ee.releaseProgram(W)}),(S.isShaderMaterial||S.isNodeMaterial)&&ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,L,W,B,H,pe){L===null&&(L=On);let Pe=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=W0(S,L,W,B,H);de.setMaterial(B,Pe);let we=W.index,Ue=1;if(B.wireframe===!0){if(we=k.getWireframeAttribute(W),we===void 0)return;Ue=2}let Ge=W.drawRange,st=W.attributes.position,Le=Ge.start*Ue,je=(Ge.start+Ge.count)*Ue;pe!==null&&(Le=Math.max(Le,pe.start*Ue),je=Math.min(je,(pe.start+pe.count)*Ue)),we!==null?(Le=Math.max(Le,0),je=Math.min(je,we.count)):st!=null&&(Le=Math.max(Le,0),je=Math.min(je,st.count));let Lt=je-Le;if(Lt<0||Lt===1/0)return;xe.setup(H,B,me,W,we);let Mt,vt=Z;if(we!==null&&(Mt=M.get(we),vt=re,vt.setIndex(Mt)),H.isMesh)B.wireframe===!0?(de.setLineWidth(B.wireframeLinewidth*jn()),vt.setMode(U.LINES)):vt.setMode(U.TRIANGLES);else if(H.isLine){let sn=B.linewidth;sn===void 0&&(sn=1),de.setLineWidth(sn*jn()),H.isLineSegments?vt.setMode(U.LINES):H.isLineLoop?vt.setMode(U.LINE_LOOP):vt.setMode(U.LINE_STRIP)}else H.isPoints?vt.setMode(U.POINTS):H.isSprite&&vt.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))vt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let sn=H._multiDrawStarts,Ie=H._multiDrawCounts,gn=H._multiDrawCount,ct=we?M.get(we).bytesPerElement:1,Zs=ze.get(B).currentProgram.getUniforms();for(let rn=0;rn<gn;rn++)Zs.setValue(U,"_gl_DrawID",rn),vt.render(sn[rn]/ct,Ie[rn])}else if(H.isInstancedMesh)vt.renderInstances(Le,Lt,H.count);else if(W.isInstancedBufferGeometry){let sn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ie=Math.min(W.instanceCount,sn);vt.renderInstances(Le,Lt,Ie)}else vt.render(Le,Lt)};function Vf(S,L,W,B){z!==null&&S.isNodeMaterial&&z.setObject(B,S),It===!0&&K.setState(S,W,!1),S.transparent===!0&&S.side===An&&S.forceSinglePass===!1?(S.side=Mn,S.needsUpdate=!0,ka(S,L,B),S.side=_i,S.needsUpdate=!0,ka(S,L,B),S.side=An):ka(S,L,B)}this.compile=function(S,L,W=null){W===null&&(W=S),z!==null&&z.renderStart(S,L,W),w=J.get(W),w.init(L),E.push(w),W.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),S!==W&&S.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),z!==null&&z.updateLights(w.state.lightsArray),Jn=this.localClippingEnabled,It=K.init(this.clippingPlanes,Jn),It===!0&&K.setGlobalState(this.clippingPlanes,L),z!==null&&ue.render(w.state.shadowsArray,W,L);let B=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Pe=0;Pe<pe.length;Pe++){let me=pe[Pe];Vf(me,W,L,H),B.add(me)}else Vf(pe,W,L,H),B.add(pe)}),w=E.pop(),z!==null&&z.renderEnd(),B},this.compileAsync=function(S,L,W=null){let B=this.compile(S,L,W);return new Promise(H=>{function pe(){if(B.forEach(function(Pe){let we=ze.get(Pe).currentProgram;(we===void 0||we.isReady())&&B.delete(Pe)}),B.size===0){H(S);return}setTimeout(pe,10)}Rt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Kh=null;function H0(S){Kh&&Kh(S)}function Hf(){Ys.stop()}function Gf(){Ys.start()}let Ys=new Fm;Ys.setAnimationLoop(H0),typeof self<"u"&&Ys.setContext(self),this.setAnimationLoop=function(S){Kh=S,ae.setAnimationLoop(S),S===null?Ys.stop():Ys.start()},ae.addEventListener("sessionstart",Hf),ae.addEventListener("sessionend",Gf),this.render=function(S,L){if(L!==void 0&&L.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;z!==null&&z.renderStart(S,L);let W=ae.enabled===!0&&ae.isPresenting===!0,B=F!==null&&(ne===null||W)&&F.begin(I,ne);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(L),L=ae.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,L,ne),w=J.get(S,E.length),w.init(L),w.state.textureUnits=Xe.getTextureUnits(),E.push(w),At.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?jt.setFromArrayCamera(L):it.setFromProjectionMatrix(At,ti,L.reversedDepth),Jn=this.localClippingEnabled,It=K.init(this.clippingPlanes,Jn),C=fe.get(S,_.length),C.init(),_.push(C),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Pe=I.xr.getDepthSensingMesh();Pe!==null&&jh(Pe,L,-1/0,I.sortObjects)}jh(S,L,0,I.sortObjects),C.finish(),z!==null&&z.updateLights(w.state.lightsArray),I.sortObjects===!0&&C.sort($e,Bt),Kn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Kn&&Ae.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),It===!0&&K.beginShadows();let H=w.state.shadowsArray;if(ue.render(H,S,L),It===!0&&K.endShadows(),(B&&F.hasRenderPass())===!1){let Pe=C.opaque,me=C.transmissive;if(w.setupLights(),L.isArrayCamera){let we=L.cameras;if(me.length>0)for(let Ue=0,Ge=we.length;Ue<Ge;Ue++){let st=we[Ue];Xf(Pe,me,S,st)}Kn&&Ae.render(S);for(let Ue=0,Ge=we.length;Ue<Ge;Ue++){let st=we[Ue];Wf(C,S,st,st.viewport)}}else me.length>0&&Xf(Pe,me,S,L),Kn&&Ae.render(S),Wf(C,S,L)}ne!==null&&X===0&&(Xe.updateMultisampleRenderTarget(ne),Xe.updateRenderTargetMipmap(ne)),B&&F.end(I),S.isScene===!0&&S.onAfterRender(I,S,L),xe.resetDefaultState(),Y=-1,ie=null,E.pop(),E.length>0?(w=E[E.length-1],Xe.setTextureUnits(w.state.textureUnits),It===!0&&K.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?C=_[_.length-1]:C=null,z!==null&&z.renderEnd()};function jh(S,L,W,B){if(S.visible===!1)return;if(S.layers.test(L.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(L);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Pe=L.isArrayCamera?jt:it;if(!S.frustumCulled||S.intersectsFrustum(Pe)){B&&Qt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(At);let me=se.update(S),we=S.material;we.visible&&C.push(S,me,we,W,Qt.z,null,L)}}else if(S.isMesh||S.isLine||S.isPoints){let Pe=L.isArrayCamera?jt:it;if(!S.frustumCulled||S.intersectsFrustum(Pe)){let me=se.update(S),we=S.material;if(B&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Qt.copy(S.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Qt.copy(me.boundingSphere.center)),Qt.applyMatrix4(S.matrixWorld).applyMatrix4(At)),Array.isArray(we)){let Ue=me.groups;for(let Ge=0,st=Ue.length;Ge<st;Ge++){let Le=Ue[Ge],je=we[Le.materialIndex];je&&je.visible&&C.push(S,me,je,W,Qt.z,Le,L)}}else we.visible&&C.push(S,me,we,W,Qt.z,null,L)}}}let pe=S.children;for(let Pe=0,me=pe.length;Pe<me;Pe++)jh(pe[Pe],L,W,B)}function Wf(S,L,W,B){let{opaque:H,transmissive:pe,transparent:Pe}=S;w.setupLightsView(W),It===!0&&K.setGlobalState(I.clippingPlanes,W),B&&de.viewport(Te.copy(B)),H.length>0&&al(H,L,W),pe.length>0&&al(pe,L,W),Pe.length>0&&al(Pe,L,W),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function Xf(S,L,W,B){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){let Le=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new vn(1,1,{generateMipmaps:!0,type:Le?yi:Rn,minFilter:as,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let pe=w.state.transmissionRenderTarget[B.id],Pe=B.viewport||Te;pe.setSize(Pe.z*I.transmissionResolutionScale,Pe.w*I.transmissionResolutionScale);let me=I.getRenderTarget(),we=I.getActiveCubeFace(),Ue=I.getActiveMipmapLevel();I.setRenderTarget(pe),I.getClearColor(j),be=I.getClearAlpha(),be<1&&I.setClearColor(16777215,.5),I.clear(),Kn&&Ae.render(W);let Ge=I.toneMapping;I.toneMapping=Vi;let st=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),It===!0&&K.setGlobalState(I.clippingPlanes,B),al(S,W,B),Xe.updateMultisampleRenderTarget(pe),Xe.updateRenderTargetMipmap(pe),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let je=0,Lt=L.length;je<Lt;je++){let Mt=L[je],{object:vt,geometry:sn,material:Ie,group:gn}=Mt;if(Ie.side===An&&vt.layers.test(B.layers)){let ct=Ie.side;Ie.side=Mn,Ie.needsUpdate=!0,qf(vt,W,B,sn,Ie,gn),Ie.side=ct,Ie.needsUpdate=!0,Le=!0}}Le===!0&&(Xe.updateMultisampleRenderTarget(pe),Xe.updateRenderTargetMipmap(pe))}I.setRenderTarget(me,we,Ue),I.setClearColor(j,be),st!==void 0&&(B.viewport=st),I.toneMapping=Ge}function al(S,L,W){let B=L.isScene===!0?L.overrideMaterial:null;for(let H=0,pe=S.length;H<pe;H++){let Pe=S[H],{object:me,geometry:we,group:Ue}=Pe,Ge=Pe.material;Ge.allowOverride===!0&&B!==null&&(Ge=B),me.layers.test(W.layers)&&qf(me,L,W,we,Ge,Ue)}}function qf(S,L,W,B,H,pe){z!==null&&H.isNodeMaterial&&z.setObject(S,H),S.onBeforeRender(I,L,W,B,H,pe),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(I,L,W,B,S,pe),H.transparent===!0&&H.side===An&&H.forceSinglePass===!1?(H.side=Mn,H.needsUpdate=!0,I.renderBufferDirect(W,L,B,H,S,pe),H.side=_i,H.needsUpdate=!0,I.renderBufferDirect(W,L,B,H,S,pe),H.side=An):I.renderBufferDirect(W,L,B,H,S,pe),S.onAfterRender(I,L,W,B,H,pe)}function $f(S){let L=0;for(let W of S)W.texture!==null&&L++;return L}function ka(S,L,W){L.isScene!==!0&&(L=On);let B=ze.get(S),H=w.state.lights,pe=w.state.shadowsArray,Pe=H.state.version,me=ee.getParameters(S,H.state,pe,L,W,w.state.lightProbeGridArray),we=ee.getProgramCacheKey(me),Ue=B.programs;B.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?L.environment:null,B.fog=L.fog;let Ge=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;B.envMap=A.get(S.envMap||B.environment,Ge),B.envMapRotation=B.environment!==null&&S.envMap===null?L.environmentRotation:S.envMapRotation,Ue===void 0&&(S.addEventListener("dispose",Ke),Ue=new Map,B.programs=Ue,B.programVariants=new Map);let st=Ue.get(we);if(st!==void 0){if(B.currentProgram===st&&B.lightsStateVersion===Pe)return Zf(S,me),st}else me.uniforms=ee.getUniforms(S),z!==null&&S.isNodeMaterial&&z.build(S,W,me),S.onBeforeCompile(me,I),st=ee.acquireProgram(me,we),Ue.set(we,st),B.uniforms=me.uniforms;let Le=B.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Le.clippingPlanes=K.uniform),Zf(S,me),B.needsLights=q0(S),B.lightsStateVersion=Pe,B.needsLights&&(Le.ambientLightColor.value=H.state.ambient,Le.sunLights.value=H.state.sun,Le.sunLightShadows.value=H.state.sunShadow,Le.directionalLights.value=H.state.directional,Le.directionalLightShadows.value=H.state.directionalShadow,Le.spotLights.value=H.state.spot,Le.spotLightShadows.value=H.state.spotShadow,Le.rectAreaLights.value=H.state.rectArea,Le.ltc_1.value=H.state.rectAreaLTC1,Le.ltc_2.value=H.state.rectAreaLTC2,Le.pointLights.value=H.state.point,Le.pointLightShadows.value=H.state.pointShadow,Le.hemisphereLights.value=H.state.hemi,Le.sunShadowMatrix.value=H.state.sunShadowMatrix,Le.sunShadowCascade.value=H.state.sunShadowCascade,Le.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Le.spotLightMatrix.value=H.state.spotLightMatrix,Le.spotLightMap.value=H.state.spotLightMap,Le.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=$f(w.state.lightProbeGridArray),B.currentProgram=st,B.uniformsList=null,st}function G0(S,L,W,B,H){let pe=ze.get(S),Pe=pe.currentProgram.id+","+B+","+H,me=pe.programVariants.get(Pe);return me===void 0?(me=ka(S,L,W),pe.programVariants.set(Pe,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=B,pe.toneMapping=H),me}function Yf(S){if(S.uniformsList===null){let L=S.currentProgram.getUniforms();S.uniformsList=sa.seqWithValue(L.seq,S.uniforms)}return S.uniformsList}function Zf(S,L){let W=ze.get(S);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function W0(S,L,W,B,H){L.isScene!==!0&&(L=On),Xe.resetTextureUnits();let pe=L.fog,Pe=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?L.environment:null,me=ne===null?I.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:rt.workingColorSpace,we=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ue=A.get(B.envMap||Pe,we),Ge=B.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,st=!!W.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Le=!!W.morphAttributes.position,je=!!W.morphAttributes.normal,Lt=!!W.morphAttributes.color,Mt=Vi;B.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Mt=I.toneMapping);let vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,sn=vt!==void 0?vt.length:0,Ie=ze.get(B),gn=w.state.lights;if(It===!0&&(Jn===!0||S!==ie)){let bt=S===ie&&B.id===Y;K.setState(B,S,bt)}let ct=!1,Zs=!1;B.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==gn.state.version||H.isBatchedMesh&&Ie.batching===!1||!H.isBatchedMesh&&Ie.batching===!0||H.isBatchedMesh&&Ie.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ie.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ie.instancing===!1||!H.isInstancedMesh&&Ie.instancing===!0||H.isSkinnedMesh&&Ie.skinning===!1||!H.isSkinnedMesh&&Ie.skinning===!0||H.isInstancedMesh&&Ie.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ie.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ie.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ie.instancingMorph===!1&&H.morphTexture!==null||Ie.envMap!==Ue||B.fog===!0&&Ie.fog!==pe||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==K.numPlanes||Ie.numIntersection!==K.numIntersection)||Ie.vertexAlphas!==Ge||Ie.vertexTangents!==st||Ie.morphTargets!==Le||Ie.morphNormals!==je||Ie.morphColors!==Lt||Ie.morphTargetsCount!==sn||Ie.numLightProbeGrids!==$f(w.state.lightProbeGridArray)?ct=!0:(Ie.outputColorSpace!==me||Ie.toneMapping!==Mt)&&(Zs=!0):(ct=!0,Ie.__version=B.version);let rn=Ie.currentProgram;(ct===!0||Zs===!0)&&(rn=Zs===!0?G0(B,L,H,me,Mt):ka(B,L,H),z&&B.isNodeMaterial&&z.onUpdateProgram(B,rn,Ie));let ol=!1,bs=!1,Js=!1,lt=rn.getUniforms(),Zt=Ie.uniforms;if(de.useProgram(rn.program)&&(ol=!0,bs=!0,Js=!0),B.id!==Y&&(Y=B.id,bs=!0),ol||ie!==S){de.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),lt.setValue(U,"projectionMatrix",S.projectionMatrix),lt.setValue(U,"viewMatrix",S.matrixWorldInverse);let Wt=lt.map.cameraPosition;Wt!==void 0&&Wt.setValue(U,ci.setFromMatrixPosition(S.matrixWorld)),Ct.logarithmicDepthBuffer&&lt.setValue(U,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&lt.setValue(U,"isOrthographic",S.isOrthographicCamera===!0),ie!==S&&(ie=S,bs=!0,Js=!0)}if(Ie.needsLights&&(gn.state.sunShadowMap.length>0&&lt.setValue(U,"sunShadowMap",gn.state.sunShadowMap,Xe),gn.state.directionalShadowMap.length>0&&lt.setValue(U,"directionalShadowMap",gn.state.directionalShadowMap,Xe),gn.state.spotShadowMap.length>0&&lt.setValue(U,"spotShadowMap",gn.state.spotShadowMap,Xe),gn.state.pointShadowMap.length>0&&lt.setValue(U,"pointShadowMap",gn.state.pointShadowMap,Xe)),H.isSkinnedMesh){lt.setOptional(U,H,"bindMatrix"),lt.setOptional(U,H,"bindMatrixInverse");let bt=H.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),lt.setValue(U,"boneTexture",bt.boneTexture,Xe))}H.isBatchedMesh&&(lt.setOptional(U,H,"batchingTexture"),lt.setValue(U,"batchingTexture",H._matricesTexture,Xe),lt.setOptional(U,H,"batchingIdTexture"),lt.setValue(U,"batchingIdTexture",H._indirectTexture,Xe),lt.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&lt.setValue(U,"batchingColorTexture",H._colorsTexture,Xe));let ui=W.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&P.update(H,W,rn),(bs||Ie.receiveShadow!==H.receiveShadow)&&(Ie.receiveShadow=H.receiveShadow,lt.setValue(U,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&L.environment!==null&&(Zt.envMapIntensity.value=L.environmentIntensity),Zt.dfgLUT!==void 0&&(Zt.dfgLUT.value=Lb()),bs){if(lt.setValue(U,"toneMappingExposure",I.toneMappingExposure),Ie.needsLights&&X0(Zt,Js),pe&&B.fog===!0&&he.refreshFogUniforms(Zt,pe),he.refreshMaterialUniforms(Zt,B,Se,Oe,w.state.transmissionRenderTarget[S.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let bt=T,Wt=0;for(let Ni of w.state.lightProbeGridArray)Ni.texture!==null&&(bt.textures[Wt]=Ni.texture,bt.min[Wt]=Ni.boundingBox.min,bt.max[Wt]=Ni.boundingBox.max,bt.resolution[Wt]=Ni.resolution,bt.intensity[Wt]=Ni.intensity,Wt++);for(let Ni in bt)bt[Ni].length=Wt;Zt.probesSH.value=bt.textures,Zt.probesMin.value=bt.min,Zt.probesMax.value=bt.max,Zt.probesResolution.value=bt.resolution,Zt.probesIntensity.value=bt.intensity}sa.upload(U,Yf(Ie),Zt,Xe)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(sa.upload(U,Yf(Ie),Zt,Xe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&lt.setValue(U,"center",H.center),lt.setValue(U,"modelViewMatrix",H.modelViewMatrix),lt.setValue(U,"normalMatrix",H.normalMatrix),lt.setValue(U,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let bt=B.uniformsGroups;for(let Wt=0,Ni=bt.length;Wt<Ni;Wt++){let Kf=bt[Wt];ve.update(Kf,rn),ve.bind(Kf,rn)}}return rn}function X0(S,L){S.ambientLightColor.needsUpdate=L,S.sunLights.needsUpdate=L,S.sunLightShadows.needsUpdate=L,S.directionalLights.needsUpdate=L,S.directionalLightShadows.needsUpdate=L,S.pointLights.needsUpdate=L,S.pointLightShadows.needsUpdate=L,S.spotLights.needsUpdate=L,S.spotLightShadows.needsUpdate=L,S.rectAreaLights.needsUpdate=L,S.hemisphereLights.needsUpdate=L}function q0(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ne},this.setRenderTargetTextures=function(S,L,W){let B=ze.get(S);B.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),ze.get(S.texture).__webglTexture=L,ze.get(S.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:W,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,L){let W=ze.get(S);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(S,L=0,W=0){ne=S,Q=L,X=W;let B=null,H=!1,pe=!1;if(S){let me=ze.get(S);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(U.FRAMEBUFFER,me.__webglFramebuffer),Te.copy(S.viewport),Ee.copy(S.scissor),Qe=S.scissorTest,de.viewport(Te),de.scissor(Ee),de.setScissorTest(Qe),Y=-1;return}else if(me.__webglFramebuffer===void 0)Xe.setupRenderTarget(S);else if(me.__hasExternalTextures)Xe.rebindTextures(S,ze.get(S.texture).__webglTexture,ze.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ge=S.depthTexture;if(me.__boundDepthTexture!==Ge){if(Ge!==null&&ze.has(Ge)&&(S.width!==Ge.image.width||S.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(S)}}let we=S.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(pe=!0);let Ue=ze.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ue[L])?B=Ue[L][W]:B=Ue[L],H=!0):S.samples>0&&Xe.useMultisampledRTT(S)===!1?B=ze.get(S).__webglMultisampledFramebuffer:Array.isArray(Ue)?B=Ue[W]:B=Ue,Te.copy(S.viewport),Ee.copy(S.scissor),Qe=S.scissorTest}else Te.copy(Be).multiplyScalar(Se).round(),Ee.copy(pt).multiplyScalar(Se).round(),Qe=Et;if(W!==0&&(B=D),de.bindFramebuffer(U.FRAMEBUFFER,B)&&de.drawBuffers(S,B),de.viewport(Te),de.scissor(Ee),de.setScissorTest(Qe),H){let me=ze.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,me.__webglTexture,W)}else if(pe){let me=L;for(let we=0;we<S.textures.length;we++){let Ue=ze.get(S.textures[we]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+we,Ue.__webglTexture,W,me)}}else if(S!==null&&W!==0){let me=ze.get(S.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,me.__webglTexture,W)}Y=-1};function Jf(S){let L=ze.get(S);return(L.__readFormat!==S.format||L.__readType!==S.type)&&(L.__readFormat=S.format,L.__readType=S.type,L.__formatReadable=Ct.textureFormatReadable(S.format),L.__typeReadable=Ct.textureTypeReadable(S.type)),L}this.readRenderTargetPixels=function(S,L,W,B,H,pe,Pe,me=0){if(!(S&&S.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),Array.isArray(we)&&(we=we[0]),we){let Ue=de.getBoundFramebuffer(U.READ_FRAMEBUFFER);de.bindFramebuffer(U.READ_FRAMEBUFFER,we);try{let Ge=S.textures[me],st=Ge.format,Le=Ge.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let je=Jf(Ge);if(je.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=S.width-B&&W>=0&&W<=S.height-H&&U.readPixels(L,W,B,H,le.convert(st),le.convert(Le),pe)}finally{de.bindFramebuffer(U.READ_FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(S,L,W,B,H,pe,Pe,me=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=ze.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Pe!==void 0&&(we=we[Pe]),Array.isArray(we)&&(we=we[0]),we)if(L>=0&&L<=S.width-B&&W>=0&&W<=S.height-H){let Ue=de.getBoundFramebuffer(U.READ_FRAMEBUFFER);de.bindFramebuffer(U.READ_FRAMEBUFFER,we);let Ge=S.textures[me],st=Ge.format,Le=Ge.type;S.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+me);let je=Jf(Ge);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.bufferData(U.PIXEL_PACK_BUFFER,pe.byteLength,U.STREAM_READ),U.readPixels(L,W,B,H,le.convert(st),le.convert(Le),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(U.READ_FRAMEBUFFER,Ue);let Mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await lm(U,Mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Lt),U.deleteSync(Mt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,L=null,W=0){let B=Math.pow(2,-W),H=Math.floor(S.image.width*B),pe=Math.floor(S.image.height*B),Pe=L!==null?L.x:0,me=L!==null?L.y:0;Xe.setTexture2D(S,0),de.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,Pe,me,H,pe),de.unbindTexture()},this.copyTextureToTexture=function(S,L,W=null,B=null,H=0,pe=0){let Pe,me,we,Ue,Ge,st,Le,je,Lt,Mt=S.isCompressedTexture?S.mipmaps[pe]:S.image;if(W!==null)Pe=W.max.x-W.min.x,me=W.max.y-W.min.y,we=W.isBox3?W.max.z-W.min.z:1,Ue=W.min.x,Ge=W.min.y,st=W.isBox3?W.min.z:0;else{let lt=Math.pow(2,-H);Pe=Math.floor(S.width*lt),me=Math.floor(S.height*lt),S.isDataArrayTexture?we=Mt.depth:S.isData3DTexture?we=Math.floor(Mt.depth*lt):we=1,Ue=0,Ge=0,st=0}B!==null?(Le=B.x,je=B.y,Lt=B.z):(Le=0,je=0,Lt=0);let vt=le.convert(L.format),sn=le.convert(L.type),Ie;L.isData3DTexture?(Xe.setTexture3D(L,0),Ie=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Xe.setTexture2DArray(L,0),Ie=U.TEXTURE_2D_ARRAY):(Xe.setTexture2D(L,0),Ie=U.TEXTURE_2D),de.activeTexture(U.TEXTURE0),de.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),de.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),de.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let gn=de.getParameter(U.UNPACK_ROW_LENGTH),ct=de.getParameter(U.UNPACK_IMAGE_HEIGHT),Zs=de.getParameter(U.UNPACK_SKIP_PIXELS),rn=de.getParameter(U.UNPACK_SKIP_ROWS),ol=de.getParameter(U.UNPACK_SKIP_IMAGES);de.pixelStorei(U.UNPACK_ROW_LENGTH,Mt.width),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Mt.height),de.pixelStorei(U.UNPACK_SKIP_PIXELS,Ue),de.pixelStorei(U.UNPACK_SKIP_ROWS,Ge),de.pixelStorei(U.UNPACK_SKIP_IMAGES,st);let bs=S.isDataArrayTexture||S.isData3DTexture,Js=L.isDataArrayTexture||L.isData3DTexture;if(S.isDepthTexture){let lt=ze.get(S),Zt=ze.get(L),ui=ze.get(lt.__renderTarget),bt=ze.get(Zt.__renderTarget);de.bindFramebuffer(U.READ_FRAMEBUFFER,ui.__webglFramebuffer),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Wt=0;Wt<we;Wt++)bs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(S).__webglTexture,H,st+Wt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ze.get(L).__webglTexture,pe,Lt+Wt)),U.blitFramebuffer(Ue,Ge,Ue+Pe,Ge+me,Le,je,Le+Pe,je+me,U.DEPTH_BUFFER_BIT,U.NEAREST);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||ze.has(S)){let lt=ze.get(S),Zt=ze.get(L);de.bindFramebuffer(U.READ_FRAMEBUFFER,V),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,q);for(let ui=0;ui<we;ui++)bs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,lt.__webglTexture,H,st+ui):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,lt.__webglTexture,H),Js?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Zt.__webglTexture,pe,Lt+ui):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Zt.__webglTexture,pe),H!==0?U.blitFramebuffer(Ue,Ge,Ue+Pe,Ge+me,Le,je,Le+Pe,je+me,U.COLOR_BUFFER_BIT,U.NEAREST):Js?U.copyTexSubImage3D(Ie,pe,Le,je,Lt+ui,Ue,Ge,Pe,me):U.copyTexSubImage2D(Ie,pe,Le,je,Ue,Ge,Pe,me);de.bindFramebuffer(U.READ_FRAMEBUFFER,null),de.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Js?S.isDataTexture||S.isData3DTexture?U.texSubImage3D(Ie,pe,Le,je,Lt,Pe,me,we,vt,sn,Mt.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Ie,pe,Le,je,Lt,Mt.width,Mt.height,we,vt,Mt.data):U.texSubImage3D(Ie,pe,Le,je,Lt,Pe,me,we,vt,sn,Mt):S.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,pe,Le,je,Pe,me,vt,sn,Mt.data):S.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,pe,Le,je,Mt.width,Mt.height,vt,Mt.data):U.texSubImage2D(U.TEXTURE_2D,pe,Le,je,Pe,me,vt,sn,Mt);de.pixelStorei(U.UNPACK_ROW_LENGTH,gn),de.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct),de.pixelStorei(U.UNPACK_SKIP_PIXELS,Zs),de.pixelStorei(U.UNPACK_SKIP_ROWS,rn),de.pixelStorei(U.UNPACK_SKIP_IMAGES,ol),pe===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Ie),de.unbindTexture()},this.initRenderTarget=function(S){ze.get(S).__webglFramebuffer===void 0&&Xe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xe.setTextureCube(S,0):S.isData3DTexture?Xe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xe.setTexture2DArray(S,0):Xe.setTexture2D(S,0),de.unbindTexture()},this.resetState=function(){Q=0,X=0,ne=null,de.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}});function sh(n,e){let t=e.grain,i={grainFreq:{value:t?new N(t[0],t[1],t[2]):new N},grainHow:{value:t?new N(t[3],t[4],t[5]):new N},glow:{value:new Ye(0)}};n.userData.own=i,n.onBeforeCompile=s=>{Object.assign(s.uniforms,un,i),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAt;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vAt=position*vec3(length(modelMatrix[0].xyz),length(modelMatrix[1].xyz),length(modelMatrix[2].xyz));`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAt; uniform vec3 grainFreq,grainHow,glow,printBack,printLine; uniform float print,every;uniform vec2 turn;uniform vec3 roomTop,roomSide,roomFloor;${t?Nb:""}`).replace("void main() {",Db+`
void main() {`).replace("#include <map_fragment>",`#include <map_fragment>
#ifdef DOUBLE_SIDED
if(!gl_FrontFacing){float across=abs(fract((gl_FragCoord.x+gl_FragCoord.y)/every)-.5)*every;float hatch=clamp(1.4-across,0.,1.);
vec3 face=diffuse*.62+.045;face=mix(face,face*.45+.02,hatch*.55);vec3 pr=mix(printBack*1.5,printLine,hatch*.5);
gl_FragColor=vec4(mix(face,pr,print)+glow*.35,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
return;}
#endif`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
vec3 naGrad=vec3(0.);
${t?`{vec3 at=vAt,freq=grainFreq;vec3 dx0=dFdx(vAt),dy0=dFdy(vAt);vec3 facet=abs(normalize(cross(dx0,dy0)+1e-20));
if(freq.y>freq.x*4.&&facet.x>.7){at=vec3(0.,at.y*.94+at.z*.34,at.z*.94-at.y*.34);freq=vec3(1.,5200.,170.);}
vec3 pf=at*freq,pc=pf*.23,wf=fwidth(pf),wc=fwidth(pc);float ff=clamp(1.6-1.6*max(wf.x,max(wf.y,wf.z)),0.,1.),cf=clamp(1.6-1.6*max(wc.x,max(wc.y,wc.z)),0.,1.);
if(cf>0.){vec4 gf=ff>0.?naNoise(pf):vec4(.5,0.,0.,0.),gc=naNoise(pc+17.3);naGrad=gf.yzw*ff+gc.yzw*.5*cf;float tone=(gf.x-.5)*ff+(gc.x-.5)*cf;
diffuseColor.rgb*=clamp(1.+tone*grainHow.y,0.,1.);roughnessFactor=clamp(roughnessFactor+tone*grainHow.z,0.,1.);}}`:""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${t?"vec3 naG=mat3(viewMatrix)*naGrad;normal=normalize(normal-(naG-normal*dot(naG,normal))*grainHow.x);":""}`).replace("#include <color_fragment>","").replace("#include <aomap_fragment>",`naLight(normal,normalize(vViewPosition),diffuseColor.rgb,metalnessFactor,material.roughness,reflectedLight);
#ifdef USE_COLOR
{float naG=vColor.r,naD=mix(1.,naG,.6);reflectedLight.directDiffuse*=naD;reflectedLight.directSpecular*=naD;reflectedLight.indirectDiffuse*=naG;reflectedLight.indirectSpecular*=naG;}
#endif`).replace("#include <opaque_fragment>",`float naF=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),4.);
outgoingLight+=glow*(.16+.84*naF);
if(print>.001){vec3 pv=normalize(vViewPosition);float sh=.72+.5*clamp(dot(nonPerturbedNormal,normalize(vec3(-.35,.8,0.)+pv)),0.,1.);outgoingLight=mix(outgoingLight,printBack*sh+printLine*.05+glow*.45,print);}
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>t?"grain":"plain"}function os(n,{map:e,occ:t}={}){if(n.alpha!==void 0&&n.alpha<1){let s=new jr({color:Si(...n.colour),transparent:!0,opacity:n.alpha,depthWrite:!1,roughness:.15});return s.userData={finish:n,clear:!0,own:null},sh(s,n),So(s)}let i=new jr({color:Si(...n.colour),metalness:n.metal,roughness:1-n.smooth,vertexColors:!!t});return e&&(i.map=e.albedo,i.normalMap=e.normal,i.normalScale.setScalar(n.bump)),n.glow&&i.emissive.setRGB(...n.glow.map(s=>s),gi),i.userData.finish=n,sh(i,n),So(i)}function So(n){return Md.add(n),n.clippingPlanes=la?Sd:nh,n.clipShadows=!0,n.side=la&&!n.userData.clear&&!n.userData.ghost?An:_i,n.addEventListener("dispose",()=>Md.delete(n)),n}function ah(n){if(n!==la){la=n;for(let e of Md)e.clippingPlanes=n?Sd:nh,!e.userData.clear&&!e.userData.ghost&&(e.side=n?An:_i),e.needsUpdate=!0}}function Ym(n){if(n.userData.asGhost)return n.userData.asGhost;let e=new cn({transparent:!0,depthWrite:!1,clipping:!0,uniforms:{colour:{value:n.color.clone()},glow:{value:new Ye(0)},solid:{value:0},fade:{value:1},...un},vertexShader:`varying vec3 vN,vV;
#include <clipping_planes_pars_vertex>
void main(){vec4 mvPosition=modelViewMatrix*vec4(position,1.);vN=normalize(mat3(viewMatrix)*mat3(modelMatrix)*normal);vV=-mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`varying vec3 vN,vV;uniform vec3 colour,glow,printLine;uniform float solid,fade,print;
#include <clipping_planes_pars_fragment>
void main(){
#include <clipping_planes_fragment>
vec3 n=normalize(vN),v=normalize(vV);float facing=clamp(dot(n,v),0.,1.),e=1.-facing;float light=.45+.55*clamp(dot(n,normalize(vec3(-.3,.9,0.)+v*.8)),0.,1.);
vec3 c=(colour*.85+.05)*light+vec3(.214,.342,.448)*(e*e*e*.55);c=mix(c,printLine,print*.7)+glow*(.12+e*.5);
gl_FragColor=vec4(c,mix(.13+.62*e*e,1.,solid)*fade);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return e.userData={ghost:!0,own:e.uniforms},n.userData.asGhost=e,So(e)}function oh(n,e,t){let i=e==="ghost"?Ym(n):n;if(!t)return i;if(i.userData.asLit)return i.userData.asLit;let s=i.clone();return i.userData.ghost?(s.uniforms={...$c.clone({colour:i.uniforms.colour,glow:i.uniforms.glow,solid:i.uniforms.solid,fade:i.uniforms.fade}),...un},s.uniforms.colour.value.lerp(ih,.6),s.uniforms.glow.value.copy(bd),s.userData={ghost:!0,own:s.uniforms}):i.userData.clear?(s.color.copy($m(i)),s.userData={clear:!0,finish:i.userData.finish},sh(s,i.userData.finish)):(s.userData={finish:i.userData.finish},s.color.copy($m(i)),sh(s,i.userData.finish),s.userData.own.glow.value.copy(bd)),i.userData.asLit=s,So(s)}function Zm(n,e,t){if(n.userData.asTint)return n.userData.asTint;let i=n.userData.finish,s=n.userData.clear?os(i):os(i,{map:n.map&&{albedo:n.map,normal:n.normalMap}});return s.color.lerp(ih,e),s.userData.own.glow.value.copy(bd).multiplyScalar(t),n.userData.asTint=s}function Jm(n){let e=Ym(n).clone();return e.uniforms={colour:{value:n.color.clone()},glow:{value:new Ye(0)},solid:{value:1},fade:{value:1},...un},e.userData={ghost:!0,own:e.uniforms},So(e)}function Km(n){let e={colour:{value:Si(...n.colour)},lit:{value:0},every:{value:n.every},phase:{value:0}},t=(i,s)=>{let r=new cn({transparent:!0,depthWrite:!1,depthFunc:s?zr:As,uniforms:{...e,strength:{value:i}},vertexShader:"uniform float every;varying float vA;varying vec3 vN,vV;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vN=normalize(mat3(viewMatrix)*mat3(modelMatrix)*normal);vV=-p.xyz;vA=uv.y/max(every,.001);gl_Position=projectionMatrix*p;}",fragmentShader:`uniform vec3 colour;uniform float lit,phase,strength;varying float vA;varying vec3 vN,vV;void main(){
float p=fract(vA-phase),blur=clamp(fwidth(vA)*2.,0.,1.);float pulse=smoothstep(.42,.94,p)*(1.-smoothstep(.95,1.,p));pulse=mix(pulse,.3,blur);
float facing=clamp(dot(normalize(vN),normalize(vV)),0.,1.);vec3 c=mix(colour,vec3(1.),pulse*pulse*.55)*(.75+pulse*1.5);
gl_FragColor=vec4(c,(.26+.74*pulse)*(.35+.65*facing)*lit*strength);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});return r.userData.ghost=!0,r};return{u:e,behind:t(n.hidden,!0),seen:t(1,!1)}}var Si,oa,un,ls,la,nh,Sd,Md,ih,bd,Nb,Db,wo,$m,rh,Ds=Ft(()=>{Pn();Si=(n,e,t)=>new Ye().setRGB(n,e,t,Xt),oa=n=>new Ye(n),un={print:{value:0},printBack:{value:oa(1192783)},printLine:{value:oa(9425128)},every:{value:9},turn:{value:new qe(1,0)},roomTop:{value:Si(.52,.56,.62).multiplyScalar(.62)},roomSide:{value:Si(.44,.47,.52).multiplyScalar(.5)},roomFloor:{value:Si(.34,.35,.38).multiplyScalar(.42)}},ls=new zn(new N(0,0,1),0),la=!1,nh=[],Sd=[ls],Md=new Set,ih=Si(.2,.85,1),bd=Si(.1,.72,.78),Nb=`
vec3 naHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx)*2.-1.;}
vec4 naNoise(vec3 x){vec3 i=floor(x),w=fract(x);vec3 u=w*w*w*(w*(w*6.-15.)+10.),du=30.*w*w*(w*(w-2.)+1.);
vec3 ga=naHash(i),gb=naHash(i+vec3(1,0,0)),gc=naHash(i+vec3(0,1,0)),gd=naHash(i+vec3(1,1,0)),ge=naHash(i+vec3(0,0,1)),gf=naHash(i+vec3(1,0,1)),gg=naHash(i+vec3(0,1,1)),gh=naHash(i+vec3(1));
float va=dot(ga,w),vb=dot(gb,w-vec3(1,0,0)),vc=dot(gc,w-vec3(0,1,0)),vd=dot(gd,w-vec3(1,1,0)),ve=dot(ge,w-vec3(0,0,1)),vf=dot(gf,w-vec3(1,0,1)),vg=dot(gg,w-vec3(0,1,1)),vh=dot(gh,w-1.);
float v=mix(mix(mix(va,vb,u.x),mix(vc,vd,u.x),u.y),mix(mix(ve,vf,u.x),mix(vg,vh,u.x),u.y),u.z);
vec3 d=mix(mix(mix(ga,gb,u.x),mix(gc,gd,u.x),u.y),mix(mix(ge,gf,u.x),mix(gg,gh,u.x),u.y),u.z)+du*vec3(mix(mix(vb-va,vd-vc,u.y),mix(vf-ve,vh-vg,u.y),u.z),mix(mix(vc-va,vd-vb,u.x),mix(vg-ve,vh-vf,u.x),u.z),mix(mix(ve-va,vf-vb,u.x),mix(vg-vc,vh-vd,u.x),u.y));
return vec4(v*.75+.5,d*.75);}`,Db=`
float naSm(float t){t=clamp(t,0.,1.);return t*t*(3.-2.*t);}
vec3 naBox(vec3 d,vec3 at,float w,float h,float power,vec3 tint,float blur){vec3 n=normalize(at);float f=dot(d,n);if(f<=.02)return vec3(0.);vec3 r=normalize(cross(abs(n.y)>.95?vec3(0,0,1):vec3(0,1,0),n)),t=cross(n,r);float x=abs(dot(d,r)/f),y=abs(dot(d,t)/f),soft=.05+blur*1.1;
return tint*power*(1.-naSm((x-w+soft*.5)/soft))*(1.-naSm((y-h+soft*.5)/soft))*(w/(w+blur*.75))*(h/(h+blur*.75));}
vec3 naRoom(vec3 d,float blur){float up=d.y*.5+.5,e=.12+blur*.35;vec3 c=mix(vec3(.055,.058,.065),vec3(.2,.22,.25),clamp((up-.5+e)/(2.*e),0.,1.));c=mix(c,vec3(.3,.32,.35),mix(.5-e,.5+e,naSm(up))*.4);
vec3 warm=vec3(1.,.97,.93),cool=vec3(.9,.96,1.);return c+naBox(d,vec3(-.75,.75,-.75),.5,.36,4.6,warm,blur)+naBox(d,vec3(.05,1.,.15),1.,.24,3.4,cool,blur)+naBox(d,vec3(1.,.12,-.35),.13,.7,3.4,cool,blur)+naBox(d,vec3(-.85,.18,.7),.1,.65,3.8,cool,blur);}
void naLight(vec3 n,vec3 v,vec3 albedo,float metal,float rough,inout ReflectedLight l){
vec3 r=inverseTransformDirection(reflect(-v,n),viewMatrix);r=vec3(-r.x*turn.x-r.z*turn.y,r.y,-r.x*turn.y+r.z*turn.x);
float k=rough*rough,fr=pow(1.-clamp(dot(n,v),0.,1.),4.),graze=clamp(1.-rough+.04+.96*metal,0.,1.);
l.indirectSpecular=naRoom(r,clamp(rough*(1.7-.7*rough),0.,1.))*mix(mix(vec3(.04),albedo,metal),vec3(graze),fr)/(k*k+1.);
float y=inverseTransformDirection(n,viewMatrix).y,up=max(y,0.),dn=max(-y,0.);l.indirectDiffuse=(roomSide*(1.-up-dn)+roomTop*up+roomFloor*dn)*albedo*.96*(1.-metal);}`;Ze.tonemapping_pars_fragment=Ze.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`vec3 naCurve(vec3 x){return (x*(.2*x+.0696)+.00544)/(x*(.2*x+.29)+.0816)-.0666667;}
vec3 CustomToneMapping(vec3 color){color*=toneMappingExposure;vec3 c=.244161*log(5.555556*max(color,0.)+.047996)/2.302585+.386036;c=(c-.4135884)*1.08+.4135884;c=max((pow(vec3(10.),(c-.386036)/.244161)-.047996)/5.555556,0.);
float l=dot(c,vec3(.2126729,.7151522,.072175));c=max(l+(c-l)*1.04,0.);vec3 w=1./naCurve(vec3(5.3));return clamp(naCurve(c*w)*w,0.,1.);}`);wo=()=>la,$m=n=>n.color?n.color.clone().lerp(ih,.6):ih;rh=class{constructor(e){this.renderer=e;let t=this.scene=new Yr,i=Math.PI;this.key=new nr(Si(1,.965,.91),1.9*i),this.fill=new nr(Si(.8,.88,1),.42*i),this.rim=new nr(Si(.86,.94,1),.95*i),this.key.castShadow=!0,this.key.shadow.intensity=.85,this.key.shadow.mapSize.set(2048,2048),this.key.shadow.radius=3,t.add(this.key,this.key.target,this.fill,this.fill.target,this.rim,this.rim.target);let s=new is(2,2);this.size={value:new qe(1,1)},this.back=new Ot(s,new cn({depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:{...un,size:this.size,a:{value:oa(3819350)},b:{value:oa(1185566)},c:{value:oa(1514789)}},vertexShader:"varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vU;uniform vec2 size;uniform vec3 a,b,c,printBack,printLine;uniform float print;
float lines(vec2 p,float every){vec2 d=abs(fract(p/every+.5)-.5)*every,aa=max(fwidth(p),1e-4);vec2 l=clamp((.5+aa*.5-d)/aa,0.,1.);return max(l.x,l.y);}
void main(){vec2 q=(vU-vec2(.5,.56))*vec2(1.05,1.25);float d=smoothstep(0.,.78,length(q));vec3 s=mix(a,b,d);s=mix(s,c,.6*smoothstep(.42,0.,vU.y));
vec2 px=(vU-.5)*size;vec3 p=printBack*(1.15-.45*d);p=mix(p,printLine,lines(px,20.)*.1+lines(px,100.)*.2);vec3 col=mix(s,p,print);
float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));gl_FragColor=vec4(max(col+(n-.5)*.0022,0.),1.);
#include <colorspace_fragment>
}`})),this.back.frustumCulled=!1,this.back.renderOrder=-1e3,this.foot={value:new xt},this.floor=new Ot(new is(2,2).rotateX(-i/2),new cn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{...un,foot:this.foot,colour:{value:oa(3358283)}},vertexShader:"varying vec2 vP;varying vec3 vW;void main(){vP=position.xz;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:`varying vec2 vP;varying vec3 vW;uniform vec4 foot;uniform vec3 colour;uniform float print;void main(){vec3 v=normalize(isOrthographic?vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):cameraPosition-vW);
float a=(1.-smoothstep(.25,1.,length(vP)))*smoothstep(.03,.3,v.y)*(1.-print);if(a<.002)discard;vec2 q=abs(vW.xz-foot.xy)-foot.zw;float away=length(max(q,0.))/max(1e-4,.35*(foot.z+foot.w));
gl_FragColor=vec4(colour*(1.-.5*exp(-away*away*3.)),a*.92);
#include <colorspace_fragment>
}`})),this.floor.renderOrder=-900,this.shade=new Ot(new is(2,2).rotateX(-i/2),new io({opacity:.6,depthWrite:!1,toneMapped:!1})),this.shade.receiveShadow=!0,this.shade.renderOrder=-899,t.add(this.back,this.floor,this.shade),this.normals=new so({clippingPlanes:nh,side:An}),this.target=new vn(4,4,{depthTexture:new xi(4,4,Cn)}),this.edgeU={...un,normals:{value:this.target.texture},depth:{value:this.target.depthTexture},near:{value:.1},far:{value:10},flat:{value:0},px:{value:1},ratio:{value:1}},this.edges=new Ot(s,new cn({transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,uniforms:this.edgeU,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D normals,depth;uniform vec3 printLine;uniform float near,far,flat_,px,ratio,print;
float eye(ivec2 p){p=clamp(p,ivec2(0),textureSize(depth,0)-1);float r=texelFetch(depth,p,0).r;return flat_>.5?mix(near,far,r):near*far/(far-r*(far-near));}
vec4 nrm(ivec2 p){return texelFetch(normals,clamp(p,ivec2(0),textureSize(normals,0)-1),0);}
float turn(vec4 a,vec4 b){if(a.a<.5&&b.a<.5)return 0.;if(a.a<.5||b.a<.5)return 1.;return 1.-dot(normalize(a.xyz*2.-1.),normalize(b.xyz*2.-1.));}
void main(){ivec2 p=ivec2(gl_FragCoord.xy);int o=max(1,int(ratio*.75+.5));float d=eye(p),l=eye(p-ivec2(o,0)),r=eye(p+ivec2(o,0)),u=eye(p+ivec2(0,o)),f=eye(p-ivec2(0,o));
float t=max(turn(nrm(p),nrm(p+ivec2(o,0))),turn(nrm(p),nrm(p+ivec2(0,o))));float nr=min(d,min(min(l,r),min(u,f)));float w=(flat_>.5?1.:nr)*px;
float bend=max(abs(l+r-2.*d),abs(u+f-2.*d))/(w*float(o));float a=max(smoothstep(.12,.4,t),smoothstep(4.,9.,bend));gl_FragColor=vec4(printLine*1.15,a*.85*print);
#include <colorspace_fragment>
}`})),this.edgeU.flat_=this.edgeU.flat,this.edges.frustumCulled=!1,this.over=new Yr,this.over.add(this.edges)}update(e,t,i,s){let r=e*Math.PI/180,a=(b,R,T)=>{let C=Math.cos(r),w=Math.sin(r);return new N(-(b*C+T*w),R,-b*w+T*C)},o=t.at,l=Math.max(.02,t.half.length()),c=42*Math.PI/180,h=36*Math.PI/180,d=a(Math.sin(h)*Math.cos(c),-Math.sin(c),Math.cos(h)*Math.cos(c)),u=Math.min(l*1.25,i*.75+l*.3),g=u<l*1.2?this.look:o;this.key.target.position.copy(g),this.key.position.copy(g).addScaledVector(d,-(l*3+u));let f=this.key.shadow.camera;f.left=f.bottom=-u,f.right=f.top=u,f.near=.001,f.far=l*6+u*2,f.updateProjectionMatrix(),this.key.shadow.normalBias=u*.0012,this.key.shadow.bias=-4e-4,this.fill.target.position.copy(o),this.fill.position.copy(o).add(a(.85,.2,-.5)),this.rim.target.position.copy(o),this.rim.position.copy(o).add(a(.5,.55,.75)),un.turn.value.set(Math.cos(r),Math.sin(r));let v=s||t,p=Math.max(.02,v.half.length()),m=Math.max(p*3.2,i*.9);this.floor.position.set(v.at.x,v.at.y-v.half.y-p*.004,v.at.z),this.floor.scale.set(m,1,m),this.shade.position.copy(this.floor.position),this.shade.scale.copy(this.floor.scale),this.foot.value.set(v.at.x,v.at.z,v.half.x*.92,v.half.z*.92)}look=new N;showFloor(e){this.floor.visible=this.shade.visible=e}render(e,t,i,s){let r=this.renderer,a=e.position.y-this.floor.position.y,o=e.getWorldDirection(new N);if(this.size.value.set(t,i),this.shade.material.opacity=.6*sd.smoothstep(-o.y,.03,.3)*(1-un.print.value)*(a>0?1:0),un.every.value=Math.max(7,i*r.getPixelRatio()/95),r.render(this.scene,e),un.print.value<=0)return;let l=r.getPixelRatio(),c=Math.round(t*l),h=Math.round(i*l);(this.target.width!==c||this.target.height!==h)&&this.target.setSize(c,h),this.normals.clippingPlanes=la?Sd:nh;let d=[this.back.visible,this.floor.visible,this.shade.visible];this.back.visible=this.floor.visible=this.shade.visible=!1,this.scene.overrideMaterial=this.normals,e.layers.set(0),r.setRenderTarget(this.target),r.setClearColor(0,0),r.clear(),r.render(this.scene,e),r.setRenderTarget(null),this.scene.overrideMaterial=null,e.layers.enableAll(),[this.back.visible,this.floor.visible,this.shade.visible]=d;let u=this.edgeU,g=e.isOrthographicCamera;u.near.value=e.near,u.far.value=e.far,u.flat.value=g?1:0,u.ratio.value=l,u.px.value=g?(e.top-e.bottom)/h:2/e.projectionMatrix.elements[5]/h;let f=r.autoClear;r.autoClear=!1,r.render(this.over,e),r.autoClear=f}}});function ca(n,e,t,i,s,r){s=Math.max(1,s|0),r=Math.max(1,r|0);let a=n*s/t,o=e*r/i,l=Math.floor(a),c=Math.floor(o),h=a-l,d=o-c;h=h*h*(3-2*h),d=d*d*(3-2*d);let u=l%s,g=(u+1)%s,f=c%r,v=(f+1)%r,p=lh(u,f),m=lh(u,v),b=p+(lh(g,f)-p)*h,R=m+(lh(g,v)-m)*h;return b+(R-b)*d}function Eo(n){if(wd.has(n))return wd.get(n);let[e,t,i,s]=Bb[n]||[256,1024,.6,kb(n)],r=new Float32Array(e*t),a=new Float32Array(e*t).fill(1);s(e,t,r,a);let o=new Uint8Array(e*t*4),l=new Uint8Array(e*t*4);To(e,t,(d,u,g)=>{let f=Math.min(255,Math.max(0,Math.round(a[g]*255))),v=r[u*e+(d+1)%e]-r[u*e+(d+e-1)%e],p=r[(u+1)%t*e+d]-r[(u+t-1)%t*e+d],m=Math.hypot(v,p,1),b=g*4;o[b]=o[b+1]=o[b+2]=f,o[b+3]=l[b+3]=255,l[b]=(-v/m*.5+.5)*255,l[b+1]=(-p/m*.5+.5)*255,l[b+2]=(1/m*.5+.5)*255});let c=(d,u)=>{let g=new Jr(d,e,t);return g.wrapS=g.wrapT=Vr,g.minFilter=as,g.magFilter=en,g.generateMipmaps=!0,g.anisotropy=4,g.colorSpace=u,g.needsUpdate=!0,g},h={albedo:c(o,Xt),normal:c(l,bi),tile:i};return wd.set(n,h),h}var Ub,lh,To,Td,Fb,Ob,kb,Bb,wd,Ed=Ft(()=>{Pn();Ub={0:" ### #   ##  ### # ###  ##   # ### ",1:"  #   ##    #    #    #    #   ### ",2:" ### #   #    #   #   #   #   #####",3:"####     #    # ###     #    ##### ",4:"   #   ##  # # #  # #####   #    # ",5:"######    ####     #    ##   # ### ",6:" ### #    #    #### #   ##   # ### ",7:"#####    #   #   #   #    #    #   ",8:" ### #   ##   # ### #   ##   # ### ",9:" ### #   ##   # ####    #    # ### ",A:" ### #   ##   #######   ##   ##   #",B:"#### #   ##   ##### #   ##   ##### ",C:" #####    #    #    #    #     ####",E:"######    #    #### #    #    #####",I:" ###   #    #    #    #    #   ### ",L:"#    #    #    #    #    #    #####",M:"#   ### ### # ## # ##   ##   ##   #",N:"#   ###  ## # ##  ###   ##   ##   #",O:" ### #   ##   ##   ##   ##   # ### ",P:"#### #   ##   ##### #    #    #    ",R:"#### #   ##   ##### # #  #  # #   #",S:" #####    #     ###     #    ##### ",T:"#####  #    #    #    #    #    #  ",U:"#   ##   ##   ##   ##   ##   # ### ",V:"#   ##   ##   ##   ##   # # #   #  ",X:"#   ##   # # #   #   # # #   ##   #",D:"#### #   ##   ##   ##   ##   ##### ",F:"######    #    #### #    #    #    ",G:" #####    #    #  ###   ##   # ### ",H:"#   ##   ##   #######   ##   ##   #",J:"  ###   #    #    #    # #  #  ##  ",K:"#   ##  # # #  ##   # #  #  # #   #",Q:" ### #   ##   ##   ## # ##  #  ## #",W:"#   ##   ##   ## # ## # ### ###   #",Y:"#   ##   # # #   #    #    #    #  ",Z:"#####    #   #   #   #   #    #####","/":"    #    #   #   #   #   #    #    ","-":"               #####               ",".":"                          ##   ##  "},lh=(n,e)=>{let t=Math.imul(n,374761393)+Math.imul(e,668265263)>>>0;return t=Math.imul(t^t>>>13,1274126177)>>>0,((t^t>>>16)&16777215)/16777215};To=(n,e,t)=>{for(let i=0;i<e;i++)for(let s=0;s<n;s++)t(s,i,i*n+s)},Td=(n,e)=>(t,i,s,r)=>To(t,i,(a,o,l)=>{s[l]=ca(a,o,t,i,t/2,5)*n*1.6+ca(a,o,t,i,t/4,i/4)*.25,r[l]=e+(1-e)*(.6+.4*ca(a,o,t,i,8,30))}),Fb=(n,e,t,i)=>To(n,e,(s,r,a)=>{let o=ca(s,r,n,e,n/2,e/2);t[a]=ca(s,r,n,e,n,e)*.5+o*.4,i[a]=.82+.18*o}),Ob=n=>(e,t,i,s)=>To(e,t,(r,a,o)=>{let l=(r/e+a/t)*n,c=2*(l-Math.floor(l))-1,h=Math.sqrt(Math.max(0,1-c*c)),d=ca(r,a,e,t,e/2,15);i[o]=h*3+d*.2,s[o]=.5+.5*h**.6-d*.06}),kb=n=>(e,t,i,s)=>{Td(.3,.88)(e,t,i,s);let r=new Float32Array(e*t),a=2,o=6*a,l=Math.max(0,Math.trunc((t-n.length*o)/2));for(let c of[.5,0]){let h=Math.round(c*e)-7*a/2;[...n.toUpperCase()].forEach((d,u)=>{let g=Ub[d];if(g){for(let f=0;f<7;f++)for(let v=0;v<5;v++)if(g[f*5+v]!==" ")for(let p=0;p<a;p++)for(let m=0;m<a;m++)r[(l+u*o+v*a+p)%t*e+((h+f*a+m)%e+e)%e]=1}})}To(e,t,(c,h,d)=>{let u=0;for(let f=-1;f<2;f++)for(let v=-1;v<2;v++)u+=r[(h+f+t)%t*e+(c+v+e)%e];let g=u/9;i[d]+=g*2.2,s[d]+=(1-s[d])*g*.8})},Bb={Plastic:[128,512,.25,Td(.35,.9)],Xlpe:[128,512,.25,Td(.2,.95)],Semicon:[128,512,.15,Fb],StrandedConductor:[128,256,.12,Ob(14)]},wd=new Map});async function jm(){return te=await(await fetch("data/words.json")).json(),te.cable=Object.fromEntries(te.cables.map(n=>[n.spec.Id,n])),te.item=Object.fromEntries(te.equipment.map(n=>[n.Id,n])),te.entry=Object.fromEntries(te.entries.map(n=>[n.Id,n])),te.order=te.groups.flatMap(n=>n.Ids),te}function hh(n){return ch.has(n)||ch.set(n,zb(n).catch(e=>{throw ch.delete(n),e})),ch.get(n)}async function zb(n){let e=await fetch(`data/${n}.bin`);if(!e.ok)throw new Error(`${n}: ${e.status}`);let t=await e.arrayBuffer(),i=new Uint8Array(t);i[0]===31&&i[1]===139&&(t=await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());let s=new DataView(t).getUint32(0,!0),r=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,s))),a=4+s,o=r.meshes.map(c=>{let h=c.v,d=new Float32Array(h*3),u=new Int8Array(h*3),g=new Uint16Array(t,a+c.p,h*3),f=new Int8Array(t,a+c.n,h*3);for(let p=0;p<3;p++)for(let m=0;m<h;m++)d[m*3+p]=c.lo[p]+c.size[p]*g[p*h+m]/65535,u[m*3+p]=f[p*h+m];let v=new En;if(v.setAttribute("position",new _n(d,3)),v.setAttribute("normal",new _n(u,3,!0)),c.t>=0){let p=new Float32Array(t,a+c.t,h*2),m=new Float32Array(h*2);for(let b=0;b<h;b++)m[b*2]=p[b],m[b*2+1]=p[h+b];v.setAttribute("uv",new _n(m,2))}return v.setIndex(new _n(c.w?new Uint32Array(t,a+c.x,c.i):new Uint16Array(t,a+c.x,c.i),1)),v.userData.kept=!0,v}),l=r.mats.map((c,h)=>c.flow?null:os(c,{map:c.map?Eo(c.map):null}));return{...r,geo:o,mats:l}}function Ao(n,[e,t,i]){let s=new Ot(n.geo[e],n.mats[t]);return i&&(s.matrixAutoUpdate=!1,s.matrix.set(i[0],i[3],i[6],i[9],i[1],i[4],i[7],i[10],i[2],i[5],i[8],i[11],0,0,0,1)),s.castShadow=s.receiveShadow=!s.material?.userData.clear,s}var te,ch,Wn,Xi,Qm,wi,In=Ft(()=>{Pn();Ds();Ed();ch=new Map;Wn=n=>new N(...n),Xi=([n,e])=>({at:Wn(n),half:Wn(e).multiplyScalar(.5)}),Qm=n=>({at:n.getCenter(new N),half:n.getSize(new N).multiplyScalar(.5)}),wi={get:n=>{try{return localStorage.getItem(n)||""}catch{return""}},set:(n,e)=>{try{localStorage.setItem(n,e)}catch{}}}});function y(n,e,...t){let[i,...s]=n.split("."),r=document.createElement(i||"div");s.length&&(r.className=s.join(" ")),i==="button"&&(r.type="button");for(let[a,o]of Object.entries(e||{})){if(a.startsWith("aria-")&&typeof o=="boolean"){r.setAttribute(a,`${o}`);continue}o==null||o===!1||(a.startsWith("on")?r[a]=o:a==="style"?r.style.cssText=o:a==="html"?r.innerHTML=o:r.setAttribute(a,o===!0?"":o))}return r.append(...t.flat(9).filter(a=>a!=null&&a!==!1)),r}function at(n,...e){let t=[...n.querySelectorAll("[data-scroll]")].map(r=>[r.dataset.scroll,r.scrollTop]),i=n.contains(document.activeElement)?document.activeElement.dataset.k:null,s=n.scrollTop;n.replaceChildren(...e.flat(9).filter(r=>r));for(let[r,a]of t){let o=n.querySelector(`[data-scroll="${r}"]`);o&&(o.scrollTop=a)}n.scrollTop=s,i&&n.querySelector(`[data-k="${CSS.escape(i)}"]`)?.focus({preventScroll:!0})}function De(n,e=""){let t=tg[n]||tg.Cable,[i,s]=Array.isArray(t)?t:[t],r=document.createElementNS("http://www.w3.org/2000/svg","svg");return r.setAttribute("viewBox","0 0 24 24"),r.setAttribute("class","icon "+e),r.setAttribute("aria-hidden","true"),r.innerHTML=`<path d="${i}"/>${s?`<path class="solid" d="${s}"/>`:""}`,r}function Nd(n,e){let t=null,i=0;return y("button.grip",{"data-k":"grip","aria-label":"Make this panel taller or shorter",onpointerdown:s=>{t=s.clientY,i=0,s.currentTarget.setPointerCapture(s.pointerId)},onpointermove:s=>{t!==null&&(i=t-s.clientY,e?.(i))},onpointerup:()=>{t!==null&&(t=null,n(Math.abs(i)<8?0:i))},onpointercancel:()=>{t=null,n(0,!0)},onkeydown:s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),n(0))}})}function Ro(n,...e){let t=$("right"),i=t.dataset.id===n;t.dataset.id=n,at(t,Nd(Vb),y("div.scroll.guide",{"data-scroll":"sheet",tabindex:-1},...e)),i||(t.firstChild.scrollTop=0)}var $,tt,ni,uh,Ad,Rd,eg,tg,cs,tn,Ti,Cd,dn,Pd,dh,fh,ng,Yt,ig,Us,Id,Ld,hs,Vb,Co,Ei=Ft(()=>{In();$=n=>document.getElementById(n);tt=(...n)=>n.map(e=>"M"+e.reduce((t,i,s)=>t+(s?s%2?" ":"L":"")+i,"")).join(""),ni=(n,e,t)=>`M${n-t} ${e}a${t} ${t} 0 1 0 ${t*2} 0a${t} ${t} 0 1 0 ${-t*2} 0`,uh=tt([12,3,20,7.5,20,16.5,12,21,4,16.5,4,7.5,12,3],[4,7.5,12,12,20,7.5],[12,12,12,21]),Ad=ni(10.5,10.5,6.5)+tt([15.4,15.4,20.5,20.5]),Rd="M"+Array.from({length:10},(n,e)=>{let t=(-90+e*36)*Math.PI/180,i=e%2?4:9;return`${(12+i*Math.cos(t)).toFixed(2)} ${(12.6+i*Math.sin(t)).toFixed(2)}`}).join("L")+"Z",eg="M2.5 12C6.5 3.6 17.5 3.6 21.5 12C17.5 20.4 6.5 20.4 2.5 12Z"+ni(12,12,2.8),tg={menu:tt([4,7,20,7],[4,12,20,12],[4,17,20,17]),home:tt([3.5,11.5,12,4,20.5,11.5],[6,9.8,6,20,18,20,18,9.8]),panels:tt([3,5,21,5,21,19,3,19,3,5],[8.5,5,8.5,19],[15.5,5,15.5,19]),zoomIn:Ad+tt([7.5,10.5,13.5,10.5],[10.5,7.5,10.5,13.5]),zoomOut:Ad+tt([7.5,10.5,13.5,10.5]),search:Ad,fit:tt([4,9,4,4,9,4],[15,4,20,4,20,9],[20,15,20,20,15,20],[9,20,4,20,4,15],[9,9,15,9,15,15,9,15,9,9]),reset:"M6.25 7.68A7.5 7.5 0 1 1 6.5 17.6"+tt([5.5,3.2,6.2,7.8,10.8,7.4]),corner:uh,front:[uh,"M4 7.5L12 12V21L4 16.5Z"],side:[uh,"M20 7.5L12 12V21L20 16.5Z"],top:[uh,"M12 3L20 7.5L12 12L4 7.5Z"],persp:tt([3,4,20,8,20,16,3,20,3,4],[9,5.4,9,18.6],[15,6.8,15,17.2],[3,12,20,12]),ortho:tt([4,4,20,4,20,20,4,20,4,4],[9.3,4,9.3,20],[14.6,4,14.6,20],[4,9.3,20,9.3],[4,14.6,20,14.6]),labels:[tt([10,5,21,5,21,12,10,12,10,5],[10,8.5,4,18.5],[13,8.5,18,8.5]),ni(4,19,2)],measure:tt([2.5,8,21.5,8,21.5,16,2.5,16,2.5,8],[6.3,8,6.3,11.5],[10.1,8,10.1,13],[13.9,8,13.9,11.5],[17.7,8,17.7,13]),explode:tt([9.5,9.5,14.5,9.5,14.5,14.5,9.5,14.5,9.5,9.5],[7,7,3,3],[3,6.5,3,3,6.5,3],[17,7,21,3],[17.5,3,21,3,21,6.5],[7,17,3,21],[3,17.5,3,21,6.5,21],[17,17,21,21],[17.5,21,21,21,21,17.5]),blueprint:tt([3,5,21,5,21,19,3,19,3,5],[3,9.7,21,9.7],[3,14.3,21,14.3],[9,5,9,19],[15,5,15,19]),expand:tt([14,4,20,4,20,10],[20,4,13.5,10.5],[10,20,4,20,4,14],[4,20,10.5,13.5]),shrink:tt([20,10,14,10,14,4],[14,10,20.5,3.5],[4,14,10,14,10,20],[10,14,3.5,20.5]),tools:[tt([4,7,20,7],[4,12,20,12],[4,17,20,17]),ni(9,7,2.4)+ni(15,12,2.4)+ni(8,17,2.4)],clear:tt([6,6,18,18],[18,6,6,18]),open:tt([6,9,12,15,18,9]),shut:tt([9,6,15,12,9,18]),back:tt([15,6,9,12,15,18]),star:Rd,starOn:[Rd,Rd],clock:ni(12,12,8.5)+tt([12,7,12,12,15.5,14]),Substation:ni(9,12,5.2)+ni(15,12,5.2)+tt([1,12,3.8,12],[20.2,12,23,12]),Cable:[ni(16,12,5.2)+tt([16,6.8,3,6.8,3,17.2,16,17.2]),ni(16,12,2.2)],Pole:tt([12,3,12,21],[5,7,19,7],[6,4.5,6,7],[18,4.5,18,7],[12,11,7.5,7],[12,11,16.5,7]),Joint:tt([2,12,7,12],[17,12,22,12],[7,8,17,8,17,16,7,16,7,8],[12,16,12,21]),Service:tt([3,11.5,12,4,21,11.5],[5.5,10,5.5,20,18.5,20,18.5,10],[10,20,10,14,14,14,14,20]),CutOut:tt([6.5,8,17.5,8,17.5,16,6.5,16,6.5,8],[2,12,22,12]),Board:tt([4,4,20,4,20,20,4,20,4,4],[8,8,8,11],[12,8,12,11],[16,8,16,11],[8,14,8,17],[12,14,12,17],[16,14,16,17]),Earth:tt([12,3,12,12],[5,12,19,12],[7.5,16,16.5,16],[10,20,14,20]),Guide:tt([12,6,9,4.5,3,4.5,3,18.5,9,18.5,12,20,15,18.5,21,18.5,21,4.5,15,4.5,12,6],[12,6,12,20]),isolate:[tt([4,8,4,4,8,4],[16,4,20,4,20,8],[20,16,20,20,16,20],[8,20,4,20,4,16]),ni(12,12,3.6)],ghost:tt([9,3.5,20.5,3.5,20.5,15],[3.5,9,15,9,15,20.5,3.5,20.5,3.5,9],[9,3.5,9,6],[18,15,20.5,15],[9,12,9,15,12,15]),eye:eg,hidden:eg+tt([4.5,20,19.5,4]),play:[tt([7,4,19,12,7,20,7,4]),"M7 4L19 12L7 20Z"],pause:tt([8,5,8,19],[16,5,16,19])};cs={"@learn":["Learning mode","star"],"@tour":["The supply journey in 3D","Service"],"@earthing":["Earthing lab","Earth"],"@compare":["Compare cables","Cable"],"@electricity":["How electricity works","Guide"]},tn=n=>cs[n]?.[0]??(te.cable[n]?.spec??te.item[n]).Short,Ti=n=>te.groups.find(e=>e.Ids.includes(n)),Cd=n=>cs[n]?.[1]??Ti(n)?.Kind??"Cable",dn=n=>!n||n.length>1&&n[1]===n[1].toUpperCase()&&/\S/.test(n[1])&&n[1]!==n[1].toLowerCase()?n:n[0].toLowerCase()+n.slice(1),Pd=(n,e=1)=>(+n.toFixed(e)).toString(),dh=n=>"#"+(n>>>0).toString(16).padStart(6,"0").slice(-6),fh=n=>`rgb(${n.map(e=>Math.round(Math.min(1,e)*255)).join(",")})`,ng=n=>n.map(e=>y("a.feature",{href:Yt(e)},De(Cd(e)),y("span",{},tn(e)),De("shut","end"))),Yt=n=>"#/"+n.replace("@",""),ig=(n,e,t,i="")=>y("div.chips"+i,{role:"group"},n.map((s,r)=>y("button.chip"+(r===e?".on":""),{"aria-pressed":r===e,"data-k":"c"+s,onclick:()=>t(r)},s))),Us=(n,e,t="")=>y("div.card"+t,{},n&&y("h3",{},n),y("p",{},e)),Id=(n,e,t,i,s)=>y("div.pick"+(i?".on":""),{},y("button",{"aria-expanded":i,"data-k":"p"+e,onclick:s},n&&y("b.mark",{},n),y("span",{},e),De(i?"open":"shut","end")),i&&t&&y("p",{},t)),Ld=n=>y("span.stars",{role:"img","aria-label":`${n} of 3 stars`},[0,1,2].map(e=>De(e<n?"starOn":"star",e<n?"gold":""))),hs=(n,e,t,i,s)=>at($("head"),y("h1",{},n),e&&y("div.tabs",{role:"group","aria-label":n},e.map((r,a)=>y("button.chip"+(a===t?".on":""),{"aria-pressed":a===t,"data-k":"tab"+a,onclick:()=>i(a)},r))),y("button.close",{"data-k":"close","aria-label":"Close",onclick:s},De("clear"),y("span",{},"Close")));Vb=(n,e)=>{e||document.body.classList.toggle("tall",n?n>0:void 0)};Co=n=>({all:()=>wi.get(n).split(",").filter(e=>e&&te.entry[e]),put:e=>wi.set(n,e.join(","))})});var Ud,ph,sg,Dd,Hb,rg,Fs,mh=Ft(()=>{Pn();In();Ds();Ud=n=>Math.min(1,Math.max(0,n)),ph=n=>(n=Ud(n),n*n*(3-2*n)),sg=n=>new wn(...n),Dd=new N,Hb=new wn,rg=new yn,Fs=class n{static async make(e){return new n(e,await hh("kit-"+e))}constructor(e,t){this.id=e,this.root=new ln,this.steps=t.steps,this.count=t.steps.length,this.apart=-1,this.lit=null,this.opened=!1,this.unit=Xi(t.unit),this.frame=Xi(t.frame),this.foot=t.foot,this.parts=t.parts.map(s=>{let r=new ln,a=s.draw.map(o=>Ao(t,o));a.length&&r.add(...a);for(let o of a)o.userData.base=o.material;return s.scale&&r.scale.set(...s.scale),this.root.add(r),{...s,g:r,meshes:a,home:Wn(s.home),away:s.away&&Wn(s.away),exit:Wn(s.exit||[0,0,0]),rot:s.rot?sg(s.rot):new wn,swing:s.swing&&sg(s.swing),delay:s.delay||0,spin:(s.spin||0)*Math.PI/180,look:"shown",pos:new N,axis:s.exit?Wn(s.exit).normalize():new N(0,0,1),bulk:Math.cbrt(s.box[1][0]*s.box[1][1]*s.box[1][2])}});let i=new Map;this.parts.forEach((s,r)=>{s.meshes.length&&(i.has(s.group)?i.get(s.group).n++:i.set(s.group,{i:r,n:1}))}),this.leaders=[...i.values()].sort((s,r)=>(this.parts[s.i].step||99)-(this.parts[r.i].step||99)).map((s,r)=>({...s,number:r+1})),this.setApart(0)}groupCount(e){return this.parts.filter(t=>t.group===e).length}setApart(e){if(e=Math.min(this.count,Math.max(0,e)),e!==this.apart){this.apart=e;for(let t of this.parts)this.place(t);this.show(),this.root.updateMatrixWorld(!0)}}place(e){let t=e.step?Ud((Ud(this.apart-(e.step-1))-e.delay)/Math.max(.05,1-e.delay)):0;if(e.pos.copy(e.home),e.parent>=0){let r=this.parts[e.parent];e.pos.add(r.pos).sub(r.home)}let i=r=>Hb.setFromAxisAngle(e.axis,r).multiply(e.rot),s=e.exit.lengthSq()>0;if(e.g.quaternion.copy(e.rot),e.motion==="Near")e.pos.addScaledVector(e.exit,ph(t)),e.g.quaternion.copy(i(e.spin*t));else if(e.motion==="Swing")e.g.quaternion.slerpQuaternions(e.rot,e.swing,ph(t));else if(e.motion==="Tray"&&t>0)if(s&&t<.35){let r=ph(t/.35);e.pos.addScaledVector(e.exit,r),e.g.quaternion.copy(i(e.spin*r))}else{let r=s?(t-.35)/.65:t;e.pos.add(e.exit).lerp(e.away,ph(r)),e.g.quaternion.copy(i(e.spin))}e.g.position.copy(e.pos)}visible(e){return e.look!=="hidden"&&!this.cutAway(e)&&(this.opened||wo()||Math.round(this.apart)>=e.from)}cutAway(e){if(!wo()||!e.meshes.length)return!1;let t=this.bounds(e),i=ls.normal,s=t.getSize(Dd).multiplyScalar(.5),r=Math.abs(s.x*i.x)+Math.abs(s.y*i.y)+Math.abs(s.z*i.z);return ls.distanceToPoint(t.getCenter(Dd))+r<0}bounds(e,t=new yn){t.makeEmpty();for(let i of e.meshes)i.geometry.boundingBox||i.geometry.computeBoundingBox(),t.union(rg.copy(i.geometry.boundingBox).applyMatrix4(i.matrixWorld));return t}boundsOf(e){let t=new yn;for(let i of this.parts)i.group===e&&i.meshes.length&&t.union(this.bounds(i));return t}boundsNow(){let e=new yn;for(let t of this.parts)t.look!=="hidden"&&t.meshes.length&&e.union(this.bounds(t));return e}show(){for(let e of this.parts)for(let t of e.meshes)t.visible=e.look!=="hidden",t.material=oh(t.userData.base,e.look,this.lit!==null&&e.group===this.lit),t.layers.set(t.material.userData.ghost||t.material.userData.clear?1:0),t.castShadow=e.look==="shown"&&!t.material.userData.clear}setLook(e,t){for(let i of this.parts)i.group===e&&(i.look=t);this.opened=this.parts.some(i=>i.look!=="shown"),this.show()}light(e){e!==this.lit&&(this.lit=e,this.show())}centre(e){let t=this.bounds(this.parts[e]),i=t.isEmpty()?this.parts[e].g.getWorldPosition(new N):t.getCenter(new N);if(wo()){let s=ls.distanceToPoint(i);s<0&&i.addScaledVector(ls.normal,-s)}return i}pick(e){let t=[];if(this.parts.forEach((r,a)=>{if(this.visible(r))for(let o of r.meshes){let l=rg.copy(o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox)).applyMatrix4(o.matrixWorld);if(e.ray.intersectsBox(l)){for(let c of e.intersectObject(o,!1))if(!wo()||ls.distanceToPoint(c.point)>=-1e-5){let h=l.getSize(Dd);t.push({i:a,d:c.distance,size:h.x*h.y*h.z,ghost:r.look==="ghost"});break}}}}),!t.length)return-1;let i=t.some(r=>!r.ghost)?t.filter(r=>!r.ghost):t,s=Math.min(...i.map(r=>r.d));return i.filter(r=>r.d<=s+.03).sort((r,a)=>r.size-a.size)[0].i}isOff(e){let t=this.parts[e].step;return t>0&&t<=Math.round(this.apart)}dispose(){this.root.removeFromParent()}}});function og(n,e,t,i,s,r){let a=e.length,o=e[0].length,l=n.size;for(let c=0;c<a;c++){let h=t+(i-t)*c/(a-1),d=e[c],u=cg(d);for(let g=0;g<o;g++){let f=d[(g-1+o-1)%(o-1)],v=d[(g+1)%(o-1)],p=v[1]-f[1],m=f[0]-v[0],b=Math.hypot(p,m)||1;p/=b,m/=b,p*(d[g][0]-u[0])+m*(d[g][1]-u[1])<0===r&&(p=-p,m=-m),n.add(Ai(h,d[g]),[0,p,m],[g/(o-1),h/s])}}for(let c=0;c<a-1;c++)for(let h=0;h<o-1;h++){let d=l+c*o+h,u=d+o,g=[0,n.n[d*3+1],n.n[d*3+2]];n.tri(d,d+1,u+1,g),n.tri(d,u+1,u,g)}}function lg(n,e,t,i,s){let r=e.length,a=[s,0,0],o=n.size+(t?0:1);t||n.add(Ai(i,cg(e)),a,Io);for(let c of e)n.add(Ai(i,c),a,Io);if(!t){for(let c=0;c<r-1;c++)n.tri(o-1,o+c,o+c+1,a);return}let l=n.size;for(let c of t)n.add(Ai(i,c),a,Io);for(let c=0;c<r-1;c++)n.tri(o+c,o+c+1,l+c+1,a),n.tri(o+c,l+c+1,l+c,a)}function Os(n,e,t,i,s,r,a){if(s-i<1e-5)return;r=Math.max(2,r);let o=h=>i+(s-i)*h/(r-1),l=Array.from({length:r},(h,d)=>e(o(d))),c=t&&Array.from({length:r},(h,d)=>t(o(d)));og(n,l,i,s,a,!0),c&&og(n,c,i,s,a,!1),lg(n,l[r-1],c?.[r-1],s,-1),lg(n,l[0],c?.[0],i,1)}function Po(n,e,t,i,s,r){if(e.length<2)return;let a=n.size,o=(u,g)=>[u[0]-g[0],u[1]-g[1],u[2]-g[2]],l=ua(o(e[1],e[0])),c=Math.abs(l[1])>.9?[0,0,1]:[0,1,0],h=ua(Fd(Fd(l,c),l));e.forEach((u,g)=>{let f=ua(o(e[Math.min(g+1,e.length-1)],e[Math.max(g-1,0)])),v=Gb(h,f);h=ua([h[0]-f[0]*v,h[1]-f[1]*v,h[2]-f[2]*v]);let p=Fd(f,h),m=r&&r(-u[0]);for(let b=0;b<=i;b++){let R=bn*b/i,T=Math.cos(R),C=Math.sin(R),w=[h[0]*T+p[0]*C,h[1]*T+p[1]*C,h[2]*T+p[2]*C],_=0;if(m){let E=u[1]-m[0],F=u[2]-m[1],I=Math.hypot(E,F),O=I<1e-5?1:(w[1]*E+w[2]*F)/I;_=.8*(1-kd((O+.25)/1.05))}n.add([u[0]+w[0]*t,u[1]+w[1]*t,u[2]+w[2]*t],w,[b/i,-u[0]/s],_)}});let d=i+1;for(let u=0;u<e.length-1;u++)for(let g=0;g<i;g++){let f=a+u*d+g,v=f+d,p=n.n.slice(f*3,f*3+3);n.tri(f,f+1,v+1,p),n.tri(f,v+1,v,p)}for(let u of[!1,!0]){let g=u?e.length-1:0,f=ua(u?o(e[g],e[g-1]):o(e[0],e[1])),v=n.size;n.add(e[g],f,Io);for(let p=0;p<=i;p++)n.add(n.p.slice((a+g*d+p)*3,(a+g*d+p)*3+3),f,Io);for(let p=0;p<i;p++)n.tri(v,v+1+p,v+2+p,f)}}var _t,bn,gh,kd,Ln,ag,Io,ua,Fd,Gb,Bd,Ai,cg,ha,lr,Od,Wb,ii,Lo=Ft(()=>{Pn();Ds();Ed();In();_t=.001,bn=Math.PI*2,gh=n=>Math.min(1,Math.max(0,n)),kd=n=>(n=gh(n),n*n*(3-2*n)),Ln=n=>[-Math.cos(n),Math.sin(n)],ag=n=>Math.atan2(n[1],-n[0]),Io=[.25,.02],ua=n=>{let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]},Fd=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],Gb=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2],Bd=class{p=[];n=[];t=[];c=[];i=[];get size(){return this.p.length/3}add(e,t,i,s=0){this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.t.push(i[0],i[1]);let r=1-s;this.c.push(r,r,r)}tri(e,t,i,s){let r=this.p,a=e*3,o=t*3,l=i*3,c=r[o]-r[a],h=r[o+1]-r[a+1],d=r[o+2]-r[a+2],u=r[l]-r[a],g=r[l+1]-r[a+1],f=r[l+2]-r[a+2];(h*f-d*g)*s[0]+(d*u-c*f)*s[1]+(c*g-h*u)*s[2]>=0?this.i.push(e,t,i):this.i.push(e,i,t)}geometry(){let e=new En;return e.setAttribute("position",new Ht(this.p,3)),e.setAttribute("normal",new Ht(this.n,3)),e.setAttribute("uv",new Ht(this.t,2)),e.setAttribute("color",new Ht(this.c,3)),e.setIndex(this.i),e}},Ai=(n,e)=>[-n,e[0],e[1]],cg=n=>{let e=0,t=0,i=n.length-1;for(let s=0;s<i;s++)e+=n[s][0],t+=n[s][1];return[e/i,t/i]},ha=(n,e,t,i=0)=>Array.from({length:t+1},(s,r)=>{let a=Ln(bn*r/t+i);return[n[0]+a[0]*e,n[1]+a[1]*e]}),lr=[0,0];Od=new Map,Wb=n=>{let e=JSON.stringify(n);return Od.has(e)||Od.set(e,os(n,{map:n.map&&Eo(n.map),occ:!0})),Od.get(e)},ii=class n{constructor(e,t=.95,i){let s=te.cable[e],r=s.spec;Object.assign(this,{id:e,spec:r,data:s,length:t,R:s.outerR*_t,n:r.Layers.length,cores:Math.max(1,r.Cores),root:new ln,peel:-1,exploded:!1,spread:0,lit:-1,polys:new Map,rings:new Map}),this.step=i??Math.min(Math.min(.06,Math.max(.022,this.R*3.4)),.5/Math.max(1,this.n-1)),this.piece=Math.max(.012,this.R*1.7),this.gap=this.piece*.62,this.explodedLength=this.n*this.piece+(this.n-1)*this.gap,this.layers=r.Layers.map((l,c)=>{let h=new ln;this.root.add(h);let d=s.finishes[c].map(Wb),u=d.map(g=>{let f=new Ot(new En,g);return f.castShadow=f.receiveShadow=!0,h.add(f),f});return{l,i:c,g:h,mats:d,meshes:u,look:"shown",key:"",tile:s.finishes[c][0].map?Eo(s.finishes[c][0].map).tile:.1}});let a=this.R*1.05+8e-4,o=this.cap=new Ot(new no(a,a,.03,48).rotateZ(Math.PI/2),os(s.cap));o.position.x=t-.012,o.castShadow=o.receiveShadow=!0,this.root.add(o),this.setPeel(0)}beta(e){return Math.PI+bn*e/this.cores+(this.spec.Cores===4?Math.PI/4:0)}twist(e){let t=this.spec;return!t.Sector&&t.Cores>1&&t.CoreLay>0?bn*e/t.CoreLay:0}centre(e,t){if(this.spec.Sector)return this.centroid(e);if(this.spec.Cores<2)return lr;let i=Ln(this.beta(e)+this.twist(t)),s=this.data.coreRing*_t;return[i[0]*s,i[1]*s]}poly(e){if(this.polys.has(e))return this.polys.get(e);let t=this.data.sectorApex*_t,i=(this.spec.ConductorR-this.spec.CornerR)*_t,s=this.beta(e),r=Math.PI/this.spec.Cores,a=Ln(s),o=[a[0]*t,a[1]*t],l=u=>{let g=Ln(s+u*r),f=o[0]*g[0]+o[1]*g[1],v=-f+Math.sqrt(Math.max(0,f*f-(t*t-i*i)));return[o[0]+g[0]*v,o[1]+g[1]*v]},c=ag(l(-1)),h=ag(l(1));for(;h<c;)h+=bn;let d=[o];for(let u=0;u<=14;u++){let g=Ln(c+(h-c)*u/14);d.push([g[0]*i,g[1]*i])}return this.polys.set(e,d),d}centroid(e){let t=this.poly(e);return[t.reduce((i,s)=>i+s[0],0)/t.length,t.reduce((i,s)=>i+s[1],0)/t.length]}static away(e,t){let i=!0,s=!0,r=1e9;for(let a=0;a<t.length;a++){let o=t[a],l=t[(a+1)%t.length],c=l[0]-o[0],h=l[1]-o[1],d=e[0]-o[0],u=e[1]-o[1],g=c*u-h*d;g>0&&(s=!1),g<0&&(i=!1);let f=gh((d*c+u*h)/Math.max(1e-12,c*c+h*h));r=Math.min(r,Math.hypot(o[0]+c*f-e[0],o[1]+h*f-e[1]))}return i||s?0:r}ring(e,t,i){let s=`${e} ${t.toFixed(3)} ${i}`;if(this.rings.has(s))return this.rings.get(s);let r=this.poly(e),a=this.centroid(e),o=t*_t,l=Array.from({length:i+1},(c,h)=>{let d=Ln(bn*h/i),u=0,g=this.spec.ConductorR*_t*2+o;for(let f=0;f<22;f++){let v=(u+g)/2;n.away([a[0]+d[0]*v,a[1]+d[1]*v],r)<o?u=v:g=v}return[a[0]+d[0]*u,a[1]+d[1]*u]});return this.rings.set(s,l),l}stations(e,t,i){return Math.min(400,Math.max(2,Math.ceil((t-e)/i)+1))}shape(e,t,i,s){let{l:r,tile:a}=e,o=e.mats.map(()=>new Bd),l=this.spec,c=this.cores,h=l.Sector?72:40,d=!l.Sector&&c>1&&l.CoreLay>0;if(r.Kind==="Wires"||r.Kind==="WaveWires")if(r.PerCore)for(let u=0;u<c;u++)this.wires(o,r,u,t,i);else this.wires(o,r,-1,t,i);else if(r.Kind==="Conductor")for(let u=0;u<c;u++){let g=o[Math.min(u,o.length-1)];if(l.Sector){let f=this.ring(u,l.CornerR,h);Os(g,()=>f,null,t,i,2,a)}else l.Strands>0?this.strands(g,u,t,i,a):Os(g,f=>ha(this.centre(u,f),l.ConductorR*_t,h),null,t,i,d?this.stations(t,i,.01):2,a)}else if(r.Kind==="Filler")if(this.exploded)this.fillerPiece(o[0],r.To*_t,t,i,a);else{let u=this.data.coreEnvelope,g=(l.Cores>1&&u>r.To-.2?u-.2:r.To)*_t;Os(o[0],()=>ha(lr,g,96),null,t,i-6e-4,2,a)}else this.annulus(o,r,t,i,a,d,s,h);return o}fillerPiece(e,t,i,s,r){let l=this.spec,c=this.cores,h=this.data.coreBuild,d=l.Sector&&Array.from({length:c},(p,m)=>this.poly(m)),u=p=>{for(let m=0;m<c;m++)if(l.Sector?n.away(p,d[m])<(l.CornerR+h)*_t:Math.hypot(p[0]-this.centre(m,0)[0],p[1]-this.centre(m,0)[1])<(l.ConductorR+h)*_t)return!0;return!1},g=[],f=[];for(let p=0;p<360;p++){let m=Ln(bn*p/360),b=w=>[m[0]*w,m[1]*w],R=(w,_,E)=>{for(let F=0;F<14;F++){let I=(w+_)/2;u(b(I))===E?w=I:_=I}return(w+_)/2},T=-1,C=-1;for(let w=0;w<=60;w++)u(b(t*w/60))&&(T<0&&(T=w),C=w);if(T<0){g.push(t*.55),f.push(t*.55);continue}g.push(T===0?0:R(t*(T-1)/60,t*T/60,!1)),f.push(C===60?t:R(t*C/60,t*(C+1)/60,!0))}g.push(g[0]),f.push(f[0]);let v=(p,m)=>Array.from({length:361},(b,R)=>{let T=Ln(bn*R/360+this.twist(m)),C=p?p[R]:t;return[T[0]*C,T[1]*C]});Os(e,p=>v(null,p),p=>v(f,p),i,s,6,r),c>1&&Os(e,p=>v(g,p),null,i,s,6,r)}annulus(e,t,i,s,r,a,o,l){let c=t.Kind==="Paper"?Math.max(1,t.Plies):1,h=t.Kind==="Corrugated",d=e[e.length-1],u=this.cores,g=this.spec;for(let f=0;f<c;f++){let v=(t.To-t.From)/c,p=t.To-f*v,m=p-v,b=s+(c>1&&o?f/c*this.step*.8:0);if(t.PerCore)for(let R=0;R<u;R++){let T=e[t.CoreColours?Math.min(R,e.length-1):0];t.Kind==="Tape"&&t.CoreColours?(this.core(T,R,m,m+v*.35,i,b,r,a,l),this.core(d,R,m+v*.35,p,i,b-(o?.004:0),r,a,l)):this.core(T,R,m,p,i,b,r,a,l)}else{let R=T=>h?.0011*Math.sin(bn*T/.009):0;Os(e[0],T=>ha(lr,p*_t+R(T),96),T=>ha(lr,m*_t+R(T),96),i,b,h?this.stations(i,b,.0015):2,r)}}if(t.Kind==="SteelTape"&&e.length>1)for(let f=0;f<4;f++){let v=[],p=t.To*_t+2e-4;for(let m=i;m<=s;m+=.004){let b=Ln(f*Math.PI/2+bn*m/Math.max(.02,t.Lay));v.push(Ai(m,[b[0]*p,b[1]*p]))}Po(d,v,35e-5,4,.1)}if(t.Ribs)for(let f=0;f<u;f++)for(let v=0;v<t.Ribs[f];v++){let p=(g.ConductorR+t.To)*_t,m=R=>{let T=this.centre(f,R),C=Ln(this.beta(f)+this.twist(R)+(v-(t.Ribs[f]-1)/2)*.32);return Ai(R,[T[0]+C[0]*p,T[1]+C[1]*p])},b=[];for(let R=i;R<s-1e-6;R+=.01)b.push(m(R));b.push(m(s)),Po(e[Math.min(f,e.length-1)],b,6e-4,6,.1)}}core(e,t,i,s,r,a,o,l,c){let h=this.spec;if(h.Sector){let g=this.ring(t,h.CornerR+s,c),f=this.ring(t,h.CornerR+i,c);Os(e,()=>g,()=>f,r,a,2,o);return}let d=(h.ConductorR+i)*_t,u=(h.ConductorR+s)*_t;Os(e,g=>ha(this.centre(t,g),u,c,this.twist(g)),g=>ha(this.centre(t,g),d,c,this.twist(g)),r,a,l?this.stations(r,a,.01):2,o)}strands(e,t,i,s,r){let a=0;for(;1+3*a*(a+1)<this.spec.Strands;)a++;let o=2*this.spec.ConductorR*_t/(2*a+1);for(let l=0;l<=a;l++)for(let c=0,h=l?6*l:1;c<h;c++){let d=(l%2?-1:1)*.16,u=bn*c/h,g=[];for(let f=i;;f+=.008){let v=Math.min(f,s),p=this.centre(t,v),m=Ln(u+bn*v/d+this.twist(v));if(g.push(Ai(v,l?[p[0]+m[0]*l*o,p[1]+m[1]*l*o]:p)),f>=s)break}Po(e,g,o*.485,l?9:10,r,f=>this.centre(t,f))}}wires(e,t,i,s,r){let a=t.Kind==="WaveWires",o=i<0?0:this.spec.ConductorR*_t,l=t.Count+t.AltCount,c=t.AltCount?t.Count*t.WireD/(t.Count*t.WireD+t.AltCount*t.AltWireD):1;for(let h=0;h<l;h++){let d=h>=t.Count,u=d?t.AltWireD:t.WireD,g=o+(t.From+u/2)*_t,f=bn*(d?c+(1-c)*(h-t.Count+.5)/t.AltCount:c*(h+.5)/Math.max(1,t.Count)),v=[];for(let p=s,m=a?.006:.008;;p+=m){let b=Math.min(p,r),R=i<0?lr:this.centre(i,b),T=f+(a?.42*Math.sin(bn*b/.24):t.Lay?bn*b/t.Lay:0);i>=0&&(T+=this.twist(b));let C=Ln(T);if(v.push(Ai(b,[R[0]+C[0]*g,R[1]+C[1]*g])),p>=r)break}if(Po(e[d?1:0],v,u/2*_t*.97,u>1.3?12:9,.1,p=>i<0?lr:this.centre(i,p)),!d&&t.AltCount>0&&e.length>2){let p=v.length-1,m=ua([v[p][0]-v[p-1][0],v[p][1]-v[p-1][1],v[p][2]-v[p-1][2]]);v[p]=[v[p][0]+m[0]*8e-4,v[p][1]+m[1]*8e-4,v[p][2]+m[2]*8e-4],Po(e[2],v,u/2*_t*.6,6,.1)}}}build(e,t,i,s){let r=`${t} ${i} ${s} ${this.exploded}`;e.key!==r&&(e.key=r,this.shape(e,t,i,s).forEach((a,o)=>{e.meshes[o].geometry.dispose(),e.meshes[o].geometry=a.geometry()}))}endOf(e){return-(this.n-1-e)*this.step*kd(this.peel-e)}setPeel(e){e=Math.min(this.n-1,Math.max(0,e)),e!==this.peel&&(this.peel=e,this.exploded||this.layers.forEach(t=>this.strip(t)),this.root.updateMatrixWorld(!0))}strip(e){let t=gh(this.peel-e.i),i=(this.n-1-e.i)*this.step,s=t>0&&i>0;if(this.build(e,-this.length,s?-i:0,s),!(s&&t<1&&e.look!=="hidden")){e.off&&(e.off.visible=!1);return}e.off||(e.off=new ln,e.offMats=e.mats.map(Jm),this.shape(e,-i,0,!1).forEach((o,l)=>{let c=new Ot(o.geometry(),e.mats[l]);c.receiveShadow=!0,e.off.add(c)}),this.root.add(e.off)),e.off.visible=!0,e.off.position.x=-kd(t)*(i+this.R*1.5);let a=gh((t-.5)/.45);e.off.children.forEach((o,l)=>{let c=e.offMats[l];a>0||e.look==="ghost"?(c.uniforms.solid.value=e.look==="ghost"?0:1-a,c.uniforms.fade.value=1-a,o.material=c,o.layers.set(1)):(o.material=e.mats[l],o.layers.set(0))})}setExploded(e){if(e!==this.exploded){this.exploded=e,this.cap.visible=!e;for(let t of this.layers)t.off&&(t.off.visible=!1),e?this.build(t,-this.piece,0,!1):this.strip(t);this.setSpread(0)}}offset(e){return this.exploded?(this.n-1-e)*(this.piece+this.gap)*this.spread:0}setSpread(e){this.spread=e;for(let t of this.layers)t.g.position.x=this.offset(t.i);this.root.updateMatrixWorld(!0)}showLayers(){for(let e of this.layers)e.meshes.forEach((t,i)=>{t.visible=e.look!=="hidden",t.material=oh(e.mats[i],e.look,e.i===this.lit),t.layers.set(e.look==="ghost"?1:0),t.castShadow=e.look==="shown"})}setLook(e,t){this.layers[e].look=t,this.showLayers(),this.exploded||this.strip(this.layers[e])}light(e){e!==this.lit&&(this.lit=e,this.showLayers())}pick(e){let t=-1,i=1e9;for(let s of this.layers){if(s.look==="hidden")continue;let r=e.intersectObjects(s.meshes,!1)[0];r&&r.distance+(s.look==="ghost"?1e3:0)<i&&(i=r.distance+(s.look==="ghost"?1e3:0),t=s.i)}return t}outermost(e,t,i){let s=this.spec.Layers[e],r=this.spec,a=lr,o=-1e9;if(!s.PerCore)return[i[0]*s.To*_t,i[1]*s.To*_t];for(let l=0;l<this.cores;l++)for(let c of r.Sector?this.ring(l,r.CornerR+s.To,40):[(h=>[h[0]+i[0]*(r.ConductorR+(s.Kind==="Conductor"?0:s.To))*_t,h[1]+i[1]*(r.ConductorR+(s.Kind==="Conductor"?0:s.To))*_t])(this.centre(l,t))]){let h=c[0]*i[0]+c[1]*i[1];h>o&&(o=h,a=c)}return a}bared(e,t){let i=this.endOf(e),s=e===0?i-this.step*.8:i-Math.min(this.step*.5,Math.abs(i-this.endOf(e-1))*.5),r=Math.hypot(t.y,t.z)||1;return new N(...Ai(s,this.outermost(e,s,[t.y/r,t.z/r])))}onSurface(e,t){let i=this.exploded?0:this.endOf(e),s=this.exploded?-this.piece:e===0?i-this.step*.7:this.endOf(e-1);if(!this.exploded&&i-s<this.step*.3)return null;let r=(i+s)/2,a=Math.hypot(t.y,t.z)||1,o=new N(...Ai(r,this.outermost(e,r,[t.y/a,t.z/a])));return o.x+=this.offset(e),o}onFace(e){let t=this.spec.Layers[e],i=this.spec,s=(this.exploded?0:this.endOf(e))+5e-4,r=(t.From+t.To)/2,a=Math.PI*(.62+.26*e),o;if(t.PerCore)if(i.Sector)o=t.Kind==="Conductor"?this.centroid(0):this.ring(0,i.CornerR+r,72)[36];else{let c=this.centre(0,s);if(t.Kind==="Conductor")o=c;else{let h=Ln(i.Cores>1?this.beta(0)+this.twist(s)+(e%3-1)*.35:a),d=(i.ConductorR+r)*_t;o=[c[0]+h[0]*d,c[1]+h[1]*d]}}else{let c=this.data.coreEnvelope,h=(t.Kind==="Filler"?Math.max(0,c+(t.To-c)/2):r)*_t;t.Kind==="Filler"&&i.Cores>1&&(a=this.beta(0)+Math.PI/i.Cores);let d=Ln(a);o=[d[0]*h,d[1]*h]}let l=new N(...Ai(s,o));return l.x+=this.offset(e),l}dispose(){this.root.removeFromParent();for(let e of this.layers)e.meshes.forEach(t=>t.geometry.dispose()),e.off?.children.forEach(t=>t.geometry.dispose()),e.offMats?.forEach(t=>t.dispose());this.cap.geometry.dispose(),this.cap.material.dispose()}}});function Ci(n,e){let t=n*zd,i=e*zd,s=Math.sin(t),r=Math.cos(t),a=Math.sin(i),o=Math.cos(i);return[new N(-r,0,-s),new N(-s*a,o,r*a),new N(-s*o,-a,r*o)]}function Nn(n){dt!==n&&(dt?.leave?.(),dt=n,iS(),$("cover").replaceChildren(),Ri.style.visibility="",Xd(!1),G.ortho=!1,wt.showFloor(!0),fn.clear(),Xn=null,fa=null,ot())}function qi(n,e,t=null){Xn=null,G.yaw=G.fitYaw=n,G.pitch=G.fitPitch=e,G.standard=t,G.zoom=1,G.pan.set(0,0,0),ot()}function Bs(n,e){qi(n,e),pg=Vd}function ga(){G.zoom=1,G.pan.set(0,0,0),G.fitYaw=G.yaw,G.fitPitch=G.pitch,ot()}function xa(n){G.zoom=Math.min(3,Math.max(.05,G.zoom*n)),ot()}function Pi(n=12,e=1.12){qd(),mg();let t=Tt.matches?0:1;nt.yaw=G.yaw+n*t,nt.pitch=G.pitch,nt.dist=nn.dist*(t?e:1),nt.pivot.copy(nn.pivot),nt.sx=nn.sx,nt.sy=nn.sy,ot()}function mg(){hr=dt.frame();let n=window.networkAnatomy.insets||dt.insets(),e=Math.max(50,G.w),t=Math.max(50,G.h),i=cr*Math.max(.2,e/t),s=-1+2*n.left/e,r=Math.max(s+.1,1-2*n.right/e),a=-1+2*n.foot/t,o=Math.max(a+.1,1-2*n.top/t),[l,c,h]=Ci(G.fitYaw,G.fitPitch),d=hr.half,u=new N,g=-1e9,f=-1e9,v=-1e9,p=-1e9;for(let b=0;b<8;b++){u.set(b&1?d.x:-d.x,b&2?d.y:-d.y,b&4?d.z:-d.z);let R=u.dot(l),T=u.dot(c),C=G.ortho?0:u.dot(h);g=Math.max(g,R-r*i*C),f=Math.max(f,-R+s*i*C),v=Math.max(v,T-o*cr*C),p=Math.max(p,-T+a*cr*C)}let m=Math.max(.02,(g+f)/((r-s)*i),(v+p)/((o-a)*cr));nn.sx=(g-f-(s+r)*i*m)/2*G.zoom,nn.sy=(v-p-(a+o)*cr*m)/2*G.zoom,nn.dist=m*G.zoom,nn.pivot.copy(hr.at).add(G.pan)}function qb(n){let e=(d,u,g)=>Math.abs(d-u)<g,t=hr.half.length()||1,i=((G.yaw-nt.yaw)%360+540)%360-180,s=e(i,0,.01)&&e(nt.pitch,G.pitch,.01)&&e(nt.dist,nn.dist,nn.dist*1e-4)&&nt.pivot.distanceTo(nn.pivot)<t*1e-4&&e(nt.sx,nn.sx,t*1e-4)&&e(nt.sy,nn.sy,t*1e-4);(s||Tt.matches)&&(n=1),nt.yaw+=i*n,nt.pitch=Do(nt.pitch,G.pitch,n),nt.dist=Do(nt.dist,nn.dist,n),nt.pivot.lerp(nn.pivot,n),nt.sx=Do(nt.sx,nn.sx,n),nt.sy=Do(nt.sy,nn.sy,n);let[r,a,o]=Ci(nt.yaw,nt.pitch),l=hr.half.length(),c=G.ortho?Math.max(nt.dist,l*3+.1):nt.dist,h=G.now;return h.position.copy(nt.pivot).addScaledVector(r,nt.sx).addScaledVector(a,nt.sy).addScaledVector(o,-c),h.quaternion.setFromRotationMatrix(new mt().makeBasis(r,a,o.clone().negate())),h.near=Math.min(.5,Math.max(.002,c*.03)),h.far=c+l*12+20+(dt.deep||0),G.ortho?(us.top=nt.dist*cr,us.bottom=-us.top,us.right=us.top*G.w/G.h,us.left=-us.right):Wd.aspect=G.w/G.h,h.updateProjectionMatrix(),h.updateMatrixWorld(!0),wt.look.copy(nt.pivot),wt.update(nt.yaw,dt.shown?.()||hr,c,dt.ground?.()),!s}function qd(){let n=Hd.clientWidth,e=Hd.clientHeight;!n||!e||n===G.w&&e===G.h&&kt.getPixelRatio()===Math.min(devicePixelRatio,2)||(G.w=n,G.h=e,kt.setPixelRatio(Math.min(devicePixelRatio,2)),kt.setSize(n,e,!1),ot())}function gg(n){if(Vd+=n,qd(),!dt||!G.w)return;let e=Kb(n)|Yb(n),t=dt.tick?.(n)||e,i=qn(un.print.value0??0,ma?1:0,Tt.matches?1:n*4);if(i!==(un.print.value0??0)&&(un.print.value0=i,un.print.value=hg(i),t=!0),fa&&dt.hover){let a=fa;fa=null,dt.hover(a.x,a.y)&&(t=!0)}if(!t&&!da)return;let s=da;if(da=!1,dt.limit&&dt.limit(),dt.paint){dt.paint(n)&&(da=!0);return}mg();let r=Do(dt.slow||9,9,hg((Vd-pg-.5)/1.8));kt.shadowMap.needsUpdate=s||t!=="flow",qb(1-Math.exp(-n*(Nt&&(fn.size||Xn)?24:fn.size||dt.quick?9:r)))&&(da=!0),dt.flat||(kt.info.reset(),wt.render(G.now,G.w,G.h)),tS(),dt.over?.(),nS()}function xg(n){requestAnimationFrame(xg);let e=Math.min(.05,(n-ug)/1e3||.016);ug=n,gg(e)}function bh(n,e){let t=Sh(),[i,s]=Ci(nt.yaw,nt.pitch),r=Math.max(.3,hr.half.length()*1.3);G.pan.addScaledVector(i,-n*t).addScaledVector(s,e*t).clampLength(0,r),ot()}function $b(n,e){let t=G.zoom;xa(n);let i=Jt(nt.pivot),s=1-G.zoom/t;bh((i.x-e.x)*s,(i.y-e.y)*s)}function Yb(n){if(!Xn)return!1;$d(Xn.x*n,Xn.y*n,vg());let e=Math.exp(-n*5.5);return Xn.x*=e,Xn.y*=e,Math.hypot(Xn.x,Xn.y)<12&&(Xn=null),!0}function Zb(n){let e=null,t=9;for(let i of ur.values()){if(!i.onclick)continue;let s=i.getBoundingClientRect(),r=Math.hypot(Math.max(0,s.left-n.clientX,n.clientX-s.right),Math.max(0,s.top-n.clientY,n.clientY-s.bottom))+Math.hypot(s.left+s.width/2-n.clientX,s.top+s.height/2-n.clientY)*.01;r<t&&(t=r,e=i)}return e}function Kb(n){if(!Oo.size)return!1;let e=(...r)=>r.some(a=>Oo.has(a))?1:0,t=e("d","ArrowRight")-e("a","ArrowLeft"),i=e("w","ArrowUp")-e("s","ArrowDown"),s=e("q","-")-e("e","=","+");return(t||i)&&(Yd?bh(t*300*n,-i*300*n):$d(-t*90*n,i*60*n,1)),s&&xa(Math.exp(s*1.2*n)),!0}function dr(n,e){return Gd.setFromCamera(new qe(n/G.w*2-1,1-e/G.h*2),G.now),Gd}function $i(n,e=Qb()){let t=e+n;return vh.has(t)||(dg.font=e,vh.set(t,dg.measureText(n).width)),vh.get(t)}function Jt(n){No.copy(n).applyMatrix4(G.now.matrixWorldInverse);let e=No.z<0;return No.applyMatrix4(G.now.projectionMatrix),{x:(No.x+1)/2*G.w,y:(1-No.y)/2*G.h,front:e}}function tS(){Zd=new Set,Jd="",Uo=""}function nS(){bg.innerHTML=`<path class="lead" d="${Jd}"/>${Uo}`;for(let[n,e]of ur)Zd.has(n)||(e.remove(),ur.delete(n))}function iS(){for(let n of ur.values())n.remove();ur.clear(),bg.innerHTML=""}var Xb,hg,Do,zd,Tt,ge,qn,fg,cr,Ri,kt,wt,Wd,us,G,nt,nn,hr,ma,Xd,dt,da,pg,Vd,ot,si,Sh,Hd,ug,fn,fa,xh,_h,pa,yh,Fo,Xn,ds,Mh,_g,Nt,ri,$d,vg,yg,Mg,Oo,Jb,Yd,Gd,bg,jb,ur,Zd,Jd,Uo,dg,vh,Qb,Kd,No,eS,ks,ht,fr,Sg,zs=Ft(()=>{Pn();Ds();Ei();Xb=n=>Math.min(1,Math.max(0,n)),hg=n=>(n=Xb(n),n*n*(3-2*n)),Do=(n,e,t)=>n+(e-n)*t,zd=Math.PI/180,Tt=matchMedia("(prefers-reduced-motion: reduce)"),ge=()=>innerWidth<1100||innerHeight<480,qn=(n,e,t)=>Math.abs(e-n)<=t?e:n+Math.sign(e-n)*t,fg=30,cr=Math.tan(fg/2*zd),Ri=$("gl"),kt=new Qc({canvas:Ri,antialias:!0,powerPreference:"high-performance"});kt.toneMapping=lo;kt.toneMappingExposure=.72;kt.shadowMap.enabled=!0;kt.shadowMap.type=ir;kt.shadowMap.autoUpdate=!1;kt.localClippingEnabled=!0;kt.info.autoReset=!1;wt=new rh(kt),Wd=new xn(fg,1,.01,100),us=new ss(-1,1,1,-1,.01,100);Wd.layers.enableAll();us.layers.enableAll();G={yaw:172,pitch:10,zoom:1,pan:new N,ortho:!1,fitYaw:172,fitPitch:10,standard:"corner",w:1,h:1,get now(){return this.ortho?us:Wd}},nt={yaw:172,pitch:10,dist:1,pivot:new N,sx:0,sy:0},nn={dist:1,pivot:new N,sx:0,sy:0},hr={at:new N,half:new N(.1,.1,.1)},ma=!1,Xd=n=>{ma=n,ot()},dt=null,da=!0,pg=-10,Vd=0,ot=()=>{da=!0};si=nt,Sh=()=>2*nt.dist*cr/Math.max(1,G.h),Hd=$("stage");new ResizeObserver(()=>{qd(),ot()}).observe(Hd);ug=0;requestAnimationFrame(xg);window.networkAnatomy={run(n){for(let e=0;e<n*30;e++)ot(),gg(1/30)},renderer:kt,cam:G,scene:wt.scene};fn=new Map,fa=null,xh=0,_h=null,pa=!1,yh=null,Fo=!1,Xn=null,ds={x:0,y:0},Mh=0,_g=0,Nt=matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",Nt);ri=()=>Nt?"Tap":"Click";$d=(n,e,t)=>{G.yaw+=n*t,G.pitch=Math.min(85,Math.max(-85,G.pitch+e*t)),G.standard=null,dt.turned?.(),ot()};vg=()=>Nt?Math.min(.55,Math.max(.3,180/G.w)):.3;yg=n=>{let e=Ri.getBoundingClientRect();return{x:n.clientX-e.left,y:n.clientY-e.top}};Ri.addEventListener("pointerdown",n=>{Nt=n.pointerType==="touch",document.body.classList.toggle("touch",Nt),document.activeElement?.blur?.(),Ri.setPointerCapture(n.pointerId);let e=yg(n);if(fn.set(n.pointerId,e),Xn=null,ds={x:0,y:0},Mh=n.timeStamp,fn.size===1)_g=n.timeStamp,yh=e,pa=n.button>0,Fo=n.button>0||n.shiftKey;else{let[t,i]=[...fn.values()];xh=Math.hypot(t.x-i.x,t.y-i.y),_h={x:(t.x+i.x)/2,y:(t.y+i.y)/2},pa=Fo=!0}});Ri.addEventListener("pointermove",n=>{let e=yg(n),t=fn.get(n.pointerId);if(!t){n.pointerType!=="touch"&&(Nt=!1,document.body.classList.remove("touch"),fa=e);return}if(fn.set(n.pointerId,e),fn.size>=2){let[i,s]=[...fn.values()],r=Math.hypot(i.x-s.x,i.y-s.y),a={x:(i.x+s.x)/2,y:(i.y+s.y)/2};r>1&&xh>1&&$b(xh/r,a),bh(a.x-_h.x,a.y-_h.y),xh=r,_h=a;return}if(Math.hypot(e.x-yh.x,e.y-yh.y)>(Nt?10:5)&&(pa=!0),pa&&!dt.flat){if(Fo)return bh(e.x-t.x,e.y-t.y);let i=Math.max(1,n.timeStamp-Mh)/1e3;Mh=n.timeStamp,ds.x+=((e.x-t.x)/i-ds.x)*.4,ds.y+=((e.y-t.y)/i-ds.y)*.4,$d(e.x-t.x,e.y-t.y,vg())}});Mg=n=>{let e=fn.get(n.pointerId);if(fn.delete(n.pointerId),e&&!fn.size&&n.type==="pointerup"){if(pa){if(Nt&&!Fo&&!dt.flat&&!Tt.matches&&n.timeStamp-Mh<70){let t=Math.hypot(ds.x,ds.y),i=Math.min(1,1500/Math.max(1,t));t>90&&(Xn={x:ds.x*i,y:ds.y*i*.5})}}else if(!Nt)dt.press?.(e.x,e.y);else if(n.timeStamp-_g<800){let t=Zb(n);t?t.click():dt.press?.(e.x,e.y)}}fn.size===1&&(yh=[...fn.values()][0],pa=Fo=!0),ot()};Ri.addEventListener("pointerup",Mg);Ri.addEventListener("pointercancel",Mg);Ri.addEventListener("pointerleave",()=>{fn.size||(fa=null,dt?.hover?.(-1,-1),ot())});Ri.addEventListener("contextmenu",n=>n.preventDefault());Ri.addEventListener("wheel",n=>{n.preventDefault(),xa(Math.exp(Math.min(120,Math.max(-120,n.deltaMode?n.deltaY*30:n.deltaY))*.0016))},{passive:!1});Oo=new Set,Jb=n=>/^(INPUT|TEXTAREA|SELECT)$/.test(n.target.tagName);addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey||n.altKey)return;if(Jb(n)){n.key==="Escape"&&n.target.blur();return}if((n.key===" "||n.key==="Enter")&&/^(BUTTON|A)$/.test(n.target.tagName))return;let e=n.key.length===1?n.key.toLowerCase():n.key;if(dt?.modal?.()){e==="Escape"&&dt.key(e,n);return}if(/^(w|a|s|d|q|e|-|=|\+|ArrowUp|ArrowDown|ArrowLeft|ArrowRight)$/.test(e)&&!dt?.flat){if(/^Arrow/.test(e)&&n.target.closest?.("[data-scroll]"))return;Oo.add(e),n.preventDefault();return}dt?.key?.(e,n)&&n.preventDefault()});addEventListener("keyup",n=>{Oo.delete(n.key.length===1?n.key.toLowerCase():n.key),Yd=n.shiftKey});addEventListener("blur",()=>Oo.clear());Yd=!1;addEventListener("keydown",n=>{Yd=n.shiftKey});Gd=new oo;Gd.layers.enableAll();bg=$("lines"),jb=$("tags"),ur=new Map,Jd="",Uo="",dg=document.createElement("canvas").getContext("2d"),vh=new Map,Qb=()=>`600 ${ge()?11:13}px Inter, sans-serif`,Kd=()=>`${ge()?10.5:12}px "Roboto Mono", monospace`;document.fonts?.ready.then(()=>{vh.clear(),ot()});No=new N;eS=n=>n.front&&n.x>0&&n.y>0&&n.x<G.w&&n.y<G.h;ks=n=>n.toFixed(1),ht={inside:eS,line(n,e,t){let i=`M${ks(n.x)} ${ks(n.y)}L${ks(e.x)} ${ks(e.y)}`;t?Uo+=`<path class="${t}" d="${i}"/>`:Jd+=i},dot(n,e="dot",t=2.5){Uo+=`<circle class="${e}" cx="${ks(n.x)}" cy="${ks(n.y)}" r="${t}"/>`},svg(n){Uo+=n},tag(n,e,t,i,s,r){Zd.add(n);let a=ur.get(n);a||(a=y(r?"button":"div"),ur.set(n,a),jb.append(a));let o=Array.isArray(s)?s.join(""):s;return a.dataset.t!==o&&(a.dataset.t=o,Array.isArray(s)?a.replaceChildren(...s.map((l,c)=>y(["i","span","em"][c],{},l))):a.textContent=s),a.className!==i&&(a.className=i),a.onclick=r||null,a.style.transform=`translate(${ks(e)}px,${ks(t)}px)`,a},name(n,e,t,i){let s=$i(t)+16,r=Math.min(G.w-s-4,Math.max(4,e.x+12)),a=Math.min(G.h-28,Math.max(4,e.y-32));this.line(e,{x:r+6,y:a+(ge()?17:20)},i?"lead lit":"lead"),this.dot(e,i?"dot lit":"dot",3),this.tag(n,r,a,"label"+(i?" lit":""),t)}},fr=n=>y("p.viewnote",{},n),Sg=n=>n>=1?`${Pd(n,2)} m`:`${Pd(n*1e3,2)} mm`});function Th(n){Vs=n==="inspect"?"library":n,at($("app"),rS(),y("nav",{"aria-label":"Main"},sS.map(t=>aS(t))),y("button.find",{"data-k":"find","aria-label":"Search everything",onclick:Bo},De("search"),y("span",{},"Search"),y("kbd",{},"Ctrl K")),y("button.square.ghost.keysbtn",{"data-k":"keys","aria-label":"Keyboard shortcuts",title:"Keyboard shortcuts",onclick:Eh},"?"));let e=(t,i,s,r,a)=>y("button"+(a?".on":""),{"data-k":"n"+t,"aria-current":a?"page":null,onclick:r},De(s),y("span",{},i));at($("nav"),e("home","Home","home",()=>ai("#/"),Vs==="home"),e("list","Equipment","Cable",()=>Vs==="library"?zo.list():ai("#/library"),Vs==="library"),e("guides","Guides","Guide",lS,Vs!=="home"&&Vs!=="library"),e("find","Search","search",Bo,!1))}function _a(n,e,...t){let i=$("dialog");return i.open&&i.close(),i.className=n,i.setAttribute("aria-label",e),i.replaceChildren(...t.flat(9).filter(Boolean)),i.showModal(),i}function lS(){_a("guidesheet","Guides",y("div.titlerow",{},y("h1",{},"Guides and labs"),va()),y("nav",{"aria-label":"Guides"},Object.entries(oS).map(([n,e])=>y("a",{href:"#/"+n,"aria-current":Vs===n?"page":null,onclick:()=>$("dialog").close()},n==="electricity"?y("span.noimg",{},De("Guide")):y("img",{src:`img/${n}.webp`,alt:"",width:72,height:48}),y("span",{},cs["@"+n][0],y("small",{},e))))),y("button.link",{onclick:Qd},"About this app"))}function Qd(){_a("about","About Network Anatomy",y("div.titlerow",{},y("div.brand",{},wh(),y("h1",{},"Network Anatomy")),va()),y("p.lead1",{},"Application created by James Procter \xA9 2026"),y("p",{},te.disclaimer),y("p.small",{},"The 3D models and descriptions were made for this app from publicly available information; no manufacturer\u2019s drawings, models, images or marks are reproduced. It describes equipment so it can be recognised; it isn\u2019t a working procedure."),y("p.small",{},"Set in Inter (SIL Open Font License 1.1) and Roboto Mono (Apache License 2.0). Drawn with three.js (MIT licence)."))}function Eh(){_a("shortcuts","Keyboard shortcuts",y("div.titlerow",{},y("h1",{},"Keyboard shortcuts"),va()),y("p.small",{},"With a mouse: drag to turn, right-drag to move, wheel to zoom. By touch: drag to turn, pinch to zoom, two fingers to move."),y("div.keygrid",{},cS.map(([n,e])=>y("div",{},y("h2",{},n),y("dl",{},e.map(([t,i])=>[y("dt",{},t.split("  ").map(s=>y("kbd",{},s))),y("dd",{},i)]))))))}function hS(){if(ko)return ko;let n=e=>(te.cable[e]?.spec??te.item[e]).Name;ko=[...te.order.map(e=>({name:tn(e),kind:Ti(e).Name,to:Yt(e),img:e,more:n(e)+" "+te.entry[e].Words})),...Object.keys(cs).map(e=>({name:cs[e][0],kind:"Guide",to:Yt(e),ic:cs[e][1],more:{"@earthing":"pme tn-s tn-c-s tt earth pen","@electricity":"voltage current phases fault level thermal","@learn":"lessons quiz"}[e]||""})),...te.tour.map((e,t)=>({name:e.Title,kind:"Supply journey",to:"#/tour/"+t,ic:"Service",more:e.Voltage})),...te.lessons.map(e=>({name:e.Name,kind:"Lesson",to:"#/learn/"+e.Id,ic:"star",more:e.About}))];for(let e of ko)e.n=jd(e.name),e.t=jd(`${e.name} ${e.kind} ${e.more}`);return ko}function Bo(){let n=0,e=[],t=y("div.results",{id:"results",role:"listbox","aria-label":"Results"}),i=y("input",{type:"search",placeholder:innerWidth<700?"Search everything":"Search equipment, guides and lessons","aria-label":"Search everything",role:"combobox","aria-expanded":!0,"aria-controls":"results",autocomplete:"off",spellcheck:!1,oninput:()=>{n=0,a()},onkeydown:r}),s=o=>{$("dialog").close(),ai(o.to)};function r(o){o.key==="ArrowDown"||o.key==="ArrowUp"?(o.preventDefault(),e.length&&(n=(n+(o.key==="ArrowDown"?1:-1)+e.length)%e.length,a())):o.key==="Enter"&&e[n]?(o.preventDefault(),s(e[n])):o.key==="Escape"&&(o.preventDefault(),$("dialog").close())}function a(){let o=jd(i.value.trim()),l=o.split(/\s+/).filter(Boolean),c=hS();e=o?c.filter(h=>l.every(d=>h.t.includes(d))).map(h=>[h.n.startsWith(o)?0:l.every(d=>h.n.includes(d))?1:2,h]).sort((h,d)=>h[0]-d[0]).map(h=>h[1]).slice(0,30):uS.map(h=>c.find(d=>d.to===Yt(h))),t.replaceChildren(...o?[]:[y("p.small",{},"Good places to start")],...e.map((h,d)=>y("button.result"+(d===n?".on":""),{role:"option",id:"r"+d,"aria-selected":d===n,tabindex:-1,onclick:()=>s(h),onpointermove:()=>{n!==d&&(n=d,a())}},h.img?y("img",{src:`img/${h.img}.webp`,alt:"",width:54,height:36}):y("span.noimg",{},De(h.ic)),y("span",{},h.name),y("small",{},h.kind)))),e.length||t.append(y("p.none",{},"Nothing matches. Try fewer or shorter words.")),i.setAttribute("aria-activedescendant",e.length?"r"+n:""),t.querySelector(".on")?.scrollIntoView({block:"nearest"})}_a("palette","Search everything",y("label.search",{},De("search"),i,va()),t),a(),i.focus()}var sS,Vs,wh,rS,aS,zo,va,oS,cS,ko,jd,uS,Vo=Ft(()=>{In();Ei();fs();sS=[["library","Equipment","Cable"],["tour","Supply journey","Service"],["earthing","Earthing","Earth"],["compare","Compare","measure"],["learn","Learning","star"],["electricity","How electricity works","Guide"]],Vs="",wh=()=>{let n=document.createElementNS("http://www.w3.org/2000/svg","svg");return n.setAttribute("viewBox","0 0 32 32"),n.setAttribute("class","logo"),n.setAttribute("aria-hidden","true"),n.innerHTML='<circle cx="16" cy="16" r="13.6" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="16" cy="16" r="10" fill="none" stroke="var(--brand)" stroke-width="2.2" stroke-dasharray="2.6 1.59"/><path fill="var(--brand)" d="M15.1 15V8.7a7.3 7.3 0 0 0-5.9 3.9zM16.9 15V8.7a7.3 7.3 0 0 1 5.9 3.9zM16 16.7l-6.3 3.6a7.3 7.3 0 0 0 12.6 0z"/>',n},rS=()=>y("a.brand",{href:"#/","aria-label":"Network Anatomy: home"},wh(),y("span",{},"Network Anatomy")),aS=([n,e,t],i)=>y("a",{href:"#/"+n,"aria-current":Vs===n?"page":null},i&&De(t),e);zo={list(){}};document.getElementById("dialog").addEventListener("click",n=>{n.target===n.currentTarget&&n.currentTarget.close()});va=()=>y("button.square.ghost",{"aria-label":"Close",onclick:()=>$("dialog").close()},De("clear")),oS={tour:"From a 400,000 V pylon to the sockets",earthing:"TN-C-S, TN-S and TT, sound and in a fault",compare:"Two cables side by side",learn:"Short lessons, with stars",electricity:"Voltage, phases, heat and fault level"};cS=[["Move around",[["W A S D","Turn the model"],["Q  E","Zoom out, in"],["1  2  3  4","Corner, front, side, top"],["F  R","Fit to view, reset"],["O","Perspective or orthographic"],["V","Full screen"]]],["Take it apart",[["Space","Next step"],["Backspace","Put back"],["X","All apart, or together"],["P","Play"],["I  T  N","Isolate, see-through, hide"],["U","Show everything"]]],["Ways to look",[["5 \u2013 9","Realistic, annotated, exploded, blueprint, section"],["L","Labels"],["M","Scale bar (not on cables)"],["H","Hide the panels"],["Tab","Next item"]]],["Go to",[["Ctrl K","Search everything"],["/","Filter the equipment list"],["J","Supply journey"],["K","Compare cables"],["Y","Earthing"],["G","Learning"],["Esc","Back"]]]];jd=n=>n.toLowerCase().replaceAll("\xB2","2").replaceAll("\xD7","x");uS=["@tour","s7-spn","waveform-300-3c","gms","pmt","@earthing"];addEventListener("keydown",n=>{(n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="k"?(n.preventDefault(),$("dialog").open&&$("dialog").className==="palette"?$("dialog").close():Bo()):n.key==="?"&&!/^(INPUT|TEXTAREA)$/.test(n.target.tagName)&&!$("dialog").open&&(n.preventDefault(),Eh())})});async function kg(n,e,t){let i=++tf;if(ge()&&(x.list=!!t,t&&(x.info=!1)),Nn(Wg),document.body.dataset.mode="inspect",x.id!==n||!x.ready){x.id=n,x.ready=!1;let s=Ti(n);lf.add(s.Name),cf.delete(s.Category),af.put([n,...af.all().filter(a=>a!==n)].slice(0,7)),ft(),$("wait").hidden=!1;let r;try{r=te.cable[n]?new ii(n):await Fs.make(n)}catch{i===tf&&($("wait").hidden=!0,x.message="That model could not be loaded. Check the connection and try again.",Sa());return}if(i!==tf){r.dispose();return}mS(),x.cable=r instanceof ii?r:null,x.kit=x.cable?null:r,wt.scene.add(r.root),r.root.updateMatrixWorld(!0),Object.assign(x,{target:0,current:0,focus:-1,hover:-1,section:!1,exploded:!1,playing:!1,spread:0,alone:null,cutAxis:2,cutAt:.45,ready:!0,still:0}),x.looks.clear(),ah(!1),e&&(x.target=x.current=Math.min(oi(),e)),x.message=x.target?x.cable?"":Nh(x.target):Bg(),zg(),Ma("corner"),$("wait").hidden=!0,Pi(16,1.16),Yn()}else wt.scene.add((x.cable||x.kit).root),Ma("corner"),Pi(16,1.16),Yn();ge()&&Nt&&!wi.get(Ug)&&!$("cover").firstChild&&$("cover").append(y("p.gesture",{},"Drag to turn. Pinch to zoom. Two fingers to move.")),document.title=`${tn(n)} \xB7 Network Anatomy`,ft(),$("left").querySelector(".item.on")?.scrollIntoView({block:"nearest"})}function mS(){x.cable?.dispose(),x.kit?.dispose(),x.cable=x.kit=null}function Yn(){let n=$("stage");n.classList.remove("fade"),n.offsetWidth,n.classList.add("fade")}function zg(){x.cable?.setPeel(x.current),x.kit?.setApart(x.current)}function Ma(n){let e=!!x.cable,t=te.item[x.id],[i,s]=n==="front"?[e?-90:180,0]:n==="side"?[e?0:90,0]:n==="top"?[e?0:180,90]:[e?-48:t.ViewYaw,e?20:t.ViewPitch];qi(i,s,n)}function Ii(){x.section&&x.cable?Ma("front"):Ma("corner")}function ya(n){x.cable&&(x.section=!1),Ma(n),pn()}function hf(n){if(n<0)return;x.playing=!1;let e=x.cable?x.cable.spec.Layers[n].About:x.kit.parts[n].about;if(x.alone!==null||x.exploded||x.section&&x.kit)return x.focus=x.focus>=0&&ba(x.focus)===ba(n)?-1:n,x.focus>=0&&(yt(`${vr(n)}: ${e}`),x.tab=1),ft(),uf();x.focus=n;let t=xs();if(x.cable){let i=dn(vr(n));n>=oi()?yt(`The ${i}: nothing left to strip off it.`):(x.section&&(x.section=!1,Ii()),n>=t?(x.target=n+1,yt(n===t?`Stripped the ${i}.`:`Stripped back down through the ${i}.`)):(x.target=n,yt(`Put the ${i} back on`+(n<t-1?", and the layers inside it.":"."))))}else{let i=x.kit.parts[n];i.step?i.step<=Math.round(x.kit.apart)?(x.target=i.step-1,yt(`Undone: step ${i.step}, ${dn(gs(i.step).Title)}`+(i.step<t?", and the steps after it.":"."))):i.step===t+1?(x.target=i.step,yt(Nh(i.step))):yt(`Not yet. Next is step ${t+1}: ${dn(gs(t+1).Title)}.`):yt(`${i.group}: that stays (it\u2019s the base or the wiring).`)}x.tab<2&&(x.tab=1),ft(),uf()}function Gs(n){let e=xs(),t=Math.min(oi(),Math.max(0,e+n));if(t!==e){if(x.exploded=!1,x.target=t,x.cable){let i=dn(x.cable.spec.Layers[n>0?e:t].Name);yt(n>0?`Stripped the ${i}.`:`Put the ${i} back on.`)}else yt(n>0?Nh(t):`Undone: step ${e}, ${dn(gs(e).Title)}.`);x.section&&n>0&&(x.section=!1,Ii()),ft()}}function xS(n){n===xs()&&n--,x.playing=x.exploded=!1,x.section&&(x.section=!1,Ii()),x.target=n,yt(x.kit?n?Nh(n):Bg():n?`Stripped back through the ${dn(x.cable.spec.Layers[n-1].Name)}.`:"All back together."),ft()}function _f(){let n=x.target>.5;x.playing=x.exploded=!1,x.section&&(x.section=!1,Ii()),x.target=n?0:oi(),yt(n?"All back together.":x.cable?"Every layer stripped back, each stepped to show the one beneath.":"Fully apart, a step at a time."),ft()}function df(){x.playing=!x.playing,x.playing&&(x.section&&(x.section=!1,Ii()),x.exploded=!1,x.focus=-1,x.dir=x.target>oi()-.5?-1:1,x.still=100),ft(),ot()}function vf(){if(x.cable)for(let n=0;n<x.cable.n;n++)x.cable.setLook(n,Ph(n));else if(x.kit)for(let n of new Set(x.kit.parts.map(e=>e.group)))x.kit.setLook(n,Ph(n));ot()}function qo(){let n=x.alone!==null;x.alone=null,x.looks.clear(),vf(),n&&ga(),yt("Everything\u2019s shown again."),ft()}function yf(n){if(n<0)return;let e=ba(n);x.alone===e?(x.alone=null,yt("The rest is back.")):(x.alone=e,yt(`${vr(n)}, on its own.`)),x.focus=n,vf(),x.kit&&ga(),ft()}function xr(n,e){if(n<0)return;x.alone!==null&&(x.alone=null,x.kit&&ga());let t=ba(n);x.looks.get(t)===e&&(e="shown"),e==="shown"?x.looks.delete(t):x.looks.set(t,e),yt(`${vr(n)}: ${e==="hidden"?"hidden":e==="ghost"?"see-through":"shown again"}.`),x.focus=n,vf(),ft()}function Ih(n){n!==ma&&(Xd(n),n?(wg=G.ortho,G.ortho=!0):G.ortho=wg)}function pr(n){let e=Mf();n===e&&n!==1||(x.playing=!1,x.section&&(x.section=!1,Ii()),Ih(!1),x.exploded=!1,e===2&&x.kit&&(x.target=0),x.labels=x.measure=n!==0&&!(ge()&&n===4&&x.kit),n===0&&yt("As it looks, with nothing over it."),n===1&&yt("Every layer and the main parts named and numbered, as they are in the info sheet."),n===3&&(Ih(!0),yt("Drawn in line, without perspective. The spacing between layers and parts is as the model\u2019s drawn, not a maker\u2019s drawing.")),n===4&&Vg(),n===2&&(x.cable?(x.target=0,x.exploded=!0,Ii(),yt("Each layer drawn out along the cable, in the order they\u2019re built up. An illustration: the gaps aren\u2019t real.")):(x.target=oi(),yt("Fully apart, a step at a time. The parts are laid out beside it to be seen, not where they\u2019d be put."))),ft())}function Vg(){x.playing=x.exploded=!1,x.section=!x.section,x.section&&(x.target=0),x.cable?(yt(x.section?"The cut end, square on: every layer in section.":""),Ii()):(x.section&&Hg(),yt(x.section?"Cut through: slide the bar to move the cut. Hatched faces are where it\u2019s sliced. An illustration: the insides are simplified.":"")),ft()}function Hg(){let n=Ci(G.yaw,G.pitch)[2],e=[n.x,n.y,n.z][x.cutAxis];x.cutSide=e<=0?1:-1}function _S(){x.cutAxis=x.cutAxis===2?0:x.cutAxis===0?1:2,Ma("corner"),Hg(),x.cutAxis===0&&qi(x.cutSide<0?-128:128,G.pitch),x.cutAxis===1&&qi(G.yaw,52),ft()}function vS(){let n=x.section&&!!x.kit;if(ah(n),!n)return;let e=x.kit.unit,t=$n(x.cutAxis===0?x.cutSide:0,x.cutAxis===1?x.cutSide:0,x.cutAxis===2?x.cutSide:0),i=e.half.getComponent(x.cutAxis);ls.setFromNormalAndCoplanarPoint(t.clone().negate(),e.at.clone().addScaledVector(t,i*1.001+(-i*.98-i*1.001)*x.cutAt))}function yr(n){x.full=n,document.body.classList.toggle("full",n),n?document.documentElement.requestFullscreen?.().catch(()=>{}):document.fullscreenElement&&document.exitFullscreen(),ft()}function Gg(){x.labels?!x.all&&x.kit?x.all=!0:x.labels=x.all=!1:(x.labels=!0,x.all=!1),pn()}function Tg(){if(ms=_r=0,!ge()||!x.info||x.full){Ag();return}let n=$("stage").getBoundingClientRect(),e=$("right").getBoundingClientRect();e.width&&(e.width>n.width*.9?ms=Math.max(0,n.bottom-e.top):_r=Math.max(0,n.right-e.left),Ag())}function yS(n,e){let t=$("tip"),i=x.hover;if(i<0||Nt){t.hidden=!0;return}let s=xs(),r=vr(i),a;if(x.alone!==null||x.exploded||x.section&&x.kit)a="click to read about it";else if(x.cable)a=i>=oi()?"":i>=s?"click to strip":"click to put back";else{let o=x.kit.parts[i];a=o.step?x.kit.isOff(i)?"click to put back":o.step===s+1?`click: ${dn(gs(o.step).Title)}`:`later: step ${o.step}`:""}at(t,y("span",{},r),a&&y("em",{},`(${a})`)),t.hidden=!1,t.style.transform=`translate(${Math.max(4,Math.min(G.w-t.offsetWidth-6,n+16))}px,${Math.min(G.h-34,e+16)}px)`}function MS(){let n=[];if(x.cable){let d=x.cable,[,u,g]=Ci(si.yaw,si.pitch),f=u.clone().multiplyScalar(.75).addScaledVector(g,-.66);d.spec.Layers.forEach((v,p)=>{if(Ph(p)==="hidden")return;let m=Jt(!x.section&&(x.current>.5||d.exploded)&&d.onSurface(p,f)||d.onFace(p));ht.inside(m)&&n.push({i:p,p:m,text:[`${p+1}`,v.Name,""]})})}else{let d=x.kit,u=xs(),g=x.hover>=0?d.parts[x.hover].group:x.focus>=0?d.parts[x.focus].group:null,f=[];for(let p of d.leaders){let m=d.parts[p.i];if(!d.visible(m))continue;let b=Jt(d.centre(p.i));ht.inside(b)&&f.push({i:p.i,p:b,text:[`${p.number}`,m.group+(p.n>1?` (x${p.n})`:""),""],score:m.group===g?3e3:m.step===u+1?2e3:m.step===u&&u>0?1e3:(m.scenery?.1:1)*m.bulk})}let v=x.all&&!ge()?f.length:Math.min(ge()?x.all?8:14:8,Math.max(3,Math.floor((G.h-40)/30)));Ah=Math.max(0,f.length-v),n.push(...f.sort((p,m)=>m.score-p.score).slice(0,v))}if(!n.length)return;if(x.kit&&ge()&&!x.all)return bS(n);for(let d of n)d.w=$i(d.text[0])+$i(d.text[1])+(d.text[2]?$i(d.text[2])+8:0)+(ge()?18:24);let e=Math.max(...n.map(d=>d.w)),t=x.cable&&x.cable.R/Sh(),i=(d,u,g)=>ht.tag("l"+d.i,u,g,"label"+(Rh(d.i)?" lit":""),d.text,()=>pf(d.i)),s=(d,u)=>{ht.line(d.p,u,Rh(d.i)?"lead lit":null),ht.dot(d.p,Rh(d.i)?"dot lit":"dot")};if(ff=e+40,x.cable&&!x.section&&(x.current>.5||x.cable.exploded)){if(ge()){let d=n.sort((p,m)=>p.p.x-m.p.x),u=t*(x.cable.exploded?2.5:1.6)+14,g=Math.min(22,Math.max(18,(Yi-44-Math.max(...d.map(p=>p.p.y))-u)/d.length)),f=-1e9,v=-1e9;for(let p of d){f=Math.max(p.p.y+u,f+g);let m=v=Math.max(p.p.x,v+7),b=Math.min(Math.max(4,Hs-p.w-4),Math.max(4,m-p.w)),R=Math.min(f,Yi-g);s(p,{x:Math.min(b+p.w,Math.max(b,m-.5)),y:R}),i(p,b,R)}}else{let d=n.sort((b,R)=>R.p.x-b.p.x),u=t+22,g=Math.min(28,Math.max(21,(Math.min(...d.map(b=>b.p.y))-u-72)/d.length)),f=1e9,v=1e9,p=0,m=d[0].p.x;for(let b of d){f=Math.min(b.p.y-u,f-g);let R=v=Math.min(b.p.x,v-8);p=Math.max(p,R+b.w-m);let T=Math.min(Math.max(4,G.w-b.w-6),Math.max(66,R)),C=Math.max(f,68);s(b,{x:Math.min(T+b.w,Math.max(T,R+.5)),y:C+g-4}),i(b,T,C)}ff=Math.max(0,p)+12}return}let r,a=!1,o=-1;if(x.kit){let d=x.kit.boundsNow(),u=1e9,g=-1e9;for(let f=0;f<8;f++){let v=Jt($n(f&1?d.max.x:d.min.x,f&2?d.max.y:d.min.y,f&4?d.max.z:d.min.z));u=Math.min(u,v.x),g=Math.max(g,v.x)}r=g+24,r+e>Hs-8&&(u-24-e>8?(r=u-24-e,a=!0):r=Hs-e-8)}else{let d=Math.max(...n.map(u=>u.p.x));for(let u=0;u<8;u++)d=Math.max(d,Jt($n(0,x.cable.R*Math.sin(u*Math.PI/4),x.cable.R*Math.cos(u*Math.PI/4))).x);r=Math.min(Hs-e-10,Math.max(10,d+24)),a=r<d+10,a&&(r=ge()?10:66),ge()&&x.section&&(a=!1,r=Math.max(10,Hs/2-e/2),o=Jt($n(0,-x.cable.R,0)).y+16)}let l=Math.min(ge()?20:x.all||o>0?24:28,(Yi-40)/n.length),c=o>0?n.sort((d,u)=>d.i-u.i):n.sort((d,u)=>d.p.y-u.p.y),h=Math.min(Yi-c.length*l-(ge()&&x.kit?122:10),Math.max(ge()?10:50,c.reduce((d,u)=>d+u.p.y,0)/c.length-c.length*l/2));o>0&&(h=Math.min(o,Yi-c.length*l-6)),c.forEach((d,u)=>{let g=h+u*l+1;o>0?ht.tag("b"+d.i,d.p.x-10,d.p.y-10,"badge"+(Rh(d.i)?" lit":""),`${d.i+1}`):s(d,{x:a?r+d.w:r,y:g+l/2-1}),o>0&&ms||i(d,r,g)}),x.kit&&Ah&&!ge()&&ht.tag("more",Math.min(G.w-240,r),h+c.length*l+4,"more",Nt?`+${Ah} more: tap a part to name it`:`+${Ah} more: point at a part, or L for all`)}function bS(n){let e=xs(),t=[],i=r=>x.kit.parts[r.i].group===s()?2:x.kit.parts[r.i].step===e+1?1:0,s=()=>x.focus>=0?x.kit.parts[x.focus].group:null;for(let r of n.sort((a,o)=>i(o)-i(a)||o.score-a.score)){let{x:a,y:o}=r.p,l=i(r);if(t.length>=9||o>Yi-14||o<12||a>Hs-10||t.some(h=>Math.abs(h.x-a)<25&&Math.abs(h.y-o)<25||h.w&&o>h.ly-14&&o<h.ly+32&&a>h.lx-12&&a<h.lx+h.w+12))continue;let c={x:a,y:o};if(t.push(c),l===2&&ht.dot(r.p,"dot lit",13),ht.tag("b"+r.i,a-10,o-10,"badge"+(l===2?" lit":l?" next":""),r.text[0],()=>l===1?hf(r.i):pf(r.i)),l){let h=$i(r.text[1])+14,d=Math.min(Hs-h-6,Math.max(6,a-h/2)),u=[o-33,o+14].find(g=>g>6&&!t.some(f=>f.w&&Math.abs(f.ly-g)<21&&d<f.lx+f.w+4&&f.lx<d+h+4));if(u===void 0)continue;Object.assign(c,{w:h,lx:d,ly:u}),ht.tag("l"+r.i,c.lx,c.ly,"label"+(l===2?" lit":" next"),r.text[1],()=>l===1?hf(r.i):pf(r.i))}}}function pf(n){x.focus=x.focus===n?-1:n,x.focus>=0&&(x.tab<2&&(x.tab=1),ge()&&!x.info&&yt(`${vr(n)}: ${x.cable?x.cable.spec.Layers[n].About:x.kit.parts[n].about}`)),ft(),uf(),ot()}function SS(){let[n,e,t]=Ci(si.yaw,si.pitch),i={x:44,y:G.h-44},s=!!x.cable;ht.svg(`<circle class="gz" cx="${i.x}" cy="${i.y}" r="36"/>`);let r=[[$n(-1,0,0),"X","#e0615c",s?"front":"side"],[$n(0,1,0),"Y","#73c76b","top"],[$n(0,0,1),"Z","#5c99f2",s?"side":"front"]].map(([a,o,l,c])=>({x:a.dot(n),y:a.dot(e),z:a.dot(t),n:o,col:l,v:c})).sort((a,o)=>o.z-a.z);for(let a of r){let o={x:i.x+a.x*25,y:i.y-a.y*25};ht.svg(`<path d="M${i.x} ${i.y}L${o.x} ${o.y}" stroke="${a.col}" stroke-width="2" opacity="${a.z>0?.6:1}"/>`);let l=ht.tag("gz"+a.n,o.x-9,o.y-9,"axis"+(a.z>0?" far":""),a.n,()=>ya(a.v));l.style.background=a.col,l.title={front:s?"Cut end, square on":"Front view",side:"Side view",top:"Top view"}[a.v],l.setAttribute("aria-label",l.title)}}function wS(){if(x.cable){let h="Not to scale",d=$i(h,Kd())+8;ht.tag("scale",ge()?8:G.w-d-22,Yi-(ge()?28:36),"mono",h);return}let n=ge(),e=Sh(),t=e*(n?64:120),i=10**Math.floor(Math.log10(t)),s=t/i>=5?5*i:t/i>=2?2*i:i,r=n?14+s/e:G.w-18,a=r-s/e,o=Yi-(n?12:18),l=(a+r)/2;ht.svg(`<path class="ink" d="M${a} ${o}H${r}M${a} ${o-7}V${o+1}M${r} ${o-7}V${o+1}M${l} ${o-4}V${o+1}"/>`);let c=(G.ortho?"":"\u2248 ")+Sg(s);ht.tag("scale",Math.max(6,l-$i(c,Kd())/2-4),o-(n?23:27),"mono",c)}function ft(){document.body.classList.toggle("nolist",!x.list||x.full),document.body.classList.toggle("noinfo",!x.info||x.full||ge()&&x.list),document.body.classList.toggle("narrow",ge()),document.body.classList.toggle("sheetfull",x.info&&x.sheet==="full"),document.body.classList.toggle("sheetview",x.info&&x.tab===2),document.body.classList.toggle("listed",ge()&&x.list),TS(),gr(),$o(),pn(),Sa(),ot()}function TS(){if(!ge()||x.full){$("head").replaceChildren();return}let n=y("button.close",{"data-k":"close","aria-label":"Close",onclick:()=>zo.list()},De("clear"));if(x.list){at($("head"),y("h1",{},"Equipment"),n);return}let e=Ti(x.id),t=Kg(),i=t.indexOf(x.id);at($("head"),y("button.square.ghost",{"data-k":"prev","aria-label":"Previous item",onclick:()=>Ho(-1)},De("back")),y("button.ghost.itemname",{"data-k":"name","aria-label":`${tn(x.id)}. Choose another`,onclick:()=>zo.list()},y("strong",{},tn(x.id)),y("small",{},i<0?e.Name:`${e.Name} \xB7 ${i+1} of ${t.length}`)),y("button.square.ghost",{"data-k":"nexti","aria-label":"Next item",onclick:()=>Ho(1)},De("shut")),y("button.infobtn"+(x.info&&x.tab<2?".on":""),{"data-k":"info","aria-expanded":x.info,onclick:()=>mf(x.tab===2?0:x.tab)},"Info"))}function mf(n){x.info&&x.tab===2==(n===2)?x.info=!1:(x.info=!0,x.tab=n,x.sheet="half"),x.list=!1,ft()}function Sa(){let n=xs(),e=oi(),t=ge(),i=x.ready?n>=e?x.cable?"All stripped":"Fully apart":x.cable?`Strip the ${dn(x.cable.spec.Layers[n].Name)}`:`Step ${n+1}: ${gs(n+1).Title}`:"\u2026",s=x.ready?x.cable?n?`Stripped: ${n} of ${e} layers, each stepped back to show the one beneath.`:"A clean cut: the cross-section shows every layer.":n?`Step ${n} of ${e}.`:"Assembled, as fitted.":"";at($("foot"),!x.full&&y("p.say",{role:"status",onclick:r=>{t&&r.currentTarget.classList.toggle("more")}},x.message||s,t&&y("span.moretag",{},"More")),y("div.prog",{role:"group","aria-label":`${n} of ${e} steps`},Array.from({length:e},(r,a)=>{let o=`${a+1}. ${x.cable?x.cable.spec.Layers[a].Name:gs(a+1).Title}`;return y("button"+(a<n?".done":a===n?".now":""),{title:o,"aria-label":"Go to step "+o,tabindex:-1,onclick:()=>xS(a+1)})})),t?y("div.row",{},y("button.square",{"data-k":"back","aria-label":"Put back",disabled:n<=0,onclick:()=>{x.playing=!1,Gs(-1)}},De("back")),y("button.main.grow.two",{"data-k":"next",disabled:n>=e,onclick:()=>{x.playing=!1,Gs(1)}},y("span",{},y("small",{},x.ready?n>=e?`${e} of ${e}`:`${x.cable?"Layer":"Step"} ${n+1} of ${e}`:""),x.ready?n>=e?x.cable?"All stripped":"Fully apart":x.cable?`Strip the ${dn(x.cable.spec.Layers[n].Name)}`:gs(n+1).Title:"\u2026"),De("shut")),y("button.square"+(x.playing?".on":""),{"data-k":"play","aria-label":x.playing?"Pause":"Play",onclick:df},De(x.playing?"pause":"play"))):y("div.row",{},y("button",{"data-k":"back",disabled:n<=0,onclick:()=>{x.playing=!1,Gs(-1)}},De("back"),"Put back"),y("button.main.grow",{"data-k":"next",disabled:n>=e,onclick:()=>{x.playing=!1,Gs(1)}},y("span",{},i),De("shut")),y("button"+(x.playing?".on":""),{"data-k":"play",onclick:df},De(x.playing?"pause":"play"),x.playing?"Pause":n>=e&&e?"Play back":"Play"),!x.full&&y("button.square",{"data-k":"panels","data-tip":(x.list||x.info?"Hide the panels":"Show the panels")+"  (H)","aria-label":x.list||x.info?"Hide the panels":"Show the panels",onclick:Xg},De("panels")))),ES()}function ES(){let n=$("foot").querySelector(".say");n?.classList.toggle("cut",ge()&&!n.classList.contains("more")&&n.scrollHeight>n.clientHeight+3)}function Xg(){ge()?(x.info=!x.info,x.list=!1):x.list=x.info=!(x.list||x.info),ft()}function pn(){let n=ge(),e=n?[{i:"tools",n:"View",act:()=>mf(2),on:x.info&&x.tab===2},{i:"reset",n:"Reset",act:()=>{Ii(),pn()}},x.full&&{i:"shrink",n:"Exit",act:()=>yr(!1)}].filter(Boolean):AS();at($("bar"),e.map(s=>y("button.tool"+(s.on?".on":"")+(s.gap&&!n?".gap":""),{"data-k":"t"+s.i,"data-tip":s.n+(s.k&&!Nt?`  (${s.k})`:""),"aria-label":s.n,"aria-pressed":s.on===void 0?null:!!s.on,onclick:()=>{s.act(),Nt&&s.k&&(yt(s.n+"."),Sa())}},De(s.i),n&&y("span",{},s.n))),x.angles&&!n&&y("div.flyout",{role:"group","aria-label":"Angle and perspective"},qg().map(([s,r,a,o,l])=>y("button"+(l?".on":""),{onclick:o},De(s),y("span",{},r),y("kbd",{},a)))));let t=Mf();at($("modes"),!n&&Fg.map((s,r)=>y("button"+(r===t?".on":""),{"data-k":"m"+r,"aria-pressed":r===t,onclick:()=>pr(r)},s)));let i=[];if(x.section&&x.kit&&i.push(y("div.cut",{},y("button.chip",{"data-k":"cut",onclick:_S},["From the side","From above","From the front"][x.cutAxis]),y("input",{type:"range",min:0,max:1,step:.002,value:x.cutAt,"aria-label":"How deep the cut is",oninput:s=>{x.cutAt=+s.target.value,ot()}}))),x.ready&&!(n&&x.info)&&(x.focus>=0||Wo())){let s=x.focus,r=s>=0?ba(s):null,a=x.looks.get(r),o=(l,c,h,d,u)=>y("button.tool"+(d?".on":""),{"data-k":"s"+l,"data-tip":c+(h&&!Nt?`  (${h})`:""),"aria-label":c,onclick:u},De(l));i.push(y("div.sel",{},y("span",{onclick:()=>{n&&s>=0&&mf(1)}},s>=0?vr(s):x.alone!==null?`${x.cable?x.cable.spec.Layers[x.alone].Name:x.alone} only`:`${x.looks.size} ${x.looks.size===1?"change":"changes"}: hidden or see-through`),s>=0&&[o("isolate",x.alone===r?"Show the rest too":"Show only this","I",x.alone===r,()=>yf(s)),o("ghost",a==="ghost"?"Make it solid":"Make it see-through","T",a==="ghost",()=>xr(s,"ghost")),o(a==="hidden"?"hidden":"eye",a==="hidden"?"Show it":"Hide it","N",a==="hidden",()=>xr(s,"hidden")),o("clear","Let go of it","",!1,()=>{x.focus=-1,ft()})],Wo()&&y("button.chip.on",{"data-k":"all",onclick:qo},"Show all")))}at($("pickbar"),i),n&&x.info&&x.tab===2&&$o(),ot()}function Ig(n,e,t,i,s,r){let a=x.ready?ba(n):null,o=x.ready?Ph(a):"shown";return y("div.comp"+(s?".on":"")+(r?".off":""),{},y("div.comprow",{},y("button.comppick",{"data-k":"o"+n,"aria-expanded":s,onclick:()=>{x.focus=s?-1:n,ft()}},y("i.swatch",{style:`background:${i}`}),y("span",{},e),y("small",{},t)),y("button.eye"+(o!=="shown"?".lit":""),{"data-k":"e"+n,"aria-label":(o==="hidden"?"Show ":"Hide ")+e,onclick:()=>xr(n,o==="shown"||x.alone!==null?"hidden":o)},De(o==="hidden"?"hidden":o==="ghost"?"ghost":"eye"))),s&&[y("p",{},x.cable?x.cable.spec.Layers[n].About:x.kit.parts[n].about),y("div.chips",{},y("button.chip"+(x.alone===a?".on":""),{onclick:()=>yf(n)},x.alone===a?"Show the rest":"Only this"),y("button.chip"+(x.looks.get(a)==="ghost"?".on":""),{onclick:()=>xr(n,"ghost")},"See-through"),y("button.chip"+(x.looks.get(a)==="hidden"?".on":""),{onclick:()=>xr(n,"hidden")},x.looks.get(a)==="hidden"?"Show":"Hide"),y("button.chip",{disabled:!Wo(),onclick:qo},"Show all"))])}function $g(n){let e=Go.all(),t=e.includes(n);Go.put(t?e.filter(i=>i!==n):[...e,n]),n===x.id&&(yt(t?"Taken out of your favourites.":"Added to your favourites, at the top of the list."),Sa()),gr(),$o()}function CS(){let n=Mf(),e=x.cable,t=x.target>.5,i=(o,...l)=>[y("h3.sec",{},o),y("div.chips",{role:"group","aria-label":o},l)],s=(o,l,c,h=o)=>y("button.chip"+(l?".on":""),{"data-k":"v"+h,"aria-pressed":!!l,onclick:c},o),r=qg(),a=e?[["Off",!x.labels,!1,!1],["On",x.labels,!0,!1]]:[["Off",!x.labels,!1,!1],["Numbers",x.labels&&!x.all,!0,!1],["Names",x.labels&&x.all,!0,!0]];return[i("Show it",Fg.map((o,l)=>s(o,l===n,()=>pr(l)))),i("Look from",r.slice(0,4).map(([o,,,l,c])=>s({corner:"Angled",front:e?"Cut end":"Front",side:"Side",top:"Top"}[o],c,l)),s("Flat",G.ortho,r[4][3])),i("Labels",a.map(([o,l,c,h])=>s(o,l,()=>{x.labels=c,x.all=h,pn()},"l"+o)),!e&&s("Scale",x.measure,()=>{x.measure=!x.measure,pn()})),i("Do",s(t?"Put it all back":e?"Strip every layer":"Take it fully apart",!1,_f,"apart"),Wo()&&s("Show everything",!1,qo),s("Full screen",!1,()=>{x.info=!1,yr(!0)}))].flat()}function $o(){let n=$("right");if(!x.info||x.full){n.replaceChildren();return}if(!ge()&&x.tab===2&&(x.tab=0),ge()&&x.tab===2)return at(n,Lg(),y("div.scroll",{"data-scroll":"view",tabindex:-1},CS()));let e=x.id,t=te.cable[e],i=t?t.spec:te.item[e],s=te.entry[e],r=Ti(e),a=Go.all().includes(e),o=i.Era,l=o.indexOf(":"),c=o==="Current"?"":l>0&&/^(Current|Legacy)/.test(o)?o.slice(l+1).trim():o,h=xs(),d=[y("p.path",{},r.Name),y("div.titlerow",{},y("h1",{},i.Name),y("button.square.ghost",{"data-k":"star","aria-pressed":a,"aria-label":a?"Take out of favourites":"Add to favourites",onclick:()=>$g(e)},De(a?"starOn":"star",a?"gold":""))),y("div.tags",{},y("span.tag"+(s.Legacy?".legacy":".current"),{},s.Legacy?"Legacy":"Current"),s.Voltage&4?y("span.tag",{},"33 kV"):null,s.Voltage&2?y("span.tag",{},"11 kV"):null,s.Voltage&1?y("span.tag",{},"LV"):null)],u=[c&&y("p.era",{},c[0].toUpperCase()+c.slice(1)),y("p.lead1",{},i.Summary)],g=[];if(t){let m=[...t.specs];m.splice(1,0,["Standard",i.Standard]),u.push(y("a.btn",{href:"#/compare/with/"+e},"Compare with another cable"),Pg(m,"Not to scale. The model shows the order of the layers and what each is made of. Thicknesses, diameters and wire counts vary between makers, and few are published for older cables, so none are given."),ps("Where you\u2019ll find it",null,Ch(i.Where)),ps("How to identify it",null,Ch(i.Identify))),g.push(y("p.small",{},`From the outside in. ${ri()} one to read about it and light it up; ${ri().toLowerCase()} it on the cable to strip it.`),i.Layers.map((b,R)=>{let T=R<h&&R<i.Layers.length-1;return Ig(R,`${R+1}.  ${b.Name}`,T?"stripped":"",dh(b.CoreColours?b.CoreColours[0]:b.Colour),R===x.focus,T)}))}else if(u.push(Pg(s.Specs,"Typical values; they vary between makers and network operators."),ps("Where you\u2019ll find it",null,Ch(i.Where)),ps("How to identify it",null,Ch(i.Identify))),x.kit&&x.ready){let m=x.kit,b=x.focus>=0?m.parts[x.focus]:null;g.push(ps("Stage by stage",m.count,y("p.small",{},`${ri()} a stage to read it and light up its parts.`),m.steps.map((R,T)=>{let C=T+1,w=b&&b.step===C;return y("div.pick"+(w?".on":""),{},y("button",{"data-k":"g"+C,"aria-expanded":!!w,onclick:()=>{x.focus=w?-1:m.parts.findIndex(_=>_.step===C),ft()}},y("b.mark",{},`${C}`),y("span",{},R.Title),y("small",{},C<=h?"done":C===h+1?"next":"")),w&&y("p",{},R.Detail))})),ps("Parts",m.leaders.length,y("p.small",{},`${ri()} one to read about it and light it up; ${ri().toLowerCase()} it on the model to take it off.`),m.leaders.map(R=>{let T=m.parts[R.i],C=T.step>0&&T.step<=h;return Ig(R.i,`${R.number}.  ${T.group}`+(R.n>1?` (x${R.n})`:""),C?"off":T.step?`stage ${T.step}`:"stays",fh(T.meshes[0].userData.base.userData.finish.colour),!!b&&b.group===T.group,C)})))}s.Related.length&&u.push(ps("Related",s.Related.length,s.Related.map(m=>y("a.related",{href:Yt(m)},De(Cd(m)),y("span",{},tn(m),y("small",{},cs[m]?"Guide":Ti(m).Name)),De("shut","end"))))),s.References.length&&u.push(ps("Technical references",s.References.length,s.References.map(m=>te.references.find(b=>b.Code===m)).filter(Boolean).map(m=>y("div.ref",{},y("strong",{},m.Code),y("span",{},m.Title),m.Note&&y("small",{},m.Note),m.Url&&y("a",{href:m.Url,target:"_blank",rel:"noopener"},"Open in a new tab"))),y("p.note",{},"Titles checked against public listings in December 2026. Standards are revised: check the current issue before relying on one.")));let f=e+x.tab,v=n.dataset.id===f,p=t?i.Layers.length:x.kit&&x.ready?x.kit.leaders.length:"";if(n.dataset.id=f,ge()){at(n,Lg(p),y("div.scroll",{"data-scroll":"info"+x.tab,tabindex:-1},x.tab?g:[d,u])),v||(n.lastChild.scrollTop=0);return}at(n,y("div.infohead",{},d,y("div.pages",{role:"group","aria-label":"Information"},["Overview",t?"Layers":"Parts"].map((m,b)=>y("button"+(x.tab===b?".on":""),{"data-k":"page"+b,"aria-pressed":x.tab===b,onclick:()=>{x.tab=b,$o()}},m,b===1&&y("small",{},`${p}`))))),y("div.scroll",{"data-scroll":"info"+x.tab,tabindex:-1},x.tab?g:u)),v||(n.lastChild.scrollTop=0)}function gf(){Dg||=Object.fromEntries(te.order.map(t=>{let i=te.cable[t]?.spec,s=i||te.item[t],r=te.entry[t],a=Ti(t).Name;return[t,[Xo(s.Name,s.Short,a,i?.Standard,r.Words,r.References.join(" ")),Xo(s.Summary,s.Where,s.Identify,i?i.Layers.map(o=>o.Name).join(" "):s.Rating)]]}));let n=[],e=[];for(let t of te.order){let i=te.entry[t];if(Dt.volt&&!(i.Voltage&Dt.volt)||Dt.age&&!!i.Legacy!=(Dt.age===2))continue;let[s,r]=Dg[t];Lh(s,Dt.q)?n.push(t):Lh(s+r,Dt.q)&&e.push(t)}return Dt.q&&n.sort((t,i)=>Ng(tn(t),te.cable[t]?.spec.Name,Dt.q)-Ng(tn(i),te.cable[i]?.spec.Name,Dt.q)),[n,e]}function Ho(n){let e=Kg(),t=e.indexOf(x.id);ai(Yt(e[t<0?0:(t+n+e.length)%e.length]))}function xf(n){let e=n===x.id,t=Go.all().includes(n);return y("div.item"+(e?".on":""),{},y("a",{href:Yt(n),"data-k":"i"+n,"aria-current":e?"page":null,onclick:()=>{ge()&&(x.list=!1,e&&ft())}},y("img",{src:`img/${n}.webp`,alt:"",width:54,height:36,loading:"lazy",decoding:"async"}),y("span",{},tn(n))),y("button.fav"+(t?".set":""),{"aria-label":`${t?"Take":"Add"} ${tn(n)} ${t?"out of":"to"} favourites`,onclick:()=>$g(n)},De(t?"starOn":"star",t?"gold":"")))}function gr(){let n=$("left");if(!x.list||x.full){n.replaceChildren();return}if(!n.firstChild){let s=y("input",{id:"search",type:"search",placeholder:"Filter equipment","aria-label":"Filter equipment",autocomplete:"off",value:Dt.q,oninput:r=>{Dt.q=r.target.value,gr(),n.querySelector("[data-scroll]").scrollTop=0},onkeydown:r=>{if(r.key==="Enter"&&Dt.q.trim()){let a=gf().flat()[0];a&&(r.target.blur(),ge()&&(x.list=!1),ai(Yt(a)))}r.key==="Escape"&&Dt.q&&(r.stopPropagation(),r.target.value=Dt.q="",gr())}});n.append(y("label.search",{},De("search"),s),y("div.chips.filters"),y("div.scroll",{"data-scroll":"list",tabindex:-1}),y("footer",{},y("p",{},"\xA9 2026 James Procter. For education only.")))}at(n.querySelector(".filters"),[["LV","volt",1],["11 kV","volt",2],["33 kV","volt",4],["Current","age",1],["Legacy","age",2]].map(([s,r,a])=>y("button.chip"+(Dt[r]===a?".on":""),{"data-k":"f"+s,"aria-pressed":Dt[r]===a,onclick:()=>{Dt[r]=Dt[r]===a?0:a,gr()}},s)));let e=n.querySelector(".scroll"),t=e.scrollTop,i=[];if(Jg()){let[s,r]=gf(),a=s.length+r.length;i.push(y("div.found",{},y("span",{role:"status"},a===0?"Nothing matches":a===1?"1 item":`${a} items`),y("button.link",{onclick:()=>{Object.assign(Dt,{q:"",volt:0,age:0}),$("search").value="",gr()}},"Show all")),a===0&&y("p.small",{},"Try fewer or shorter words, or take a filter off."),s.map(xf),r.length>0&&s.length>0&&y("h2.mention",{},"Mentioned in"),r.map(xf))}else{let s=Go.all(),r=af.all().filter(a=>a!==x.id);s.length&&i.push(rf("Favourites","starOn",s)),r.length&&i.push(rf("Recently viewed","clock",r));for(let a of new Set(te.groups.map(o=>o.Category)))i.push(PS(a,te.groups.filter(o=>o.Category===a).map(o=>rf(o.Name,o.Kind,o.Ids))))}at(e,i),e.scrollTop=t}function IS(n,e){if(n==="Escape")return $("dialog").open?$("dialog").close():x.full?yr(!1):ge()&&(x.list||x.info)?(x.list=x.info=!1,ft()):x.focus>=0&&(x.focus=-1,ft()),!0;let t={" ":()=>{x.playing=!1,Gs(1)},Enter:()=>{x.playing=!1,Gs(1)},Backspace:()=>{x.playing=!1,Gs(-1)},PageDown:()=>Ho(1),PageUp:()=>Ho(-1),"/":()=>{x.list=!0,ge()&&(x.info=!1),ft(),$("search").focus()},c:Vg,l:Gg,r:()=>{Ii(),pn()},f:ga,1:()=>ya("corner"),2:()=>ya("front"),3:()=>ya("side"),4:()=>ya("top"),o:()=>{G.ortho=!G.ortho,pn()},m:()=>{x.measure=!x.measure,pn()},x:_f,b:()=>{Ih(!ma),pn()},v:()=>yr(!x.full),5:()=>pr(0),6:()=>pr(1),7:()=>pr(2),8:()=>pr(3),9:()=>pr(4),i:()=>yf(sf()),t:()=>xr(sf(),"ghost"),n:()=>xr(sf(),"hidden"),u:qo,p:df,h:Xg,j:()=>ai("#/tour"),k:()=>ai(x.cable?"#/compare/with/"+x.id:"#/compare"),y:()=>ai("#/earthing"),g:()=>ai("#/learn"),Tab:()=>{if(document.activeElement&&document.activeElement!==document.body)return!1;Ho(e.shiftKey?-1:1)}}[n];return t&&x.ready?t()!==!1:!1}var dS,fS,Ug,Go,af,of,pS,$n,Fg,x,ef,tf,Dt,lf,cf,nf,Og,oi,xs,gs,Bg,gS,Nh,ba,vr,yt,uf,Ph,Wo,sf,Mf,wg,ff,Ah,Wg,ms,_r,Hs,Yi,Eg,Ag,Rg,Rh,mr,qg,AS,Cg,RS,ps,Ch,Pg,Lg,Xo,Yg,Zg,Lh,Ng,Dg,Jg,Kg,jg,rf,PS,Mr=Ft(()=>{Pn();In();mh();Lo();zs();Ds();Vo();Ei();fs();dS="NetworkAnatomy.Favourites",fS="NetworkAnatomy.Recent",Ug="NetworkAnatomy.Moved",Go=Co(dS),af=Co(fS),of=n=>Math.min(1,Math.max(0,n)),pS=n=>(n=of(n),n*n*(3-2*n)),$n=(n,e,t)=>new N(n,e,t),Fg=["Realistic","Annotated","Exploded","Blueprint","Section"],x={id:null,cable:null,kit:null,target:0,current:0,focus:-1,hover:-1,labels:!0,all:!1,measure:!0,section:!1,exploded:!1,spread:0,alone:null,looks:new Map,playing:!1,dir:1,still:0,message:"",cutAxis:2,cutAt:.45,cutSide:1,list:!ge(),info:!ge(),full:!1,tab:0,angles:!1,sheet:"half",ready:!1},ef=ge(),tf=0,Dt={q:"",volt:0,age:0},lf=new Set,cf=new Set,nf=new Set,Og=()=>x.id,oi=()=>x.cable?x.cable.n-1:x.kit?x.kit.count:0,xs=()=>Math.round(x.target),gs=n=>x.kit.steps[n-1];zo.list=()=>{x.list=!x.list,x.list&&(x.info=!1),ft()};Bg=()=>x.cable?`${ri()} the ${dn(x.cable.spec.Layers[0].Name)} to strip it, then each layer in turn. ${ri()} a stripped layer to put it back.`:`Step 1: ${gs(1).Title}. ${ri()} the ${gS(1).map(dn).join(" and ")} to do it. Loose parts go in the tray beside it; ${ri().toLowerCase()} one to put it back.`,gS=n=>{let e=new Map;for(let t of x.kit.parts)t.step===n&&e.set(t.group,(e.get(t.group)||0)+1);return[...e].map(([t,i])=>i>1?`${t} (x${i})`:t)},Nh=n=>{let e=gs(n);return e?`Step ${n}: ${e.Title}. ${e.Detail}`+(n<oi()?"":"  That\u2019s it fully apart."):""};ba=n=>x.cable?n:x.kit.parts[n].group,vr=n=>x.cable?x.cable.spec.Layers[n].Name:x.kit.parts[n].group,yt=n=>{x.message=n};uf=()=>$("right").querySelector(".comp.on")?.scrollIntoView({block:"nearest",behavior:Tt.matches?"auto":"smooth"});Ph=n=>x.alone!==null?n===x.alone?"shown":"hidden":x.looks.get(n)||"shown",Wo=()=>x.alone!==null||x.looks.size>0;sf=()=>{let n=x.hover>=0?x.hover:x.focus;return n<0&&(yt(`Point at or pick a ${x.cable?"layer":"part"} first.`),Sa()),n},Mf=()=>x.section?4:x.exploded||x.kit&&oi()>0&&x.target>oi()-.5?2:ma?3:x.labels?1:0,wg=!1;addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&x.full&&yr(!1)});ff=170,Ah=0,Wg={key:IS,modal:()=>$("dialog").open,turned:()=>{RS(),Nt&&$("cover").firstChild&&(wi.set(Ug,"1"),$("cover").replaceChildren())},leave(){x.playing=!1,x.full&&yr(!1),ah(!1),x.section=x.exploded=!1,Ih(!1),x.cable?.setExploded(!1),(x.cable||x.kit)?.root.removeFromParent(),$("bar").replaceChildren(),$("modes").replaceChildren(),$("pickbar").replaceChildren(),$("tip").hidden=!0},frame(){let n=x.cable,e=x.kit;if(n){if(x.section)return{at:$n(0,0,0),half:$n(25e-5,n.R,n.R)};let i=x.exploded?n.explodedLength:of(x.target)*(n.n-1)*n.step+Math.min(.16,Math.max(.07,n.R*6));return{at:$n(i/2,0,0),half:$n(i/2,n.R,n.R)}}if(!e)return{at:$n(0,0,0),half:$n(.1,.1,.1)};if(x.alone!==null)return Qm(e.boundsOf(x.alone));let t=of(x.target/2);return{at:e.unit.at.clone().lerp(e.frame.at,t),half:e.unit.half.clone().lerp(e.frame.half,t)}},insets(){let n=ge(),e=n?14:34,t=n?34:56,i=n?20:68;return x.section&&x.kit&&(t+=n?0:40),Tg(),n&&x.section&&x.labels&&x.cable&&!ms&&(t=36+x.cable.n*20),n&&x.section&&x.kit&&(t+=44),t+=ms,n?{top:i,foot:t,left:e,right:e+(ms||_r?0:x.cable?14:30)+_r}:{top:i,foot:t,left:e+(n?0:34),right:e+(x.labels&&!n?Math.min(ff,G.w*.45):0)}},shown(){let n=Wg.frame();if(x.cable)n.half.y=x.cable.R*1.05;else if(x.kit){let e=n.at.y+n.half.y,t=Math.min(x.kit.foot,e-.01);n.at.y=(e+t)/2,n.half.y=(e-t)/2}return n},tick(n){if(ef!==ge()&&(ef=ge(),x.list=x.info=!ef,ft()),!x.ready)return!1;let e=!1;if(x.playing&&(e=!0,x.still>=(x.dir<0?.35:Math.min(5,Math.max(1.2,x.message.length*.035)))&&!x.cable?.exploded)){let s=xs();(x.dir>0?s>=oi():s<=0)?(x.playing=!1,Sa()):(Gs(x.dir),x.still=0)}x.current!==x.target?(x.current=Tt.matches?x.target:qn(x.current,x.target,n*Math.max(1.15,Math.abs(x.target-x.current)*1.2)),zg(),e=!0,x.still=0):x.still+=n;let t=x.cable;if(t&&(x.exploded||t.exploded)&&(x.exploded&&!t.exploded&&x.current<.01&&(t.setExploded(!0),x.spread=0),t.exploded)){let s=x.exploded?1:0;x.spread!==s&&(x.spread=Tt.matches?s:qn(x.spread,s,n/.9),t.setSpread(pS(x.spread)),e=!0),!x.exploded&&x.spread<=0&&(t.setExploded(!1),Yn(),e=!0)}vS();let i=x.hover>=0?x.hover:x.focus;return t?t.light(i):x.kit.light(i>=0?x.kit.parts[i].group:null),e},press(n,e){x.angles&&(x.angles=!1,pn()),!(ge()&&x.list)&&hf(Rg(n,e))},hover(n,e){let t=n<0||x.still<.15?-1:Rg(n,e),i=x.hover;return x.hover=t,yS(n,e),t!==i},over(){x.ready&&(Tg(),Hs=G.w-_r,Yi=G.h-ms,!(Yi<110)&&((x.measure||x.cable)&&wS(),ge()||SS(),x.labels&&!(x.cable&&(Math.abs(x.current-x.target)>.02||x.cable.exploded&&x.spread!==(x.exploded?1:0)))&&MS()))}},ms=0,_r=0,Hs=1,Yi=1;Eg="",Ag=()=>{let n=`${Math.round(ms)} ${Math.round(_r)}`;n!==Eg&&(Eg=n,$("stage").style.setProperty("--low",ms+"px"),$("stage").style.setProperty("--beside",_r+"px"))},Rg=(n,e)=>x.ready?(x.cable||x.kit).pick(dr(n,e)):-1;Rh=n=>n===x.hover||n===x.focus||x.kit&&x.focus>=0&&x.kit.parts[x.focus].group===x.kit.parts[n].group;mr={follow(n){let e=$("right");mr.from||(mr.from=e.offsetHeight),e.style.height=Math.max(40,mr.from+n)+"px",ot()},end(n,e){let t=$("right"),i=$("main").offsetHeight+$("foot").offsetHeight,s=mr.from||t.offsetHeight,r=(s+n)/i;if(mr.from=0,t.style.height="",e)return ot();n?x.sheet==="half"&&n<-60?x.info=!1:n>40?x.sheet="full":n<-40&&(x.sheet=(r<.25&&(x.info=!1),"half")):x.sheet=x.sheet==="full"?"half":"full",ft()}};qg=()=>{let n=!!x.cable,e=x.section&&n,t=i=>()=>{x.angles=!1,ya(i)};return[["corner","Three-quarter view","1",t("corner"),G.standard==="corner"&&!e],["front",n?"Cut end, square on":"Front view","2",t("front"),G.standard==="front"&&!e],["side","Side view","3",t("side"),G.standard==="side"],["top","Top view","4",t("top"),G.standard==="top"],[G.ortho?"ortho":"persp",G.ortho?"Switch to perspective":"Switch to orthographic","O",()=>{G.ortho=!G.ortho,x.angles=!1,pn()},!1]]},AS=()=>{let n=x.cable,e=x.target>.5,t=(i,s,r,a,o,l)=>({i,n:s,k:r,act:a,on:o,gap:l});return[t("zoomIn","Zoom in","E",()=>xa(.78)),t("zoomOut","Zoom out","Q",()=>xa(1.28)),t("fit","Fit to view","F",ga),t("reset","Reset the camera","R",()=>{Ii(),pn()}),t(G.standard||"corner","Angle and perspective","1-4, O",()=>{x.angles=!x.angles,pn()},x.angles,1),t("labels",x.labels?x.kit&&!x.all?"Labels: key parts":"Labels: all":"Labels: off","L",Gg,x.labels,1),!n&&t("measure","Scale","M",()=>{x.measure=!x.measure,pn()},x.measure),t("explode",e?"Put it all back together":n?"Strip every layer":"Take it fully apart","X",_f,e),Wo()&&t("eye","Show everything","U",qo),t(x.full?"shrink":"expand",x.full?"Leave full screen":"Full screen","V",()=>yr(!x.full),x.full,1)].filter(Boolean)};RS=()=>{Cg!==G.standard&&(Cg=G.standard,pn())},ps=(n,e,...t)=>{let i=!nf.has(n);return y("section",{},y("button.sechead",{"data-k":"h"+n,"aria-expanded":i,onclick:()=>{i?nf.add(n):nf.delete(n),$o()}},y("span",{},n),e!==null&&y("small",{},`${e}`),De(i?"open":"shut","end")),i&&t)},Ch=n=>y("p.cardtext",{},n),Pg=(n,e)=>ps("Specification",null,y("dl.spec",{},n.map(([t,i])=>[y("dt",{},t),y("dd",{},i)])),y("p.note",{},e));Lg=n=>{let e=!!te.cable[x.id];return n??=x.cable?x.cable.n:x.kit?x.kit.leaders.length:"",y("div.sheethead",{},Nd(mr.end,mr.follow),y("div.pages",{role:"group","aria-label":"Information"},["Overview",e?"Layers":"Parts","View"].map((t,i)=>y("button"+(x.tab===i?".on":""),{"data-k":"page"+i,"aria-pressed":x.tab===i,onclick:()=>{x.tab=i,ft()}},t,i===1&&y("small",{},`${n}`))),y("button.square.ghost",{"data-k":"shutinfo","aria-label":"Close",onclick:()=>{x.info=!1,ft()}},De("clear"))))};Xo=(...n)=>{let e=n.filter(Boolean).join(" ").toLowerCase().replaceAll("\xB2","2").replaceAll("\xD7","x"),t=i=>i.replace(/[^\p{L}\p{N}.]/gu," ");return" "+t(e)+" "+(e.includes("-")?t(e.replaceAll("-",""))+" ":"")},Yg=n=>n.replace(/^([\d.]+)(?=[^\d.])/,"$1 "),Zg=n=>Xo(n.replaceAll("-"," ")).split(" ").filter(Boolean),Lh=(n,e)=>Zg(e).every(t=>n.includes(" "+t)||n.includes(" "+Yg(t))),Ng=(n,e,t)=>{let i=Xo(n),s=Zg(t);return i.startsWith(" "+s.join(" "))||i.startsWith(" "+s.map(Yg).join(" "))?0:Lh(i,t)?1:Lh(Xo(n,e),t)?2:3};Jg=()=>Dt.q.trim()||Dt.volt||Dt.age,Kg=()=>{if(Jg()){let n=gf().flat();if(n.length)return n}return te.order};jg=(n,e)=>{n.has(e)?n.delete(e):n.add(e),gr()},rf=(n,e,t)=>{let i=lf.has(n);return[y("button.group",{"data-k":"u"+n,"aria-expanded":i,onclick:()=>jg(lf,n)},De(e),y("span",{},n),y("small",{},`${t.length}`),De(i?"open":"shut","tiny")),i&&t.map(xf)]},PS=(n,...e)=>{let t=!cf.has(n);return[y("button.category",{"data-k":"y"+n,"aria-expanded":t,onclick:()=>jg(cf,n)},y("span",{},n),De(t?"open":"shut","tiny")),t&&e]}});function e0([n,e]){if(n==="with"&&te.cable[e])ce.ids.includes(e)||(ce.ids=[e,te.entry[e].Related.find(t=>te.cable[t])||te.cables.find(t=>t.spec.Id!==e).spec.Id]);else if(n){let t=n.split(",").filter(i=>te.cable[i]).slice(0,3);t.length>1&&(ce.ids=t)}ce.ids.length<2&&(ce.ids=[...te.ideas[0][1]]),document.title="Compare cables \xB7 Network Anatomy",Nn(DS),ce.table=!1,ce.target=ce.peel=0,qi(-48,20,"corner"),gt.yaw=G.yaw+(Tt.matches?0:16),gt.pitch=G.pitch,wt.showFloor(!1),Ko(),Yn()}function t0(){for(let n of ce.cells)n.dispose();ce.cells=[]}function Ko(){t0(),ce.ids=ce.ids.slice(0,Sf());let n=Math.max(...ce.ids.map(e=>te.cable[e].outerR))/1e3;ce.cells=ce.ids.map(e=>{let t=ce.scale?1:te.cable[e].outerR/1e3/n,i=Math.max(.36,n*7)*t,s=new ii(e,i,(i-.09*t)/Math.max(6,Yo(e).Layers.length-1));return s.setPeel(ce.peel),wt.scene.add(s.root),s}),ce.target=Math.min(ce.target,Zo()),ce.fresh=!0,_s("#/compare/"+ce.ids.join(",")),Jo()}function Jo(){document.body.classList.toggle("table",ce.table&&ge()),hs(ge()?"Compare":"Compare cables",null,0,null,()=>mn()),$("head").lastChild.before(y("div.tabs",{},ge()?[["Models",!1],["Table",!0]].map(([n,e])=>y("button.chip"+(ce.table===e?".on":""),{onclick:()=>{ce.table=e,Jo()}},n)):y("span.small",{},"They turn, zoom and strip together"),y("i.grow"),ce.ids.length<Sf()&&y("button",{onclick:()=>Qg(ce.ids.length)},"+  Add a cable"),y("button",{onclick:US},ge()?"Suggested":"Suggested comparisons"))),at($("cover"),y("div.strips"+(G.h<300?".row2":""),{},ce.ids.map((n,e)=>{let t=Yo(n),i=Math.min(Math.round(ce.target),t.Layers.length-1);return y("div.strip",{},y("button.stripname",{"data-k":"n"+e,"aria-label":`Cable ${bf(e)}: ${t.Short}. Change it`,onclick:()=>Qg(e)},y("b.mark",{},bf(e)),y("span",{},t.Short),De("open","tiny accent")),ce.ids.length>2&&y("button.square",{"aria-label":"Take away "+t.Short,onclick:()=>{ce.ids.splice(e,1),Ko()}},De("clear")),y("p.nowat",{},i===0?t.Layers[0].Name:i>=t.Layers.length-1?"Down to the conductor":`Down to: ${dn(t.Layers[i].Name)}`))}))),wf(),n0(),ot()}function wf(){ce.std=G.standard;let n=(e,t,i,s)=>y("button"+(t==="go"?".main":t?".on":""),{"data-k":e,disabled:!i,onclick:s},e);at($("foot"),y("div.row.wrap",{},n("Put back",!1,ce.target>.5,()=>br(ce.target-1)),n("Strip a layer","go",ce.target<Zo()-.5,()=>br(ce.target+1)),n(ce.target>.5?"All back":"Strip all",!1,!0,()=>br(ce.target>.5?0:Zo())),y("i.break"),["corner","front","side"].map((e,t)=>n(["Angled","Cut end","Side"][t],G.standard===e,!0,()=>wa(...Ta[e],e))),n(ce.scale?"Relative size":"Fit each",ce.scale,!0,()=>{ce.scale=!ce.scale,Ko()})))}function n0(){let n=ce.ids.length,e=ce.ids.map(s=>te.cable[s].compare),t=e[0].map(([,s],r)=>e.some(a=>a[r][1]!==s)),i=Math.max(...ce.ids.map(s=>Yo(s).Layers.length));at($("right"),y("div.tablehead",{},y("h2",{},`${t.filter(Boolean).length} of ${e[0].length} differ`),y("button"+(ce.only?".on":""),{"data-k":"only","aria-pressed":ce.only,onclick:()=>{ce.only=!ce.only,n0()}},"Only differences")),y("div.scroll",{"data-scroll":"table",tabindex:-1},y("table.compare",{},y("thead",{},y("tr",{},ce.ids.map((s,r)=>y("th",{scope:"col"},y("a.btn",{href:Yt(s),title:"Open it in the library"},`${bf(r)}  ${Yo(s).Short}`))))),e[0].map(([s],r)=>(!ce.only||t[r])&&y("tbody"+(t[r]?".differs":""),{},y("tr",{},y("th",{colspan:n,scope:"rowgroup"},s+(t[r]?"":"  (the same)"))),y("tr",{},e.map(a=>y("td",{},a[r][1])))))),y("h3.sec",{},"Layers, from the outside in"),y("div.layers",{style:`grid-template-columns:repeat(${n},minmax(0,1fr))`},Array.from({length:i},(s,r)=>ce.ids.map(a=>{let o=Yo(a),l=o.Layers[r];return l?y("div"+(r===Math.min(Math.round(ce.target),o.Layers.length-1)?".on":""),{},y("i.swatch",{style:`background:${dh(l.CoreColours?l.CoreColours[0]:l.Colour)}`}),l.Name):y("span")}))),y("p.note",{},"Not to scale: the models show how each cable is made, and their relative sizes are only a guide. Press a cable\u2019s name to open it in the library.")))}function i0(n,e){let t=$("dialog");t.className="pickdialog",t.replaceChildren(y("div.titlerow",{},y("h1",{},n),y("button",{onclick:()=>t.close()},"Cancel")),...e.flat(3)),t.showModal()}function US(){i0("Suggested comparisons",te.ideas.map(([n,e])=>y("button.wide",{onclick:s0(()=>{ce.ids=[...e],ce.target=ce.peel=0})},n)))}function Qg(n){let e;i0("Choose a cable",te.cables.map(t=>{let i=t.spec.Id,s=ce.ids.includes(i);return[e!==t.family&&y("h3.sec",{},e=t.family)||"",y("button.wide",{disabled:s,onclick:s0(()=>{ce.ids[n]=i})},t.spec.Short+(s?"   (shown)":""))]}))}var ce,bf,NS,AA,Sf,Zo,Yo,gt,Zn,br,wa,Ta,DS,s0,r0=Ft(()=>{Pn();In();Lo();zs();Ei();fs();Mr();ce={ids:[],cells:[],target:0,peel:0,scale:!0,only:!1,table:!1,home:[],fresh:!0},bf=n=>"ABC"[n],NS=Math.tan(Math.PI/12),AA=Math.PI/180,Sf=()=>ge()?2:3,Zo=()=>Math.max(0,...ce.cells.map(n=>n.n-1)),Yo=n=>te.cable[n].spec,gt={yaw:0,pitch:0,half:.1,pan:new N},Zn=new ss;Zn.layers.enableAll();br=n=>{ce.target=Math.min(Zo(),Math.max(0,n)),Jo()},wa=(n,e,t)=>{qi(n,e,t),wf()},Ta={corner:[-48,20],front:[-90,0],side:[0,0]},DS={key(n){let e={Escape:()=>mn()," ":()=>br(ce.target+1),Enter:()=>br(ce.target+1),Backspace:()=>br(ce.target-1),x:()=>br(ce.target>.5?0:Zo()),1:()=>wa(...Ta.corner,"corner"),r:()=>wa(...Ta.corner,"corner"),f:()=>wa(...Ta.corner,"corner"),2:()=>wa(...Ta.front,"front"),3:()=>wa(...Ta.side,"side")}[n];return e?.(),!!e},modal:()=>$("dialog").open,turned:()=>{ce.std!==G.standard&&wf()},leave:t0,frame:()=>({at:new N,half:new N(.1,.1,.1)}),tick(n){if(ce.low!==G.h<300&&(ce.low=G.h<300,ce.fresh=!0,Jo()),ce.was!==ge()&&(ce.was=ge(),ce.ids.length>Sf()?Ko():Jo()),ce.peel===ce.target)return!1;ce.peel=Tt.matches?ce.target:qn(ce.peel,ce.target,n*Math.max(1.15,Math.abs(ce.target-ce.peel)*1.2));for(let e of ce.cells)e.setPeel(ce.peel);return!0},paint(n){let e=ce.fresh||Tt.matches?1:1-Math.exp(-n*9),t=ce.cells.length,i=6,s=G.h<300,r=s?G.h:(G.h-i*(t-1))/t,a=s?(G.w-i*(t-1))/t:G.w,o=[gt.yaw,gt.pitch,gt.half,gt.pan.x,gt.pan.y,gt.pan.z];gt.yaw+=(((G.yaw-gt.yaw)%360+540)%360-180)*(Tt.matches?1:1-Math.exp(-n*9)),gt.pitch+=(G.pitch-gt.pitch)*(Tt.matches?1:1-Math.exp(-n*9)),gt.pan.lerp(G.pan,e);let[l,c,h]=Ci(gt.yaw,gt.pitch),d=ce.cells.map(f=>{let v=Math.abs(l.x)*f.length/2+Math.hypot(l.y,l.z)*f.R*1.2,p=Math.abs(c.x)*f.length/2+Math.hypot(c.y,c.z)*f.R*1.2;return Math.max(p/Math.max(.3,1-92/r),v/(Math.max(.3,1-40/a)*Math.max(.2,a/r)))}),u=Math.max(...d),g=u*G.zoom;return gt.half+=(g-gt.half)*e,ce.fresh=!1,si.yaw=gt.yaw,si.pitch=gt.pitch,si.dist=gt.half*G.h/r/NS,kt.setScissorTest(!0),Zn.quaternion.setFromRotationMatrix(new mt().makeBasis(l,c,h.clone().negate())),ce.cells.forEach((f,v)=>{let p=ce.scale?1:d[v]/u,m=s?v*(a+i):0,b=s?0:(t-1-v)*(r+i),R=gt.half*p,T=new N(f.length/2,0,0);ce.cells.forEach(C=>{C.root.visible=C===f}),f.cap.visible=h.x<.96,Zn.top=R,Zn.bottom=-R,Zn.right=R*a/r,Zn.left=-Zn.right,Zn.near=.05,Zn.far=4,Zn.position.copy(T).addScaledVector(gt.pan,p).addScaledVector(h,-1),Zn.updateProjectionMatrix(),Zn.updateMatrixWorld(),wt.look.copy(T),wt.update(gt.yaw,{at:T,half:new N(f.length/2,f.R,f.R)},1),kt.shadowMap.needsUpdate=!0,kt.setViewport(m,b,a,r),kt.setScissor(m,b,a,r),wt.render(Zn,a,r)}),kt.setScissorTest(!1),kt.setViewport(0,0,G.w,G.h),[gt.yaw,gt.pitch,gt.half,gt.pan.x,gt.pan.y,gt.pan.z].some((f,v)=>Math.abs(f-o[v])>1e-5)}};s0=n=>()=>{$("dialog").close(),n(),Ko()}});async function Dh(n){let e=await hh(n),t=new ln,i=e.flows.map(l=>({...l,lit:0,...Km(l),meshes:[]})),s=(e.pieces||[]).map(l=>({...l,meshes:[]})),r=[],a=[];for(let l of e.draw){if(l.flow!==void 0){let h=i[l.flow];for(let[d,u]of[[h.behind,1],[h.seen,2]]){let g=Ao(e,l.d);g.material=d,g.renderOrder=u,g.castShadow=g.receiveShadow=!1,t.add(g),h.meshes.push(g)}continue}let c=Ao(e,l.d);l.noShadow&&(c.castShadow=!1),(l.lamp||l.spark)&&(c.material=os(e.mats[l.d[1]].userData.finish),(l.lamp?r:a).push(c)),l.piece!==void 0&&s[l.piece].meshes.push(c),t.add(c)}let o=await Promise.all(e.kits.map(async l=>{let c=await Fs.make(l.kit);c.root.position.copy(Wn(l.at)),c.root.quaternion.set(...l.turn),t.add(c.root),c.setApart(l.apart);for(let h of l.hidden)c.setLook(h,"hidden");if(l.piece>=0)for(let h of c.parts)s[l.piece].meshes.push(...h.meshes);return c}));return t.updateMatrixWorld(!0),t.traverse(l=>{(l.isMesh||l.isGroup)&&(l.matrixWorldAutoUpdate=!1)}),{...e,root:t,flows:i,pieces:s,lamps:r,spark:a,kits:o}}var Tf=Ft(()=>{Pn();In();mh();Ds()});async function l0([n]){let e=++Ef;Nn(kS),document.title="The supply journey \xB7 Network Anatomy",Un=!1,Fe=n?Math.min(te.tour.length-1,Math.max(0,n|0)):Fe>=te.tour.length-1?0:Fe,Ra(),$("wait").hidden=!!Li;try{Li||=await Dh("supply")}catch{$("wait").hidden=!1,$("wait").textContent="The journey could not be loaded. Check the connection and try again.";return}e!==Ef||document.body.dataset.mode!=="tour"||($("wait").hidden=!0,wt.scene.add(Li.root),Ra(),Aa(Fe),Pi(14),Yn())}function Aa(n){Fe=Math.min(te.tour.length-1,Math.max(0,n));let e=te.tour[Fe];Uh=0,Bs(Fe===0&&G.w<G.h*1.1?122:e.Yaw,e.Pitch),_s("#/tour/"+Fe),Ra()}function Af(){Un=!Un,Un&&Fe>=te.tour.length-1&&Aa(0),Uh=0,Ra()}function BS(){_a("stoplist","Stops",y("div.titlerow",{},y("h1",{},"Go to a stop"),va()),y("div.scroll",{},te.tour.map((n,e)=>[(!e||n.Part!==te.tour[e-1].Part)&&te.tourParts[n.Part]&&y("h3.sec",{},te.tourParts[n.Part]),y("button.stop"+(e===Fe?".on":""),{"aria-current":e===Fe?"step":null,onclick:()=>{$("dialog").close(),Dn(e)}},y("b.mark",{},`${e}`),y("span",{},n.Title),y("small",{},n.Voltage))]))),$("dialog").querySelector(".on")?.scrollIntoView({block:"center"})}function Ra(){let n=te.tour[Fe],e=ge(),[t,i]=!e||!Fe?[0,5]:FS[Fe]||[5,5],s=te.tour.length;$("head").replaceChildren(),$("right").replaceChildren(),at($("cover"),y("div.key",{},y("h1",{},"The supply journey"),Li&&OS.slice(t,i+1).map((a,o)=>y("p",{},y("i",{style:`background:${fh(Li.colours[t+o])}`}),a))),y("button.close",{"aria-label":"Close",onclick:()=>mn()},De("clear"),y("span",{},"Close")),fr("An illustration: not to scale."));let r=n.Owner&&y("span.tag",{style:`background:${n.Owner.startsWith("Network")||n.Part===0?"var(--deep)":n.Owner==="Energy supplier"?"var(--amber)":"var(--green)"}`},e?n.Short||n.Owner:"Belongs to: "+n.Owner);e?at($("foot"),y("div.tour",{},y("button.where",{"data-k":"where",onclick:BS},y("span",{},Fe?`Stop ${Fe} of ${s-1}`:"The whole journey",n.Part>0&&y("small",{},te.tourParts[n.Part])),y("span.all",{},"All stops",De("open"))),y("div.bar",{"aria-hidden":"true"},y("i",{style:`width:${100*Fe/(s-1)}%`})),y("h2",{"aria-live":"polite"},n.Title),y("p.volts",{},r,y("span",{},n.Voltage)),y("p.tourtext",{"data-scroll":"t"+Fe},n.Text),n.Links.length>0&&y("div.looks",{},y("span",{},"Look inside:"),n.Links.slice(0,3).map(a=>y("a.chip",{href:Yt(a)},tn(a)))),y("div.row",{},y("button.square",{"data-k":"back","aria-label":"Previous stop",disabled:!Fe,onclick:()=>Dn(Fe-1)},De("back")),y("button.main.grow",{"data-k":"next",onclick:()=>Dn(Fe===s-1?0:Fe+1)},y("span",{},Fe===s-1?"Start again":`Next: ${te.tour[Fe+1].Title}`),De("shut")),y("button.square"+(Un?".on":""),{"data-k":"play","aria-label":Un?"Pause":"Play",onclick:Af},De(Un?"pause":"play"))))):at($("foot"),y("div.tour",{},y("div.parts",{role:"group","aria-label":"Parts of the network"},te.tourParts.map((a,o)=>y("button.chip"+(n.Part===o?".on":""),{"data-k":"a"+o,onclick:()=>Dn(o?te.tour.findIndex(l=>l.Part===o):1)},a))),y("div.stops",{role:"group","aria-label":"Stops"},te.tour.map((a,o)=>y("button"+(o===Fe?".on":o<Fe?".done":""),{"data-k":"s"+o,title:a.Title,"aria-label":`Stop ${o}: ${a.Title}`,"aria-current":o===Fe?"step":null,onclick:()=>Dn(o)}))),y("h2",{"aria-live":"polite"},(Fe?`${Fe}.  `:"")+n.Title),y("p.volts",{},r,y("span",{},n.Voltage)),y("p.tourtext",{"data-scroll":"t"+Fe},n.Text),y("div.row.wrap",{},y("button",{"data-k":"back",disabled:!Fe,onclick:()=>Dn(Fe-1)},De("back"),"Back"),y("button.main.grow1",{"data-k":"next",onclick:()=>Dn(Fe===s-1?0:Fe+1)},Fe===s-1?"Start again":["Next",De("shut")]),y("button"+(Un?".on":""),{"data-k":"play",onclick:Af},Un?"Pause":"Play"),ng(n.Links.slice(0,e?2:3))))),ot()}var Li,Fe,Un,Uh,a0,Ea,Ef,FS,OS,Dn,kS,o0,jo,c0=Ft(()=>{Pn();In();Tf();zs();Ei();fs();Vo();Mr();Fe=0,Un=!1,Uh=0,a0=0,Ea=0,Ef=0,FS=[[0,5],[0,0],[0,1],[1,1],[1,2],[2,3],[3,3],[3,3],[3,4],[4,4],[4,4],[4,5]],OS=["400,000 V","132,000 V","33,000 V","11,000 V","400/230 V, three phase","230 V, one phase"];Dn=n=>{Un=!1,Aa(n)};kS={slow:1.5,deep:140,key(n){let e={Escape:()=>mn()," ":()=>Dn(Fe+1),Enter:()=>Dn(Fe+1),PageDown:()=>Dn(Fe+1),Backspace:()=>Dn(Fe-1),PageUp:()=>Dn(Fe-1),Home:()=>Dn(0),p:Af,r:()=>Aa(Fe),f:()=>Aa(Fe)}[n];return e?.(),!!e},modal:()=>$("dialog").open,leave(){Un=!1,Ef++,Li?.root.removeFromParent(),$("wait").hidden=!0},frame:()=>Xi([te.tour[Fe].Centre,te.tour[Fe].Size]),ground:()=>Li&&Xi(Li.ground),insets:()=>({top:26,foot:26,left:20,right:20}),limit(){G.yaw=Math.min(256,Math.max(104,G.yaw)),G.pitch=Math.min(80,Math.max(-8,G.pitch))},tick(n){if(!Li)return!1;Un&&(Uh+=n,Uh>2.5+te.tour[Fe].Text.length/24&&(Fe>=te.tour.length-1?(Un=!1,Ra()):Aa(Fe+1)));let e=!Tt.matches||Un;e&&(a0+=n);for(let t of Li.flows){let i=Fe===0||t.from<=Fe?t.side?.22:Fe===0||t.from===Fe?1:.6:0;t.lit!==i&&(t.lit=Tt.matches?i:qn(t.lit,i,n*1.6),e=!0),t.u.lit.value=t.lit,t.u.phase.value=a0*t.speed/t.every%1;for(let s of t.meshes)s.visible=t.lit>0}Ea=qn(Ea,Fe===0||Fe===te.tour.length-1?1:0,n*1.6);for(let t of Li.lamps){let i=.05+2.4*Ea;t.material.emissive.setRGB(i,.75*i,.4*i,gi),t.material.color.setRGB(.6+.4*Ea,.58+.27*Ea,.54+.06*Ea,Xt)}return o0!==ge()&&(o0=ge(),Ra()),e?"flow":!1}},o0=ge();jo=null;$("foot").addEventListener("touchstart",n=>{jo=document.body.dataset.mode==="tour"&&n.touches.length===1&&!n.target.closest(".looks")?n.touches[0]:null},{passive:!0});$("foot").addEventListener("touchend",n=>{if(!jo)return;let e=n.changedTouches[0],t=e.clientX-jo.clientX,i=e.clientY-jo.clientY;jo=null,Math.abs(t)>60&&Math.abs(i)<Math.abs(t)*.5&&Dn(Fe+(t<0?1:-1))},{passive:!0})});function Oh(n,e,t){let i=te.earthing,s=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1]),r=i.metBar;if(s(n,p0)<Math.max(2.2,t*.9))return"star";if(n[0]>=r[0]&&n[1]>=r[1]&&n[0]<=r[0]+r[2]&&n[1]<=r[1]+r[3]||s(n,f0(r))<t)return"met";for(let[l,c,h]of i.rods)if(h.includes(e)&&s(n,[c[0],c[1]+2.5])<Math.max(3.2,t))return l;let a=null,o=t;for(let l of i.wires)if(l.In.includes(e))for(let c=1;c<l.Path.length;c++){let h=u0(n,l.Path[c-1],l.Path[c]);h<o&&(o=h,a=l.Id)}return a||(i.boxes.find(l=>l.Id&&l.In.includes(e)&&n[0]>=l.Rect[0]&&n[1]>=l.Rect[1]&&n[0]<=l.Rect[0]+l.Rect[2]&&n[1]<=l.Rect[1]+l.Rect[3])?.Id??null)}function zS(n,e){let t=te.earthing;if(n==="star")return p0;if(n==="met")return f0(t.metBar);if(n==="electrode")return[43.5,50];let i=t.boxes.find(a=>a.Id===n);if(i)return[i.Rect[0]+i.Rect[2]/2,i.Rect[1]+2];let s=t.wires.find(a=>a.Id===n&&a.In.includes(e));if(!s)return[50,30];let r=s.Path.length>>1;return[(s.Path[r-1][0]+s.Path[r][0])/2,(s.Path[r-1][1]+s.Path[r][1])/2]}function kh(n,e,t,i,s){let r=te.earthing,a=.55,o=f=>f.In.includes(n),l=[],c=s?2.7:1.75,h=(f,v,p,m="",b="middle")=>l.push(`<text x="${f}" y="${v}" text-anchor="${b}" font-size="${c}" class="${m}">${p}</text>`),d=(f,v=.6)=>l.push(`<rect x="${f[0]-v}" y="${f[1]-v}" width="${f[2]+2*v}" height="${f[3]+2*v}" rx="1.2" fill="#19b8c7"/>`),u=(f,v,p,m="")=>l.push(`<polyline points="${h0(f)}" fill="none" stroke="${v}" stroke-width="${p}" ${m}/>`);l.push('<rect x="0" y="47" width="78" height="15" fill="#33291f"/><path d="M0 47H78" stroke="#598040" stroke-width=".4"/>');for(let f of r.boxes.filter(o)){let v=f.Rect;t&&t===f.Id&&d(v),l.push(`<rect x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" rx=".8" fill="${f.Id==="appliance"&&e!=="Normal"?"#4a2527":"#202833"}" stroke="#3a4655" stroke-width=".25"/>`),h(v[0]+v[2]/2,f.Id==="pipes"?v[1]+v[3]/2+c/3:v[1]-1,s?f.Short:f.Name)}for(let f of r.wires.filter(o))t&&f.Id===t&&u(f.Path,"#19b8c7",a+1.3,'stroke-linejoin="round" stroke-linecap="round"');for(let f of r.wires.filter(o)){let v=f.Look,p=v==="Pen"?a*1.7:a;u(f.Path,{Line:"#c77838",Neutral:"#3373f2",Earth:"#33b340",Pen:"#3373f2",Plain:"#bfc7d1"}[v],p,'stroke-linecap="square"'),(v==="Earth"||v==="Pen")&&u(f.Path,v==="Pen"?"#33b340":"#f2d91a",p,'stroke-dasharray="1 1"')}for(let[f,[v,p],m]of r.rods)m.includes(n)&&(f===t&&f==="electrode"&&d([v-2.6,p,5.2,5]),l.push(`<path d="M${v} ${p}v2.4M${v-2.4} ${p+2.4}h4.8M${v-1.6} ${p+3.5}h3.2M${v-.8} ${p+4.6}h1.6" stroke="${f===t?"#fff":"#bfc7d1"}" stroke-width=".32" fill="none"/>`));for(let f=0;f<4;f++)l.push(`<circle cx="12.6" cy="${13.6+f*2}" r=".9" fill="none" stroke="#d5a36c" stroke-width=".3"/>`);t==="star"&&l.push('<circle cx="9" cy="22" r="1.9" fill="#19b8c7"/>'),l.push('<circle cx="9" cy="22" r="1.3" fill="#d5a36c"/><rect x="40.5" y="11.6" width="6" height="2.8" rx=".5" fill="#e8e4da"/><path d="M41 13H46" stroke="#c77838" stroke-width=".3"/>');let g=r.metBar;t==="met"&&d(g),l.push(`<rect x="${g[0]}" y="${g[1]}" width="${g[2]}" height="${g[3]}" rx=".5" fill="#b8923f"/>`+[0,1,2,3].map(f=>`<circle cx="${g[0]+g[2]*(.14+.24*f)}" cy="${g[1]+g[3]/2}" r=".5" fill="#6b5322"/>`).join("")),l.push('<path d="M91 13V22" stroke="#bfc7d1" stroke-width=".32"/><rect x="89.3" y="14.6" width="3.4" height="5.8" rx=".5" fill="#8d99a6"/>'),e==="BrokenPen"&&l.push('<rect x="21.4" y="20.9" width="3.2" height="2.2" fill="#171d25"/><path d="M22 20.6L24 23.4M22 23.4L24 20.6" stroke="#eb5240" stroke-width=".5"/>'),e==="Fault"&&l.push('<path d="M91 14V26.5" stroke="#eb5240" stroke-width=".4"/><circle class="throb" cx="91" cy="26.5" r="1" fill="#eb5240"/>');for(let[f,v]of r.systems.find(p=>p.id===n).cases.find(p=>p.id===e).currents){let p=[Fh.load,Fh.back,Fh.danger][f];for(let[m,b]of[["#171d25",1.15],[p,.85]])l.push(`<polyline class="run" points="${h0(v)}" fill="none" stroke="${m}" stroke-width="${b}" stroke-linecap="round" stroke-dasharray="0 4.5"/>`)}if(i){h(24,11.7,"L"),h(n==="TNCS"?34:24,20.7,n==="TNCS"?"PEN":"N"),n==="TNS"&&h(24,29.7,"PE"),h(62,40.6,"MET");let f=t&&r.items.find(v=>v.Id===t);if(f){let v=zS(t,n),p=f.Name.length*c*.56+2,m=Math.min(100-p,Math.max(0,v[0]+1.5)),b=Math.max(0,v[1]-5.2);l.push(`<path d="M${v[0]} ${v[1]}L${m+1} ${b+c+1}" stroke="#19b8c7" stroke-width=".25"/><rect x="${m}" y="${b}" width="${p}" height="${c+1.3}" rx=".6" fill="#0e6f7b" stroke="#19b8c7" stroke-width=".15"/>`),h(m+p/2,b+c*.82+.5,f.Name,"named")}}return`<svg class="diagram" viewBox="-1 0 102 63" role="img" aria-label="${i?`Schematic of a ${r.systems.find(f=>f.id===n).name} supply`:"An earthing schematic"}">${l.join("")}</svg>`}function Bh(n,e){let t=n.getScreenCTM().inverse(),i=new DOMPoint(e.clientX,e.clientY).matrixTransform(t);return{p:[i.x,i.y],reach:Math.max(1.6,(e.pointerType==="touch"?18:10)*t.a)}}var Fh,u0,d0,f0,p0,h0,Ca,Rf=Ft(()=>{In();Fh={load:"#ff9e38",back:"#40bfff",danger:"#ff4033"},u0=(n,e,t)=>{let i=t[0]-e[0],s=t[1]-e[1],r=i*i+s*s,a=r?Math.min(1,Math.max(0,((n[0]-e[0])*i+(n[1]-e[1])*s)/r)):0;return Math.hypot(e[0]+i*a-n[0],e[1]+s*a-n[1])},d0=u0,f0=n=>[n[0]+n[2]/2,n[1]+n[3]/2],p0=[9,22],h0=n=>n.map(e=>e.join(",")).join(" ");Ca=Fh});async function y0([n]){let e=++Pf;Nn(VS),document.title="Earthing lab \xB7 Network Anatomy",Qo.includes(n)&&(_e.sys=n),Nf(),Ia(),$("wait").hidden=!!Kt;try{Kt||=await Dh("earthing")}catch{$("wait").hidden=!1,$("wait").textContent="The lab could not be loaded. Check the connection and try again.";return}e!==Pf||document.body.dataset.mode!=="earthing"||($("wait").hidden=!0,wt.scene.add(Kt.root),zh=void 0,Ia(),Pa(),Pi(),Yn())}function Nf(){_e.now==="BrokenPen"&&_e.sys!=="TNCS"&&(_e.now="Normal"),_e.item&&!Lf(_e.item)["In"+_e.sys]&&(_e.item=null),_e.view===2&&!_e.item&&(_e.item="met")}function Ws(n){let e={..._e};Object.assign(_e,n),Nf(),(_e.view!==e.view||_e.view===2&&_e.sys!==e.sys)&&Pa(),_s("#/earthing/"+_e.sys),Ia()}function Vh(n){_e.item=n===_e.item&&_e.view!==2?null:n,_e.view===2&&(Nf(),Pa()),Ia()}function Sr(n){let e=_0(),t=e.findIndex(i=>i.Id===_e.item);_e.item=e[t<0?n>0?0:e.length-1:(t+n+e.length)%e.length].Id,_e.view===2&&Pa(),Ia()}function Ia(){let n=ge(),e=v0(),t=_0(),i=e.cases.find(a=>a.id===_e.now),s=_e.item&&Lf(_e.item),r={Normal:[[Ca.load,"Current out"],[Ca.back,"Current back"]],Fault:[[Ca.danger,"Fault current"]],BrokenPen:[[Ca.load,"Current out"],[Ca.danger,"Where it shouldn\u2019t be"]]}[_e.now];hs("Earthing lab",n?["TN-C-S","TN-S","TT"]:["TN-C-S (PME)","TN-S","TT"],Qo.indexOf(_e.sys),a=>Ws({sys:Qo[a]}),()=>mn()),$("gl").style.visibility=_e.view===0?"hidden":"",at($("cover"),_e.view===0&&y("div.sheet",{html:kh(_e.sys,_e.now,_e.item,!0,n),onclick:a=>{let o=Bh(a.currentTarget.firstChild,a),l=Oh(o.p,_e.sys,o.reach);(l||_e.item)&&Vh(l||_e.item)}}),y("div.key",{},r.map(([a,o])=>y("p",{},y("i",{style:`background:${a}`}),o))),_e.view===2&&[y("button.arrow",{"aria-label":"Previous part",onclick:()=>Sr(-1)},De("back")),y("button.arrow.on",{"aria-label":"Next part",onclick:()=>Sr(1)},De("shut"))],fr(_e.view===0?"Simplified, single phase.":n?"Not to scale.":"Not to scale. The supply\u2019s conductors are drawn apart; in the street they\u2019re one cable.")),at($("foot"),ig(["Schematic","Installation","Component"],_e.view,a=>Ws({view:a}))),Ro("earth"+_e.sys+(Xs()?_e.item:""),Xs()?[y("p.small",{},`${t.indexOf(s)+1} of ${t.length}`),y("h2",{},s.Name),y("p",{},m0(s))]:[y("h2",{},e.long),y("p",{},e.summary)],y("h3.sec",{},"What\u2019s happening"),e.cases.map(a=>Id(null,a.name,a.text,a.id===_e.now,()=>Ws({now:a.id}))),i.figures&&Us("The figures",i.figures,".copper"),_e.now==="BrokenPen"&&Us("Stay safe","Tingles from taps or metal cases, or lights that go very bright or dim, can be signs. Don\u2019t touch the metalwork, and call 105 straight away.",".warm"),y("h3.sec",{},"What\u2019s in it"),t.map((a,o)=>Id(`${o+1}`,a.Name,_e.view===2?null:m0(a),a.Id===_e.item,()=>Vh(a.Id))),Us("What the letters mean",e.letters),y("p.note",{},"Written from public information from the network operators and the IET. The impedances are the usual highest figures, not guaranteed ones: a supply\u2019s own is found by measuring. Which system a property has depends on its supply.")),ot()}var _e,Qo,Kt,Pf,Cf,zh,If,_0,Lf,v0,m0,Xs,Pa,g0,VS,x0,M0=Ft(()=>{Pn();In();Tf();zs();Ei();Rf();Ds();fs();Mr();_e={sys:"TNCS",now:"Normal",view:1,item:null},Qo=["TNCS","TNS","TT"],Pf=0,Cf=0,If=()=>te.earthing,_0=()=>If().items.filter(n=>n["In"+_e.sys]),Lf=n=>If().items.find(e=>e.Id===n),v0=()=>If().systems.find(n=>n.id===_e.sys),m0=n=>n.About+(n[_e.sys]?" "+n[_e.sys]:""),Xs=()=>_e.view===2&&_e.item;Pa=()=>Bs(Xs()&&_e.item==="sourceearth"?176:Xs()?172:170,Xs()?9:13);g0=n=>{let[e,t,i]=Kt.framing[n];return n==="earthing"&&_e.sys==="TT"?[[-.14,.2,-.1],[1.05,.75,.4],[-.3,.22,-.36]]:[e,t,i]},VS={slow:2.2,get flat(){return _e.view===0},key(n){let e=v0().cases.map(i=>i.id),t={Escape:()=>mn(),1:()=>Ws({view:0}),2:()=>Ws({view:1}),3:()=>Ws({view:2}),Tab:()=>{if(document.activeElement!==document.body)return!1;Ws({sys:Qo[(Qo.indexOf(_e.sys)+1)%3]})},x:()=>Ws({now:e[(e.indexOf(_e.now)+1)%e.length]})," ":()=>Sr(1),Enter:()=>Sr(1),PageDown:()=>Sr(1),Backspace:()=>Sr(-1),PageUp:()=>Sr(-1),r:Pa,f:Pa}[n];return t?t()!==!1:!1},modal:()=>$("dialog").open,leave(){Pf++,Kt?.root.removeFromParent(),$("wait").hidden=!0},frame(){return Kt?Xs()?Xi(g0(_e.item)):Xi(Kt.all):{at:new N,half:new N(1,1,1)}},ground:()=>Kt&&Xi(Kt.ground),insets:()=>({top:ge()?20:34,foot:ge()?20:34,left:Xs()?60:20,right:Xs()?60:20}),limit(){G.yaw=Math.min(256,Math.max(100,G.yaw)),G.pitch=Math.min(80,Math.max(-25,G.pitch))},tick(n){if(x0!==ge()&&(x0=ge(),Ia()),!Kt||_e.view===0)return!1;Tt.matches||(Cf+=n);let e=_e.now==="BrokenPen",t=!Tt.matches;for(let s of Kt.pieces)if(s.only){let r=s.only===_e.sys&&(e||!s.broken)&&!(e&&s.whole);for(let a of s.meshes)a.visible=r;s.off=!r}for(let s of Kt.flows){let r=s.case===_e.now&&(!s.in||s.in===_e.sys),a=r?Tt.matches?1:qn(s.lit,1,n*2):0;a!==s.lit&&(t=!0),s.lit=s.u.lit.value=a,s.u.phase.value=Tt.matches?.3:Cf*s.speed/s.every%1;for(let o of s.meshes)o.visible=r}for(let s of Kt.spark){s.visible=_e.now==="Fault";let r=1.6+1.2*Math.sin(Cf*9);s.material.emissive.setRGB(r,.3*r,.15*r,gi)}let i=_e.view===2?null:_e.item;if(i!==zh){zh=i;for(let s of Kt.pieces)for(let r of s.meshes)r.userData.plain||=r.material,r.material=s.id===zh?Zm(r.userData.plain,s.path?.15:.12,s.path?.8:.45):r.userData.plain;t=!0}return t?"flow":!1},press(n,e){if(_e.view===0||!Kt)return;let t=null,i=Nt?16:9;for(let s of Kt.pieces)if(s.path&&!s.off)for(let r=1;r<s.path.length;r++){let a=Jt(Wn(s.path[r-1])),o=Jt(Wn(s.path[r]));if(!a.front||!o.front)continue;let l=d0([n,e],[a.x,a.y],[o.x,o.y]);l<i&&(i=l,t=s.id)}if(!t){let s=dr(n,e).ray,r=new yn,a=new N,o=1e9;for(let l of Kt.pieces)if(!l.path&&!l.off)for(let c of l.meshes){if(!c.visible)continue;c.geometry.boundingBox||c.geometry.computeBoundingBox(),r.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld);let h=r.getSize(a).lengthSq();h<o&&s.intersectsBox(r)&&(o=h,t=l.id)}}t&&(_e.view!==2||t!==_e.item)?Vh(t):!t&&_e.view===1&&_e.item&&Vh(_e.item)},over(){if(_e.view===0||!Kt)return;let n=_e.item?!ge()||_e.view!==2?[_e.item]:[]:ge()?[]:["star","cutout","met","consumer","bonding",{TNCS:"pen",TNS:"sheath",TT:"electrode"}[_e.sys]];for(let e of n){let t=Jt(Wn(g0(e)[2]));ht.inside(t)&&ht.name(e,t,Lf(e).Name,e===_e.item)}}},x0=ge()});function E0([n]){Nn(C0),HS();let e=te.lessons.find(t=>t.Id===n);if(e)return Wh(e);oe.level=Math.max(0,[0,1,2].findIndex(t=>te.lessons.some(i=>i.Level===t&&li(i)<0))),Gh()}function Of(){Hh++,Re.cable?.dispose(),Re.kit?.dispose(),Re.a?.dispose(),Re.b?.dispose(),Re={},oe.hover=-1,$("wait").hidden=!0}function Gh(){Of(),oe.lesson=null,oe.over=oe.reset=!1,_s("#/learn"),document.title="Learning mode \xB7 Network Anatomy",vs()}function Wh(n){oe.lesson=n,oe.right=0,oe.over=!1,oe.fresh=[],_s("#/learn/"+n.Id),document.title=`${n.Name} \xB7 Learning mode`,A0(0)}async function A0(n){Of(),Object.assign(oe,{i:n,pick:-1,misses:0,done:!1,ok:!1,say:null});let e=Zi(),t=Hh;if(vs(),wr())return;$("wait").hidden=!1;let i=172,s=14;try{if(e.Kind==="Compare"){let r=te.cable[e.Model].outerR/1e3,a=te.cable[e.Second].outerR/1e3,o=Math.max(r,a),l=Math.max(.3,o*9),c=(r+a)*.5+o*.45,h=(d,u)=>{let g=te.cable[d].spec.Layers.length,f=new ii(d,l,(l-o*1.6)/Math.max(5,g-1));return f.cap.visible=!1,f.root.position.y=u,f.setPeel(g-1),wt.scene.add(f.root),f.root.updateMatrixWorld(!0),f};Re={a:h(e.Model,c),b:h(e.Second,-c),len:l,r:o,gap:c},[i,s]=[-38,12]}else if(te.cable[e.Model]){let r=new ii(e.Model);Re={cable:r,ground:null},r.setPeel(e.Whole?0:r.n-1),wt.scene.add(r.root),r.root.updateMatrixWorld(!0),[i,s]=[-48,20]}else{let r=await Fs.make(e.Model);if(t!==Hh)return;let a=te.item[e.Model];Re={kit:r},r.setApart(e.Whole?0:r.count),wt.scene.add(r.root),r.root.updateMatrixWorld(!0),[i,s]=[a.ViewYaw,a.ViewPitch]}}catch{t===Hh&&($("wait").textContent="That model could not be loaded. Check the connection and try again.");return}$("wait").hidden=!0,$("wait").textContent="Loading\u2026",Bs(i,s),Pi(),Yn(),vs()}function el(n){let e=Zi();oe.done||oe.over||!e.Options||n>=e.Options.length||(oe.pick=n,Uf(n===e.Answer,n===e.Answer?"That\u2019s right.":"Not that one."))}function Uf(n,e,t){oe.done=!0,oe.ok=n||!!t,oe.say=e,n&&oe.right++,oe.hover=-1,vs(),$("right").querySelector(".go")?.scrollIntoView({block:"nearest"})}function R0(n,e,t){if(oe.done||oe.over)return;if(n===Zi().Target)return Uf(oe.misses===0,"That\u2019s right.",!0);oe.misses++;let i=`That\u2019s the ${dn(e)}. ${t}`;oe.misses>=3?Uf(!1,i):(oe.say=i,vs())}function Ff(){if(!oe.done||oe.over)return;if(oe.i+1<oe.lesson.Tasks.length)return A0(oe.i+1);let n=te.milestones.map((e,t)=>La(t));oe.right>li(oe.lesson)&&(Na[oe.lesson.Id]=oe.right,T0()),oe.fresh=te.milestones.filter((e,t)=>La(t)&&!n[t]),oe.over=!0,vs()}function vs(){let n=oe.lesson;if(document.body.classList.toggle("whole",!n),$("gl").style.visibility=wr()?"hidden":"",$("foot").replaceChildren(),!n)return WS(mn);$("panel").replaceChildren();let e=Zi(),t=n.Tasks.length;if(hs(n.Name,null,0,null,mn),$("head").lastChild.before(y("div.progress",{role:"img","aria-label":`Question ${oe.i+1} of ${t}`},n.Tasks.map((i,s)=>y("i"+(s<oe.i||s===oe.i&&oe.done?".done":s===oe.i?".now":""))),y("span",{},`${oe.i+1} of ${t}`))),at($("cover"),wr()&&y("div.sheet",{html:kh(e.System,e.Case,oe.done?e.Target:null,oe.done,ge()),onclick:i=>{if(e.Kind!=="TapEarth"||oe.done)return;let s=Bh(i.currentTarget.firstChild,i),r=Oh(s.p,e.System,s.reach);if(r){let a=GS(r);R0(r,a.Name,a.About+(a[e.System]?" "+a[e.System]:""))}}}),wr()?fr("Simplified, single phase."):e.Kind==="Compare"&&fr("Not to scale.")),oe.over){let i=Df(n,oe.right),s=te.lessons[te.lessons.indexOf(n)+1];Ro("over",y("h2",{},"Lesson finished"),Ld(i),y("p",{},`${oe.right} of ${t} right first time.`+(i===3?" Full marks.":" Get them all for three stars.")),oe.fresh.map(r=>Us("Milestone: "+r.Name,r.About+".",".copper")),s&&y("button.main.wide.go",{onclick:()=>Wh(s)},"Next lesson: "+s.Name),y("button.wide",{onclick:()=>Wh(n)},"Do this one again"),y("button.wide",{onclick:Gh},"All lessons"))}else Ro(`${n.Id}${oe.i}${oe.done}`,y("h2",{},e.Ask),!e.Options&&!oe.done&&y("p.small",{},`${ri()} it ${wr()?"on the diagram.":"on the model. Drag to turn it."}`),e.Options&&y("div.options",{},e.Options.map((i,s)=>y("button.option"+(oe.done&&s===e.Answer?".right":oe.done&&s===oe.pick?".wrong":""),{"data-k":"o"+s,disabled:oe.done,onclick:()=>el(s)},y("b.mark",{},`${s+1}`),y("span",{},i)))),y("div",{"aria-live":"polite"},oe.done?Us(oe.ok?oe.misses?"Found it":"That\u2019s right":"Not quite",(oe.ok||e.Options?"":oe.say+" It\u2019s lit up for you now. ")+e.Why,oe.ok?".ok":".warm"):oe.say&&Us("Not that one: try again",oe.say,".warm")),oe.done&&y("button.main.wide.go",{"data-k":"next",onclick:Ff},oe.i+1<t?["Next",De("shut")]:"Finish"),y("button.link",{onclick:Gh},"All lessons"));ot()}function WS(n){let e=te.lessons,t=e.filter(r=>li(r)>=0).length,i=e.reduce((r,a)=>r+Df(a,li(a)),0),s=e.length*3;hs(ge()?"Learning":"Learning mode",te.levels,oe.level,r=>{oe.level=r,oe.reset=!1,vs()},n),$("cover").replaceChildren(),$("right").replaceChildren(),at($("panel"),y("div.lessons",{},y("p",{},"Learn on the models themselves: find the layer, name the part, read the diagram. A wrong answer is always explained."),y("div.total",{},y("progress",{value:i,max:s,"aria-label":"Stars earned"}),y("span",{},`${t} of ${e.length} lessons, ${i} of ${s} stars`)),y("div.grid",{},e.filter(r=>r.Level===oe.level).map(r=>y("button.lesson",{"data-k":r.Id,onclick:()=>Wh(r)},y("h3",{},r.Name),y("p",{},r.About),y("span.best",{},Ld(Df(r,li(r))),li(r)<0?`${r.Tasks.length} tasks`:`Best: ${li(r)} of ${r.Tasks.length}`),y("strong",{},li(r)<0?"Start":"Do it again")))),y("h3.sec",{},"Milestones"),y("div.grid",{},te.milestones.map((r,a)=>y("div.milestone"+(La(a)?".got":""),{},De(La(a)?"starOn":"star",La(a)?"gold":""),y("span",{},r.Name,y("small",{},La(a)?"Earned":r.About))))),y("p.note",{},"Your progress is kept on this device only."),t>0&&y("button.link",{"data-k":"reset",onclick:()=>{oe.reset&&(Na={},T0()),oe.reset=!oe.reset,vs()}},oe.reset?"Clear all my progress? Press again to confirm":"Clear my progress")))}var w0,oe,Na,Re,Hh,HS,T0,li,Df,La,Zi,wr,GS,b0,C0,S0,P0=Ft(()=>{Pn();In();mh();Lo();zs();Ei();Rf();fs();Mr();w0="NetworkAnatomy.Learning",oe={lesson:null,i:0,pick:-1,misses:0,right:0,done:!1,ok:!1,say:null,over:!1,level:0,reset:!1,fresh:[],hover:-1},Re={},Hh=0,HS=()=>{Na={};for(let n of wi.get(w0).split(",")){let[e,t]=n.split(":");te.lessons.some(i=>i.Id===e)&&t>=0&&(Na[e]=+t)}},T0=()=>wi.set(w0,Object.entries(Na).map(n=>n.join(":")).join(",")),li=n=>Na[n.Id]??-1,Df=(n,e)=>{let t=n.Tasks.length;return e<0?0:e>=t?3:e*4>=t*3?2:1},La=n=>{let e=te.lessons;return[e.some(t=>li(t)>=0),e.some(t=>li(t)>=t.Tasks.length),...[0,1,2].map(t=>e.filter(i=>i.Level===t).every(i=>li(i)>=0)),e.every(t=>li(t)>=t.Tasks.length)][n]},Zi=()=>oe.lesson.Tasks[oe.i],wr=()=>!oe.lesson||/Earth/.test(Zi().Kind),GS=n=>te.earthing.items.find(e=>e.Id===n);b0=()=>{let n=Zi();return n.Target?Re.cable?Re.cable.spec.Layers.findIndex(e=>e.Name===n.Target):Re.kit?Re.kit.parts.findIndex(e=>e.group===n.Target):-1:-1};C0={slow:2.2,get flat(){return wr()},modal:()=>$("dialog").open,leave(){Of(),oe.lesson=null,$("panel").replaceChildren()},key(n){let e={Escape:()=>oe.lesson?Gh():mn(),...oe.lesson&&{" ":Ff,Enter:Ff,1:()=>el(0),2:()=>el(1),3:()=>el(2),r:()=>Bs(G.fitYaw,G.fitPitch),f:()=>Bs(G.fitYaw,G.fitPitch)}}[n];return e?.(),!!e},frame(){let n=(e,t,i)=>new N(e,t,i);if(Re.a){let e=Re.gap+Re.a.R,t=-Re.gap-Re.b.R;return{at:n(Re.len/2,(e+t)/2,0),half:n(Re.len/2,(e-t)/2,Re.r)}}if(Re.cable){let e=Re.cable,t=Math.min(1,e.peel)*(e.n-1)*e.step+Math.min(.16,Math.max(.07,e.R*6));return{at:n(t/2,0,0),half:n(t/2,e.R,e.R)}}return Re.kit?Re.kit.apart>1?Re.kit.frame:Re.kit.unit:{at:n(0,0,0),half:n(.1,.1,.1)}},ground(){if(Re.a)return{at:new N(Re.len/2,-Re.gap-Re.b.R+.02,0),half:new N(Re.len/2,.02,Re.r)};if(Re.kit){let n=C0.frame(),e=n.at.y+n.half.y,t=Math.min(Re.kit.foot,e-.01);return{at:new N(n.at.x,(e+t)/2,n.at.z),half:new N(n.half.x,(e-t)/2,n.half.z)}}},insets:()=>({top:ge()?30:60,foot:34,left:30,right:30}),limit(){G.pitch=Math.min(80,Math.max(-25,G.pitch))},tick(){if(S0!==ge()&&(S0=ge(),vs()),!oe.lesson)return!1;let n=oe.done?b0():Zi().Kind==="Tap"&&!oe.over?oe.hover:-1,e=Re.lit;return Re.lit=n,Re.cable?.light(n),Re.kit?.light(n>=0?Re.kit.parts[n].group:null),e!==n},hover(n,e){if(!oe.lesson||oe.done||Zi().Kind!=="Tap"||!(Re.cable||Re.kit))return!1;let t=n<0?-1:(Re.cable||Re.kit).pick(dr(n,e)),i=oe.hover;return oe.hover=t,t!==i},press(n,e){if(!oe.lesson||oe.over||oe.done)return;let t=Zi();if(t.Kind==="Compare"&&Re.a){let a=Jt(Re.a.root.position.clone().setX(Re.len/2)).y,o=Jt(Re.b.root.position.clone().setX(Re.len/2)).y;Math.min(Math.abs(e-a),Math.abs(e-o))<Math.abs(a-o)/2&&el(Math.abs(e-a)<Math.abs(e-o)?0:1);return}if(t.Kind!=="Tap"||!(Re.cable||Re.kit))return;let i=(Re.cable||Re.kit).pick(dr(n,e));if(i<0)return;let s=Re.cable?Re.cable.spec.Layers[i]:Re.kit.parts[i],r=Re.cable?s.Name:s.group;R0(r,r,Re.cable?s.About:s.about)},over(){if(wr())return;let n=Zi();if(n.Kind==="Pin"||oe.done&&n.Kind==="Tap"){let e=b0();if(e<0)return;let t=Jt(Re.cable?Re.cable.bared(e,G.now.position):Re.kit.centre(e));if(oe.done)return ht.name("t",t,n.Target,!0);let i={x:t.x+30,y:t.y-52};ht.line(t,i),ht.dot(t,"dot lit",5),ht.tag("q",i.x-15,i.y-15,"pin big","?")}if(Re.a)for(let[e,t]of[[Re.a,"A"],[Re.b,"B"]]){let i=Jt(new N(Re.len*.96,e.root.position.y+e.R,0));ht.tag(t,Math.min(G.w-36,Math.max(4,i.x-16)),Math.min(G.h-36,Math.max(4,i.y-34)),"pin big",t)}}},S0=ge()});function I0(){Nn($S),document.title="How electricity works \xB7 Network Anatomy",document.body.classList.add("whole"),$("gl").style.visibility="hidden",il=Math.min(760,innerWidth)-48,L0(),$("panel").scrollTop=0,ot()}function L0(){hs("How electricity works",null,0,null,()=>mn()),at($("panel"),y("article.essay",{},y("p.small",{},YS),XS.map(([n,e,t])=>{let i=t&&qS[t](il);return[y("h2",{},n),y("p",{},e),i&&y("figure",{},y("div",{html:`<svg viewBox="0 0 ${il} ${i[0]}" role="img" aria-label="${i[3]}">${i[1]}</svg>`}),i[2].length>0&&y("figcaption",{},i[2].map(([s,r])=>y("span",{},y("i",{style:`background:${r}`}),s))))]}),y("p.note",{},ZS)))}var XS,ys,Da,qs,tl,Fa,Xh,Ua,Ut,Sn,qh,nl,$h,Yh,qS,$S,il,YS,ZS,N0=Ft(()=>{Ei();zs();fs();XS=[["Voltage, current and power",'Voltage (volts, V) is the push that drives electricity round a circuit; current (amps, A) is how much flows. Every conductor resists the flow a little (its resistance, in ohms). Power, the rate energy is used, is voltage times current: a 3 kW kettle on 230 V draws about 13 A. Energy is power over time: that kettle for 20 minutes uses 1 kWh, one "unit" on a bill.',""],["Alternating current and three phases","The supply is alternating current: the voltage swings positive and negative 50 times a second (50 Hz). 230 V is its effective value; the peaks reach about 325 V. The network carries three phases, each a third of a cycle behind the last. Between a phase and neutral there are 230 V; between two phases, 400 V. Houses usually take one phase, and the services along a street are shared out across all three so the load stays balanced: when it is, the currents cancel in the neutral.","phases"],["Why the voltage is stepped up","Power lost as heat in a cable goes with the square of the current. Carrying the same power at a higher voltage needs far less current, so far less is lost: that's why power is moved long distances at 400 kV or 132 kV and only stepped down to 400/230 V in the last few hundred metres to the property.","current"],["Heat: what limits a cable or a transformer","Current heats the conductor, and the heat has to escape through the insulation into the ground or the air. Each cable has a maximum conductor temperature (90 \xB0C for XLPE, the insulation in Waveform; 70 \xB0C for PVC), and its current rating is the current that keeps it there. That rating depends on how easily the heat gets away: a cable in a duct, deep in dry ground or bunched with others is rated lower. Because heating goes with the square of the current, a 25% overload makes about 56% more heat. Transformers are the same: their windings and oil warm up with load, and their size (in kVA) is what they can carry without overheating; their large mass means they can ride a short peak.","heat"],["Load through the day, and diversity",`Homes don't all use their peak at once, so a main is sized for the street's combined ("after diversity") demand, not every house's maximum added up. The peak comes on winter evenings. Heat pumps and EV chargers add a lot of load, and they're less diverse: on a cold evening many run at the same time, and EVs often charge together after people get home. That can push a main or a substation past its rating.`,"day"],["Voltage along a main","Current flowing along a cable loses a little voltage on the way, so the voltage falls towards the end of a main, most of all at the evening peak. Rooftop solar on a sunny, quiet day does the reverse: it pushes current back up the main and raises the voltage. The supply to a house must stay within 230 V +10% / -6% (253 V to 216.2 V, from the ESQCR), so voltage can limit a long main before heat does. The substation transformer's taps set the starting voltage.","voltage"],["Thermal reinforcement","When a cable or transformer would run hotter than its rating (or the voltage would go out of limits) the network is reinforced. Typical ways: swap the substation transformer for a larger one; lay a larger cable, or a second one, and split the load between them; add a new substation and feed part of the area from it; move services between phases to balance the load; or move load between substations at link boxes and pillars. Increasingly, networks also use flexibility: paying customers to shift demand, or smart EV charging, to keep the peak below the rating instead of digging.",""],["Fault level","If a phase touches neutral, earth or another phase, a very large current flows: the fault current. All that limits it is the impedance of everything between the fault and the source: the transformer, and every metre of cable. So it's highest at the substation's LV board, where it can be tens of thousands of amps, and falls away along the main. The fault level is the largest current that could flow at a point (its prospective fault current). For a single-phase house supply, networks are designed for at most 16 kA at the cut-out.","fault"],["Why fault level matters both ways","Too high: every fuse, switch and circuit breaker must be able to break the largest fault current safely, and cables and joints must survive the forces and heat until it clears. Adding generation (solar farms, batteries, large motors) or joining networks together raises fault levels, and where they'd exceed equipment ratings the network has to be reinforced or the fault current limited. Too low: at the end of a long main the fault current may be small, so a fuse takes longer to blow; the cable's impedance has to be kept low enough that a fault still clears quickly. That's one reason long rural mains get larger cables or extra substations.",""],["Overhead lines","A bare overhead conductor is cooled by the air and the wind, so it can carry more current than a buried cable of the same size, but it's exposed. Most faults on overhead lines are transient: a branch blown against the line, a bird, or a lightning surge flashing over an insulator. Once the current is cut for a moment the cause has often gone, so lines are protected by auto-reclosers that open and then try again, and stay open only if the fault is still there. Heat matters here too: a conductor expands as it warms, so a heavily loaded line on a hot, still day sags lower. Lines must stay above legal minimum heights (set in the ESQCR) and clear of trees, so sag is one of the things that limits how much an overhead line can carry, and trees near lines are cut back regularly.","sag"]],ys="#eb5240",Da="#f29e33",qs="#4db3f2",tl="#4dc766",Fa="#bfc7d1",Xh=["#c77838","#ebebeb","#8c949e"],Ua=(n,e,t=2.5)=>`<polyline points="${n.map(i=>i.map(s=>s.toFixed(1)).join()).join(" ")}" fill="none" stroke="${e}" stroke-width="${t}" stroke-linejoin="round"/>`,Ut=(n,e,t,i="middle")=>`<text x="${n}" y="${e}" text-anchor="${i}">${t}</text>`,Sn=(n,e,t,i,s,r=1,a="")=>`<path d="M${n} ${e}L${t} ${i}" stroke="${s}" stroke-width="${r}" ${a&&`stroke-dasharray="${a}"`}/>`,qh=(n,e,t,i,s)=>`<rect x="${n}" y="${e}" width="${t}" height="${i}" fill="${s}" rx="2"/>`,nl=(n,e)=>Array.from({length:n+1},(t,i)=>e(i/n)),$h=(n,e,t,i)=>Sn(n,e,n,i,Fa,1.5)+Sn(n,i,n+t,i,Fa,1.5),Yh="#ffffff18",qS={phases(n){let t=n-64-16,i=14,s=164,r=(i+s)/2,a=(s-i)/2-4;return[190,Sn(64,r,64+t,r,Yh)+$h(64,i,t,s)+Ut(58,i+10,"+325 V","end")+Ut(58,r+4,"0 V","end")+Ut(58,s-2,"-325 V","end")+[0,1,2].map(o=>Ua(nl(160,l=>[64+l*t,r-a*Math.sin(4*Math.PI*l-o*2*Math.PI/3)]),Xh[o],2)).join("")+Sn(64+t/2,s-4,64+t/2,s+4,Fa,1.5)+Ut(64+t/2,s+19,"20 ms")+Ut(64+t,s+19,"40 ms","end"),[["L1 (brown)",Xh[0]],["L2 (black, drawn white)",Xh[1]],["L3 (grey)",Xh[2]]],"Three phases of alternating voltage over two cycles, each a third of a cycle behind the last."]},current(n){let t=n-70-76;return[156,Sn(70,8,70,136,Fa,1.5)+[["400 V",1443],["11 kV",52],["33 kV",17.5],["132 kV",4.4]].map(([i,s],r)=>{let a=14+r*31,o=Math.max(3,t*s/1443);return qh(71,a,o,19,r?qs:Da)+Ut(62,a+14,i,"end")+Ut(70+o+8,a+14,`${s>=100?Math.round(s):s} A`,"start")}).join("")+Ut(n/2,152,"Current to carry 1 MW (illustrative)"),[],"The current to carry one megawatt: 1443 amps at 400 volts, 52 at 11 kV, 17.5 at 33 kV and 4.4 at 132 kV."]},heat(n){let t=n-62-14,i=14,s=166,r=o=>s-(s-i)*o/140,a=t/4;return[190,[0,30,60,90,120].map(o=>Sn(62,r(o),62+t,r(o),Yh)+Ut(56,r(o)+4,`${o} \xB0C`,"end")).join("")+$h(62,i,t,s)+[.5,.75,1,1.25].map((o,l)=>{let c=15+75*o*o;return qh(62+a*(l+.25),r(c),a/2,s-r(c),c>90.5?ys:c>70?Da:qs)+Ut(62+a*(l+.5),r(c)-6,`${Math.round(c)} \xB0C`)+Ut(62+a*(l+.5),s+18,`${o*100}%${n>480?" load":""}`)}).join("")+Sn(62,r(90),62+t,r(90),ys,2,"6 4")+Ut(68,r(90)-6,"XLPE limit 90 \xB0C","start"),[],"Conductor temperature rises with the square of the load: past 100% load it goes over the 90 \xB0C limit for XLPE."]},day(n){let t=n-52-22,i=14,s=180,r=f=>s-(s-i)*Math.min(f,1.5)/1.5,a=(f,v,p)=>Math.exp(-((f-v)**2)/(2*p*p)),o=f=>.3+.2*a(f,8,1.5)+.12*a(f,13,3)+.5*a(f,18.3,2),l=f=>o(f)*1.25+.22*a(f,7.5,2)+.45*a(f,20,2.3)+.25*a(f,2,2.5)+.25*a(f,26,2.5),c=f=>nl(96,v=>[52+v*t,r(f(v*24))]),h=c(l),d=nl(96,f=>l(f*24)>1),u=d.indexOf(!0),g=d.lastIndexOf(!0);return[206,[.5,1].map(f=>Sn(52,r(f),52+t,r(f),Yh)+Ut(46,r(f)+4,`${f*100}%`,"end")).join("")+$h(52,i,t,s)+Sn(52,r(1),52+t,r(1),ys,2,"6 4")+Ut(58,r(1)-6,"Rating of the main","start")+Ua(c(o),qs)+Ua(h,Da)+Ua(h.slice(u,g+1),ys)+[0,6,12,18,24].map(f=>Ut(52+t*f/24,s+19,`${`${f}`.padStart(2,0)}:00`)).join(""),[["Today",qs],["With heat pumps and EVs",Da],["Over the rating",ys]],"A street\u2019s load through a winter day. With heat pumps and electric cars the evening peak goes over the main\u2019s rating."]},voltage(n){let t=n-56-14,i=14,s=174,r=a=>s-(s-i)*(a-205)/57;return[198,`<rect x="56" y="${r(253)}" width="${t}" height="${r(216.2)-r(253)}" fill="${tl}" opacity=".12"/>`+[[253,"253 V"],[216.2,"216 V"]].map(([a,o])=>Sn(56,r(a),56+t,r(a),tl,1.5)+Ut(50,r(a)+4,o,"end")).join("")+Sn(56,r(230),56+t,r(230),Yh)+Ut(50,r(230)+4,"230 V","end")+$h(56,i,t,s)+[[241,qs],[214,ys],[255,Da]].map(([a,o])=>Ua(nl(40,l=>[56+l*t,r(244+(a-244)*(2*l-l*l))]),o)).join("")+Ut(36,s+19,"Substation","start")+Ut(56+t,s+19,"End of the main","end"),[["Light load",qs],["Winter evening peak",ys],["Sunny day, lots of solar",Da],["Legal range",tl]],"Voltage along a main: it falls at the evening peak and rises on a sunny day with lots of solar, and can leave the legal range either way."]},fault(n){let t=(n-24)/3,i=n<480;return[i?186:168,Sn(12,142,n-12,142,Fa,1.5)+[["At the substation\u2019s LV board","tens of kA",1,"#eb5240",["At the","substation\u2019s","LV board"]],["Partway along the main","a few kA",.3,"#7c96bd",["Partway along","the main"]],["End of a long main","about 1 kA",.06,"#57ade7",["End of a","long main"]]].map(([s,r,a,o,l],c)=>{let h=12+t*c,d=Math.max(4,104*a);return qh(h+t*.3,142-d,t*.4,d,o)+Ut(h+t/2,142-d-7,r)+(i?l.map((u,g)=>Ut(h+t/2,158+g*14,u)).join(""):Ut(h+t/2,160,s))}).join(""),[],"Fault current is highest at the substation, tens of kiloamps, and falls away along the main to about one kiloamp at the end of a long one."]},sag(n){let s=n-40,r=124;return[152,Sn(8,140,n-8,140,"#735938",3)+[40,s].map(a=>qh(a-4,16,8,r,"#664729")+Sn(a-22,22,a+22,22,Fa,3)).join("")+Sn(50,140-r*.32,s-10,140-r*.32,tl,2,"6 4")+[[.22,qs],[.52,ys]].map(([a,o])=>Ua(nl(60,l=>[40+(s-40)*l,22+r*a*4*l*(1-l)]),o)).join(""),[["Cold day, light load",qs],["Hot, still day, heavy load",ys],["Minimum height",tl]],"An overhead line sags lower on a hot, still day with a heavy load, closer to its minimum height."]}},$S={flat:!0,frame:()=>({at:{x:0},half:{x:1}}),paint:()=>!1,key(n){return n!=="Escape"?!1:(mn(),!0)},tick(){let n=Math.min(760,innerWidth)-48;return n!==il&&(il=n,L0()),!1},leave(){$("panel").replaceChildren(),document.body.classList.remove("whole")}};YS="The ideas behind the network: what voltage and current are, why cables get hot, and what happens in a fault. Simplified; the charts are illustrative.",ZS="Written from public information from the network operators, the Energy Networks Association and the Electricity Safety, Quality and Continuity Regulations (ESQCR). Figures and charts are illustrative and vary with the network; they aren't design values."});function F0(){Nn(KS),document.title="Network Anatomy: the UK electricity network, taken apart",$("wait").hidden=!0,Fn||=new ii(Bf),wt.scene.add(Fn.root),wt.showFloor(!0),Ms=$s=Tt.matches?Fn.n-1:0,Zh=1.2,kf=0,Fn.setPeel(Ms),i1(),qi(-128,17),Pi(18,1.12),Yn(),$("panel").scrollTop=0,sl=!0,$("panel").onscroll=U0,U0()}function U0(){let n=$("panel"),e=n.scrollTop,t=n.clientHeight;$("app").classList.toggle("clear",e<24);let i=e<t*.85;i!==sl&&(sl=i,$("gl").style.visibility=i?"":"hidden",ot())}function n1(n){let e=n.Ids.reduce((i,s)=>i|te.entry[s].Voltage,0),t=t1[n.Name]||n.Ids[0];return y("article.kind",{},y("a.face",{href:Yt(t),tabindex:-1,"aria-hidden":"true"},Oa(t)),y("div.kindhead",{},y("h3",{},n.Name),y("small",{},e1.filter(([i])=>e&i).map(i=>i[1]).join(" \xB7 "))),y("ul",{},n.Ids.map(i=>y("li",{},y("a",{href:Yt(i)},tn(i))))))}function i1(){let n=JS.all().slice(0,6),e=wi.get("NetworkAnatomy.Learning").split(",").filter(Boolean).length;at($("panel"),y("div.home",{},y("section.hero",{},y("div.herotext",{},y("h1",{},"The electricity network, taken apart"),y("p",{},`Look inside ${te.order.length} pieces of UK distribution equipment in 3D, from the substation to the consumer unit. Strip a cable layer by layer, open up a transformer and see what every part does.`),y("div.row",{},y("a.btn.main.big",{href:"#/library"},"Explore the equipment"),y("a.btn.big",{href:"#/tour/0"},"Follow the supply journey"))),y("a.herocap",{href:Yt(Bf)},y("span",{},"On show: Waveform 300 mm\xB2 main"),De("shut"))),y("div.below",{},n.length>0&&y("section",{},y("h2",{},"Pick up where you left off"),y("div.backrow",{},n.map(t=>y("a",{href:Yt(t)},Oa(t),y("span",{},tn(t),y("small",{},Ti(t).Name)))))),y("section",{},y("h2",{},"Guides and labs"),y("div.guides",{},QS.map(([t,i,s,r])=>y("a.guidecard"+(t==="tour"?".journey":""),{href:"#/"+t},r(),y("div",{},y("h3",{},i),y("p",{},s),t==="learn"&&e>0&&y("p.got",{},`${e} of ${te.lessons.length} lessons finished`)))))),y("section",{},y("h2",{},"All equipment"),y("p.sub",{},"In network order, from the primary substation down to the home."),y("div.kinds",{},te.groups.map(n1))),y("footer.homefoot",{},y("div.brand",{},wh(),y("span",{},"Network Anatomy")),y("p",{},"Application created by James Procter \xA9 2026. For education only; not affiliated with any manufacturer or DNO."),y("div.row",{},y("button.link",{onclick:Qd},"About this app"),!Nt&&y("button.link",{onclick:Eh},"Keyboard shortcuts"))))))}var Bf,JS,Fn,Ms,$s,Zh,kf,sl,D0,KS,Oa,jS,QS,e1,t1,O0=Ft(()=>{Pn();In();Lo();zs();Ei();Mr();Vo();Bf="waveform-300-3c",JS=Co("NetworkAnatomy.Recent"),Ms=0,$s=0,Zh=0,kf=0,sl=!0,D0=ge();KS={slow:1.6,modal:()=>$("dialog").open,key(n){return n==="/"?(Bo(),!0):!1},leave(){Fn?.root.removeFromParent(),$("panel").onscroll=null,$("panel").replaceChildren(),$("app").classList.remove("clear")},frame(){let n=(Fn.n-1)*Fn.step+.1;return{at:new N(n/2,0,0),half:new N(n/2,Fn.R,Fn.R)}},insets(){let n=G.w,e=G.h;return ge()&&n<e*1.1?{left:18,right:14,top:84,foot:e*(n<700?.52:.56)}:{left:n*.46,right:n*.03,top:e*.2,foot:e*.3}},tick(n){if(D0!==ge()&&(D0=ge(),Th("home")),!sl||Tt.matches||$("dialog").open)return!1;if(kf+=n,G.yaw=-128+Math.sin(kf*.22)*9,Ms!==$s)Ms=qn(Ms,$s,n*($s<Ms?1.9:.85)),Fn.setPeel(Ms);else if((Zh-=n)<=0){let e=Fn.n-1;$s>=e?($s=0,Zh=1.6):($s++,Zh=$s===e?5:1)}return!0},over(){if(!sl)return;let[,n,e]=Ci(si.yaw,si.pitch),t=n.clone().multiplyScalar(.8).addScaledVector(e,-.6),i=Ms<.3?0:Math.min(Fn.n,Math.floor(Ms+.3)+1),s=[];for(let l=0;l<i;l++){let c=Fn.onSurface(l,t),h=c&&Jt(c);h&&ht.inside(h)&&s.push([l,h])}let r=ge(),a=r?26:32,o=-1e9;for(let[l,c]of s.filter(([h])=>!r||h===0||h===i-1).sort((h,d)=>d[1].x-h[1].x)){o=Math.max(c.y-(r?42:76),o+a);let h=Fn.spec.Layers[l].Name.replace(/ \(.*\)/,""),d=$i(h)+18;ht.line(c,{x:c.x,y:o+22}),ht.dot(c),ht.tag("h"+l,Math.max(6,c.x-d+8),o,"label",h)}}},Oa=(n,e=480,t=320)=>y("img",{src:`img/${n}.webp`,alt:"",loading:"lazy",decoding:"async",width:e,height:t}),jS=()=>y("div.wave",{html:`<svg viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M0 100H360" stroke="#ffffff1c"/>${["#c77838","#e6e8ea","#8c949e"].map((n,e)=>`<path fill="none" stroke="${n}" stroke-width="3" d="M${Array.from({length:91},(t,i)=>`${i*4} ${(100-62*Math.sin(i*4/360*Math.PI*3-e*Math.PI*2/3)).toFixed(1)}`).join("L")}"/>`).join("")}</svg>`}),QS=[["tour","The supply journey","Follow the current from a 400,000 V pylon to the sockets in a house, one stop at a time.",()=>Oa("tour",1120,688)],["earthing","Earthing lab","TN-C-S, TN-S and TT. See where the current goes in normal use, and in a fault.",()=>Oa("earthing",720,450)],["compare","Compare cables","Strip two or three cables side by side and see what\u2019s different.",()=>Oa("compare",720,450)],["learn","Learning","Short lessons on the models themselves, at three levels.",()=>Oa("learn",720,450)],["electricity","How electricity works","Voltage, three phases, heat and fault level, in plain words and charts.",jS]],e1=[[4,"33 kV"],[2,"11 kV"],[1,"LV"]],t1={"LV mains cables":Bf,"LV mains under the street":"linkbox","11 kV overhead lines":"pole-hv"}});var s1={};var k0=Ft(()=>{fs();r0();c0();M0();P0();N0();O0();Tr("home",F0);Tr("compare",e0);Tr("tour",l0);Tr("earthing",y0);Tr("learn",E0);Tr("electricity",I0)});function ai(n){location.hash===n?zf():location.hash=n}function zf(){let[n,e]=location.hash.replace(/^#\/?/,"").split("?"),[t,...i]=n.split("/").map(decodeURIComponent),s=new URLSearchParams(e||"");if($("dialog").open&&$("dialog").close(),!B0)for(let a of["head","left","right","foot","panel"])document.body.dataset.mode!==(Jh[t]?t:te.entry[t]||t==="library"?"inspect":"home")&&$(a).replaceChildren();document.body.classList.remove("nolist","noinfo","whole","table","tall"),B0=!1;let r=Jh[t]?t:te.entry[t]||t==="library"?"inspect":"home";if((rl==="home"||rl==="inspect")&&r!==rl&&(V0=rl==="home"?"#/":"#/"+z0()),rl=r,Th(r),r==="inspect")return kg(te.entry[t]?t:z0(),+s.get("step")||0,t==="library");$("wait").hidden=!0,$("tip").hidden=!0,document.body.dataset.mode=r,Jh[r](i,s)}var Jh,B0,V0,rl,_s,z0,mn,Tr,fs=Ft(()=>{In();Ei();Mr();Vo();Jh={},B0=!0,V0="#/",rl="";_s=n=>history.replaceState(null,"",n),z0=()=>Og()||"waveform-300-3c",mn=()=>ai(V0);Tr=(n,e)=>{Jh[n]=e};(async()=>{try{await jm()}catch{$("wait").textContent="The library could not be loaded. Check the connection and reload the page.";return}await Promise.resolve().then(()=>(k0(),s1)),addEventListener("hashchange",zf),zf(),document.body.classList.add("ready")})()});fs();export{ai as go,mn as leave,_s as note,Tr as room};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
